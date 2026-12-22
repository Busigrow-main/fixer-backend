import { StockModule } from '../stock/stock.module';
import { BranchReportService } from './branch-report.service';
import { DaySignoff, DaySignoffSchema } from './schemas/day-signoff.schema';
import {
  SparePartUsage,
  SparePartUsageSchema,
} from '../visits/schemas/spare-part-usage.schema';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MoneyModule } from '../money/money.module';
import { AuthModule } from '../auth/auth.module';
import {
  FeedbackFollowUp,
  FeedbackFollowUpSchema,
} from '../feedback/schemas/feedback-follow-up.schema';
import { OpsModule } from '../ops/ops.module';
import {
  PayRequest,
  PayRequestSchema,
} from '../pay/schemas/pay-request.schema';
import { PayTerms, PayTermsSchema } from '../pay/schemas/pay-terms.schema';
import { RateCard, RateCardSchema } from '../pay/schemas/rate-card.schema';
import {
  JobExpense,
  JobExpenseSchema,
} from '../stock/schemas/job-expense.schema';
import {
  PurchaseOrder,
  PurchaseOrderSchema,
} from '../stock/schemas/purchase-order.schema';
import {
  StockCount,
  StockCountSchema,
} from '../stock/schemas/stock-entry.schema';
import { PeopleModule } from '../people/people.module';
import {
  Settlement,
  SettlementSchema,
} from '../technician-platform/settlements/schemas/settlement.schema';
import { User, UserSchema } from '../users/schemas/user.schema';
import {
  PartInventoryTransaction,
  PartInventoryTransactionSchema,
} from '../visits/schemas/part-inventory-transaction.schema';
import { Visit, VisitSchema } from '../visits/schemas/visit.schema';
import { CaseDeskService } from './case-desk.service';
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
    AuthModule,
    MoneyModule,
    OpsModule,
    PeopleModule,
    StockModule,
    TechnicianEngineModule,
    MongooseModule.forFeature([
      { name: Booking.name, schema: BookingSchema },
      { name: CasePromise.name, schema: CasePromiseSchema },
      { name: Technician.name, schema: TechnicianSchema },
      { name: TechnicianPartRequest.name, schema: TechnicianPartRequestSchema },
      { name: Earning.name, schema: EarningSchema },
      { name: SettlementItem.name, schema: SettlementItemSchema },
      { name: Settlement.name, schema: SettlementSchema },
      { name: FeedbackFollowUp.name, schema: FeedbackFollowUpSchema },
      { name: PayRequest.name, schema: PayRequestSchema },
      { name: PayTerms.name, schema: PayTermsSchema },
      { name: RateCard.name, schema: RateCardSchema },
      { name: JobExpense.name, schema: JobExpenseSchema },
      { name: PurchaseOrder.name, schema: PurchaseOrderSchema },
      { name: StockCount.name, schema: StockCountSchema },
      { name: Visit.name, schema: VisitSchema },
      { name: User.name, schema: UserSchema },
      { name: SparePartUsage.name, schema: SparePartUsageSchema },
      { name: DaySignoff.name, schema: DaySignoffSchema },
      {
        name: PartInventoryTransaction.name,
        schema: PartInventoryTransactionSchema,
      },
    ]),
  ],
  controllers: [ErpController],
  providers: [ErpService, CaseDeskService, BranchReportService],
  exports: [ErpService],
})
export class ErpModule {}
