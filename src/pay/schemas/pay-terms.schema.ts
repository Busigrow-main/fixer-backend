import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PayTermsDocument = PayTerms & Document;

export const PAY_MODES = [
  'PER_JOB',
  'MONTHLY',
  'HOURLY',
  'MONTHLY_PLUS_JOB',
] as const;
export type PayMode = (typeof PAY_MODES)[number];

/**
 * How one technician is paid, from a date. Never edited once approved: a change
 * is a new row. A technician without any is paid per job.
 */
@Schema({ timestamps: true, collection: 'pay_terms' })
export class PayTerms {
  @Prop({
    type: Types.ObjectId,
    ref: 'Technician',
    required: true,
    index: true,
  })
  technicianId: Types.ObjectId;

  @Prop({ type: String, enum: PAY_MODES, required: true })
  mode: PayMode;

  /** Rupees for a full month. MONTHLY and MONTHLY_PLUS_JOB. */
  @Prop({ min: 0 })
  monthlyAmount?: number;

  /** Rupees. HOURLY. */
  @Prop({ min: 0 })
  hourlyRate?: number;

  /** First IST day it applies, YYYY-MM-DD. */
  @Prop({ required: true, index: true })
  effectiveFrom: string;

  @Prop({
    type: String,
    enum: ['DRAFT', 'ACTIVE', 'REJECTED'],
    default: 'DRAFT',
    index: true,
  })
  status: 'DRAFT' | 'ACTIVE' | 'REJECTED';

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  decidedBy?: Types.ObjectId;

  @Prop()
  decidedAt?: Date;
}

export const PayTermsSchema = SchemaFactory.createForClass(PayTerms);
