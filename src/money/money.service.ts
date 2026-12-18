import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ClientSession, Model, Types } from 'mongoose';
import { Receipt, ReceiptDocument } from './schemas/receipt.schema';

@Injectable()
export class MoneyService {
  constructor(
    @InjectModel(Receipt.name) private receiptModel: Model<ReceiptDocument>,
  ) {}

  /** Insert-only by idempotencyKey: a retry returns the receipt already written. */
  async recordCollection(
    data: {
      bookingId: string;
      branchId?: Types.ObjectId;
      method: 'CASH' | 'UPI' | 'CARD';
      amountPaise: number;
      recordedBy: string;
      recordedByRole: 'ADMIN' | 'TECHNICIAN';
      recordedAt: Date;
    },
    session?: ClientSession,
  ): Promise<ReceiptDocument> {
    const idempotencyKey = `${data.bookingId}:COLLECTION`;
    const receipt = await this.receiptModel.findOneAndUpdate(
      { idempotencyKey },
      {
        $setOnInsert: {
          idempotencyKey,
          bookingId: new Types.ObjectId(data.bookingId),
          branchId: data.branchId,
          method: data.method,
          amount: data.amountPaise,
          kind: 'COLLECTION',
          clearing: 'PENDING',
          recordedBy: data.recordedBy,
          recordedByRole: data.recordedByRole,
          recordedAt: data.recordedAt,
        },
      },
      { upsert: true, returnDocument: 'after', session, runValidators: true },
    );
    return receipt;
  }

  listForBooking(bookingId: string) {
    return this.receiptModel
      .find({ bookingId: new Types.ObjectId(bookingId) })
      .sort({ recordedAt: 1 })
      .lean()
      .exec();
  }
}
