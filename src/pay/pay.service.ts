import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { isValidCalendarDate } from '../common/calendar-date';
import {
  Timesheet,
  TimesheetDocument,
} from '../people/schemas/timesheet.schema';
import {
  Earning,
  EarningDocument,
  RateRef,
} from '../technician-platform/schemas/earning.schema';
import type { PayRates } from '../technician-platform/settlement';
import {
  SettlementItem,
  SettlementItemDocument,
} from '../technician-platform/settlements/schemas/settlement-item.schema';
import {
  Settlement,
  SettlementDocument,
  SettlementStatus,
} from '../technician-platform/settlements/schemas/settlement.schema';
import {
  Technician,
  TechnicianDocument,
} from '../technicians/schemas/technician.schema';
import { serviceDayKey } from '../technician-engine/technician-schedule';
import { PayTermsService } from './pay-terms.service';
import type { CreatePayRequestDto, CreateRateCardDto } from './pay.dto';
import { PayRequest, PayRequestDocument } from './schemas/pay-request.schema';
import { RateCard, RateCardDocument } from './schemas/rate-card.schema';

const DUPLICATE_KEY = 11000;

function objectId(id: string, name: string) {
  if (!Types.ObjectId.isValid(id))
    throw new NotFoundException(`${name} not found`);
  return new Types.ObjectId(id);
}

@Injectable()
export class PayService {
  constructor(
    @InjectModel(RateCard.name)
    private readonly cards: Model<RateCardDocument>,
    @InjectModel(PayRequest.name)
    private readonly requests: Model<PayRequestDocument>,
    @InjectModel(Earning.name)
    private readonly earnings: Model<EarningDocument>,
    @InjectModel(Settlement.name)
    private readonly settlements: Model<SettlementDocument>,
    @InjectModel(SettlementItem.name)
    private readonly items: Model<SettlementItemDocument>,
    @InjectModel(Timesheet.name)
    private readonly timesheets: Model<TimesheetDocument>,
    @InjectModel(Technician.name)
    private readonly technicians: Model<TechnicianDocument>,
    private readonly terms: PayTermsService,
  ) {}

  /** The rates for a job paid at `at`, and which rule they came from. */
  async ratesFor(
    technicianId: unknown,
    at: Date = new Date(),
  ): Promise<{ rates?: PayRates; ref: RateRef }> {
    const id = technicianId ? String(technicianId as string) : '';
    const tech = Types.ObjectId.isValid(id)
      ? await this.technicians.findById(id, { employmentType: 1 }).lean().exec()
      : null;
    const terms = tech
      ? await this.terms.inForce(tech._id, serviceDayKey(at))
      : null;
    // Paid by month or hour: the job itself pays nothing (own parts still do).
    if (terms?.mode === 'MONTHLY' || terms?.mode === 'HOURLY')
      return {
        rates: { labour: 0, parts: 0 },
        ref: { kind: 'PAY_TERMS', id: terms._id },
      };
    const card = tech
      ? await this.cards
          .findOne({
            status: 'ACTIVE',
            appliesTo: { $in: ['ALL', tech.employmentType ?? 'PARTNER'] },
            effectiveFrom: { $lte: at },
          })
          .sort({ effectiveFrom: -1, version: -1 })
          .lean()
          .exec()
      : null;
    if (!card) return { ref: { kind: 'LEGACY_V1' } };
    return {
      rates: {
        labour: card.labourPercent / 100,
        parts: card.partsPercent / 100,
      },
      ref: { kind: 'RATE_CARD', id: card._id, version: card.version },
    };
  }

  listCards() {
    return this.cards.find().sort({ version: -1 }).lean().exec();
  }

  async createCard(dto: CreateRateCardDto, adminId: string) {
    const last = await this.cards
      .findOne({}, { version: 1 })
      .sort({ version: -1 })
      .lean()
      .exec();
    try {
      return await this.cards.create({
        ...dto,
        effectiveFrom: new Date(dto.effectiveFrom),
        version: (last?.version ?? 0) + 1,
        createdBy: new Types.ObjectId(adminId),
      });
    } catch (error) {
      if ((error as { code?: number }).code === DUPLICATE_KEY)
        throw new ConflictException(
          'Another rate card was just added. Try again.',
        );
      throw error;
    }
  }

