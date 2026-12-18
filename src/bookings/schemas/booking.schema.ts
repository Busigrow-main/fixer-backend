import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { Document, Types } from 'mongoose';

@Schema({ _id: false })
export class ProductDetails {
  @Prop({ default: '' })
  brand: string;

  @Prop({ default: '' })
  modelNumber: string;

  @Prop({ default: '' })
  serialNumber: string;
}

export const ProductDetailsSchema =
  SchemaFactory.createForClass(ProductDetails);

@Schema({ _id: false })
export class JobDetails {
  @Prop({ default: '' })
  diagnosis: string;

  @Prop({ default: '' })
  workDone: string;

  @Prop({ default: '' })
  recommendations: string;

  @Prop({ default: '60 Days' })
  warrantyPeriod: string;

  // New Job Sheet Fields
  @Prop({ default: '' })
  asset: string;

  @Prop({ default: '' })
  warrantyCode: string;

  @Prop({ default: '' })
  warrantyDesc: string;

  @Prop({ default: '' })
  assetSaleDate: string;

  @Prop({ default: '' })
  assetExpiryDate: string;

  @Prop({ default: '' })
  contractCode: string;

  @Prop({ default: '' })
  contractDesc: string;

  @Prop({ default: '' })
  contractStartDate: string;

  @Prop({ default: '' })
  contractExpiryDate: string;

  @Prop({ default: '' })
  visitCategory: string;

  @Prop({ default: '' })
  invoiceNumber: string;
}

export const JobDetailsSchema = SchemaFactory.createForClass(JobDetails);

@Schema({ _id: false })
export class PartsWaitEvent {
  @Prop({
    type: String,
    enum: ['WAIT_STARTED', 'PARTS_AVAILABLE'],
    required: true,
  })
  event: 'WAIT_STARTED' | 'PARTS_AVAILABLE';

  @Prop({ required: true })
  at: Date;
}

export const PartsWaitEventSchema =
  SchemaFactory.createForClass(PartsWaitEvent);

@Schema({ _id: false })
export class AdditionalCharge {
  @Prop({ required: true })
  label: string;

  @Prop({ required: true, default: 0 })
  amount: number;

  /** Optional verified tax rate and SAC; the generator does not infer missing values. */
  @Prop({ min: 0, max: 100 })
  taxPercent?: number;

  @Prop({ trim: true })
  sacCode?: string;
}

export const AdditionalChargeSchema =
  SchemaFactory.createForClass(AdditionalCharge);

@Schema({ _id: false })
export class InvoiceLineSnapshot {
  @Prop({ required: true })
  description: string;

  @Prop({ required: true, min: 0 })
  quantity: number;

  @Prop({ required: true, min: 0 })
  unitPrice: number;

  @Prop({ required: true, min: 0 })
  grossAmount: number;

  @Prop({ min: 0 })
  amount?: number;

  @Prop({ min: 0 })
  grossAmountBeforeDiscount?: number;

  @Prop({ min: 0 })
  discountAmount?: number;

  @Prop({ min: 0 })
  taxableAmount?: number;

  @Prop({ min: 0 })
  taxPercent?: number;

  @Prop({ min: 0 })
  taxAmount?: number;

  @Prop({ min: 0 })
  cgstAmount?: number;

  @Prop({ min: 0 })
  sgstAmount?: number;

  @Prop({ min: 0 })
  igstAmount?: number;

  @Prop({ trim: true })
  classificationCode?: string;

  @Prop({ type: String, enum: ['HSN', 'SAC'] })
  classificationType?: 'HSN' | 'SAC';

  @Prop({ type: String, enum: ['INTRA', 'INTER'] })
  supplyType?: 'INTRA' | 'INTER';

  @Prop({ type: String, enum: ['INCLUSIVE', 'EXCLUSIVE'] })
  priceMode?: 'INCLUSIVE' | 'EXCLUSIVE';

  @Prop()
  taxConfigurationComplete?: boolean;

  /** HSN/SAC present on this line; tracked separately from monetary completeness. */
  @Prop()
  hsnConfigured?: boolean;

  @Prop({ default: false })
  warrantyCovered: boolean;
}

export const InvoiceLineSnapshotSchema =
  SchemaFactory.createForClass(InvoiceLineSnapshot);

