import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { createHash } from 'crypto';
import csv from 'csv-parser';
import { ClientSession, Model, Types } from 'mongoose';
import { Readable } from 'stream';
import { Booking, BookingDocument } from '../bookings/schemas/booking.schema';
import { serviceDayKey } from '../technician-engine/technician-schedule';
import {
  BankLine,
  BankLineDocument,
  BankMatchKind,
} from './schemas/bank-line.schema';
import {
  CashHandover,
  CashHandoverDocument,
} from './schemas/cash-handover.schema';
import {
  PayoutAttempt,
  PayoutAttemptDocument,
} from './schemas/payout-attempt.schema';
import { Receipt, ReceiptDocument } from './schemas/receipt.schema';

export type PaymentMethod = 'CASH' | 'UPI' | 'CARD';
export type CollectedPayment = {
  method: PaymentMethod;
  amountPaise: number;
  reference?: string;
};

const LIST_LIMIT = 200;
const MAX_BANK_LINES = 5000;

const rupees = (paise: number) => `₹${paise / 100}`;

function objectId(id: string, label: string): Types.ObjectId {
  if (!Types.ObjectId.isValid(id)) {
    throw new BadRequestException(`${label} is invalid`);
  }
  return new Types.ObjectId(id);
}

/** "1,234.50" → 123450 paise. Exact: never goes through a rounded float. */
function parsePaise(value: string | undefined, row: number): number {
  const text = (value || '').replace(/[,\s₹]/g, '');
  if (!text) return 0;
  const match = /^(-?)(\d+)(?:\.(\d{1,2}))?$/.exec(text);
  if (!match) {
    throw new BadRequestException(`Row ${row}: "${value}" is not an amount`);
  }
  const paise =
    Number(match[2]) * 100 + Number((match[3] || '').padEnd(2, '0'));
  return match[1] ? -paise : paise;
}

/** YYYY-MM-DD, or the DD/MM/YYYY and DD-MM-YYYY that Indian banks print. */
function parseStatementDate(value: string | undefined, row: number): string {
  const text = (value || '').trim();
  const indian = /^(\d{2})[/-](\d{2})[/-](\d{4})$/.exec(text);
  const iso = indian ? `${indian[3]}-${indian[2]}-${indian[1]}` : text;
  const date = new Date(`${iso}T00:00:00Z`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(iso) ||
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== iso
  ) {
    throw new BadRequestException(
      `Row ${row}: date "${value || ''}" must be YYYY-MM-DD or DD/MM/YYYY`,
    );
  }
  return iso;
}

@Injectable()
export class MoneyService {
  constructor(
    @InjectModel(Receipt.name) private receiptModel: Model<ReceiptDocument>,
    @InjectModel(CashHandover.name)
    private handoverModel: Model<CashHandoverDocument>,
    @InjectModel(BankLine.name) private bankLineModel: Model<BankLineDocument>,
    @InjectModel(PayoutAttempt.name)
    private attemptModel: Model<PayoutAttemptDocument>,
    // Read only, to know which technician holds the cash of a booking.
    @InjectModel(Booking.name) private bookingModel: Model<BookingDocument>,
  ) {}

  private async inTransaction<T>(
    work: (session: ClientSession) => Promise<T>,
  ): Promise<T> {
    const session = await this.receiptModel.db.startSession();
    try {
      return await session.withTransaction(() => work(session));
    } finally {
      await session.endSession();
    }
  }

  // ---- Receipts ----

