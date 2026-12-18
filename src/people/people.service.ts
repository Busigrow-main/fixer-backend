import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Shift, ShiftDocument } from './schemas/shift.schema';
import {
  Availability,
  AvailabilityDocument,
} from './schemas/availability.schema';
import { ClockEvent, ClockEventDocument } from './schemas/clock-event.schema';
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

function istDayRange(dateParam?: string): {
  date: string;
  from: Date;
  to: Date;
} {
  const today = serviceDayKey(new Date());
  const date =
    dateParam && /^\d{4}-\d{2}-\d{2}$/.test(dateParam) ? dateParam : today;
  const from = new Date(`${date}T00:00:00.000+05:30`);
  if (Number.isNaN(from.getTime())) {
    const fallbackFrom = new Date(`${today}T00:00:00.000+05:30`);
    return {
      date: today,
      from: fallbackFrom,
      to: new Date(fallbackFrom.getTime() + DAY_MS),
    };
  }
  return { date, from, to: new Date(from.getTime() + DAY_MS) };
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
 * Shadow PeopleModule (S13) + S17 pay-run report.
 * Read helpers only — no writes that affect earnings or booking status.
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
      note: 'PeopleModule is shadow-only until Gate 2 disbursement. ClockEvent SITE_ARRIVE is not yet written from arrival.',
    };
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
        .select('technicianId minutesWorked status localDate')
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
        minutesWorked: sheet.minutesWorked ?? 0,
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
