import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { isValidCalendarDate } from '../common/calendar-date';
import {
  Timesheet,
  TimesheetDocument,
} from '../people/schemas/timesheet.schema';
import { serviceDayKey } from '../technician-engine/technician-schedule';
import {
  Technician,
  TechnicianDocument,
} from '../technicians/schemas/technician.schema';
import type { PayTermsDto } from './pay.dto';
import { PayRequest, PayRequestDocument } from './schemas/pay-request.schema';
import { PayTerms, PayTermsDocument } from './schemas/pay-terms.schema';

const money = (rupees: number) => Math.round(rupees * 100) / 100;

/** Each technician's pay type, and the monthly or hourly pay it produces. */
@Injectable()
export class PayTermsService {
  constructor(
    @InjectModel(PayTerms.name)
    private readonly terms: Model<PayTermsDocument>,
    @InjectModel(PayRequest.name)
    private readonly requests: Model<PayRequestDocument>,
    @InjectModel(Timesheet.name)
    private readonly timesheets: Model<TimesheetDocument>,
    @InjectModel(Technician.name)
    private readonly technicians: Model<TechnicianDocument>,
  ) {}

  list() {
    return this.terms
      .find()
      .populate('technicianId', 'name phone employmentType')
      .sort({ createdAt: -1 })
      .limit(500)
      .lean()
      .exec();
  }

  /** The approved terms in force on a day. */
  inForce(technicianId: Types.ObjectId, day: string) {
    return this.terms
      .findOne({ technicianId, status: 'ACTIVE', effectiveFrom: { $lte: day } })
      .sort({ effectiveFrom: -1, decidedAt: -1 })
      .lean()
      .exec();
  }

  async create(dto: PayTermsDto, adminId: string) {
    if (!isValidCalendarDate(dto.effectiveFrom))
      throw new BadRequestException('Start date must be a real day');
    const technicianId = new Types.ObjectId(dto.technicianId);
    if (!(await this.technicians.exists({ _id: technicianId })))
      throw new NotFoundException('Technician not found');
    return this.terms.create({
      technicianId,
      mode: dto.mode,
      monthlyAmount: dto.mode.startsWith('MONTHLY')
        ? dto.monthlyAmount
        : undefined,
      hourlyRate: dto.mode === 'HOURLY' ? dto.hourlyRate : undefined,
      effectiveFrom: dto.effectiveFrom,
      createdBy: new Types.ObjectId(adminId),
    });
  }

  async decide(id: string, approve: boolean, adminId: string) {
    const row = Types.ObjectId.isValid(id)
      ? await this.terms.findById(id).lean().exec()
      : null;
    if (!row) throw new NotFoundException('Pay terms not found');
    const admin = new Types.ObjectId(adminId);
    if (approve && row.createdBy.equals(admin))
      throw new ForbiddenException(
        'Someone other than the person who wrote the pay terms must approve them',
      );
    // Jobs already paid today used the old terms.
    if (approve && row.effectiveFrom <= serviceDayKey(new Date()))
      throw new BadRequestException(
        'The start date has passed. Add new pay terms that start later.',
      );
    const updated = await this.terms
      .findOneAndUpdate(
        { _id: row._id, status: 'DRAFT' },
        {
          $set: {
            status: approve ? 'ACTIVE' : 'REJECTED',
            decidedBy: admin,
            decidedAt: new Date(),
          },
        },
        { returnDocument: 'after' },
      )
      .exec();
    if (!updated)
      throw new ConflictException('These pay terms are already decided');
    return updated;
  }

