import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PartOrderDocument = PartOrder & Document;

@Schema()
export class OrderItem {
  @Prop({ type: Types.ObjectId, ref: 'SparePart', required: true })
  partId: Types.ObjectId;

  @Prop({ required: true, default: 1 })
  quantity: number;

  @Prop()
  priceAtPurchase: string;

  @Prop({ min: 0 })
  warrantyMonthsAtPurchase?: number;

  @Prop({ min: 0, max: 100 })
  gstRatePercentAtPurchase?: number;

  @Prop({ trim: true, uppercase: true })
  hsnCodeAtPurchase?: string;
}

export const OrderItemSchema = SchemaFactory.createForClass(OrderItem);

@Schema({ _id: false })
export class ApplianceOrderItem {
  @Prop({ type: Types.ObjectId, ref: 'Appliance' })
  applianceId?: Types.ObjectId;

  @Prop({ required: true })
  slug: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  brand?: string;

  @Prop()
  modelNumber?: string;

  @Prop()
  price?: number;

  @Prop({ required: true, default: 1, min: 1 })
  quantity: number;

  @Prop({ min: 0 })
  productWarrantyYearsAtPurchase?: number;

  @Prop({ min: 0 })
  compressorWarrantyYearsAtPurchase?: number;

  @Prop({ min: 0, max: 100 })
  gstRatePercentAtPurchase?: number;

  @Prop({ trim: true, uppercase: true })
  hsnCodeAtPurchase?: string;
}

export const ApplianceOrderItemSchema =
  SchemaFactory.createForClass(ApplianceOrderItem);

@Schema({ _id: false })
export class BillLineItem {
  @Prop({ required: true })
  description: string;

  @Prop({ required: true, min: 0.001 })
  quantity: number;

  @Prop({ required: true, min: 0 })
  unitPrice: number;

  /** Line total charged (GST-inclusive when priceMode=INCLUSIVE). */
  @Prop({ required: true, min: 0 })
  amount: number;

  /** Gross customer amount after any invoice discount allocation. */
  @Prop({ min: 0 })
  grossAmount?: number;

  @Prop({ min: 0 })
  taxableAmount?: number;

  @Prop({ min: 0 })
  taxAmount?: number;

  @Prop({ min: 0, max: 100 })
  taxPercent?: number;

  @Prop({ min: 0 })
  cgstAmount?: number;

  @Prop({ min: 0 })
  sgstAmount?: number;

  @Prop({ min: 0 })
  igstAmount?: number;

  @Prop({ min: 0 })
  grossAmountBeforeDiscount?: number;

  @Prop({ min: 0 })
  discountAmount?: number;

  @Prop({ default: true })
  discountEligible?: boolean;

  @Prop()
  hsn?: string;

  @Prop({ type: String, enum: ['HSN', 'SAC'] })
  classificationType?: 'HSN' | 'SAC';

  @Prop({ type: String, enum: ['INTRA', 'INTER'] })
  supplyType?: 'INTRA' | 'INTER';

  @Prop({ type: String, enum: ['INCLUSIVE'], default: 'INCLUSIVE' })
  priceMode?: 'INCLUSIVE';

  @Prop()
  taxConfigurationComplete?: boolean;
}

export const BillLineItemSchema = SchemaFactory.createForClass(BillLineItem);

@Schema({ _id: false })
export class InvoiceSoldBy {
  @Prop()
  name?: string;

  @Prop()
  address?: string;

  @Prop()
  gstin?: string;

  @Prop()
  pan?: string;

  @Prop()
  phone?: string;

  @Prop()
  email?: string;

  @Prop()
  website?: string;
}

export const InvoiceSoldBySchema = SchemaFactory.createForClass(InvoiceSoldBy);

@Schema({ _id: false })
export class OrderInvoiceData {
  @Prop({ type: [BillLineItemSchema], default: [] })
  lineItems: BillLineItem[];

  /** Taxable value (after Rule 35 reverse-calc when inclusive). */
  @Prop({ default: 0 })
  subtotal: number;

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

  /** Grand total charged — equals catalog/display total when inclusive. */
  @Prop({ default: 0 })
  totalAmount: number;

  @Prop({ default: 0 })
  discount: number;

  /** INCLUSIVE (default): displayed prices already contain GST. */
  @Prop({
    type: String,
    enum: ['INCLUSIVE', 'EXCLUSIVE'],
    default: 'INCLUSIVE',
  })
  priceMode?: 'INCLUSIVE' | 'EXCLUSIVE';

  /** Customer state / place of supply shown on the tax invoice. */
  @Prop()
  placeOfSupply?: string;

  /** INTRA = CGST+SGST, INTER = IGST. */
  @Prop({ type: String, enum: ['INTRA', 'INTER'] })
  supplyType?: 'INTRA' | 'INTER';

  @Prop({ type: InvoiceSoldBySchema })
  soldBy?: InvoiceSoldBy;

  @Prop()
  notes?: string;

  @Prop()
  generatedAt?: Date;

  @Prop()
  finalizedAt?: Date;

  @Prop()
  taxConfigurationComplete?: boolean;

  @Prop({ type: [String], default: [] })
  taxConfigurationIssues?: string[];

  @Prop({ min: 1 })
  calculationVersion?: number;
}

export const OrderInvoiceDataSchema =
  SchemaFactory.createForClass(OrderInvoiceData);

@Schema({ timestamps: true })
export class PartOrder {
  @Prop({
    type: Types.ObjectId,
    ref: 'ShopPartHelpRequest',
  })
  sourceHelpRequestId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({
    type: String,
    enum: ['part', 'appliance'],
    default: 'part',
  })
  orderType: 'part' | 'appliance';

  @Prop({
    type: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      email: { type: String },
      address: { type: String, required: true },
      preferredDate: { type: String },
      preferredTime: { type: String },
      notes: { type: String },
    },
    required: true,
  })
  contactData: {
    name: string;
    phone: string;
    email?: string;
    address: string;
    preferredDate?: string;
    preferredTime?: string;
    notes?: string;
  };

  @Prop({ type: [OrderItemSchema], default: [] })
  items: Types.DocumentArray<OrderItem>;

  @Prop({ type: ApplianceOrderItemSchema })
  applianceItem?: ApplianceOrderItem;

  @Prop({
    type: String,
    enum: [
      'PENDING',
      'PROCESSING',
      'DISPATCHED',
      'DELIVERED',
      'CANCELLED',
      'RETURNED',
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

  @Prop({ type: Object })
  courierTracking?: {
    courierName: string;
    trackingNumber: string;
  };

  @Prop({ type: OrderInvoiceDataSchema, default: {} })
  invoiceData?: OrderInvoiceData;

  @Prop({
    type: String,
    enum: ['UNPAID', 'PAID'],
    default: 'UNPAID',
  })
  paymentStatus: 'UNPAID' | 'PAID';

  @Prop({
    type: String,
    enum: ['COD', 'ONLINE'],
  })
  paymentMethod?: 'COD' | 'ONLINE';

  @Prop({ default: false })
  isBilled: boolean;
}

export const PartOrderSchema = SchemaFactory.createForClass(PartOrder);

PartOrderSchema.index(
  { sourceHelpRequestId: 1 },
  {
    unique: true,
    partialFilterExpression: { sourceHelpRequestId: { $type: 'objectId' } },
    name: 'part_order_source_help_request_unique',
  },
);
