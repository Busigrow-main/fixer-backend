import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  SparePart,
  SparePartSchema,
} from '../spare-parts/schemas/spare-part.schema';
import { JobExpense, JobExpenseSchema } from './schemas/job-expense.schema';
import {
  PurchaseOrder,
  PurchaseOrderSchema,
} from './schemas/purchase-order.schema';
import {
  StockCount,
  StockCountSchema,
  StockEntry,
  StockEntrySchema,
} from './schemas/stock-entry.schema';
import {
  Supplier,
  SupplierCredit,
  SupplierCreditSchema,
  SupplierSchema,
} from './schemas/supplier.schema';
import { StockController } from './stock.controller';
import { StockService } from './stock.service';

/** Leaf module: suppliers, purchase orders, counts and job costs. */
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: SparePart.name, schema: SparePartSchema },
      { name: Supplier.name, schema: SupplierSchema },
      { name: SupplierCredit.name, schema: SupplierCreditSchema },
      { name: PurchaseOrder.name, schema: PurchaseOrderSchema },
      { name: StockEntry.name, schema: StockEntrySchema },
      { name: StockCount.name, schema: StockCountSchema },
      { name: JobExpense.name, schema: JobExpenseSchema },
    ]),
  ],
  controllers: [StockController],
  providers: [StockService],
  exports: [StockService, MongooseModule],
})
export class StockModule {}