  /**
   * One receipt per payment of the bill. A retry with the same payments writes
   * nothing; different payments for a bill that is already paid are refused.
   */
  async recordCollections(
    data: {
      bookingId: string;
      branchId?: Types.ObjectId;
      payments: CollectedPayment[];
      recordedBy: string;
      recordedByRole: 'ADMIN' | 'TECHNICIAN';
      recordedAt: Date;
    },
    session: ClientSession,
  ): Promise<void> {
    const bookingId = new Types.ObjectId(data.bookingId);
    const existing = await this.receiptModel
      .find({ bookingId, kind: 'COLLECTION' })
      .session(session)
      .lean()
      .exec();
    if (existing.length) {
      const sign = (rows: { method: string; amount: number }[]) =>
        rows
          .map((row) => `${row.method}:${row.amount}`)
          .sort()
          .join();
      const offered = data.payments.map((p) => ({
        method: p.method,
        amount: p.amountPaise,
      }));
      if (sign(existing) !== sign(offered)) {
        throw new ConflictException(
          `This bill is already paid (${existing
            .map((row) => `${row.method} ${rupees(row.amount)}`)
            .join(' + ')})`,
        );
      }
      return;
    }
    await this.receiptModel.insertMany(
      data.payments.map((payment, index) => ({
        idempotencyKey: `${data.bookingId}:COLLECTION${index ? `:${index + 1}` : ''}`,
        bookingId,
        branchId: data.branchId,
        method: payment.method,
        amount: payment.amountPaise,
        reference: payment.reference,
        kind: 'COLLECTION',
        clearing: 'PENDING',
        recordedBy: data.recordedBy,
        recordedByRole: data.recordedByRole,
        recordedAt: data.recordedAt,
      })),
      { session },
    );
  }

  /** Give money back. Technician earnings are not touched: that needs its own adjustment. */
  async refund(
    bookingId: string,
    data: {
      amountPaise: number;
      method: PaymentMethod;
      reason: string;
      reference?: string;
      idempotencyKey: string;
    },
    adminId: string,
  ) {
    const booking = objectId(bookingId, 'Booking id');
    const idempotencyKey = `${bookingId}:REFUND:${data.idempotencyKey}`;
    return this.inTransaction(async (session) => {
      const previous = await this.receiptModel
        .findOne({ idempotencyKey })
        .session(session)
        .exec();
      if (previous) {
        if (
          previous.amount !== data.amountPaise ||
          previous.method !== data.method
        ) {
          throw new ConflictException(
            'This refund was already recorded with a different amount or method',
          );
        }
        return previous;
      }
      const collections = await this.receiptModel
        .find({ bookingId: booking, kind: 'COLLECTION' })
        .sort({ idempotencyKey: 1 })
        .session(session)
        .exec();
      if (!collections.length) {
        throw new BadRequestException(
          'No payment is recorded on this booking, so there is nothing to refund',
        );
      }
      const collected = collections.reduce((sum, row) => sum + row.amount, 0);
      const refunded = collections[0].refundedTotal || 0;
      if (refunded + data.amountPaise > collected) {
        throw new BadRequestException(
          `Refund is more than what is left to refund (${rupees(collected - refunded)})`,
        );
      }
      // Writing the total on the first receipt makes two refunds at once conflict,
      // so together they can never exceed what was collected.
      await this.receiptModel.updateOne(
        { _id: collections[0]._id },
        { $inc: { refundedTotal: data.amountPaise } },
        { session },
      );
      const [refund] = await this.receiptModel.create(
        [
          {
            idempotencyKey,
            bookingId: booking,
            branchId: collections[0].branchId,
            method: data.method,
            amount: data.amountPaise,
            reference: data.reference,
            reason: data.reason,
            kind: 'REFUND',
            clearing: 'PENDING',
            recordedBy: adminId,
            recordedByRole: 'ADMIN',
            recordedAt: new Date(),
          },
        ],
        { session },
      );
      return refund;
    });
  }

  listForBooking(bookingId: string) {
    return this.receiptModel
      .find({ bookingId: objectId(bookingId, 'Booking id') })
      .sort({ recordedAt: 1, idempotencyKey: 1 })
      .lean()
      .exec();
  }

  // ---- Cash handover ----

