import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type EarningDocument = Earning & Document;

/** The pay rule that produced a line. */
@Schema({ _id: false })
export class RateRef {
  @Prop({
    type: String,
    enum: ['LEGACY_V1', 'RATE_CARD', 'PAY_TERMS'],
    required: true,
  })
  kind: 'LEGACY_V1' | 'RATE_CARD' | 'PAY_TERMS';

  @Prop({ type: Types.ObjectId })
  id?: Types.ObjectId;

  @Prop()
  version?: number;
}
export const RateRefSchema = SchemaFactory.createForClass(RateRef);

@Schema({ timestamps: true })
export class Earning {
  @Prop({
    type: Types.ObjectId,
    ref: 'Technician',
    required: true,
    index: true,
  })
  technicianId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Booking' })
  bookingId?: Types.ObjectId;

  @Prop({ required: true })
  amount: number;

  @Prop({
    required: true,
    enum: [
      'LABOUR',
      'PARTS',
      'BONUS',
      'JOINING_FEE_REFUND',
      'SELF_PART_FEE',
      'ADJUSTMENT',
      'SALARY',
    ],
  })
  type: string;

  @Prop({ required: true, enum: ['CASH', 'UPI', 'CARD', 'ONLINE'] })
  paymentMethod: string;

  @Prop()
  description?: string;

  @Prop({ required: true })
  earnedAt: Date;

  /**
   * One ledger line per source: `${bookingId}:${type}:${line}`, e.g.
   * "bk1:LABOUR:svc" or "bk1:SELF_PART_FEE:<usageId>". Unique, so a retried
   * payment can never pay a line twice. Lines from before 18 Dec 2026 have none.
   */
  @Prop()
  sourceKey?: string;

  @Prop({ type: RateRefSchema })
  rateRef?: RateRef;

  /** On a SALARY line: the month it pays for, YYYY-MM. */
  @Prop()
  forMonth?: string;

  /** On an ADJUSTMENT: the line it corrects. That line is never edited. */
  @Prop({ type: Types.ObjectId, ref: 'Earning' })
  correctsId?: Types.ObjectId;
}

export const EarningSchema = SchemaFactory.createForClass(Earning);
EarningSchema.index(
  { sourceKey: 1 },
  { unique: true, partialFilterExpression: { sourceKey: { $type: 'string' } } },
);
