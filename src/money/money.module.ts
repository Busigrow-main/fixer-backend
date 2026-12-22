import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Booking, BookingSchema } from '../bookings/schemas/booking.schema';
import { MoneyController } from './money.controller';
import { MoneyService } from './money.service';
import { BankLine, BankLineSchema } from './schemas/bank-line.schema';
import {
  CashHandover,
  CashHandoverSchema,
} from './schemas/cash-handover.schema';
import {
  PayoutAttempt,
  PayoutAttemptSchema,
} from './schemas/payout-attempt.schema';
import { Receipt, ReceiptSchema } from './schemas/receipt.schema';

/** Leaf module: Bookings / TechnicianPlatform / Settlements / Erp may import it, never the reverse. */
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Receipt.name, schema: ReceiptSchema },
      { name: CashHandover.name, schema: CashHandoverSchema },
      { name: BankLine.name, schema: BankLineSchema },
      { name: PayoutAttempt.name, schema: PayoutAttemptSchema },
      { name: Booking.name, schema: BookingSchema },
    ]),
  ],
  controllers: [MoneyController],
  providers: [MoneyService],
  exports: [MoneyService, MongooseModule],
})
export class MoneyModule {}
