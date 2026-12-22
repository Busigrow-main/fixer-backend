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
            // Typed in by an admin, so a supervisor confirms it with the timesheet.
            review: event.source === 'ADMIN_FALLBACK' ? 'PENDING' : 'NONE',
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

  /** Everyone's hours and punches for one IST day. */
  async attendance(dateParam?: string) {
    const { date, from, to } = istDayRange(dateParam);
    const [timesheets, events] = await Promise.all([
      this.timesheetModel.find({ localDate: date }).lean().exec(),
      this.clockEventModel
        .find({ capturedAt: { $gte: from, $lt: to } })
        .sort({ capturedAt: 1 })
        .lean()
        .exec(),
    ]);
    return {
      date,
      events,
      timesheets: timesheets.map((sheet) => ({
        ...sheet,
        totalMinutes: this.totalMinutes(sheet),
        open: workedMinutes(
          events.filter((e) => e.technicianId.equals(sheet.technicianId)),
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
