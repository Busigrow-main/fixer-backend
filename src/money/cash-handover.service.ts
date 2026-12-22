import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  CashHandover,
  CashHandoverDocument,
  CashHandoverStatus,
} from './schemas/cash-handover.schema';
import { Receipt, ReceiptDocument } from './schemas/receipt.schema';
import { Booking, BookingDocument } from '../bookings/schemas/booking.schema';
import { serviceDayKey } from '../technician-engine/technician-schedule';
import { branchFilter } from '../auth/guards/branch-scope.guard';

const DAY_MS = 24 * 60 * 60 * 1000;

function resolveIstDay(dateParam?: string): {
  localDate: string;
  from: Date;
  to: Date;
} {
  const localDate = dateParam?.trim() || serviceDayKey(new Date());
  if (!/^\d{4}-\d{2}-\d{2}$/.test(localDate)) {
    throw new BadRequestException('localDate must be YYYY-MM-DD');
  }
  const from = new Date(`${localDate}T00:00:00.000+05:30`);
  if (Number.isNaN(from.getTime())) {
    throw new BadRequestException('localDate must be a valid calendar date');
  }
  return { localDate, from, to: new Date(from.getTime() + DAY_MS) };
}

@Injectable()
export class CashHandoverService {
  constructor(
    @InjectModel(CashHandover.name)
    private readonly handoverModel: Model<CashHandoverDocument>,
    @InjectModel(Receipt.name)
    private readonly receiptModel: Model<ReceiptDocument>,
    @InjectModel(Booking.name)
    private readonly bookingModel: Model<BookingDocument>,
  ) {}

  /**
   * Open (or return existing) daily cash handover for a technician on an IST day.
   * Pulls all unlinked CASH collection receipts for that technician's bookings on that day.
   */
  async open(input: {
    technicianId: string;
    localDate?: string;
    branchIds?: unknown[];
  }): Promise<CashHandoverDocument> {
    if (!input.technicianId || !Types.ObjectId.isValid(input.technicianId)) {
      throw new BadRequestException('Valid technicianId is required');
    }
    const techId = new Types.ObjectId(input.technicianId);
    const { localDate, from, to } = resolveIstDay(input.localDate);

    const existing = await this.handoverModel
      .findOne({ technicianId: techId, localDate })
      .exec();
    if (existing) {
      return existing;
    }

    const scope = branchFilter(input.branchIds);
    const bookings = await this.bookingModel
      .find({ technicianId: techId, ...scope })
      .select('_id branchId')
      .lean()
      .exec();
    const bookingIds = bookings.map((b) => b._id);

    const receipts = bookingIds.length
      ? await this.receiptModel
          .find({
            bookingId: { $in: bookingIds },
            method: 'CASH',
            kind: 'COLLECTION',
            handoverId: { $exists: false },
            recordedAt: { $gte: from, $lt: to },
          })
          .select('_id amount branchId')
          .lean()
          .exec()
      : [];

    const expected = receipts.reduce(
      (sum, r) => sum + (Number(r.amount) || 0),
      0,
    );
    const receiptIds = receipts.map((r) => r._id);
    const branchId =
      receipts.find((r) => r.branchId)?.branchId ??
      bookings.find((b) => b.branchId)?.branchId;

    const handover = await this.handoverModel.create({
      branchId,
      technicianId: techId,
      localDate,
      expected,
      shortage: expected,
      receiptIds,
      status: 'OPEN',
    });

    if (receiptIds.length > 0) {
      await this.receiptModel
        .updateMany(
          { _id: { $in: receiptIds }, handoverId: { $exists: false } },
          { $set: { handoverId: handover._id } },
        )
        .exec();
    }

    return handover;
  }

  /** Record counted cash (paise). Re-counting is allowed until ACCEPTED. */
  async count(
    id: string,
    input: { counted: number; note?: string },
    actorUserId: string,
    branchIds?: unknown[],
  ): Promise<CashHandoverDocument> {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException('Cash handover not found');
    }
    if (
      typeof input.counted !== 'number' ||
      !Number.isInteger(input.counted) ||
      input.counted < 0
    ) {
      throw new BadRequestException(
        'counted must be a non-negative integer (paise)',
      );
    }

    const scope = branchFilter(branchIds);
    const handover = await this.handoverModel
      .findOne({ _id: id, ...scope })
      .exec();
    if (!handover) {
      throw new NotFoundException('Cash handover not found');
    }
    if (handover.status === 'ACCEPTED') {
      throw new ConflictException('Accepted cash handover cannot be recounted');
    }

    handover.counted = input.counted;
    handover.shortage = handover.expected - input.counted;
    handover.status = 'COUNTED';
    if (Types.ObjectId.isValid(actorUserId)) {
      handover.countedBy = new Types.ObjectId(actorUserId);
    }
    handover.countedAt = new Date();
    if (typeof input.note === 'string') {
      handover.note = input.note.trim().slice(0, 500);
    }

    return handover.save();
  }

  /** Accept a counted cash handover. The acceptor cannot be the technician. */
  async accept(
    id: string,
    actorUserId: string,
    branchIds?: unknown[],
  ): Promise<CashHandoverDocument> {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException('Cash handover not found');
    }
    const scope = branchFilter(branchIds);
    const handover = await this.handoverModel
      .findOne({ _id: id, ...scope })
      .exec();
    if (!handover) {
      throw new NotFoundException('Cash handover not found');
    }
    if (handover.status !== 'COUNTED') {
      throw new ConflictException(
        'Cash handover must be COUNTED before it can be accepted',
      );
    }
    if (String(actorUserId) === String(handover.technicianId)) {
      throw new ForbiddenException({
        code: 'SELF_ACCEPTANCE',
        message: 'Technician cannot accept their own cash handover',
      });
    }

    handover.status = 'ACCEPTED';
    if (Types.ObjectId.isValid(actorUserId)) {
      handover.acceptedBy = new Types.ObjectId(actorUserId);
    }
    handover.acceptedAt = new Date();
    return handover.save();
  }

  list(query: {
    localDate?: string;
    status?: CashHandoverStatus;
    branchIds?: unknown[];
  }) {
    const filter: Record<string, unknown> = {
      ...branchFilter(query.branchIds),
    };
    if (query.localDate) filter.localDate = query.localDate;
    if (query.status) filter.status = query.status;
    return this.handoverModel
      .find(filter)
      .sort({ localDate: -1, createdAt: -1 })
      .limit(100)
      .lean()
      .exec();
  }
}
