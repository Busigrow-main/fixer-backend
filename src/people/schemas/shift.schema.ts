import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ShiftDocument = Shift & Document;

@Schema({ _id: false })
export class ShiftBreak {
  @Prop({ required: true })
  start: Date;

  @Prop({ required: true })
  end: Date;
}
export const ShiftBreakSchema = SchemaFactory.createForClass(ShiftBreak);

/**
 * The published plan for one technician day: working hours with breaks, or leave.
 * Slots outside it warn the dispatcher. Never used for pay.
 */
@Schema({ timestamps: true, collection: 'people_shifts' })
export class Shift {
  @Prop({ type: Types.ObjectId, index: true })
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

  @Prop({ required: true })
  start: Date;

  @Prop({ required: true })
  end: Date;

  @Prop({ type: [ShiftBreakSchema], default: [] })
  breaks: ShiftBreak[];

  @Prop({ type: String, enum: ['WORK', 'LEAVE'], default: 'WORK' })
  kind: 'WORK' | 'LEAVE';

  @Prop()
  publishedAt?: Date;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  publishedBy?: Types.ObjectId;
}

export const ShiftSchema = SchemaFactory.createForClass(Shift);
// Named, because production already has a plain index on the same two fields.
ShiftSchema.index(
  { technicianId: 1, localDate: 1 },
  { unique: true, name: 'one_shift_per_day' },
);
ShiftSchema.index({ branchId: 1, localDate: 1 });
