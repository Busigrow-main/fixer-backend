import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { OWNER_ROLES, type StaffRole } from '../../auth/staff-roles';

export type CasePromiseDocument = CasePromise & Document;

export const CASE_PROMISE_TYPES = [
  'CUSTOMER_UPDATE',
  'STOCK_CORRECTION',
  'TIMESHEET',
  'PART_REQUEST',
  'SLOT_CHANGE',
  'CALLBACK',
  'REFUND',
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

export const CONTACT_CHANNELS = ['CALL', 'WHATSAPP', 'SMS', 'EMAIL'] as const;
export const CONTACT_OUTCOMES = [
  'REACHED',
  'NO_ANSWER',
  'WRONG_NUMBER',
] as const;

/** One attempt to reach the customer. Append-only. */
@Schema({ _id: false })
export class ContactAttempt {
  @Prop({ required: true })
  at: Date;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  by: Types.ObjectId;

  @Prop({ type: String, enum: CONTACT_CHANNELS, required: true })
  channel: (typeof CONTACT_CHANNELS)[number];

  @Prop({ type: String, enum: CONTACT_OUTCOMES, required: true })
  outcome: (typeof CONTACT_OUTCOMES)[number];

  @Prop({ trim: true, maxlength: 1000 })
  note?: string;
}
export const ContactAttemptSchema =
  SchemaFactory.createForClass(ContactAttempt);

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

  /** Team that owes this promise. */
  @Prop({ type: String, enum: OWNER_ROLES, default: 'SUPPORT', index: true })
  ownerRole: StaffRole;

  /** When it was promised for. Overdue once this passes while PENDING. */
  @Prop({ index: true })
  dueAt?: Date;

  @Prop({ type: [ContactAttemptSchema], default: [] })
  contacts: ContactAttempt[];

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

export const CasePromiseSchema = SchemaFactory.createForClass(CasePromise);
