import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MoneyService } from './money.service';
import { CashHandoverService } from './cash-handover.service';
import { CashHandoverController } from './cash-handover.controller';
import { Receipt, ReceiptSchema } from './schemas/receipt.schema';
import {
  CashHandover,
  CashHandoverSchema,
} from './schemas/cash-handover.schema';
import { Booking, BookingSchema } from '../bookings/schemas/booking.schema';

/** Leaf module: Bookings / TechnicianPlatform / Settlements may import it, never the reverse. */
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Receipt.name, schema: ReceiptSchema },
      { name: CashHandover.name, schema: CashHandoverSchema },
      { name: Booking.name, schema: BookingSchema },
    ]),
  ],
  controllers: [CashHandoverController],
  providers: [MoneyService, CashHandoverService],
  exports: [MoneyService, CashHandoverService],
})
export class MoneyModule {}
