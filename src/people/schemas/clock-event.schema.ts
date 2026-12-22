import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ClockEventDocument = ClockEvent & Document;

export const CLOCK_EVENT_TYPES = [
  'IN',
  'OUT',
  'BREAK_START',
  'BREAK_END',
  'SITE_ARRIVE',
] as const;
export type ClockEventType = (typeof CLOCK_EVENT_TYPES)[number];

/**
 * Shadow people model (S13): punch / site-arrive events.
 * Idempotent on `eventId`. Offline or admin fallback → review PENDING.
 * Arrival booking status still lives on Booking; this is the people ledger.
 */
@Schema({ timestamps: true, collection: 'people_clock_events' })
export class ClockEvent {
  @Prop({ required: true, unique: true, trim: true, maxlength: 200 })
  eventId: string;

  @Prop({ type: Types.ObjectId, index: true })
  branchId?: Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: 'Technician',
    required: true,
    index: true,
  })
  technicianId: Types.ObjectId;

  @Prop({ type: String, enum: CLOCK_EVENT_TYPES, required: true, index: true })
  type: ClockEventType;

  @Prop({ type: Types.ObjectId, ref: 'Booking', index: true })
  bookingId?: Types.ObjectId;

  /** Device clock when the event was captured. */
  @Prop({ required: true })
  capturedAt: Date;

  /** Server receive time. */
  @Prop({ default: () => new Date() })
  receivedAt: Date;

  @Prop({ type: { lat: Number, lng: Number }, _id: false })
  gps?: { lat: number; lng: number };

  /** Admin entries only: who typed it in and why. */
  @Prop({ type: Types.ObjectId, ref: 'User' })
  recordedBy?: Types.ObjectId;

  @Prop({ trim: true, maxlength: 500 })
  reason?: string;

  @Prop({ type: String, enum: ['APP', 'ADMIN_FALLBACK'], default: 'APP' })
  source: 'APP' | 'ADMIN_FALLBACK';

  @Prop({
    type: String,
    enum: ['NONE', 'PENDING', 'APPROVED', 'REJECTED'],
    default: 'NONE',
    index: true,
  })
  review: 'NONE' | 'PENDING' | 'APPROVED' | 'REJECTED';

  @Prop({ type: Types.ObjectId, ref: 'User' })
  reviewedBy?: Types.ObjectId;

  @Prop({ trim: true, maxlength: 500 })
  reviewNote?: string;
}

export const ClockEventSchema = SchemaFactory.createForClass(ClockEvent);
ClockEventSchema.index({ technicianId: 1, capturedAt: -1 });
ClockEventSchema.index({ bookingId: 1, type: 1 });
