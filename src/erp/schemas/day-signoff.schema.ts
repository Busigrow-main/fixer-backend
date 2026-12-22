import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type DaySignoffDocument = DaySignoff & Document;

/** The close report as it stood when someone signed it. Never edited. */
@Schema({ timestamps: true, collection: 'day_signoffs' })
export class DaySignoff {
  @Prop({ required: true })
  localDate: string;

  /** Sorted branch ids, or ALL for the whole company. */
  @Prop({ required: true })
  scope: string;

  @Prop({ type: Object, required: true })
  report: Record<string, unknown>;

  @Prop({ required: true })
  openItems: number;

  @Prop({ trim: true, maxlength: 1000 })
  note?: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  signedBy: Types.ObjectId;

  @Prop({ required: true })
  signedAt: Date;
}
export const DaySignoffSchema = SchemaFactory.createForClass(DaySignoff);
DaySignoffSchema.index({ localDate: 1, scope: 1 }, { unique: true });
