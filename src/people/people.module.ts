import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Booking, BookingSchema } from '../bookings/schemas/booking.schema';
import {
  Technician,
  TechnicianSchema,
} from '../technicians/schemas/technician.schema';
import { PeopleController } from './people.controller';
import { PeopleService } from './people.service';
import { Shift, ShiftSchema } from './schemas/shift.schema';
import {
  Availability,
  AvailabilitySchema,
} from './schemas/availability.schema';
import { ClockEvent, ClockEventSchema } from './schemas/clock-event.schema';
import { Timesheet, TimesheetSchema } from './schemas/timesheet.schema';
import {
  Earning,
  EarningSchema,
} from '../technician-platform/schemas/earning.schema';

/**
 * Attendance + the S17 pay-run report. No disbursement.
 * Leaf module: Bookings and TechnicianPlatform import it, never the reverse.
 */
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Shift.name, schema: ShiftSchema },
      { name: Availability.name, schema: AvailabilitySchema },
      { name: ClockEvent.name, schema: ClockEventSchema },
      { name: Timesheet.name, schema: TimesheetSchema },
      { name: Earning.name, schema: EarningSchema },
      { name: Technician.name, schema: TechnicianSchema },
      { name: Booking.name, schema: BookingSchema },
    ]),
  ],
  controllers: [PeopleController],
  providers: [PeopleService],
  exports: [PeopleService, MongooseModule],
})
export class PeopleModule {}
