import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CashHandoverDocument = CashHandover & Document;

/** Cash a technician collected, handed over at the office. All amounts in paise. */
@Schema({ timestamps: true })
export class CashHandover {
  @Prop({ type: Types.ObjectId, ref: 'Branch' })
  branchId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Technician', required: true })
  technicianId: Types.ObjectId;

  /** IST day the handover was opened, YYYY-MM-DD. */
  @Prop({ required: true })
  localDate: string;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Receipt' }], required: true })
  receiptIds: Types.ObjectId[];

  @Prop({ required: true, min: 1 })
  expected: number;

  @Prop({ min: 0 })
  counted?: number;

  /** expected - counted; negative when the technician handed over too much. */
  @Prop()
  shortage?: number;

  @Prop({ enum: ['OPEN', 'COUNTED', 'ACCEPTED'], default: 'OPEN', index: true })
  status: 'OPEN' | 'COUNTED' | 'ACCEPTED';

  @Prop({ type: Types.ObjectId, ref: 'User' })
  countedBy?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  acceptedBy?: Types.ObjectId;

  @Prop()
  acceptedAt?: Date;

  /** Required when the count does not match. */
  @Prop({ trim: true, maxlength: 500 })
  note?: string;
}

export const CashHandoverSchema = SchemaFactory.createForClass(CashHandover);
CashHandoverSchema.index({ technicianId: 1, createdAt: -1 });
