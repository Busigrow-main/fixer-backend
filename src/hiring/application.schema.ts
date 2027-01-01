import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import type { Answers, FormSettings } from './hiring.form';

export const STAGES = [
  'NEW',
  'CALLED',
  'SKILL_TEST',
  'DOCUMENTS',
  'SELECTED',
] as const;
export const DOCUMENTS = [
  'ID',
  'PAN',
  'BANK',
  'CERTIFICATES',
  'PHOTO',
  'REFERENCE',
] as const;
export const REJECT_REASONS = [
  'Did not answer calls',
  'Skill test not passed',
  'Lives too far away',
  'Pay did not match',
  'Documents did not match',
  'Applicant changed their mind',
] as const;

/**
 * One technician's application, from the first saved step to the decision.
 * Every step of the form writes its own part, so a person can stop and return.
 */
@Schema({ timestamps: true, collection: 'technician_applications' })
export class TechnicianApplication {
  /**
   * Anonymous capability token the browser keeps, so a person can save, return
   * and send without signing in. Unguessable; whoever has it owns the draft.
   * The unique index is partial (see below) so pre-launch applications, which
   * have no draftId, still coexist in the collection.
   */
  @Prop({ type: String, required: true })
  draftId: string;

  @Prop({
    required: true,
    enum: ['DRAFT', ...STAGES, 'REJECTED'],
    index: true,
  })
  status: string;

  /** Goes up with every save, so what is sent is what was checked. */
  @Prop({ default: 0 })
  revision: number;

  @Prop({ type: Object })
  about?: Answers;
  @Prop({ type: Object })
  address?: Answers;
  @Prop({ type: Object })
  skills?: Answers;
  @Prop({ type: Object })
  experience?: Answers;
  @Prop({ type: Object })
  work?: Answers;

  /** FT-0042. Given when the application is sent. */
  @Prop()
  number?: string;
  @Prop()
  submittedAt?: Date;

  @Prop()
  skillScore?: number;
  @Prop({ type: [String], default: [] })
  documents: string[];
  @Prop()
  rejectReason?: string;
  @Prop({ type: Types.ObjectId })
  technicianId?: Types.ObjectId;

  /** Append-only. */
  @Prop({
    type: [{ _id: false, at: Date, by: String, text: String, note: Boolean }],
    default: [],
  })
  history: { at: Date; by: string; text: string; note?: boolean }[];
}
export type ApplicationDocument = HydratedDocument<TechnicianApplication>;
export const TechnicianApplicationSchema = SchemaFactory.createForClass(
  TechnicianApplication,
);
TechnicianApplicationSchema.index({ submittedAt: -1 });
// Unique per token, but only over real (string) draft ids, so applications
// made before the anonymous form — which have no draftId — are left alone.
TechnicianApplicationSchema.index(
  { draftId: 1 },
  { unique: true, partialFilterExpression: { draftId: { $type: 'string' } } },
);

/** A single document. Until an admin saves it, the defaults apply. */
@Schema({ collection: 'hiring_settings' })
export class HiringSettings implements Partial<FormSettings> {
  @Prop({ type: String })
  _id: string;
  @Prop()
  open?: boolean;
  @Prop({ type: Object })
  questions?: FormSettings['questions'];
  @Prop({ type: [String], default: undefined })
  appliances?: string[];
  @Prop({ type: [String], default: undefined })
  brands?: string[];
  @Prop()
  lastNumber?: number;
}
export type HiringSettingsDocument = HydratedDocument<HiringSettings>;
export const HiringSettingsSchema =
  SchemaFactory.createForClass(HiringSettings);
