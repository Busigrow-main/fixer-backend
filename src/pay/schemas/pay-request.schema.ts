import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PayRequestDocument = PayRequest & Document;

/**
 * A pay dispute or adjustment. Approving one adds a new ADJUSTMENT earning; the
 * original earning is never edited. An OPEN request holds the earning it names
 * out of settlements.
 */
@Schema({ timestamps: true, collection: 'pay_requests' })
export class PayRequest {
  /** Same key on a retry returns the first request. */
  @Prop({ required: true, unique: true, trim: true, maxlength: 200 })
  key: string;

  @Prop({
    type: Types.ObjectId,
    ref: 'Technician',
    required: true,
    index: true,
  })
  technicianId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Earning', index: true })
  earningId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Booking' })
  bookingId?: Types.ObjectId;

  /** Monthly or hourly pay for this month (YYYY-MM); unset on corrections. */
  @Prop({ index: true })
  forMonth?: string;

  /** Rupees, signed. Unset while a dispute has no agreed amount. */
  @Prop()
  amount?: number;

  @Prop({ required: true, trim: true, maxlength: 1000 })
  reason: string;

  @Prop({ type: String, enum: ['ADMIN', 'TECHNICIAN'], required: true })
  raisedByRole: 'ADMIN' | 'TECHNICIAN';

  /** User id for an admin, technician id for a technician. */
  @Prop({ type: Types.ObjectId, required: true })
  raisedBy: Types.ObjectId;

  /** Who set the amount; they cannot approve it. */
  @Prop({ type: Types.ObjectId, ref: 'User' })
  proposedBy?: Types.ObjectId;

  @Prop({
    type: String,
    enum: ['OPEN', 'APPROVED', 'REJECTED'],
    default: 'OPEN',
    index: true,
  })
  status: 'OPEN' | 'APPROVED' | 'REJECTED';

  @Prop({ type: Types.ObjectId, ref: 'User' })
  decidedBy?: Types.ObjectId;

  @Prop()
  decidedAt?: Date;

  @Prop({ trim: true, maxlength: 1000 })
  decisionNote?: string;

  @Prop({ type: Types.ObjectId, ref: 'Earning' })
  adjustmentEarningId?: Types.ObjectId;
}

export const PayRequestSchema = SchemaFactory.createForClass(PayRequest);