  /** Cash receipts nobody has handed over yet, grouped by the technician holding the cash. */
  async cashInHand(
    scope: Record<string, unknown> = {},
    technicianId?: string,
    session?: ClientSession,
  ) {
    const receipts = await this.receiptModel
      .find({
        ...scope,
        method: 'CASH',
        kind: 'COLLECTION',
        handoverId: { $exists: false },
      })
      .select('bookingId branchId amount recordedAt')
      .sort({ recordedAt: 1 })
      .session(session ?? null)
      .lean()
      .exec();
    const bookings = await this.bookingModel
      .find({ _id: { $in: receipts.map((row) => row.bookingId) } })
      .select('technicianId')
      .populate('technicianId', 'name phone')
      .session(session ?? null)
      .lean()
      .exec();
    const holderOf = new Map(
      bookings.map((row) => [
        String(row._id),
        row.technicianId as unknown as {
          _id: Types.ObjectId;
          name?: string;
        } | null,
      ]),
    );
    const groups = new Map<
      string,
      {
        technicianId: string | null;
        technicianName: string;
        total: number;
        receipts: typeof receipts;
      }
    >();
    for (const receipt of receipts) {
      const holder = holderOf.get(String(receipt.bookingId));
      const id = holder ? String(holder._id) : '';
      if (technicianId && id !== technicianId) continue;
      const group = groups.get(id) ?? {
        technicianId: id || null,
        technicianName: holder?.name || 'No technician on the booking',
        total: 0,
        receipts: [],
      };
      group.total += receipt.amount;
      group.receipts.push(receipt);
      groups.set(id, group);
    }
    return [...groups.values()];
  }

  /** Start a handover with every cash receipt the technician still holds. */
  async openHandover(technicianId: string) {
    const technician = objectId(technicianId, 'Technician id');
    return this.inTransaction(async (session) => {
      const [held] = await this.cashInHand({}, technicianId, session);
      if (!held) {
        throw new BadRequestException(
          'This technician has no cash to hand over',
        );
      }
      const receiptIds = held.receipts.map((row) => row._id);
      const [handover] = await this.handoverModel.create(
        [
          {
            technicianId: technician,
            branchId: held.receipts[0].branchId,
            localDate: serviceDayKey(new Date()),
            receiptIds,
            expected: held.total,
          },
        ],
        { session },
      );
      const claimed = await this.receiptModel.updateMany(
        { _id: { $in: receiptIds }, handoverId: { $exists: false } },
        { $set: { handoverId: handover._id } },
        { session },
      );
      if (claimed.modifiedCount !== receiptIds.length) {
        throw new ConflictException('This cash is already in another handover');
      }
      return handover;
    });
  }

  async countHandover(id: string, countedPaise: number, adminId: string) {
    // Pipeline update, so the shortage always comes from the stored expected amount.
    const updated = await this.handoverModel
      .findOneAndUpdate(
        {
          _id: objectId(id, 'Handover id'),
          status: { $in: ['OPEN', 'COUNTED'] },
        },
        [
          {
            $set: {
              counted: countedPaise,
              shortage: { $subtract: ['$expected', countedPaise] },
              countedBy: objectId(adminId, 'Admin id'),
              status: 'COUNTED',
            },
          },
        ],
        { returnDocument: 'after', updatePipeline: true },
      )
      .exec();
    if (!updated) await this.refuseHandover(id, 'counted');
    return updated;
  }

  async acceptHandover(id: string, note: string | undefined, adminId: string) {
    const updated = await this.handoverModel
      .findOneAndUpdate(
        {
          _id: objectId(id, 'Handover id'),
          status: 'COUNTED',
          // A mismatch can only be accepted with an explanation.
          ...(note ? {} : { shortage: 0 }),
        },
        {
          $set: {
            status: 'ACCEPTED',
            acceptedBy: objectId(adminId, 'Admin id'),
            acceptedAt: new Date(),
            ...(note ? { note } : {}),
          },
        },
        { returnDocument: 'after' },
      )
      .exec();
    if (!updated) await this.refuseHandover(id, 'accepted');
    return updated;
  }

