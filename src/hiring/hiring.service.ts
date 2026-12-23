import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User, UserDocument } from '../users/schemas/user.schema';
import {
  ApplicationDocument,
  HiringSettings,
  HiringSettingsDocument,
  TechnicianApplication,
} from './application.schema';
import {
  type Answers,
  type Application,
  BadAnswer,
  CHOICES,
  cleanStep,
  DEFAULT_SETTINGS,
  type FormSettings,
  levelOf,
  type Problem,
  problemsIn,
  type Question,
  QUESTIONS,
  type Step,
  STEPS,
} from './hiring.form';

export const SETTINGS_ID = 'technician';
export const isDuplicate = (error: unknown) =>
  (error as { code?: number } | null)?.code === 11000;

/** The applicant's side: read the form, save one step at a time, send. */
@Injectable()
export class HiringService {
  constructor(
    @InjectModel(TechnicianApplication.name)
    private readonly applications: Model<TechnicianApplication>,
    @InjectModel(HiringSettings.name)
    private readonly settingsModel: Model<HiringSettingsDocument>,
    @InjectModel(User.name) private readonly users: Model<UserDocument>,
  ) {}

  async settings(): Promise<FormSettings> {
    const saved = await this.settingsModel.findById(SETTINGS_ID).lean().exec();
    return {
      open: saved?.open ?? DEFAULT_SETTINGS.open,
      questions: saved?.questions ?? DEFAULT_SETTINGS.questions,
      appliances: saved?.appliances ?? DEFAULT_SETTINGS.appliances,
      brands: saved?.brands ?? DEFAULT_SETTINGS.brands,
    };
  }

  /** What the public page needs to draw the form. No personal data. */
  async form() {
    const settings = await this.settings();
    return {
      open: settings.open,
      questions: Object.fromEntries(
        (Object.keys(QUESTIONS) as Question[]).map((question) => [
          question,
          levelOf(settings, question),
        ]),
      ),
      choices: {
        ...CHOICES,
        appliances: settings.appliances,
        brands: settings.brands,
      },
    };
  }

  async mine(userId: string) {
    const [application, settings] = await Promise.all([
      this.find(userId),
      this.settings(),
    ]);
    if (application) return this.view(application, settings);
    const user = await this.users
      .findById(userId, { fullName: 1, email: 1 })
      .lean()
      .exec();
    const about = {
      ...(user?.fullName && { fullName: user.fullName }),
      ...(user?.email && { email: user.email }),
    };
    return this.view({ about: cleanStep('about', about, settings) }, settings);
  }

  /** Writes this step and nothing else into the person's one application. */
  async saveStep(userId: string, step: Step, body: unknown) {
    const settings = await this.openSettings();
    let answers: Answers;
    try {
      answers = cleanStep(step, body, settings);
    } catch (error) {
      if (error instanceof BadAnswer)
        throw new BadRequestException(error.message);
      throw error;
    }
    const owner = await this.users.findById(userId, { email: 1 }).lean().exec();
    const save = () =>
      this.applications
        .findOneAndUpdate(
          { userId: new Types.ObjectId(userId), status: 'DRAFT' },
          {
            $set: { [step]: answers },
            $inc: { revision: 1 },
            $setOnInsert: { accountEmail: owner?.email },
          },
          { upsert: true, returnDocument: 'after' },
        )
        .lean()
        .exec();
    try {
      // Two first saves at once both try to insert; the second then updates.
      const saved = await save().catch((error: unknown) => {
        if (isDuplicate(error)) return save();
        throw error;
      });
      return this.view(saved, settings);
    } catch (error) {
      if (isDuplicate(error))
        throw new ConflictException('You have already sent your application');
      throw error;
    }
  }

  /** Carries no answers: everything was saved step by step already. */
  async submit(userId: string) {
    const draft = await this.find(userId);
    const settings = await this.settings();
    if (draft && draft.status !== 'DRAFT') return this.view(draft, settings);
    if (!settings.open) this.refuseClosed();
    if (!draft)
      throw new BadRequestException('Fill in the form before sending it');

    // The admin may have changed the questions since these were saved.
    const answers = Object.fromEntries(
      STEPS.map((step) => [step, cleanStep(step, draft[step] ?? {}, settings)]),
    );
    const problems = this.problems(answers, settings);
    if (Object.keys(problems).length)
      throw new BadRequestException({
        message: 'Some answers are missing or need a correction',
        problems,
      });

    const { lastNumber } = await this.settingsModel
      .findOneAndUpdate(
        { _id: SETTINGS_ID },
        { $inc: { lastNumber: 1 } },
        { upsert: true, returnDocument: 'after' },
      )
      .orFail()
      .exec();
    const now = new Date();
    const sent = await this.applications
      .findOneAndUpdate(
        { _id: draft._id, status: 'DRAFT', revision: draft.revision },
        {
          $set: {
            ...answers,
            status: 'NEW',
            number: `FT-${String(lastNumber).padStart(4, '0')}`,
            submittedAt: now,
          },
          $push: {
            history: { at: now, by: 'Form', text: 'Application received' },
          },
        },
        { returnDocument: 'after' },
      )
      .lean()
      .exec();
    if (sent) return this.view(sent, settings);
    // Sent twice at once, or changed in another tab while sending.
    const latest = await this.find(userId);
    if (latest && latest.status !== 'DRAFT') return this.view(latest, settings);
    throw new ConflictException(
      'Your answers changed while sending. Check them and send again.',
    );
  }

  /** Someone who stops half way can take their details back. */
  async discard(userId: string) {
    const { deletedCount } = await this.applications
      .deleteOne({ userId: new Types.ObjectId(userId), status: 'DRAFT' })
      .exec();
    return { deleted: deletedCount === 1 };
  }

  private find(userId: string) {
    return this.applications
      .findOne({ userId: new Types.ObjectId(userId) })
      .lean()
      .exec();
  }

  private async openSettings() {
    const settings = await this.settings();
    if (!settings.open) this.refuseClosed();
    return settings;
  }

  private refuseClosed(): never {
    throw new ForbiddenException({
      message: 'We are not taking applications right now',
      code: 'FORM_CLOSED',
    });
  }

  private problems(answers: Application, settings: FormSettings) {
    const all: Partial<Record<Step, Record<string, Problem>>> = {};
    for (const step of STEPS) {
      const found = problemsIn(step, answers[step], settings);
      if (Object.keys(found).length) all[step] = found;
    }
    return all;
  }

  /** Never includes the hiring team's stage, score, notes or history. */
  private view(
    application: Application &
      Partial<Pick<ApplicationDocument, 'status'>> & {
        number?: string;
      },
    settings: FormSettings,
  ) {
    if (application.status && application.status !== 'DRAFT')
      return { sent: true as const, number: application.number };
    const problems = this.problems(application, settings);
    return {
      sent: false as const,
      answers: Object.fromEntries(
        STEPS.map((step) => [step, application[step] ?? {}]),
      ),
      problems,
      /** Where to continue: the first step that is not finished. */
      resumeAt: STEPS.find((step) => problems[step]) ?? STEPS.at(-1),
    };
  }
}