  /**
   * Propose each technician's monthly or hourly pay for a finished month, as pay
   * requests someone else approves. Safe to run again: nobody is proposed twice.
   */
  async proposeMonth(month: string, adminId: string) {
    if (month >= serviceDayKey(new Date()).slice(0, 7))
      throw new BadRequestException('This month is not over yet');
    const [year, monthNo] = month.split('-').map(Number);
    const length = new Date(Date.UTC(year, monthNo, 0)).getUTCDate();
    const days = Array.from(
      { length },
      (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`,
    );
    const lastDay = days[length - 1];
    const allTerms = await this.terms
      .find({ status: 'ACTIVE', effectiveFrom: { $lte: lastDay } })
      .sort({ effectiveFrom: 1, decidedAt: 1 })
      .lean()
      .exec();
    const byTechnician = new Map<string, typeof allTerms>();
    for (const row of allTerms) {
      const key = String(row.technicianId);
      byTechnician.set(key, [...(byTechnician.get(key) ?? []), row]);
    }

    const admin = new Types.ObjectId(adminId);
    const proposed: { technicianId: string; amount: number }[] = [];
    const skipped: { technicianId: string; reason: string }[] = [];
    for (const [technicianId, rows] of byTechnician) {
      const technician = new Types.ObjectId(technicianId);
      const on = (day: string) =>
        rows.filter((row) => row.effectiveFrom <= day).at(-1);
      const paidDays = days.filter((day) => {
        const mode = on(day)?.mode;
        return mode && mode !== 'PER_JOB';
      });
      if (!paidDays.length) continue;

      const sheets = await this.timesheets
        .find({
          technicianId: technician,
          localDate: { $gte: days[0], $lte: lastDay },
        })
        .lean()
        .exec();
      let amount = 0;
      let monthlyDays = 0;
      for (const day of paidDays) {
        const terms = on(day)!;
        if (terms.mode === 'HOURLY') continue;
        amount += (terms.monthlyAmount ?? 0) / length;
        monthlyDays += 1;
      }
      let minutes = 0;
      let unapproved = 0;
      let worked = 0;
      for (const sheet of sheets) {
        const total = Math.max(
          0,
          (sheet.minutesWorked ?? 0) +
            (sheet.corrections ?? []).reduce(
              (sum, c) => sum + c.deltaMinutes,
              0,
            ),
        );
        if (total) worked += 1;
        const terms = on(sheet.localDate);
        if (terms?.mode !== 'HOURLY') continue;
        if (sheet.status === 'DRAFT') {
          if (total) unapproved += 1;
          continue;
        }
        minutes += total;
        amount += (total * (terms.hourlyRate ?? 0)) / 60;
      }
      if (unapproved) {
        skipped.push({
          technicianId,
          reason: `${unapproved} day(s) of hours are not approved yet`,
        });
        continue;
      }
      if (money(amount) <= 0) {
        skipped.push({ technicianId, reason: 'Nothing to pay' });
        continue;
      }
      const earlier = await this.requests
        .find({ technicianId: technician, forMonth: month }, { status: 1 })
        .lean()
        .exec();
      if (earlier.some((row) => row.status !== 'REJECTED')) {
        skipped.push({ technicianId, reason: 'Already proposed' });
        continue;
      }
      const facts = [
        monthlyDays ? `monthly pay for ${monthlyDays} of ${length} days` : '',
        minutes ? `${money(minutes / 60)} approved hours` : '',
        `${worked} day(s) with attendance`,
      ].filter(Boolean);
      try {
        await this.requests.create({
          // A rejected month can be proposed again; two runs at once cannot double it.
          key: `SALARY:${technicianId}:${month}:${earlier.length}`,
          technicianId: technician,
          amount: money(amount),
          reason: `Pay for ${month}: ${facts.join(', ')}`,
          forMonth: month,
          raisedByRole: 'ADMIN',
          raisedBy: admin,
          proposedBy: admin,
        });
        proposed.push({ technicianId, amount: money(amount) });
      } catch (error) {
        if ((error as { code?: number }).code !== 11000) throw error;
        skipped.push({ technicianId, reason: 'Already proposed' });
      }
    }
    return { month, proposed, skipped };
  }
}
