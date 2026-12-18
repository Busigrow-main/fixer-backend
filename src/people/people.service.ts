import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Shift, ShiftDocument } from './schemas/shift.schema';
import {
  Availability,
  AvailabilityDocument,
} from './schemas/availability.schema';
import { ClockEvent, ClockEventDocument } from './schemas/clock-event.schema';
import { Timesheet, TimesheetDocument } from './schemas/timesheet.schema';

/**
 * Shadow PeopleModule (S13): schemas land now; pay-run and attendance UI are Gate 2.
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
      note: 'PeopleModule is shadow-only until Gate 2 pay-run. ClockEvent SITE_ARRIVE is not yet written from arrival.',
    };
  }
}
