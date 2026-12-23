import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, QueryFilter, Types, UpdateQuery } from 'mongoose';
import { approvedTechnician } from '../technicians/approved-technician';
import {
  Technician,
  TechnicianDocument,
} from '../technicians/schemas/technician.schema';
import { User, UserDocument } from '../users/schemas/user.schema';
import {
  HiringSettings,
  HiringSettingsDocument,
  STAGES,
  TechnicianApplication,
} from './application.schema';
import type {
  ChecksDto,
  ListApplicationsDto,
  MoveDto,
  SettingsDto,
} from './hiring.dto';
import { CHOICES, LEVELS, type Question, QUESTIONS } from './hiring.form';
import { HiringService, isDuplicate, SETTINGS_ID } from './hiring.service';

const PAGE_SIZE = 50;
const PASS_SCORE = 6;
/** Stages where the decision is still open. */
const OPEN = STAGES.filter((stage) => stage !== 'SELECTED');
const SENT = { status: { $ne: 'DRAFT' } };
const STAGE_NAMES: Record<string, string> = {
  CALLED: 'Called',
  SKILL_TEST: 'Skill test',
  DOCUMENTS: 'Documents',
};
/** Job categories the schedule filters by. Other appliances stay as skills. */
const CATEGORIES: Record<string, string> = {
  AC: 'ac-repair',
  Refrigerator: 'refrigerator',
  'Washing machine': 'washing-machine',
  Microwave: 'microwave',
  'Water purifier': 'water-purifier',
  Geyser: 'geyser',
  TV: 'television',
  Chimney: 'chimney',
};
/** The low end of each answer in CHOICES.years, in the same order. */
const YEARS = [0, 0, 1, 3, 5, 10];

/** The hiring team's side: list, stages, checks, decision, form settings. */
@Injectable()
export class HiringAdminService {
  constructor(
    @InjectModel(TechnicianApplication.name)
    private readonly applications: Model<TechnicianApplication>,
    @InjectModel(HiringSettings.name)
    private readonly settingsModel: Model<HiringSettingsDocument>,
    @InjectModel(Technician.name)
    private readonly technicians: Model<TechnicianDocument>,
    @InjectModel(User.name) private readonly users: Model<UserDocument>,
    private readonly hiring: HiringService,
  ) {}

