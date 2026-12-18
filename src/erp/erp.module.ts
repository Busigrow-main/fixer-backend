import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ErpController } from './erp.controller';
import { ErpService } from './erp.service';
import { Booking, BookingSchema } from '../bookings/schemas/booking.schema';
import {
  CasePromise,
  CasePromiseSchema,
} from '../case-promise/schemas/case-promise.schema';
import {
  Technician,
  TechnicianSchema,
} from '../technicians/schemas/technician.schema';
import { TechnicianEngineModule } from '../technician-engine/technician-engine.module';

@Module({
  imports: [
    TechnicianEngineModule,
    MongooseModule.forFeature([
      { name: Booking.name, schema: BookingSchema },
      { name: CasePromise.name, schema: CasePromiseSchema },
      { name: Technician.name, schema: TechnicianSchema },
    ]),
  ],
  controllers: [ErpController],
  providers: [ErpService],
  exports: [ErpService],
})
export class ErpModule {}
