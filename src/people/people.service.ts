import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Shift, ShiftDocument } from './schemas/shift.schema';
import {
  Availability,
  AvailabilityDocument,
} from './schemas/availability.schema';
import {
  ClockEvent,
  ClockEventDocument,
  ClockEventType,
} from './schemas/clock-event.schema';
import { Booking, BookingDocument } from '../bookings/schemas/booking.schema';
import { offRota } from '../technician-engine/technician-schedule.service';
import {
  Technician,
  TechnicianDocument,
} from '../technicians/schemas/technician.schema';
import { isValidCalendarDate } from '../common/calendar-date';
import { Timesheet, TimesheetDocument } from './schemas/timesheet.schema';
import {
  Earning,
  EarningDocument,
} from '../technician-platform/schemas/earning.schema';
import {
  SERVICE_UTC_OFFSET_MINUTES,
  serviceDayKey,
} from '../technician-engine/technician-schedule';

const DAY_MS = 24 * 60 * 60 * 1000;
/** A punch received later than this was made offline. */
const OFFLINE_AFTER_MS = 10 * 60 * 1000;
const PUNCHES: ClockEventType[] = ['IN', 'OUT', 'BREAK_START', 'BREAK_END'];

/** IST calendar day; today when omitted, refused when it is not a real date. */
function istDayRange(dateParam?: string): {
  date: string;
  from: Date;
  to: Date;
} {
  const date = dateParam || serviceDayKey(new Date());
  if (!isValidCalendarDate(date)) {
    throw new BadRequestException('date must be a real day as YYYY-MM-DD');
  }
  const from = new Date(`${date}T00:00:00.000+05:30`);
  return { date, from, to: new Date(from.getTime() + DAY_MS) };
}

/**
 * Minutes between IN and OUT, without breaks. Punches that do not pair up
 * (a second IN, an OUT with no IN) add nothing; `open` means the day has no OUT yet.
 */
export function workedMinutes(events: { type: string; capturedAt: Date }[]): {
  minutes: number;
  open: boolean;
} {
  let ms = 0;
  let since: number | null = null; // working since
  let onShift = false;
  for (const { type, capturedAt } of [...events].sort(
    (a, b) => a.capturedAt.getTime() - b.capturedAt.getTime(),
  )) {
    const at = capturedAt.getTime();
    const starts =
      (type === 'IN' && !onShift) || (type === 'BREAK_END' && onShift);
    if (starts && since === null) since = at;
    if ((type === 'OUT' || type === 'BREAK_START') && since !== null) {
      ms += at - since;
      since = null;
    }
    if (type === 'IN') onShift = true;
    if (type === 'OUT') onShift = false;
  }
  return { minutes: Math.floor(ms / 60_000), open: onShift };
}

export type ShadowPayRunEarnings = {
  labour: number;
  parts: number;
  other: number;
  total: number;
  count: number;
};

export type ShadowPayRunRow = {
  technicianId: string;
  timesheet: {
    minutesWorked: number;
    status: string;
    localDate: string;
  } | null;
  earnings: ShadowPayRunEarnings;
};

/**
 * Attendance for Fixxer staff, plus the S17 pay-run report. Shadow only: nothing
 * here changes earnings, payouts or a booking's status.
 */
@Injectable()
export class PeopleService {
  constructor(
    @InjectModel(Shift.name)
    private readonly shiftModel: Model<ShiftDocument>,
    @InjectModel(Availability.name)
    private readonly availabilityModel: Model<AvailabilityDocument>,
    @InjectModel(ClockEvent.name)
    private readonly clockEventModel: Model<ClockEventDocument>,
    @InjectModel(Timesheet.name)
    private readonly timesheetModel: Model<TimesheetDocument>,
    @InjectModel(Earning.name)
    private readonly earningModel: Model<EarningDocument>,
    @InjectModel(Technician.name)
    private readonly technicianModel: Model<TechnicianDocument>,
    @InjectModel(Booking.name)
    private readonly bookingModel: Model<BookingDocument>,
  ) {}

