import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SupplierDocument = Supplier & Document;
export type SupplierCreditDocument = SupplierCredit & Document;

@Schema({ timestamps: true, collection: 'suppliers' })
export class Supplier {
  @Prop({ required: true, unique: true, trim: true, maxlength: 200 })
  name: string;

  @Prop({ trim: true, maxlength: 20 })
  phone?: string;

  @Prop({ trim: true, uppercase: true, maxlength: 15 })
  gstin?: string;

  @Prop({ default: true })
  isActive: boolean;
}
export const SupplierSchema = SchemaFactory.createForClass(Supplier);

/** Money or a replacement a supplier owes for returned parts. Amounts in paise. */
@Schema({ timestamps: true, collection: 'supplier_credits' })
export class SupplierCredit {
  @Prop({ type: Types.ObjectId, ref: 'Supplier', required: true, index: true })
  supplierId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'SparePart', required: true })
  sparePartId: Types.ObjectId;

  @Prop({ required: true, min: 1 })
  quantity: number;

  @Prop({ required: true, min: 0 })
  expectedPaise: number;

  @Prop({
    type: String,
    enum: ['OPEN', 'CREDITED', 'REPLACED', 'REJECTED'],
    default: 'OPEN',
    index: true,
  })
  status: 'OPEN' | 'CREDITED' | 'REPLACED' | 'REJECTED';

  @Prop({ min: 0 })
  receivedPaise?: number;

  /** Credit note number, or why it was rejected. */
  @Prop({ trim: true, maxlength: 500 })
  note?: string;

  @Prop()
  settledAt?: Date;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  settledBy?: Types.ObjectId;
}
export const SupplierCreditSchema =
  SchemaFactory.createForClass(SupplierCredit);
