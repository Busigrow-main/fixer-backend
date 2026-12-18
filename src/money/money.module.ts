import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MoneyService } from './money.service';
import { Receipt, ReceiptSchema } from './schemas/receipt.schema';

/** Leaf module: Bookings / TechnicianPlatform / Settlements may import it, never the reverse. */
@Module({
  imports: [
    MongooseModule.forFeature([{ name: Receipt.name, schema: ReceiptSchema }]),
  ],
  providers: [MoneyService],
  exports: [MoneyService],
})
export class MoneyModule {}
