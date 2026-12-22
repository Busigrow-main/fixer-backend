import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type BankLineDocument = BankLine & Document;

export const BANK_MATCH_KINDS = ['RECEIPT', 'PAYOUT_ATTEMPT'] as const;
export type BankMatchKind = (typeof BANK_MATCH_KINDS)[number];

@Schema({ _id: false })
export class BankLineMatch {
  @Prop({ type: String, enum: BANK_MATCH_KINDS, required: true })
  kind: BankMatchKind;

  @Prop({ type: Types.ObjectId, required: true })
  id: Types.ObjectId;

  /** Paise. */
  @Prop({ required: true })
  amount: number;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  matchedBy: Types.ObjectId;

  @Prop({ required: true })
  matchedAt: Date;
}
const BankLineMatchSchema = SchemaFactory.createForClass(BankLineMatch);

/** One imported bank statement line. */
@Schema({ timestamps: true })
export class BankLine {
  /** Hash of the line, so importing the same statement twice adds nothing. */
  @Prop({ required: true, unique: true })
  dedupeKey: string;

  @Prop({ required: true, trim: true })
  account: string;

  /** YYYY-MM-DD, as printed on the statement. */
  @Prop({ required: true, index: true })
  valueDate: string;

  /** Paise: money in is positive, money out is negative. */
  @Prop({ required: true })
  amount: number;

  @Prop({ default: '' })
  narration: string;

  @Prop({ default: '' })
  ref: string;

  @Prop({ type: [BankLineMatchSchema], default: [] })
  matched: BankLineMatch[];

  @Prop({
    enum: ['UNMATCHED', 'PARTIAL', 'MATCHED', 'IGNORED'],
    default: 'UNMATCHED',
    index: true,
  })
  status: 'UNMATCHED' | 'PARTIAL' | 'MATCHED' | 'IGNORED';

  @Prop({ trim: true, maxlength: 500 })
  ignoreReason?: string;
}

export const BankLineSchema = SchemaFactory.createForClass(BankLine);
