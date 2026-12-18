import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type AvailabilityDocument = Availability & Document;

@Schema({ _id: false })
export class AvailabilityWindow {
  @Prop({ required: true })
  start: Date;

  @Prop({ required: true })
  end: Date;
}
export const AvailabilityWindowSchema =
  SchemaFactory.createForClass(AvailabilityWindow);

/**
 * Shadow people model (S13): partner-declared free windows for a day.
 * Not used for dispatch pay yet.
 */
@Schema({ timestamps: true, collection: 'people_availability' })
export class Availability {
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

  @Prop({ type: [AvailabilityWindowSchema], default: [] })
  windows: AvailabilityWindow[];

  @Prop({ default: () => new Date() })
  declaredAt: Date;
}

export const AvailabilitySchema = SchemaFactory.createForClass(Availability);
AvailabilitySchema.index({ technicianId: 1, localDate: 1 }, { unique: true });
