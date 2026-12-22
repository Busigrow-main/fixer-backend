import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CashHandoverDocument = CashHandover & Document;

export const CASH_HANDOVER_STATUSES = [
  'OPEN',
  'COUNTED',
  'ACCEPTED',
  'DISPUTED',
] as const;

export type CashHandoverStatus = (typeof CASH_HANDOVER_STATUSES)[number];

/**
 * Gate 2 (A6): daily cash handover from a technician to the branch/admin.
 * Expected is summed from unlinked CASH collection receipts for that tech + IST day.
 * Shortage = expected - counted (in paise) and stays visible on daily close.
 */
@Schema({ timestamps: true, collection: 'cash_handovers' })
export class CashHandover {
  @Prop({ type: Types.ObjectId, ref: 'Branch', index: true })
  branchId?: Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: 'Technician',
    required: true,
    index: true,
  })
  technicianId: Types.ObjectId;

  /** IST calendar day YYYY-MM-DD */
  @Prop({ required: true, index: true })
  localDate: string;

  /** Paise, >= 0 */
  @Prop({ required: true, min: 0 })
  expected: number;

  /** Paise, >= 0 once counted */
  @Prop({ min: 0 })
  counted?: number;

  /** expected - counted (paise); positive = cash short, negative = over */
  @Prop({ required: true, default: 0 })
  shortage: number;

  @Prop({ type: [Types.ObjectId], ref: 'Receipt', default: [] })
  receiptIds: Types.ObjectId[];

  @Prop({
    type: String,
    enum: CASH_HANDOVER_STATUSES,
    default: 'OPEN',
    index: true,
  })
  status: CashHandoverStatus;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  countedBy?: Types.ObjectId;

  @Prop()
  countedAt?: Date;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  acceptedBy?: Types.ObjectId;

  @Prop()
  acceptedAt?: Date;

  @Prop({ trim: true, maxlength: 500 })
  note?: string;
}

export const CashHandoverSchema = SchemaFactory.createForClass(CashHandover);
CashHandoverSchema.index({ technicianId: 1, localDate: 1 }, { unique: true });
CashHandoverSchema.index({ branchId: 1, localDate: 1, status: 1 });
