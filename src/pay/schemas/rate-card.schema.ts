import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type RateCardDocument = RateCard & Document;

/**
 * What technicians are paid per job, from a date. Never edited once approved: a
 * change is a new version. With no approved card the original rule applies.
 */
@Schema({ timestamps: true, collection: 'pay_rate_cards' })
export class RateCard {
  @Prop({ required: true, unique: true })
  version: number;

  @Prop({
    type: String,
    enum: ['ALL', 'PARTNER', 'FIXXER_STAFF'],
    required: true,
  })
  appliesTo: 'ALL' | 'PARTNER' | 'FIXXER_STAFF';

  /** Share of labour before GST. */
  @Prop({ required: true, min: 0, max: 100 })
  labourPercent: number;

  /** Share of Fixxer stock parts sold. */
  @Prop({ required: true, min: 0, max: 100 })
  partsPercent: number;

  @Prop({ required: true, index: true })
  effectiveFrom: Date;

  @Prop({
    type: String,
    enum: ['DRAFT', 'ACTIVE', 'REJECTED'],
    default: 'DRAFT',
    index: true,
  })
  status: 'DRAFT' | 'ACTIVE' | 'REJECTED';

  @Prop({ trim: true, maxlength: 500 })
  note?: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  decidedBy?: Types.ObjectId;

  @Prop()
  decidedAt?: Date;
}

export const RateCardSchema = SchemaFactory.createForClass(RateCard);