@Schema({ _id: false })
export class InvoiceData {
  @Prop()
  url: string;

  @Prop({ default: 0 })
  serviceTotal: number;

  @Prop({ default: 0 })
  partsTotal: number;

  @Prop({
    type: [AdditionalChargeSchema],
    default: [],
  })
  additionalCharges: AdditionalCharge[];

  @Prop({
    type: [
      {
        partName: String,
        quantity: Number,
        cost: Number,
        isThirdParty: Boolean,
        warrantyCovered: Boolean,
        warrantyMonths: Number,
        serialNumber: String,
        gstRatePercent: Number,
        hsnCode: String,
      },
    ],
    default: [],
  })
  spareParts: {
    partName: string;
    quantity: number;
    cost: number;
    isThirdParty: boolean;
    gstRatePercent?: number;
    hsnCode?: string;
  }[];

  @Prop({ type: [InvoiceLineSnapshotSchema], default: [] })
  lineItems?: InvoiceLineSnapshot[];

  @Prop({ default: 0 })
  totalAmount: number;

  /** Sum of taxable values for configured inclusive invoice lines. */
  @Prop({ default: 0 })
  taxableValue: number;

  /** Set only when all configured invoice lines use the same rate. */
  @Prop({ min: 0, max: 100 })
  taxPercent?: number;

  @Prop({ default: 0 })
  taxAmount: number;

  @Prop({ default: 0 })
  cgstAmount: number;

  @Prop({ default: 0 })
  sgstAmount: number;

  @Prop({ default: 0 })
  igstAmount: number;

  @Prop({ type: String, enum: ['INCLUSIVE', 'EXCLUSIVE'] })
  priceMode?: 'INCLUSIVE' | 'EXCLUSIVE';

  @Prop({ type: String, enum: ['INTRA', 'INTER'] })
  supplyType?: 'INTRA' | 'INTER';

  @Prop({ trim: true })
  placeOfSupply?: string;

  /** Configured SAC snapshot for the primary repair service line. */
  @Prop()
  sacCode?: string;

  @Prop()
  taxConfigurationComplete?: boolean;

  @Prop({ type: [String], default: [] })
  taxConfigurationIssues?: string[];

  /** Internal-only HSN/SAC gaps; never blocks monetary GST extraction. */
  @Prop({ type: [String], default: [] })
  classificationIssues?: string[];

  @Prop({ min: 0, default: 0 })
  discountAmount?: number;

  @Prop({ min: 1 })
  calculationVersion?: number;

  /** Sequential FY invoice number snapshot (FX/26-27/000123); mirrors jobDetails.invoiceNumber. */
  @Prop({ trim: true })
  invoiceNumber?: string;

  /** Renderer/template version that produced this snapshot. */
  @Prop({ trim: true })
  templateVersion?: string;

  @Prop({ type: Date })
  finalizedAt?: Date;

  @Prop()
  generatedAt: Date;

  @Prop({ default: false })
  manualOverride: boolean;

  @Prop({ default: 0 })
  technicianNet: number;

  @Prop({ default: 0 })
  fixxerNet: number;
}

export const InvoiceDataSchema = SchemaFactory.createForClass(InvoiceData);

@Schema({ _id: false })
export class GpsLocation {
  @Prop({ required: true })
  lat: number;

  @Prop({ required: true })
  lng: number;

  @Prop({ required: true })
  capturedAt: Date;
}

export const GpsLocationSchema = SchemaFactory.createForClass(GpsLocation);

@Schema({ _id: false })
export class JobCompletionData {
  @Prop({ default: 0 })
  labourCharge: number;

  @Prop({ default: 0 })
  partsCharge: number;

  @Prop({ default: '' })
  remarks: string;

  @Prop({ type: [String], default: [] })
  images: string[];
}

export const JobCompletionDataSchema =
  SchemaFactory.createForClass(JobCompletionData);

@Schema({ _id: false })
export class AddressData {
  @Prop({ required: true })
  zip: string;

  @Prop({ required: true })
  text: string;
}

export const AddressDataSchema = SchemaFactory.createForClass(AddressData);

