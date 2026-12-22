import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ClientSession, Model, Types } from 'mongoose';
import { Earning, EarningDocument, RateRef } from '../schemas/earning.schema';
import { earningDisplayLabel } from '../settlement';

@Injectable()
export class EarningsService {
  constructor(
    @InjectModel(Earning.name) private earningModel: Model<EarningDocument>,
  ) {}

  recordEarning(data: {
    technicianId: string;
    bookingId?: string;
    amount: number;
    type: string;
    paymentMethod: string;
    description?: string;
    earnedAt?: Date;
  }) {
    return this.earningModel.create({
      technicianId: new Types.ObjectId(data.technicianId),
      bookingId: data.bookingId
        ? new Types.ObjectId(data.bookingId)
        : undefined,
      amount: data.amount,
      type: data.type,
      paymentMethod: data.paymentMethod,
      description: data.description,
      earnedAt: data.earnedAt || new Date(),
    });
  }

  /** True if this job has labour/parts lines written before sourceKey existed. */
  async hasLegacyJobPayout(
    bookingId: string,
    session?: ClientSession,
  ): Promise<boolean> {
    const count = await this.earningModel
      .countDocuments({
        bookingId: new Types.ObjectId(bookingId),
        type: { $in: ['LABOUR', 'PARTS'] },
        sourceKey: { $exists: false },
      })
      .session(session ?? null);
    return count > 0;
  }

  /**
   * Write job ledger lines once each, keyed by sourceKey. A line that already
   * exists is left exactly as it is (never re-priced or deleted), so a retry
   * after a crash adds only the missing lines.
   */
  async postJobLines(
    data: {
      technicianId: string;
      bookingId: string;
      paymentMethod: string;
      earnedAt: Date;
      rateRef?: RateRef;
      lines: Array<{
        sourceKey: string;
        amount: number;
        type: string;
        description: string;
      }>;
    },
    session?: ClientSession,
  ): Promise<number> {
    if (!data.lines.length) return 0;
    const result = await this.earningModel.bulkWrite(
      data.lines.map((line) => ({
        updateOne: {
          filter: { sourceKey: line.sourceKey },
          update: {
            $setOnInsert: {
              sourceKey: line.sourceKey,
              technicianId: new Types.ObjectId(data.technicianId),
              bookingId: new Types.ObjectId(data.bookingId),
              amount: line.amount,
              type: line.type,
              paymentMethod: data.paymentMethod,
              description: line.description,
              earnedAt: data.earnedAt,
              ...(data.rateRef ? { rateRef: data.rateRef } : {}),
            },
          },
          upsert: true,
        },
      })),
      { session, ordered: true },
    );
    return result.upsertedCount;
  }

  async getSummary(
    technicianId: string,
    period: 'daily' | 'weekly' | 'monthly' = 'daily',
  ) {
    const techObjectId = new Types.ObjectId(technicianId);
    const now = new Date();
    const from = new Date();

    if (period === 'weekly') from.setDate(now.getDate() - 7);
    else if (period === 'monthly') from.setMonth(now.getMonth() - 1);
    else from.setHours(0, 0, 0, 0);

    const [totals, byType] = await Promise.all([
      this.earningModel.aggregate<{ total: number; count: number }>([
        { $match: { technicianId: techObjectId, earnedAt: { $gte: from } } },
        {
          $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } },
        },
      ]),
      this.earningModel.aggregate<{ _id: string; total: number }>([
        { $match: { technicianId: techObjectId, earnedAt: { $gte: from } } },
        { $group: { _id: '$type', total: { $sum: '$amount' } } },
      ]),
    ]);

    const typeMap = Object.fromEntries(
      byType.map((row) => [row._id, row.total]),
    ) as Partial<Record<string, number>>;
    return {
      period,
      total: totals[0]?.total || 0,
      transactions: totals[0]?.count || 0,
      breakdown: {
        labour: typeMap.LABOUR || 0,
        parts: typeMap.PARTS || 0,
        fees: typeMap.SELF_PART_FEE || 0,
        other:
          (typeMap.BONUS || 0) +
          (typeMap.JOINING_FEE_REFUND || 0) +
          (typeMap.ADJUSTMENT || 0),
      },
    };
  }

  async getHistory(technicianId: string) {
    const rows = await this.earningModel
      .find({ technicianId: new Types.ObjectId(technicianId) })
      .sort({ earnedAt: -1 })
      .lean()
      .exec();
    return rows.map((row) => this.toHistoryItem(row));
  }

  async getById(technicianId: string, id: string) {
    const earning = await this.earningModel
      .findOne({
        _id: id,
        technicianId: new Types.ObjectId(technicianId),
      })
      .lean();
    if (!earning) throw new NotFoundException('Transaction not found');
    return this.toHistoryItem(earning);
  }

  private toHistoryItem(row: Record<string, any>) {
    return {
      ...row,
      label: earningDisplayLabel(row),
    };
  }
}
