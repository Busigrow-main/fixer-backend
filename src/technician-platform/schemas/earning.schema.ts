import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type EarningDocument = Earning & Document;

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
    enum: ['LABOUR', 'PARTS', 'BONUS', 'JOINING_FEE_REFUND', 'SELF_PART_FEE'],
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
}

export const EarningSchema = SchemaFactory.createForClass(Earning);
EarningSchema.index(
  { sourceKey: 1 },
  { unique: true, partialFilterExpression: { sourceKey: { $type: 'string' } } },
);