  private async refuseHandover(id: string, action: string): Promise<never> {
    const existing = await this.handoverModel.findById(id).lean().exec();
    if (!existing) throw new NotFoundException('Handover not found');
    if (action === 'accepted' && existing.status === 'COUNTED') {
      throw new BadRequestException(
        `The count is ${existing.shortage! > 0 ? 'short' : 'over'} by ${rupees(
          Math.abs(existing.shortage!),
        )}. Add a note to accept it.`,
      );
    }
    throw new ConflictException(
      `Handover is ${existing.status} and cannot be ${action}`,
    );
  }

  listHandovers(scope: Record<string, unknown> = {}) {
    return this.handoverModel
      .find(scope)
      .sort({ createdAt: -1 })
      .limit(LIST_LIMIT)
      .populate('technicianId', 'name phone')
      .lean()
      .exec();
  }

  // ---- Bank statement ----

  /**
   * Import a statement as CSV with the columns date, amount (or credit and debit),
   * narration, ref. Importing the same lines again adds nothing.
   */
  async importBankLines(account: string, content: string) {
    const rows: Record<string, string>[] = [];
    const parser = Readable.from([content]).pipe(
      csv({
        mapHeaders: ({ header }) =>
          header
            .replace(/^\uFEFF/, '')
            .trim()
            .toLowerCase(),
      }),
    );
    for await (const row of parser) rows.push(row as Record<string, string>);
    if (!rows.length) throw new BadRequestException('The file has no rows');
    if (rows.length > MAX_BANK_LINES) {
      throw new BadRequestException(
        `The file has more than ${MAX_BANK_LINES} rows; split it`,
      );
    }
    if (!('date' in rows[0]) || !('amount' in rows[0] || 'credit' in rows[0])) {
      throw new BadRequestException(
        'The first line must name the columns: date, amount (or credit and debit), narration, ref',
      );
    }

    const seen = new Map<string, number>();
    const lines = rows.map((row, index) => {
      const rowNumber = index + 2; // line 1 is the header
      const amount =
        'amount' in row
          ? parsePaise(row.amount, rowNumber)
          : parsePaise(row.credit, rowNumber) -
            Math.abs(parsePaise(row.debit, rowNumber));
      if (!amount) {
        throw new BadRequestException(
          `Row ${rowNumber}: the amount is missing`,
        );
      }
      const line = {
        account,
        valueDate: parseStatementDate(row.date, rowNumber),
        amount,
        narration: (row.narration || '').trim(),
        ref: (row.ref || '').trim(),
      };
      const text = JSON.stringify(Object.values(line));
      // Two equal lines in one statement are two real payments; number them.
      const nth = (seen.get(text) || 0) + 1;
      seen.set(text, nth);
      return {
        ...line,
        dedupeKey: createHash('sha256').update(`${text}#${nth}`).digest('hex'),
      };
    });
    const result = await this.bankLineModel.bulkWrite(
      lines.map((line) => ({
        updateOne: {
          filter: { dedupeKey: line.dedupeKey },
          update: {
            $setOnInsert: { ...line, matched: [], status: 'UNMATCHED' },
          },
          upsert: true,
        },
      })),
    );
    return {
      rows: lines.length,
      added: result.upsertedCount,
      alreadyImported: lines.length - result.upsertedCount,
    };
  }

  /** Statement lines, plus the receipts and payouts still waiting for one. */
  async bankBoard(status?: string) {
    const [lines, receipts, payouts] = await Promise.all([
      this.bankLineModel
        .find(status ? { status: String(status) } : {})
        .sort({ valueDate: -1, _id: -1 })
        .limit(LIST_LIMIT)
        .lean()
        .exec(),
      this.receiptModel
        .find({ method: { $ne: 'CASH' }, bankLineId: { $exists: false } })
        .sort({ recordedAt: -1 })
        .limit(LIST_LIMIT)
        .lean()
        .exec(),
      this.attemptModel
        .find({ status: 'SUCCESS', bankLineId: { $exists: false } })
        .sort({ createdAt: -1 })
        .limit(LIST_LIMIT)
        .populate('technicianId', 'name')
        .lean()
        .exec(),
    ]);
    return { lines, receipts, payouts };
  }