export const QUALITY_REVIEW_STATUSES = [
  'PENDING',
  'APPROVED',
  'NEEDS_FOLLOW_UP',
] as const;

export const OPS_PENDING_REASONS = [
  'UNASSIGNED',
  'ACCEPTED_NOT_STARTED',
  'PARTS_WAIT',
  'OVERDUE_VISIT',
  'OVERDUE_REVIEW',
] as const;

export const BOOKING_CHANGE_ACTOR_ROLES = [
  'ADMIN',
  'TECHNICIAN',
  'SYSTEM',
  'CUSTOMER',
] as const;

@Schema({ _id: false })
export class BookingChangeHistoryEntry {
  @Prop({ required: true })
  at: Date;

  @Prop({
    type: String,
    enum: BOOKING_CHANGE_ACTOR_ROLES,
    required: true,
  })
  actorRole: (typeof BOOKING_CHANGE_ACTOR_ROLES)[number];

  @Prop({ type: Types.ObjectId, ref: 'User' })
  actorId?: Types.ObjectId;

  @Prop({ required: true, trim: true })
  field: string;

  @Prop({ type: Object, default: null })
  previous: Record<string, unknown> | string | number | boolean | null;

  @Prop({ type: Object, default: null })
  next: Record<string, unknown> | string | number | boolean | null;

  @Prop({ trim: true, maxlength: 2000 })
  reason?: string;
}

export const BookingChangeHistoryEntrySchema = SchemaFactory.createForClass(
  BookingChangeHistoryEntry,
);

@Schema({ _id: false })
export class QualityReviewHistoryEntry {
  @Prop({
    type: String,
    enum: QUALITY_REVIEW_STATUSES,
    required: true,
  })
  status: (typeof QUALITY_REVIEW_STATUSES)[number];

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  by: Types.ObjectId;

  @Prop({ required: true })
  at: Date;

  @Prop({ trim: true, maxlength: 2000 })
  remarks?: string;
}

export const QualityReviewHistoryEntrySchema = SchemaFactory.createForClass(
  QualityReviewHistoryEntry,
);

export type BookingDocument = Booking & Document;

@Schema({ timestamps: true })
export class Booking {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Technician' })
  technicianId?: Types.ObjectId;

  /** Branch this booking belongs to (Gate 0 branch scope). */
  @Prop({ type: Types.ObjectId, index: true })
  branchId?: Types.ObjectId;

  @Prop({
    type: String,
    enum: ['PENDING_ACCEPTANCE', 'ACCEPTED', 'DECLINED'],
  })
  assignmentStatus?: string;

  @Prop()
  assignedAt?: Date;

  /** First assignment timestamp; kept separate from mutable reassignment time. */
  @Prop()
  firstAssignedAt?: Date;

  @Prop({ type: Types.ObjectId, ref: 'Technician' })
  firstAssignedTechnicianId?: Types.ObjectId;

  @Prop()
  acceptedAt?: Date;

  @Prop()
  declinedAt?: Date;

  @Prop()
  declineReason?: string;

  /**
   * Admin-planned time slot (Fixxer staff technicians). Pre-arrival: the booking stays
   * ASSIGNED; EN_ROUTE / IN_PROGRESS still mean the technician is on site / on the way.
   */
  @Prop()
  scheduledStart?: Date;

  @Prop()
  scheduledEnd?: Date;

  /** Originally scheduled time window, preserved when slots change (Gate 0 S9). */
  @Prop({ type: [Date] })
  originalWindow?: Date[];