  async list({ stage, q, appliance, page = 1 }: ListApplicationsDto) {
    const filter: QueryFilter<TechnicianApplication> = stage
      ? { status: stage }
      : { ...SENT };
    if (appliance) filter['skills.appliances'] = appliance;
    if (q?.trim()) {
      const text = new RegExp(
        q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
        'i',
      );
      filter.$or = [
        'number',
        'about.fullName',
        'about.phone',
        'address.area',
        'address.city',
        'address.pincode',
      ].map((path) => ({ [path]: text }));
    }
    const [data, total, groups] = await Promise.all([
      this.applications
        .find(filter, {
          number: 1,
          status: 1,
          submittedAt: 1,
          'about.fullName': 1,
          'about.phone': 1,
          'address.area': 1,
          'address.city': 1,
          'skills.appliances': 1,
          'experience.years': 1,
        })
        .sort({ submittedAt: -1, _id: -1 })
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE)
        .lean()
        .exec(),
      this.applications.countDocuments(filter).exec(),
      this.applications
        .aggregate<{
          _id: string;
          count: number;
        }>([{ $group: { _id: '$status', count: { $sum: 1 } } }])
        .exec(),
    ]);
    // Unsent forms are only counted: those people have not agreed to a call.
    const { DRAFT: unsent = 0, ...counts } = Object.fromEntries(
      groups.map((group) => [group._id, group.count]),
    );
    return { data, total, pageSize: PAGE_SIZE, counts, unsent };
  }

  async detail(id: string) {
    const found = await this.applications
      .findOne({ _id: this.id(id), ...SENT }, { userId: 0, revision: 0 })
      .lean()
      .exec();
    if (!found) throw new NotFoundException('Application not found');
    return found;
  }

  async move(id: string, { to }: MoveDto, adminId: string) {
    const from = STAGES[STAGES.indexOf(to) - 1];
    if (!from) throw new BadRequestException('Choose the next stage');
    const application = await this.detail(id);
    if (application.status !== from) this.refuseStale();
    if (from === 'SKILL_TEST' && !((application.skillScore ?? 0) >= PASS_SCORE))
      throw new BadRequestException(
        `Enter a passing skill test score (${PASS_SCORE} to 10) first`,
      );
    if (to === 'SELECTED') return this.select(application, adminId);
    return this.change(id, [from], adminId, `Moved to ${STAGE_NAMES[to]}`, {
      $set: { status: to },
    });
  }

  async checks(id: string, dto: ChecksDto, adminId: string) {
    const said: string[] = [];
    if (dto.skillScore !== undefined)
      said.push(`Skill test score: ${dto.skillScore} out of 10`);
    if (dto.documents)
      said.push(`Documents seen: ${dto.documents.length || 'none'}`);
    if (!said.length) throw new BadRequestException('Nothing to save');
    return this.change(id, OPEN, adminId, said.join('. '), {
      $set: {
        ...(dto.skillScore !== undefined && { skillScore: dto.skillScore }),
        ...(dto.documents && { documents: dto.documents }),
      },
    });
  }

  note(id: string, text: string, adminId: string) {
    return this.change(
      id,
      [...STAGES, 'REJECTED'],
      adminId,
      text,
      {},
      { note: true },
    );
  }

  reject(id: string, reason: string, adminId: string) {
    return this.change(id, OPEN, adminId, `Rejected: ${reason}`, {
      $set: { status: 'REJECTED', rejectReason: reason },
    });
  }

  reopen(id: string, adminId: string) {
    return this.change(id, ['REJECTED'], adminId, 'Opened again as New', {
      $set: { status: 'NEW' },
      $unset: { rejectReason: 1 },
    });
  }

  /** The form promises people their details can be deleted. */
  async remove(id: string) {
    const { deletedCount } = await this.applications
      .deleteOne({ _id: this.id(id), ...SENT })
      .exec();
    if (!deletedCount) throw new NotFoundException('Application not found');
    return { deleted: true };
  }

  async saveSettings(dto: SettingsDto) {
    for (const [name, level] of Object.entries(dto.questions)) {
      if (!Object.hasOwn(QUESTIONS, name) || !LEVELS.includes(level))
        throw new BadRequestException(`Unknown question setting: ${name}`);
      if (level === 'REQUIRED' && !QUESTIONS[name as Question])
        throw new BadRequestException(
          `"${name}" cannot be required: some good applicants have none to tick`,
        );
    }
    await this.settingsModel
      .updateOne(
        { _id: SETTINGS_ID },
        {
          $set: {
            open: dto.open,
            questions: dto.questions,
            appliances: dto.appliances,
            brands: dto.brands,
          },
        },
        { upsert: true },
      )
      .exec();
    return this.hiring.form();
  }

  /** Creates the technician and closes the application together, or neither. */
  private async select(
    application: TechnicianApplication & { _id: Types.ObjectId },
    adminId: string,
  ) {
    if (!['ID', 'PAN', 'BANK'].every((d) => application.documents.includes(d)))
      throw new BadRequestException(
        'Tick the original ID, PAN and bank proof first',
      );
    const {
      about = {},
      address = {},
      skills = {},
      experience = {},
    } = application;
    const appliances = (skills.appliances ?? []) as string[];
    const technician = {
      _id: new Types.ObjectId(),
      name: about.fullName as string,
      phone: about.phone as string,
      email: (about.email as string) || application.accountEmail,
      employmentType: 'FIXXER_STAFF' as const,
      skills: appliances,
      serviceCategories: appliances.flatMap((name) => CATEGORIES[name] ?? []),
      experienceYears:
        YEARS[CHOICES.years.indexOf(experience.years as string)] ?? 0,
      // Not in `pincode`: the schedule treats that as the only area they serve.
      address: [
        address.house,
        address.area,
        address.city,
        address.state,
        address.pincode,
      ].join(', '),
      city: address.city as string,
      ...approvedTechnician(),
    };
    const session = await this.applications.db.startSession();
    try {
      await session.withTransaction(async () => {
        const claimed = await this.applications
          .updateOne(
            { _id: application._id, status: 'DOCUMENTS' },
            {
              $set: { status: 'SELECTED', technicianId: technician._id },
              $push: {
                history: await this.entry(
                  adminId,
                  'Selected and added to Technicians',
                ),
              },
            },
            { session },
          )
          .exec();
        if (!claimed.modifiedCount) this.refuseStale();
        await this.technicians.create([technician], { session });
      });
    } catch (error) {
      if (isDuplicate(error))
        throw new ConflictException(
          'A technician with this mobile number already exists',
        );
      throw error;
    } finally {
      await session.endSession();
    }
    return this.detail(String(application._id));
  }

  private async change(
    id: string,
    from: string[],
    adminId: string,
    text: string,
    update: UpdateQuery<TechnicianApplication>,
    extra: { note?: boolean } = {},
  ) {
    const changed = await this.applications
      .updateOne(
        { _id: this.id(id), status: { $in: from } },
        {
          ...update,
          $push: { history: await this.entry(adminId, text, extra) },
        },
      )
      .exec();
    const now = await this.detail(id);
    if (!changed.matchedCount) this.refuseStale();
    return now;
  }

  private async entry(adminId: string, text: string, extra = {}) {
    const admin = await this.users
      .findById(adminId, { fullName: 1 })
      .lean()
      .exec();
    return { at: new Date(), by: admin?.fullName || 'Admin', text, ...extra };
  }

  private refuseStale(): never {
    throw new ConflictException(
      'This application has moved to another stage. Reload the page.',
    );
  }

  private id(id: string) {
    if (!/^[a-f\d]{24}$/i.test(id))
      throw new NotFoundException('Application not found');
    return new Types.ObjectId(id);
  }
}
