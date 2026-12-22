import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type BranchDocument = Branch & Document;

/** Same collection the branch backfill script and new bookings already use. */
@Schema({ timestamps: true, collection: 'branches' })
export class Branch {
  @Prop({ required: true, trim: true, maxlength: 100 })
  name: string;

  /** 'PAT' is the pilot branch that new bookings go to. */
  @Prop({ required: true, unique: true, uppercase: true, trim: true })
  code: string;

  @Prop({ trim: true, maxlength: 100 })
  city?: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const BranchSchema = SchemaFactory.createForClass(Branch);
