import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ReceiptDocument = Receipt & Document;

export const RECEIPT_METHODS = ['CASH', 'UPI', 'CARD', 'PROVIDER'] as const;

/**
 * One row per confirmed collection or refund. The money fields are never edited
 * (corrections are new rows); only the refund total, handover and bank links are set later.
 */
@Schema({ timestamps: true })
export class Receipt {
  @Prop({ type: Types.ObjectId, ref: 'Booking', required: true, index: true })
  bookingId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Branch' })
  branchId?: Types.ObjectId;

  @Prop({ required: true, enum: RECEIPT_METHODS })
  method: string;

  /** Paise, always > 0, also for refunds. */
  @Prop({ required: true, min: 1 })
  amount: number;

  @Prop({
    required: true,
    enum: ['COLLECTION', 'REFUND'],
    default: 'COLLECTION',
  })
  kind: string;

  /** UPI / card / bank reference typed by the person who confirmed it. */
  @Prop({ trim: true, maxlength: 200 })
  reference?: string;

  /** Why the money was given back. Refunds only. */
  @Prop({ trim: true, maxlength: 500 })
  reason?: string;

  /** On a booking's first collection: total refunded so far, in paise. */
  @Prop()
  refundedTotal?: number;

  @Prop({ type: Types.ObjectId, ref: 'CashHandover', index: true })
  handoverId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'BankLine' })
  bankLineId?: Types.ObjectId;

  /**
   * `${bookingId}:COLLECTION` for the first payment, `:COLLECTION:2` and up for the
   * rest of a split bill, `${bookingId}:REFUND:<key>` for refunds. A retry adds nothing.
   */
  @Prop({ required: true })
  idempotencyKey: string;

  @Prop({
    required: true,
    enum: ['PENDING', 'CLEARED', 'FAILED'],
    default: 'PENDING',
  })
  clearing: string;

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