  /** Shadow status for ops: counts only, so admin can see the module is live. */
  async shadowStatus() {
    const [shifts, availability, clockEvents, timesheets] = await Promise.all([
      this.shiftModel.estimatedDocumentCount().exec(),
      this.availabilityModel.estimatedDocumentCount().exec(),
      this.clockEventModel.estimatedDocumentCount().exec(),
      this.timesheetModel.estimatedDocumentCount().exec(),
    ]);
    return {
      shadow: true,
      collections: {
        shifts,
        availability,
        clockEvents,
        timesheets,
      },
      note: 'PeopleModule is shadow-only until Gate 2 disbursement. Nothing here creates pay.',
    };
  }

  /** Punched minutes plus every correction. */
  private totalMinutes(sheet: {
    minutesWorked?: number;
    corrections?: { deltaMinutes: number }[];
  }) {
    return (sheet.corrections ?? []).reduce(
      (sum, row) => sum + row.deltaMinutes,
      sheet.minutesWorked ?? 0,
    );
  }

  /**
   * Store one clock event. The same eventId twice keeps the first one, so a punch
   * resent after a dropped connection counts once.
   */
  async recordEvent(event: {
    eventId: string;
    technicianId: string;
    type: ClockEventType;
    capturedAt: Date;
    source: 'APP' | 'ADMIN_FALLBACK';
    branchId?: Types.ObjectId;
    bookingId?: string;
    gps?: { lat: number; lng: number };
    reason?: string;
    recordedBy?: string;
  }) {
    if (event.capturedAt.getTime() > Date.now() + 60_000) {
      throw new BadRequestException('A punch cannot be in the future');
    }
    const technicianId = new Types.ObjectId(event.technicianId);
    const saved = await this.clockEventModel
      .findOneAndUpdate(
        { eventId: event.eventId },
        {
          $setOnInsert: {
            ...event,
            technicianId,
            bookingId: event.bookingId
              ? new Types.ObjectId(event.bookingId)
              : undefined,
            recordedBy: event.recordedBy
              ? new Types.ObjectId(event.recordedBy)
              : undefined,
            receivedAt: new Date(),
            // Typed in by an admin, or sent long after it happened: a supervisor checks it.
            review:
              event.source === 'ADMIN_FALLBACK' ||
              Date.now() - event.capturedAt.getTime() > OFFLINE_AFTER_MS
                ? 'PENDING'
                : 'NONE',
          },
        },
        { upsert: true, returnDocument: 'after' },
      )
      .exec();
    if (
      !saved.technicianId.equals(technicianId) ||
      saved.type !== event.type ||
      saved.capturedAt.getTime() !== event.capturedAt.getTime()
    ) {
      throw new ConflictException('This eventId was used for another punch');
    }
    const timesheet = PUNCHES.includes(event.type)
      ? await this.refreshTimesheet(technicianId, event.capturedAt)
      : null;
    return { event: saved, timesheet };
  }

  /** Recount the day from its punches. A LOCKED day never changes; correct it instead. */
  private async refreshTimesheet(technicianId: Types.ObjectId, at: Date) {
    const { date, from, to } = istDayRange(serviceDayKey(at));
    const punches = await this.clockEventModel
      .find({
        technicianId,
        type: { $in: PUNCHES },
        review: { $ne: 'REJECTED' },
        capturedAt: { $gte: from, $lt: to },
      })
      .lean()
      .exec();
    const key = { technicianId, localDate: date };
    try {
      return await this.timesheetModel
        .findOneAndUpdate(
          { ...key, status: { $ne: 'LOCKED' } },
          // Back to DRAFT: approved hours that change need approval again.
          {
            $set: {
              minutesWorked: workedMinutes(punches).minutes,
              status: 'DRAFT',
            },
          },
          { upsert: true, returnDocument: 'after' },
        )
        .exec();
    } catch (error) {
      // The day exists and is LOCKED, so the upsert hit the unique index.
      if ((error as { code?: number }).code !== 11000) throw error;
      return this.timesheetModel.findOne(key).exec();
    }
  }