  /** Tie one receipt or payout to a statement line. One line can cover several. */
  async matchBankLine(
    lineId: string,
    kind: BankMatchKind,
    targetId: string,
    adminId: string,
  ) {
    const _id = objectId(lineId, 'Bank line id');
    const target = objectId(targetId, 'Matched id');
    const matchedBy = objectId(adminId, 'Admin id');
    return this.inTransaction(async (session) => {
      const line = await this.bankLineModel.findById(_id).session(session);
      if (!line) throw new NotFoundException('Bank line not found');
      if (line.matched.some((m) => m.kind === kind && m.id.equals(target))) {
        return line; // retry
      }
      if (!['UNMATCHED', 'PARTIAL'].includes(line.status)) {
        throw new ConflictException(`Bank line is already ${line.status}`);
      }

      const amount =
        kind === 'RECEIPT'
          ? await this.claimReceipt(target, _id, session)
          : await this.claimPayout(target, _id, session);
      const used = line.matched.reduce((sum, m) => sum + m.amount, 0) + amount;
      if (
        Math.sign(amount) !== Math.sign(line.amount) ||
        Math.abs(used) > Math.abs(line.amount)
      ) {
        throw new BadRequestException(
          `${rupees(amount)} does not fit this bank line of ${rupees(line.amount)}`,
        );
      }
      line.matched.push({
        kind,
        id: target,
        amount,
        matchedBy,
        matchedAt: new Date(),
      });
      line.status = used === line.amount ? 'MATCHED' : 'PARTIAL';
      return line.save({ session });
    });
  }

  /** Signed amount as the bank sees it: money in is positive. */
  private async claimReceipt(
    id: Types.ObjectId,
    bankLineId: Types.ObjectId,
    session: ClientSession,
  ) {
    const receipt = await this.receiptModel
      .findOneAndUpdate(
        { _id: id, method: { $ne: 'CASH' }, bankLineId: { $exists: false } },
        { $set: { bankLineId, clearing: 'CLEARED' } },
        { session, returnDocument: 'after' },
      )
      .exec();
    if (!receipt) {
      throw new ConflictException(
        'Receipt not found, paid in cash, or already matched',
      );
    }
    return receipt.kind === 'REFUND' ? -receipt.amount : receipt.amount;
  }

  private async claimPayout(
    id: Types.ObjectId,
    bankLineId: Types.ObjectId,
    session: ClientSession,
  ) {
    const attempt = await this.attemptModel
      .findOneAndUpdate(
        { _id: id, status: 'SUCCESS', bankLineId: { $exists: false } },
        { $set: { bankLineId } },
        { session, returnDocument: 'after' },
      )
      .exec();
    if (!attempt) {
      throw new ConflictException(
        'Payout not found, not successful, or already matched',
      );
    }
    return -attempt.amount;
  }

  /** Undo a wrong match. Payout matches stay: a settlement may be reconciled on them. */
  async unmatchBankLine(lineId: string) {
    const _id = objectId(lineId, 'Bank line id');
    return this.inTransaction(async (session) => {
      const line = await this.bankLineModel.findById(_id).session(session);
      if (!line) throw new NotFoundException('Bank line not found');
      if (line.matched.some((m) => m.kind === 'PAYOUT_ATTEMPT')) {
        throw new ConflictException('A matched payout cannot be undone');
      }
      await this.receiptModel.updateMany(
        { bankLineId: _id },
        { $unset: { bankLineId: 1 }, $set: { clearing: 'PENDING' } },
        { session },
      );
      line.matched = [];
      line.status = 'UNMATCHED';
      line.ignoreReason = undefined;
      return line.save({ session });
    });
  }

