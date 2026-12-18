import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PeopleController } from './people.controller';
import { PeopleService } from './people.service';
import { Shift, ShiftSchema } from './schemas/shift.schema';
import {
  Availability,
  AvailabilitySchema,
} from './schemas/availability.schema';
import { ClockEvent, ClockEventSchema } from './schemas/clock-event.schema';
import { Timesheet, TimesheetSchema } from './schemas/timesheet.schema';

/**
 * S13 shadow PeopleModule. Collections exist; attendance writes and pay-run
 * reports (S17) come in Gate 2. Must not import BookingsModule.
 */
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Shift.name, schema: ShiftSchema },
      { name: Availability.name, schema: AvailabilitySchema },
      { name: ClockEvent.name, schema: ClockEventSchema },
      { name: Timesheet.name, schema: TimesheetSchema },
    ]),
  ],
  controllers: [PeopleController],
  providers: [PeopleService],
  exports: [PeopleService, MongooseModule],
})
export class PeopleModule {}
