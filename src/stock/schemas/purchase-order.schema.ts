import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PurchaseOrderDocument = PurchaseOrder & Document;

@Schema({ _id: false })
export class PurchaseLine {
  @Prop({ type: Types.ObjectId, ref: 'SparePart', required: true })
  sparePartId: Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true, min: 1 })
  quantity: number;

  /** Before GST. */
  @Prop({ required: true, min: 0 })
  unitCostPaise: number;

  @Prop({ default: 0, min: 0 })
  received: number;
}
export const PurchaseLineSchema = SchemaFactory.createForClass(PurchaseLine);

@Schema({ _id: false })
export class GoodsReceipt {
  @Prop({ required: true })
  key: string;

  @Prop({ required: true })
  at: Date;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  by: Types.ObjectId;

  /** Freight and handling, spread over the parts by value. */
  @Prop({ required: true, min: 0 })
  freightPaise: number;

  @Prop({
    type: [
      {
        _id: false,
        sparePartId: { type: Types.ObjectId, ref: 'SparePart' },
        quantity: Number,
        landedPaise: Number,
      },
    ],
  })
  lines: {
    sparePartId: Types.ObjectId;
    quantity: number;
    landedPaise: number;
  }[];
}
export const GoodsReceiptSchema = SchemaFactory.createForClass(GoodsReceipt);

@Schema({ timestamps: true, collection: 'purchase_orders' })
export class PurchaseOrder {
  @Prop({ required: true, unique: true })
  number: string;

  @Prop({ type: Types.ObjectId, ref: 'Supplier', required: true, index: true })
  supplierId: Types.ObjectId;

  @Prop({ type: [PurchaseLineSchema], required: true })
  lines: PurchaseLine[];

  @Prop({ type: [GoodsReceiptSchema], default: [] })
  receipts: GoodsReceipt[];

  @Prop({
    type: String,
    enum: [
      'DRAFT',
      'ORDERED',
      'PARTIALLY_RECEIVED',
      'RECEIVED',
      'CLOSED',
      'CANCELLED',
    ],
    default: 'DRAFT',
    index: true,
  })
  status:
    | 'DRAFT'
    | 'ORDERED'
    | 'PARTIALLY_RECEIVED'
    | 'RECEIVED'
    | 'CLOSED'
    | 'CANCELLED';

  @Prop()
  expectedAt?: Date;

  @Prop({ trim: true, maxlength: 1000 })
  note?: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  approvedBy?: Types.ObjectId;

  @Prop()
  approvedAt?: Date;
}
export const PurchaseOrderSchema = SchemaFactory.createForClass(PurchaseOrder);
