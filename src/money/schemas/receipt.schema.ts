import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ReceiptDocument = Receipt & Document;

export const RECEIPT_METHODS = ['CASH', 'UPI', 'CARD', 'PROVIDER'] as const;

/** One row per confirmed customer collection. Never edited; corrections are new rows. */
@Schema({ timestamps: true })
export class Receipt {
  @Prop({ type: Types.ObjectId, ref: 'Booking', required: true, index: true })
  bookingId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Branch' })
  branchId?: Types.ObjectId;

  @Prop({ required: true, enum: RECEIPT_METHODS })
  method: string;

  /** Paise, always > 0. Refunds will be separate rows of their own kind. */
  @Prop({ required: true, min: 1 })
  amount: number;

  @Prop({ required: true, enum: ['COLLECTION'], default: 'COLLECTION' })
  kind: string;

  /**
   * `${bookingId}:COLLECTION`: a retried payment never adds a second receipt.
   * shortcut: one collection per booking (no part-payments); add a sequence when they are needed.
   */
  @Prop({ required: true })
  idempotencyKey: string;

  @Prop({
    required: true,
    enum: ['PENDING', 'CLEARED', 'FAILED'],
    default: 'PENDING',
  })
  clearing: string;

  /** Linked CashHandover for CASH receipts once pulled into a daily handover. */
  @Prop({ type: Types.ObjectId, ref: 'CashHandover', index: true })
  handoverId?: Types.ObjectId;

  /** User id of the admin or technician who confirmed the money. */
  @Prop({ required: true })
  recordedBy: string;

  @Prop({ required: true, enum: ['ADMIN', 'TECHNICIAN'] })
  recordedByRole: string;

  @Prop({ required: true })
  recordedAt: Date;
}

export const ReceiptSchema = SchemaFactory.createForClass(Receipt);
ReceiptSchema.index({ idempotencyKey: 1 }, { unique: true });
