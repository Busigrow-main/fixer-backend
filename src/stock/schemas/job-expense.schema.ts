import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type JobExpenseDocument = JobExpense & Document;

/** A cost of one job that is not a part or technician pay. Counts once approved. */
@Schema({ timestamps: true, collection: 'job_expenses' })
export class JobExpense {
  @Prop({ required: true, unique: true })
  key: string;

  @Prop({ type: Types.ObjectId, ref: 'Booking', required: true, index: true })
  bookingId: Types.ObjectId;

  @Prop({ type: String, enum: ['TRAVEL', 'REVISIT', 'OTHER'], required: true })
  kind: 'TRAVEL' | 'REVISIT' | 'OTHER';

  @Prop({ required: true, min: 1 })
  amountPaise: number;

  @Prop({ required: true, trim: true, maxlength: 500 })
  reason: string;

  @Prop({
    type: String,
    enum: ['PROPOSED', 'APPROVED', 'REJECTED'],
    default: 'PROPOSED',
    index: true,
  })
  status: 'PROPOSED' | 'APPROVED' | 'REJECTED';

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  decidedBy?: Types.ObjectId;

  @Prop()
  decidedAt?: Date;
}
export const JobExpenseSchema = SchemaFactory.createForClass(JobExpense);
