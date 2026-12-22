import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PayoutAttemptDocument = PayoutAttempt & Document;

/**
 * One try at paying a settlement. Rows are never edited except for the bank match.
 * shortcut: manual bank transfers only, so the result is known when recorded; add
 * SENT/UNKNOWN when a payout provider is chosen.
 */
@Schema({ timestamps: true })
export class PayoutAttempt {
  @Prop({ type: Types.ObjectId, ref: 'Settlement', required: true })
  settlementId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Technician', required: true })
  technicianId: Types.ObjectId;

  /** `${settlementId}:${attemptNo}` */
  @Prop({ required: true, unique: true })
  idempotencyKey: string;

  /** Paise. */
  @Prop({ required: true })
  amount: number;

  @Prop({ enum: ['MANUAL_BANK'], default: 'MANUAL_BANK' })
  provider: string;

  @Prop({ enum: ['SUCCESS', 'FAILED'], required: true, index: true })
  status: 'SUCCESS' | 'FAILED';

  @Prop()
  providerRef?: string;

  @Prop()
  failureReason?: string;

  @Prop({ type: Types.ObjectId, ref: 'BankLine' })
  bankLineId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  recordedBy: Types.ObjectId;
}

export const PayoutAttemptSchema = SchemaFactory.createForClass(PayoutAttempt);
PayoutAttemptSchema.index({ settlementId: 1, createdAt: 1 });