  async decideCard(id: string, approve: boolean, adminId: string) {
    const cardId = objectId(id, 'Rate card');
    const admin = new Types.ObjectId(adminId);
    const card = await this.cards.findById(cardId).lean().exec();
    if (!card) throw new NotFoundException('Rate card not found');
    if (approve && card.createdBy.equals(admin)) {
      throw new ForbiddenException(
        'Someone other than the person who wrote the rate card must approve it',
      );
    }
    const now = new Date();
    // A back-dated card would change what finished jobs should have paid.
    if (approve && card.effectiveFrom <= now) {
      throw new BadRequestException(
        'The start date has passed. Add a new rate card that starts later.',
      );
    }
    const updated = await this.cards
      .findOneAndUpdate(
        { _id: cardId, status: 'DRAFT' },
        {
          $set: {
            status: approve ? 'ACTIVE' : 'REJECTED',
            decidedBy: admin,
            decidedAt: now,
          },
        },
        { returnDocument: 'after' },
      )
      .exec();
    if (!updated)
      throw new ConflictException('This rate card is already decided');
    return updated;
  }

  listRequests(filter: { status?: string; technicianId?: string } = {}) {
    return this.requests
      .find({
        ...(filter.status ? { status: String(filter.status) } : {}),
        ...(filter.technicianId
          ? { technicianId: objectId(filter.technicianId, 'Technician') }
          : {}),
      })
      .populate('technicianId', 'name phone')
      .populate('earningId', 'amount type description earnedAt')
      .sort({ createdAt: -1 })
      .limit(200)
      .lean()
      .exec();
  }

  /** An admin asks for a pay correction. Someone else has to approve it. */
  async createRequest(dto: CreatePayRequestDto, adminId: string) {
    const technicianId = objectId(dto.technicianId, 'Technician');
    if (!(await this.technicians.exists({ _id: technicianId })))
      throw new NotFoundException('Technician not found');
    return this.insertRequest({
      key: `ADMIN:${dto.key}`,
      technicianId,
      earningId: dto.earningId ? new Types.ObjectId(dto.earningId) : undefined,
      bookingId: dto.bookingId ? new Types.ObjectId(dto.bookingId) : undefined,
      amount: dto.amount,
      reason: dto.reason.trim(),
      raisedByRole: 'ADMIN',
      raisedBy: new Types.ObjectId(adminId),
      proposedBy: new Types.ObjectId(adminId),
    });
  }

  /** A technician disputes one of their own pay lines. One open dispute per line. */
  dispute(technicianId: string, earningId: string, reason: string) {
    const technician = new Types.ObjectId(technicianId);
    return this.insertRequest({
      key: `DISPUTE:${earningId}`,
      technicianId: technician,
      earningId: objectId(earningId, 'Earning'),
      reason: reason.trim(),
      raisedByRole: 'TECHNICIAN',
      raisedBy: technician,
    });
  }

  private async insertRequest(
    row: Partial<PayRequest> & Pick<PayRequest, 'key' | 'technicianId'>,
  ) {
    let { bookingId } = row;
    if (row.earningId) {
      const earning = await this.earnings
        .findOne({ _id: row.earningId, technicianId: row.technicianId })
        .lean()
        .exec();
      if (!earning) throw new NotFoundException('Earning not found');
      bookingId = earning.bookingId;
    }
    try {
      return await this.requests.create({ ...row, bookingId });
    } catch (error) {
      if ((error as { code?: number }).code !== DUPLICATE_KEY) throw error;
      const first = await this.requests.findOne({ key: row.key }).exec();
      const same =
        first &&
        first.technicianId.equals(row.technicianId) &&
        (row.raisedByRole === 'TECHNICIAN' || first.amount === row.amount);
      if (!same)
        throw new ConflictException(
          'This key was used for another pay request',
        );
      return first;
    }
  }

  /** Set what a dispute would pay. The person who sets it cannot approve it. */
  async proposeAmount(id: string, amount: number, adminId: string) {
    const updated = await this.requests
      .findOneAndUpdate(
        { _id: objectId(id, 'Pay request'), status: 'OPEN' },
        { $set: { amount, proposedBy: new Types.ObjectId(adminId) } },
        { returnDocument: 'after' },
      )
      .exec();
    if (!updated) throw new ConflictException('This pay request is not open');
    return updated;
  }

