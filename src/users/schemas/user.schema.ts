import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  /** Set at booking time for Google accounts. Required for phone sign-in. */
  @Prop({ unique: true, sparse: true })
  phone?: string;

  @Prop({ required: true, select: false })
  passwordHash: string;

  @Prop()
  email?: string;

  /** Google account subject (`sub`) when the user signed in with Google. */
  @Prop({ unique: true, sparse: true, index: true })
  googleId?: string;

  @Prop()
  fullName?: string;

  @Prop({ type: [{ label: String, zip: String, text: String }], default: [] })
  savedAddresses: Record<string, any>[];

  @Prop({
    default: 'CUSTOMER',
    enum: ['CUSTOMER', 'ADMIN', 'TECHNICIAN', 'STAFF'],
  })
  role: string;

  /** ERP staff roles (Gate 0 branch scope). ADMIN with no branches stays super-admin. */
  @Prop({ type: [String], default: [], index: true })
  staffRoles: string[];

  /** Branches this user is scoped to (Gate 0 branch scope). Empty = all branches for super-admin. */
  @Prop({ type: [Types.ObjectId], default: [], index: true })
  branchIds: Types.ObjectId[];

  /** Tokens issued before this are refused. Set when access or password changes. */
  @Prop()
  sessionsValidFrom?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
