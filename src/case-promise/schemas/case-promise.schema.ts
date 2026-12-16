import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CasePromiseDocument = CasePromise & Document;

export const CASE_PROMISE_TYPES = [
  'CUSTOMER_UPDATE',
  'STOCK_CORRECTION',
  'TIMESHEET',
  'PART_REQUEST',
  'SLOT_CHANGE',
] as const;
export type CasePromiseType = (typeof CASE_PROMISE_TYPES)[number];

export const CASE_PROMISE_STATUSES = [
  'PENDING',
  'APPROVED',
  'RESOLVED',
  'QUARANTINED',
  'RETURNED',
] as const;
export type CasePromiseStatus = (typeof CASE_PROMISE_STATUSES)[number];

@Schema({ timestamps: true })
export class CasePromise {
  @Prop({
    type: String,
    enum: CASE_PROMISE_TYPES,
    required: true,
    index: true,
  })
  type: CasePromiseType;

  @Prop({
    type: String,
    enum: CASE_PROMISE_STATUSES,
    default: 'PENDING',
    required: true,
    index: true,
  })
  status: CasePromiseStatus;

  @Prop({ type: Types.ObjectId, ref: 'Booking', required: true, index: true })
  bookingId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  ownerId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  createdBy?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  resolvedBy?: Types.ObjectId;

  @Prop()
  resolvedAt?: Date;

  @Prop({ type: Types.ObjectId, index: true })
  branchId?: Types.ObjectId;

  @Prop({ trim: true, maxlength: 2000 })
  description?: string;

  @Prop({ trim: true, maxlength: 2000 })
  resolution?: string;
}

export const CasePromiseSchema =
  SchemaFactory.createForClass(CasePromise);
