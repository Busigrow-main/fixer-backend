import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ErpController } from './erp.controller';
import { ErpService } from './erp.service';
import { Booking, BookingSchema } from '../bookings/schemas/booking.schema';
import {
  CasePromise,
  CasePromiseSchema,
} from '../case-promise/schemas/case-promise.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Booking.name, schema: BookingSchema },
      { name: CasePromise.name, schema: CasePromiseSchema },
    ]),
  ],
  controllers: [ErpController],
  providers: [ErpService],
  exports: [ErpService],
})
export class ErpModule {}