  /** Approving adds one new ADJUSTMENT earning, which the next settlement picks up. */
  async decideRequest(
    id: string,
    approve: boolean,
    note: string | undefined,
    adminId: string,
  ) {
    const requestId = objectId(id, 'Pay request');
    const admin = new Types.ObjectId(adminId);
    if (!approve && !note?.trim())
      throw new BadRequestException('Say why it is rejected');
    const session = await this.requests.db.startSession();
    try {
      return await session.withTransaction(async () => {
        const request = await this.requests
          .findById(requestId)
          .session(session)
          .exec();
        if (!request) throw new NotFoundException('Pay request not found');
        if (request.status !== 'OPEN')
          throw new ConflictException('This pay request is already decided');
        const now = new Date();
        if (approve) {
          if (!request.amount)
            throw new BadRequestException('Set the amount first');
          if (
            request.raisedBy.equals(admin) ||
            request.proposedBy?.equals(admin)
          )
            throw new ForbiddenException(
              'Someone other than the person who set the amount must approve it',
            );
          const [earning] = await this.earnings.create(
            [
              {
                technicianId: request.technicianId,
                bookingId: request.bookingId,
                amount: request.amount,
                type: request.forMonth ? 'SALARY' : 'ADJUSTMENT',
                forMonth: request.forMonth,
                paymentMethod: 'ONLINE',
                description: request.reason,
                earnedAt: now,
                sourceKey: `PAY_REQUEST:${String(request._id)}`,
                correctsId: request.earningId,
              },
            ],
            { session },
          );
          request.adjustmentEarningId = earning._id;
        }
        request.status = approve ? 'APPROVED' : 'REJECTED';
        request.decidedBy = admin;
        request.decidedAt = now;
        request.decisionNote = note?.trim() || undefined;
        return request.save({ session });
      });
    } finally {
      await session.endSession();
    }
  }

  /** One technician's pay for a period: lines, hours, disputes and payouts. */
  async statement(technicianId: string, fromDate: string, toDate: string) {
    const technician = objectId(technicianId, 'Technician');
    if (
      !isValidCalendarDate(fromDate) ||
      !isValidCalendarDate(toDate) ||
      fromDate > toDate
    )
      throw new BadRequestException(
        'from and to must be real days as YYYY-MM-DD',
      );
    const from = new Date(`${fromDate}T00:00:00.000+05:30`);
    const to = new Date(
      new Date(`${toDate}T00:00:00.000+05:30`).getTime() + 86_400_000,
    );
    const tech = await this.technicians
      .findById(technician, { name: 1, phone: 1, employmentType: 1 })
      .lean()
      .exec();
    if (!tech) throw new NotFoundException('Technician not found');

    const [lines, all, claims, settlements, timesheets, requests] =
      await Promise.all([
        this.earnings
          .find({ technicianId: technician, earnedAt: { $gte: from, $lt: to } })
          .sort({ earnedAt: 1, _id: 1 })
          .lean()
          .exec(),
        this.earnings
          .find(
            { technicianId: technician, earnedAt: { $lt: to } },
            { amount: 1 },
          )
          .lean()
          .exec(),
        this.items
          .find({
            technicianId: technician,
            claimStatus: { $in: ['CLAIMED', 'FINALIZED'] },
          })
          .lean()
          .exec(),
        this.settlements
          .find({ technicianId: technician })
          .sort({ settlementDate: -1 })
          .lean()
          .exec(),
        this.timesheets
          .find({
            technicianId: technician,
            localDate: { $gte: fromDate, $lte: toDate },
          })
          .sort({ localDate: 1 })
          .lean()
          .exec(),
        this.requests
          .find({ technicianId: technician, status: 'OPEN' })
          .lean()
          .exec(),
      ]);

    const settlementOf = new Map(
      claims.map((c) => [String(c.earningId), String(c.settlementId)]),
    );
    const statusOf = new Map(settlements.map((s) => [String(s._id), s.status]));
    const paid = (earningId: unknown) =>
      [SettlementStatus.PAID, SettlementStatus.RECONCILED].includes(
        statusOf.get(
          settlementOf.get(String(earningId)) ?? '',
        ) as SettlementStatus,
      );
    const held = new Set(requests.map((r) => String(r.earningId)));
    const sum = (rows: { amount: number }[]) =>
      Math.round(rows.reduce((total, row) => total + row.amount, 0) * 100) /
      100;

    return {
      technician: tech,
      from: fromDate,
      to: toDate,
      lines: lines.map((line) => ({
        ...line,
        settlementStatus:
          statusOf.get(settlementOf.get(String(line._id)) ?? '') ?? null,
        paid: paid(line._id),
        disputed: held.has(String(line._id)),
      })),
      total: sum(lines),
      /** Everything earned up to the end date that no paid settlement covers. */
      notYetPaid: sum(all.filter((row) => !paid(row._id))),
      settlements: settlements.filter(
        (s) => s.settlementDate >= fromDate && s.settlementDate <= toDate,
      ),
      timesheets,
      openRequests: requests,
    };
  }
}