  @Prop({ type: Types.ObjectId, ref: 'Service', required: true })
  serviceId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, required: true })
  subCategoryId: Types.ObjectId;

  @Prop({ required: true })
  contactPhone: string;

  @Prop({
    type: AddressDataSchema,
    required: true,
  })
  addressData: AddressData;

  @Prop()
  description: string;

  @Prop({
    type: String,
    enum: [
      'PENDING',
      'CONFIRMED',
      'ASSIGNED',
      'EN_ROUTE',
      'IN_PROGRESS',
      'COMPLETED',
      'PAYMENT_COLLECTED',
      'RESCHEDULED',
      'CANCELLED',
    ],
    default: 'PENDING',
  })
  status: string;

  // Cancellation details
  @Prop()
  cancellationReason?: string;

  @Prop()
  cancelledAt?: Date;

  @Prop({
    type: String,
    enum: ['CUSTOMER', 'ADMIN'],
  })
  cancelledBy?: 'CUSTOMER' | 'ADMIN';

  @Prop()
  confirmationEmailSentAt?: Date;

  @Prop()
  closeEmailSentAt?: Date;

  /** AES-256-GCM payload. The 6-digit FIXXER CODE is never stored in plaintext. */
  @Prop()
  fixxerCodeCiphertext?: string;

  @Prop()
  fixxerCodeIv?: string;

  @Prop()
  fixxerCodeAuthTag?: string;

  @Prop()
  fixxerCodeIssuedAt?: Date;

  @Prop()
  fixxerCodeVerifiedAt?: Date;

  @Prop()
  assignmentEmailSentAt?: Date;

  @Prop({
    type: String,
    enum: ['REPAIR', 'INSTALLATION', 'MAINTENANCE', 'WARRANTY_CHECK'],
    default: 'REPAIR',
  })
  serviceType: string;

  @Prop({
    type: String,
    enum: ['UNPAID', 'PAID_CASH', 'PAID_ONLINE', 'WARRANTY_SERVICE'],
    default: 'UNPAID',
  })
  paymentStatus: string;

  @Prop({ type: ProductDetailsSchema, default: {} })
  productDetails: ProductDetails;

  @Prop({ type: JobDetailsSchema, default: {} })
  jobDetails: JobDetails;

  @Prop({ type: InvoiceDataSchema, default: {} })
  invoiceData: InvoiceData;

  @Prop({ type: [String], default: [] })
  adminNotes: string[];

  @Prop({
    type: [{ type: Types.ObjectId, ref: 'Visit' }],
    default: [],
  })
  visits: Types.ObjectId[];

  @Prop({ type: Types.ObjectId, ref: 'Feedback' })
  feedbackId?: Types.ObjectId;

  @Prop()
  warrantyExpiry?: Date;

  @Prop({ type: Types.ObjectId, ref: 'Booking' })
  parentId?: Types.ObjectId;

  @Prop({
    type: [{ type: Types.ObjectId, ref: 'Booking' }],
    default: [],
  })
  claimBookingIds: Types.ObjectId[];

  /** Supervisor-created corrective jobs; separate from one-shot warranty claims. */
  @Prop({
    type: [{ type: Types.ObjectId, ref: 'Booking' }],
    default: [],
  })
  correctiveBookingIds: Types.ObjectId[];

  @Prop({
    type: String,
    enum: QUALITY_REVIEW_STATUSES,
    index: true,
  })
  reviewStatus?: (typeof QUALITY_REVIEW_STATUSES)[number];

  @Prop({ type: Types.ObjectId, ref: 'User' })
  reviewedBy?: Types.ObjectId;

  @Prop()
  reviewedAt?: Date;

  @Prop({ trim: true, maxlength: 2000 })
  reviewRemarks?: string;

  @Prop({ type: [QualityReviewHistoryEntrySchema], default: [] })
  reviewHistory: QualityReviewHistoryEntry[];

  /** Append-only audit trail for critical booking changes. Never edit in place. */
  @Prop({ type: [BookingChangeHistoryEntrySchema], default: [] })
  changeHistory: BookingChangeHistoryEntry[];

  @Prop({ default: false })
  isBilled: boolean;

  @Prop({ default: 0 })
  estimatedAmount: number;

  /** Customer-requested visit day (ISO date string YYYY-MM-DD). */
  @Prop()
  preferredVisitDate?: string;

  /** Customer-requested window: MORNING | AFTERNOON | EVENING */
  @Prop({
    type: String,
    enum: ['MORNING', 'AFTERNOON', 'EVENING'],
  })
  preferredVisitSlot?: string;

  /** Ops/tech-set expected arrival; surfaced to customers when present. */
  @Prop()
  expectedArrivalAt?: Date;

  @Prop({ default: true })
  otpRequired: boolean;

  @Prop({ type: GpsLocationSchema })
  arrivalGps?: GpsLocation;

  /** Legacy "on the way" stamp (set with EN_ROUTE). Real arrival is arrivedAt. */
  @Prop()
  arrivalAt?: Date;

  /** When the technician actually reached the site. First stamp wins; admin corrections go to changeHistory. */
  @Prop()
  arrivedAt?: Date;

  @Prop()
  completionOtpHash?: string;

  @Prop()
  completionOtpExpiresAt?: Date;

  @Prop({ default: false })
  completionOtpVerified: boolean;

  @Prop()
  completionOtpVerifiedAt?: Date;

  @Prop()
  customerSignatureUrl?: string;

  @Prop({ type: JobCompletionDataSchema, default: {} })
  completionData: JobCompletionData;

  @Prop({ default: false })
  jobClosed: boolean;

  @Prop()
  jobClosedAt?: Date;

  @Prop({ type: Types.ObjectId, ref: 'Technician' })
  jobClosedByTechnicianId?: Types.ObjectId;

  @Prop()
  paidAt?: Date;

  @Prop({
    type: String,
    enum: ['CASH', 'UPI', 'CARD'],
  })
  jobPaymentMethod?: string;

  /** Marketplace dispatch: OPEN until a tech claims, expires to NEEDS_ADMIN after 10m. */
  @Prop({
    type: String,
    enum: ['OPEN', 'CLAIMED', 'EXPIRED', 'NEEDS_ADMIN', 'ADMIN_ASSIGNED'],
    default: 'OPEN',
    index: true,
  })
  dispatchStatus: string;

  @Prop()
  dispatchedAt?: Date;

  @Prop()
  dispatchExpiresAt?: Date;

  /** Set when unclaimed job is escalated to admin after TTL. */
  @Prop()
  adminEscalatedAt?: Date;

  @Prop({
    type: [{ type: Types.ObjectId, ref: 'Technician' }],
    default: [],
  })
  notifiedTechnicianIds: Types.ObjectId[];

  @Prop()
  sheetLockedAt?: Date;

  @Prop({ type: String, enum: ['ADMIN', 'SYSTEM'] })
  sheetLockedBy?: string;

  /** Monotonic counter bumped on every technician/admin job-sheet save. */
  @Prop({ default: 0 })
  jobSheetRevision: number;

  /** Optimistic-locking revision bumped on claim/assign/job-sheet writes. */
  @Prop({ default: 0 })
  rev: number;

  @Prop()
  jobSheetUpdatedAt?: Date;

  @Prop({
    type: String,
    enum: ['TECHNICIAN', 'ADMIN'],
  })
  jobSheetUpdatedBy?: string;

  /** Ops pending/overdue queue — reason may change without resetting age. */
  @Prop({ type: String, enum: OPS_PENDING_REASONS, index: true })
  opsPendingReason?: (typeof OPS_PENDING_REASONS)[number];

  @Prop({ trim: true, maxlength: 500 })
  opsNextAction?: string;

  @Prop({ type: Types.ObjectId, ref: 'User', index: true })
  opsOwnerId?: Types.ObjectId;

  @Prop()
  opsDueAt?: Date;

  /** Set once when the job first enters the ops queue; never reset on reason change. */
  @Prop()
  opsFirstPendingAt?: Date;

  /** Manual / system parts-wait flag (shop part orders are not booking-linked). */
  @Prop({ default: false })
  opsPartsWait?: boolean;

  /** Explicit parts-wait start/available events. Older flag-only records are not backfilled. */
  @Prop({ type: [PartsWaitEventSchema], default: [] })
  partsWaitEvents: PartsWaitEvent[];

  /** Deduped overdue alert: last reason notified + when. */
  @Prop()
  opsAlertReason?: string;

  @Prop()
  opsAlertSentAt?: Date;
}

export const BookingSchema = SchemaFactory.createForClass(Booking);

BookingSchema.index({ technicianId: 1, scheduledStart: 1 });

BookingSchema.index({
  dispatchStatus: 1,
  'addressData.zip': 1,
  serviceId: 1,
});

/**
 * Optimistic-lock filter for `rev`. Bookings saved before `rev` existed have no
 * field in Mongo but read back as 0, so 0 must also match a missing field.
 */
export function revMatch(rev?: number | null) {
  return Number(rev) > 0 ? { rev: Number(rev) } : { rev: { $in: [0, null] } };
}