  /** Mark a line as not ours to match (bank charges, cash deposits, other business). */
  async ignoreBankLine(lineId: string, reason: string) {
    const updated = await this.bankLineModel
      .findOneAndUpdate(
        { _id: objectId(lineId, 'Bank line id'), status: 'UNMATCHED' },
        { $set: { status: 'IGNORED', ignoreReason: reason } },
        { returnDocument: 'after' },
      )
      .exec();
    if (!updated) {
      throw new ConflictException('Only an unmatched bank line can be ignored');
    }
    return updated;
  }

  // ---- Payout attempts (written by Settlements inside its own transaction) ----

  async recordPayoutAttempt(
    data: {
      settlementId: Types.ObjectId;
      technicianId: Types.ObjectId;
      amountPaise: number;
      status: 'SUCCESS' | 'FAILED';
      providerRef?: string;
      failureReason?: string;
      recordedBy: Types.ObjectId;
    },
    session: ClientSession,
  ) {
    const { settlementId, amountPaise, ...rest } = data;
    const tried = await this.attemptModel
      .countDocuments({ settlementId })
      .session(session)
      .exec();
    await this.attemptModel.create(
      [
        {
          ...rest,
          settlementId,
          amount: amountPaise,
          idempotencyKey: `${String(settlementId)}:${tried + 1}`,
        },
      ],
      { session },
    );
  }

  listPayoutAttempts(settlementId: Types.ObjectId) {
    return this.attemptModel
      .find({ settlementId })
      .sort({ createdAt: 1 })
      .lean()
      .exec();
  }

  /** True when the successful payout is fully matched to a bank statement line. */
  async payoutIsOnBankStatement(settlementId: Types.ObjectId) {
    const paid = await this.attemptModel
      .findOne({ settlementId, status: 'SUCCESS' })
      .lean()
      .exec();
    if (!paid?.bankLineId) return false;
    return !!(await this.bankLineModel.exists({
      _id: paid.bankLineId,
      status: 'MATCHED',
    }));
  }

  // ---- Daily close ----

  /**
   * Money still open at the end of the day. Bank lines and payouts belong to the
   * whole company, so a branch-scoped caller only gets the cash of their branches.
   */
  async closeSummary(scope: Record<string, unknown>, from: Date, to: Date) {
    const scoped = Object.keys(scope).length > 0;
    const openHandovers = {
      ...scope,
      $or: [
        { status: { $ne: 'ACCEPTED' } },
        { acceptedAt: { $gte: from, $lt: to }, shortage: { $ne: 0 } },
      ],
    };
    const openLines = { status: { $in: ['UNMATCHED', 'PARTIAL'] } };
    const [
      cashInHand,
      cashHandovers,
      unmatchedBankLines,
      bankLineCount,
      failed,
    ] = await Promise.all([
      this.cashInHand(scope),
      this.handoverModel
        .find(openHandovers)
        .sort({ createdAt: -1 })
        .populate('technicianId', 'name')
        .lean()
        .exec(),
      scoped
        ? []
        : this.bankLineModel
            .find(openLines)
            .sort({ valueDate: -1 })
            .limit(LIST_LIMIT)
            .lean()
            .exec(),
      scoped ? 0 : this.bankLineModel.countDocuments(openLines).exec(),
      scoped
        ? []
        : this.attemptModel
            .aggregate<{ _id: Types.ObjectId; reason?: string }>([
              { $sort: { createdAt: 1 } },
              {
                $group: {
                  _id: '$settlementId',
                  status: { $last: '$status' },
                  reason: { $last: '$failureReason' },
                  amount: { $last: '$amount' },
                },
              },
              { $match: { status: 'FAILED' } },
            ])
            .exec(),
    ]);
    return {
      cashInHand: cashInHand.map(({ receipts, ...group }) => ({
        ...group,
        receiptCount: receipts.length,
      })),
      cashHandovers,
      unmatchedBankLines,
      bankLineCount,
      payoutIssues: failed,
    };
  }
}