  /** Leave a wrong punch out of the hours. It stays on record. */
  async rejectPunch(id: string, reason: string, adminId: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException('Punch not found');
    }
    const punch = await this.clockEventModel.findById(id).exec();
    if (!punch || !PUNCHES.includes(punch.type)) {
      throw new NotFoundException('Punch not found');
    }
    const sheet = await this.timesheetModel
      .findOne({
        technicianId: punch.technicianId,
        localDate: serviceDayKey(punch.capturedAt),
      })
      .exec();
    if (sheet?.status === 'LOCKED') {
      throw new ConflictException(
        'That day is locked. Add a correction instead.',
      );
    }
    punch.review = 'REJECTED';
    punch.reviewedBy = new Types.ObjectId(adminId);
    punch.reviewNote = reason;
    await punch.save();
    return this.refreshTimesheet(punch.technicianId, punch.capturedAt);
  }

  /** ISO windows inside one IST day, in order, none overlapping. */
  private windows(
    rows: { start: string; end: string }[],
    from: Date,
    to: Date,
  ) {
    const parsed = rows
      .map((row) => ({ start: new Date(row.start), end: new Date(row.end) }))
      .sort((a, b) => a.start.getTime() - b.start.getTime());
    parsed.forEach((row, i) => {
      if (
        !(row.start < row.end) ||
        row.start < from ||
        row.end > to ||
        (i > 0 && row.start < parsed[i - 1].end)
      ) {
        throw new BadRequestException(
          'Each time must end after it starts, stay within the day and not overlap another',
        );
      }
    });
    return parsed;
  }

  /**
   * Publish one technician day: working hours with breaks, or leave. Publishing
   * again replaces that day. Jobs already booked are returned, never moved.
   */
  async publishShift(
    dto: {
      technicianId: string;
      localDate: string;
      kind: 'WORK' | 'LEAVE';
      start?: string;
      end?: string;
      breaks?: { start: string; end: string }[];
    },
    adminId: string,
  ) {
    const { date, from, to } = istDayRange(dto.localDate);
    const technicianId = new Types.ObjectId(dto.technicianId);
    const technician = await this.technicianModel
      .findById(technicianId, { employmentType: 1 })
      .lean()
      .exec();
    if (technician?.employmentType !== 'FIXXER_STAFF') {
      throw new BadRequestException('Shifts are for Fixxer staff');
    }
    const [hours] =
      dto.kind === 'WORK'
        ? this.windows([{ start: dto.start!, end: dto.end! }], from, to)
        : [{ start: from, end: to }];
    const breaks =
      dto.kind === 'WORK'
        ? this.windows(dto.breaks ?? [], hours.start, hours.end)
        : [];
    const shift = await this.shiftModel
      .findOneAndUpdate(
        { technicianId, localDate: date },
        {
          $set: {
            kind: dto.kind,
            ...hours,
            breaks,
            publishedAt: new Date(),
            publishedBy: new Types.ObjectId(adminId),
          },
        },
        { upsert: true, returnDocument: 'after', runValidators: true },
      )
      .lean()
      .exec();
    const jobs = await this.bookingModel
      .find(
        {
          technicianId,
          status: { $in: ['ASSIGNED', 'EN_ROUTE', 'IN_PROGRESS'] },
          scheduledStart: { $lt: to },
          scheduledEnd: { $gt: from },
        },
        { scheduledStart: 1, scheduledEnd: 1 },
      )
      .lean<{ _id: unknown; scheduledStart: Date; scheduledEnd: Date }[]>()
      .exec();
    return {
      shift,
      jobsToMove: jobs.filter((job) =>
        offRota(shift, { start: job.scheduledStart, end: job.scheduledEnd }),
      ),
    };
  }

  /** Published days from one IST day to another, at most 31. */
  async shifts(fromDate: string, toDate: string) {
    const { from } = istDayRange(fromDate);
    const { to } = istDayRange(toDate);
    if (to <= from || to.getTime() - from.getTime() > 31 * DAY_MS) {
      throw new BadRequestException('Choose between 1 and 31 days');
    }
    return this.shiftModel
      .find({ localDate: { $gte: fromDate, $lte: toDate } })
      .sort({ localDate: 1 })
      .lean()
      .exec();
  }

  /** A partner says when they are free. Declaring again replaces that day. */
  async declareAvailability(
    technicianId: string,
    localDate: string,
    windows: { start: string; end: string }[],
  ) {
    const { date, from, to } = istDayRange(localDate);
    return this.availabilityModel
      .findOneAndUpdate(
        { technicianId: new Types.ObjectId(technicianId), localDate: date },
        {
          $set: {
            windows: this.windows(windows, from, to),
            declaredAt: new Date(),
          },
        },
        { upsert: true, returnDocument: 'after' },
      )
      .lean()
      .exec();
  }

  /** Everyone's hours and punches for one IST day. */
  async attendance(dateParam?: string) {
    const { date, from, to } = istDayRange(dateParam);
    const [timesheets, events, shifts, availability] = await Promise.all([
      this.timesheetModel.find({ localDate: date }).lean().exec(),
      this.clockEventModel
        .find({ capturedAt: { $gte: from, $lt: to } })
        .sort({ capturedAt: 1 })
        .lean()
        .exec(),
      this.shiftModel.find({ localDate: date }).lean().exec(),
      this.availabilityModel.find({ localDate: date }).lean().exec(),
    ]);
    return {
      date,
      events,
      shifts,
      availability,
      timesheets: timesheets.map((sheet) => ({
        ...sheet,
        totalMinutes: this.totalMinutes(sheet),
        open: workedMinutes(
          events.filter(
            (e) =>
              e.technicianId.equals(sheet.technicianId) &&
              e.review !== 'REJECTED',
          ),
        ).open,
      })),
    };
  }

  /**
   * Add or take off minutes, with a reason. The punched minutes are never edited.
   * On a LOCKED day the correction is a separate row to settle in the next pay run.
   */
  async correctTimesheet(
    id: string,
    deltaMinutes: number,
    reason: string,
    adminId: string,
  ) {
    const updated = await this.timesheetModel
      .findOneAndUpdate(
        { _id: this.timesheetId(id) },
        [
          {
            $set: {
              corrections: {
                $concatArrays: [
                  { $ifNull: ['$corrections', []] },
                  [
                    {
                      at: new Date(),
                      by: new Types.ObjectId(adminId),
                      reason: { $literal: reason },
                      deltaMinutes,
                      afterLock: { $eq: ['$status', 'LOCKED'] },
                    },
                  ],
                ],
              },
              status: {
                $cond: [{ $eq: ['$status', 'LOCKED'] }, 'LOCKED', 'DRAFT'],
              },
            },
          },
        ],
        { returnDocument: 'after', updatePipeline: true },
      )
      .exec();
    if (!updated) throw new NotFoundException('Timesheet not found');
    return updated;
  }

  async approveTimesheet(id: string) {
    const sheet = await this.timesheetModel
      .findById(this.timesheetId(id))
      .exec();
    if (!sheet) throw new NotFoundException('Timesheet not found');
    const { from, to } = istDayRange(sheet.localDate);
    const dayEvents = {
      technicianId: sheet.technicianId,
      review: { $ne: 'REJECTED' },
      capturedAt: { $gte: from, $lt: to },
    };
    const events = await this.clockEventModel.find(dayEvents).lean().exec();
    if (workedMinutes(events).open) {
      throw new BadRequestException('Add the missing OUT punch first');
    }
    if (this.totalMinutes(sheet) < 0) {
      throw new BadRequestException('Corrections take the day below zero');
    }
    const approved = await this.moveTimesheet(id, 'DRAFT', 'APPROVED');
    await this.clockEventModel
      .updateMany(
        { ...dayEvents, review: 'PENDING' },
        { $set: { review: 'APPROVED' } },
      )
      .exec();
    return approved;
  }

  lockTimesheet(id: string) {
    return this.moveTimesheet(id, 'APPROVED', 'LOCKED');
  }

  private timesheetId(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException('Timesheet not found');
    }
    return new Types.ObjectId(id);
  }

  private async moveTimesheet(
    id: string,
    from: 'DRAFT' | 'APPROVED',
    to: 'APPROVED' | 'LOCKED',
  ) {
    const updated = await this.timesheetModel
      .findOneAndUpdate(
        { _id: this.timesheetId(id), status: from },
        { $set: { status: to } },
        { returnDocument: 'after' },
      )
      .exec();
    if (!updated) {
      throw new ConflictException(`Only a ${from} timesheet can be ${to}`);
    }
    return updated;
  }

  /**
   * S17: side-by-side timesheets vs existing earnings for one IST day.
   * No rate card, no payout — report only.
   */
  async shadowPayRun(dateParam?: string) {
    const { date, from, to } = istDayRange(dateParam);

    const [timesheets, earnings] = await Promise.all([
      this.timesheetModel
        .find({ localDate: date })
        .select('technicianId minutesWorked status localDate corrections')
        .lean()
        .exec(),
      this.earningModel
        .find({ earnedAt: { $gte: from, $lt: to } })
        .select('technicianId amount type')
        .lean()
        .exec(),
    ]);

    const byTech = new Map<string, ShadowPayRunRow>();

    const ensure = (id: Types.ObjectId | string) => {
      const key = String(id);
      let row = byTech.get(key);
      if (!row) {
        row = {
          technicianId: key,
          timesheet: null,
          earnings: { labour: 0, parts: 0, other: 0, total: 0, count: 0 },
        };
        byTech.set(key, row);
      }
      return row;
    };

    for (const sheet of timesheets) {
      const row = ensure(sheet.technicianId);
      row.timesheet = {
        minutesWorked: this.totalMinutes(sheet),
        status: sheet.status ?? 'DRAFT',
        localDate: sheet.localDate,
      };
    }

    for (const earning of earnings) {
      const row = ensure(earning.technicianId);
      const amount = Number(earning.amount) || 0;
      row.earnings.count += 1;
      row.earnings.total += amount;
      if (earning.type === 'LABOUR') {
        row.earnings.labour += amount;
      } else if (earning.type === 'PARTS' || earning.type === 'SELF_PART_FEE') {
        row.earnings.parts += amount;
      } else {
        row.earnings.other += amount;
      }
    }

    const rows = [...byTech.values()].sort((a, b) =>
      a.technicianId.localeCompare(b.technicianId),
    );

    const totals = rows.reduce(
      (acc, row) => {
        acc.minutesWorked += row.timesheet?.minutesWorked ?? 0;
        acc.labour += row.earnings.labour;
        acc.parts += row.earnings.parts;
        acc.other += row.earnings.other;
        acc.total += row.earnings.total;
        acc.earningCount += row.earnings.count;
        acc.technicians += 1;
        return acc;
      },
      {
        technicians: 0,
        minutesWorked: 0,
        labour: 0,
        parts: 0,
        other: 0,
        total: 0,
        earningCount: 0,
      },
    );

    return {
      shadow: true,
      date,
      from: from.toISOString(),
      to: to.toISOString(),
      utcOffsetMinutes: SERVICE_UTC_OFFSET_MINUTES,
      rows,
      totals,
      note: 'Shadow pay-run only. Compares timesheets to existing earnings; does not compute a rate card or create payouts.',
    };
  }
}
