import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type StockEntryDocument = StockEntry & Document;
export type StockCountDocument = StockCount & Document;

export const STOCK_ENTRY_KINDS = [
  'PURCHASE',
  'COUNT',
  'SCRAP',
  'SUPPLIER_RETURN',
  'RESTOCK',
  'REPLACEMENT',
  'CONSUMABLE',
] as const;

/**
 * Stock that moved without a technician part request (those stay in
 * PartInventoryTransaction). Append-only.
 */
@Schema({ timestamps: true, collection: 'stock_entries' })
export class StockEntry {
  /** Same key on a retry moves the stock once. */
  @Prop({ required: true, unique: true })
  key: string;

  @Prop({ type: String, enum: STOCK_ENTRY_KINDS, required: true, index: true })
  kind: (typeof STOCK_ENTRY_KINDS)[number];

  @Prop({ type: Types.ObjectId, ref: 'SparePart', required: true, index: true })
  sparePartId: Types.ObjectId;

  /** Change to saleable stock. */
  @Prop({ required: true })
  stockChange: number;

  /** Change to quarantined stock. */
  @Prop({ default: 0 })
  quarantineChange: number;

  /** Cost of the units moved; unset when no purchase cost is known. */
  @Prop()
  valuePaise?: number;

  @Prop({ type: Types.ObjectId, ref: 'Booking', index: true })
  bookingId?: Types.ObjectId;

  @Prop({ trim: true, maxlength: 500 })
  reason?: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  by: Types.ObjectId;
}
export const StockEntrySchema = SchemaFactory.createForClass(StockEntry);
StockEntrySchema.index({ createdAt: -1 });

/** A physical count. Someone else approves the difference before stock moves. */
@Schema({ timestamps: true, collection: 'stock_counts' })
export class StockCount {
  @Prop({ type: Types.ObjectId, ref: 'SparePart', required: true, index: true })
  sparePartId: Types.ObjectId;

  /** Saleable plus reserved when counted. */
  @Prop({ required: true })
  expected: number;

  @Prop({ required: true, min: 0 })
  counted: number;

  @Prop({ required: true })
  difference: number;

  @Prop({ trim: true, maxlength: 500 })
  reason?: string;

  /** Opening cost of one unit, for a part that had none. */
  @Prop()
  unitCostPaise?: number;

  @Prop({
    type: String,
    enum: ['MATCHED', 'PROPOSED', 'APPROVED', 'REJECTED'],
    required: true,
    index: true,
  })
  status: 'MATCHED' | 'PROPOSED' | 'APPROVED' | 'REJECTED';

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  countedBy: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  decidedBy?: Types.ObjectId;

  @Prop()
  decidedAt?: Date;
}
export const StockCountSchema = SchemaFactory.createForClass(StockCount);
