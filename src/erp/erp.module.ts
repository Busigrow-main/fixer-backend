import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MoneyModule } from '../money/money.module';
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
import {
  TechnicianPartRequest,
  TechnicianPartRequestSchema,
} from '../visits/schemas/technician-part-request.schema';
import {
  Earning,
  EarningSchema,
} from '../technician-platform/schemas/earning.schema';
import {
  SettlementItem,
  SettlementItemSchema,
} from '../technician-platform/settlements/schemas/settlement-item.schema';
import { TechnicianEngineModule } from '../technician-engine/technician-engine.module';

@Module({
  imports: [
    MoneyModule,
    TechnicianEngineModule,
    MongooseModule.forFeature([
      { name: Booking.name, schema: BookingSchema },
      { name: CasePromise.name, schema: CasePromiseSchema },
      { name: Technician.name, schema: TechnicianSchema },
      { name: TechnicianPartRequest.name, schema: TechnicianPartRequestSchema },
      { name: Earning.name, schema: EarningSchema },
      { name: SettlementItem.name, schema: SettlementItemSchema },
    ]),
  ],
  controllers: [ErpController],
  providers: [ErpService],
  exports: [ErpService],
})
export class ErpModule {}
