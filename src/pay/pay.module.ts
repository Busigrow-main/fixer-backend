import { PayTermsService } from './pay-terms.service';
import { PayTerms, PayTermsSchema } from './schemas/pay-terms.schema';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Timesheet, TimesheetSchema } from '../people/schemas/timesheet.schema';
import {
  Earning,
  EarningSchema,
} from '../technician-platform/schemas/earning.schema';
import {
  SettlementItem,
  SettlementItemSchema,
} from '../technician-platform/settlements/schemas/settlement-item.schema';
import {
  Settlement,
  SettlementSchema,
} from '../technician-platform/settlements/schemas/settlement.schema';
import {
  Technician,
  TechnicianSchema,
} from '../technicians/schemas/technician.schema';
import { PayController } from './pay.controller';
import { PayService } from './pay.service';
import { PayRequest, PayRequestSchema } from './schemas/pay-request.schema';
import { RateCard, RateCardSchema } from './schemas/rate-card.schema';

/** Leaf module: rates, pay requests and statements. Uses models only. */
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: RateCard.name, schema: RateCardSchema },
      { name: PayRequest.name, schema: PayRequestSchema },
      { name: PayTerms.name, schema: PayTermsSchema },
      { name: Earning.name, schema: EarningSchema },
      { name: Settlement.name, schema: SettlementSchema },
      { name: SettlementItem.name, schema: SettlementItemSchema },
      { name: Timesheet.name, schema: TimesheetSchema },
      { name: Technician.name, schema: TechnicianSchema },
    ]),
  ],
  controllers: [PayController],
  providers: [PayTermsService, PayService],
  exports: [PayService, MongooseModule],
})
export class PayModule {}
