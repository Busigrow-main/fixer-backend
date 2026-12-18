import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TimesheetDocument = Timesheet & Document;

@Schema({ _id: false })
export class TimesheetCorrection {
  @Prop({ required: true, default: () => new Date() })
  at: Date;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  by: Types.ObjectId;

  @Prop({ required: true, trim: true, maxlength: 500 })
  reason: string;

  @Prop({ required: true })
  deltaMinutes: number;

  @Prop({ type: Types.ObjectId, ref: 'ClockEvent' })
  clockEventId?: Types.ObjectId;
}
export const TimesheetCorrectionSchema =
  SchemaFactory.createForClass(TimesheetCorrection);

/**
 * Shadow people model (S13): daily worked minutes.
 * Corrections are append-only and worker-visible. LOCKED blocks edits except
 * a linked delta row (Gate 2 pay-run). Not wired to earnings yet.
 */
@Schema({ timestamps: true, collection: 'people_timesheets' })
export class Timesheet {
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

  @Prop({ default: 0 })
  minutesWorked: number;

  @Prop({
    type: String,
    enum: ['DRAFT', 'APPROVED', 'LOCKED'],
    default: 'DRAFT',
    index: true,
  })
  status: 'DRAFT' | 'APPROVED' | 'LOCKED';

  @Prop({ type: [TimesheetCorrectionSchema], default: [] })
  corrections: TimesheetCorrection[];
}

export const TimesheetSchema = SchemaFactory.createForClass(Timesheet);
TimesheetSchema.index({ technicianId: 1, localDate: 1 }, { unique: true });
TimesheetSchema.index({ branchId: 1, localDate: 1, status: 1 });
