import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { branchFilter } from '../auth/guards/branch-scope.guard';
import type { StaffRole } from '../auth/staff-roles';
import { Booking, BookingDocument } from '../bookings/schemas/booking.schema';
import {
  CasePromise,
  CasePromiseDocument,
} from '../case-promise/schemas/case-promise.schema';
import {
  FeedbackFollowUp,
  FeedbackFollowUpDocument,
} from '../feedback/schemas/feedback-follow-up.schema';
import {
  CashHandover,
  CashHandoverDocument,
} from '../money/schemas/cash-handover.schema';
import { Receipt, ReceiptDocument } from '../money/schemas/receipt.schema';
import { OpsQueueService, OpsPendingReason } from '../ops/ops-queue.service';
import {
  PayRequest,
  PayRequestDocument,
} from '../pay/schemas/pay-request.schema';
import {
  ClockEvent,
  ClockEventDocument,
} from '../people/schemas/clock-event.schema';
import {
  Timesheet,
  TimesheetDocument,
} from '../people/schemas/timesheet.schema';
import { serviceDayKey } from '../technician-engine/technician-schedule';
import {
  Earning,
  EarningDocument,
} from '../technician-platform/schemas/earning.schema';
import {
  Settlement,
  SettlementDocument,
  SettlementStatus,
} from '../technician-platform/settlements/schemas/settlement.schema';
import {
  Technician,
  TechnicianDocument,
} from '../technicians/schemas/technician.schema';
import { User, UserDocument } from '../users/schemas/user.schema';
import {
  PartInventoryTransaction,
  PartInventoryTransactionDocument,
} from '../visits/schemas/part-inventory-transaction.schema';
import {
  TechnicianPartRequest,
  TechnicianPartRequestDocument,
} from '../visits/schemas/technician-part-request.schema';
import { Visit, VisitDocument } from '../visits/schemas/visit.schema';

/** Who is asking, and which branches they may see. */
export type DeskCaller = {
  role?: string;
  staffRoles?: string[];
  branchIds?: unknown[];
};

export type TodoItem = {
  id: string;
  kind: string;
  title: string;
  detail: string | null;
  ownerRole: StaffRole;
  bookingId: string | null;
  technicianId: string | null;
  since: Date | null;
  dueAt: Date | null;
  overdue: boolean;
  href: string;
};

export type TimelineEvent = {
  at: Date;
  kind: string;
  title: string;
  detail: string | null;
};

type Stamped = { createdAt?: Date };

const OPS_OWNER: Record<OpsPendingReason, StaffRole> = {
  UNASSIGNED: 'DISPATCH',
  ACCEPTED_NOT_STARTED: 'DISPATCH',
  OVERDUE_VISIT: 'DISPATCH',
  PARTS_WAIT: 'STORES',
  OVERDUE_REVIEW: 'SUPERVISOR',
};

const SETTLEMENT_STEP: Partial<Record<SettlementStatus, string>> = {
  [SettlementStatus.PREPARED]: 'Check and approve the settlement',
  [SettlementStatus.APPROVED]: 'Mark the settlement ready to pay',
  [SettlementStatus.PAYABLE]: 'Pay the settlement',
  [SettlementStatus.PAID]: 'Match the payout to the bank statement',
};

const SEARCH_LIMIT = 20;

/** The ERP desk: one to-do list, case search, and everything that happened on a case. */
@Injectable()
export class CaseDeskService {
  constructor(
    @InjectModel(Booking.name)
    private readonly bookings: Model<BookingDocument>,
    @InjectModel(CasePromise.name)
    private readonly promises: Model<CasePromiseDocument>,
    @InjectModel(TechnicianPartRequest.name)
    private readonly partRequests: Model<TechnicianPartRequestDocument>,
    @InjectModel(PartInventoryTransaction.name)
    private readonly partMoves: Model<PartInventoryTransactionDocument>,
    @InjectModel(FeedbackFollowUp.name)
    private readonly followUps: Model<FeedbackFollowUpDocument>,
    @InjectModel(Timesheet.name)
    private readonly timesheets: Model<TimesheetDocument>,
    @InjectModel(ClockEvent.name)
    private readonly clockEvents: Model<ClockEventDocument>,
    @InjectModel(PayRequest.name)
    private readonly payRequests: Model<PayRequestDocument>,
    @InjectModel(CashHandover.name)
    private readonly handovers: Model<CashHandoverDocument>,
    @InjectModel(Settlement.name)
    private readonly settlements: Model<SettlementDocument>,
    @InjectModel(Receipt.name)
    private readonly receipts: Model<ReceiptDocument>,
    @InjectModel(Earning.name)
    private readonly earnings: Model<EarningDocument>,
    @InjectModel(Visit.name)
    private readonly visits: Model<VisitDocument>,
    @InjectModel(Technician.name)
    private readonly technicians: Model<TechnicianDocument>,
    @InjectModel(User.name)
    private readonly users: Model<UserDocument>,
    private readonly ops: OpsQueueService,
  ) {}

  private canSee(caller: DeskCaller, ...roles: StaffRole[]) {
    return (
      caller.role === 'ADMIN' ||
      !!caller.staffRoles?.some(
        (role) => role === 'BRANCH_OWNER' || (roles as string[]).includes(role),
      )
    );
  }

  /** Everything someone must act on, most urgent first. Staff see only their team's. */
  async todo(caller: DeskCaller, now = new Date()) {
    const scope = branchFilter(caller.branchIds);
    const staff = await this.technicians
      .find({ employmentType: 'FIXXER_STAFF' }, { _id: 1 })
      .lean()
      .exec();

    const [
      ops,
      promises,
      requests,
      needsTime,
      followUps,
      timesheets,
      disputes,
      handovers,
      settlements,
    ] = await Promise.all([
      this.ops.listOverdue(),
      this.promises
        .find({ status: 'PENDING', ...scope })
        .lean<(CasePromise & Stamped & { _id: Types.ObjectId })[]>()
        .exec(),
      this.partRequests
        .find({ status: { $in: ['PENDING', 'APPROVED', 'PARTIALLY_ISSUED'] } })
        .lean<(TechnicianPartRequest & Stamped & { _id: Types.ObjectId })[]>()
        .exec(),
      this.bookings
        .find({
          technicianId: { $in: staff.map((t) => t._id) },
          status: 'ASSIGNED',
          scheduledStart: null,
          ...scope,
        })
        .select('technicianId createdAt assignedAt')
        .lean<(Booking & Stamped & { _id: Types.ObjectId })[]>()
        .exec(),
      this.followUps
        .find({ status: 'OPEN' })
        .lean<(FeedbackFollowUp & Stamped & { _id: Types.ObjectId })[]>()
        .exec(),
      this.timesheets
        .find({ status: 'DRAFT', localDate: { $lt: serviceDayKey(now) } })
        .lean()
        .exec(),
      this.payRequests
        .find({ status: 'OPEN' })
        .lean<(PayRequest & Stamped & { _id: Types.ObjectId })[]>()
        .exec(),
      this.handovers
        .find({ status: { $ne: 'ACCEPTED' }, ...scope })
        .lean<(CashHandover & Stamped & { _id: Types.ObjectId })[]>()
        .exec(),
      this.settlements
        .find({
          status: { $in: Object.keys(SETTLEMENT_STEP) },
          reconciliationStatus: { $ne: 'MATCHED' },
        })
        .lean<(Settlement & Stamped & { _id: Types.ObjectId })[]>()
        .exec(),
    ]);

    const items: Omit<TodoItem, 'overdue'>[] = [];
    const push = (
      item: Partial<TodoItem> &
        Pick<TodoItem, 'id' | 'kind' | 'title' | 'ownerRole' | 'href'>,
    ) =>
      items.push({
        detail: null,
        bookingId: null,
        technicianId: null,
        since: null,
        dueAt: null,
        ...item,
      });
    const bookingHref = (id: string) => `/admin/bookings/${id}`;

    for (const row of ops.data) {
      push({
        id: `ops:${row.bookingId}`,
        kind: row.reason,
        title: row.nextAction,
        ownerRole: OPS_OWNER[row.reason],
        bookingId: row.bookingId,
        since: new Date(row.firstPendingAt),
        dueAt: row.dueAt ? new Date(row.dueAt) : null,
        href: bookingHref(row.bookingId),
      });
    }
    for (const row of promises) {
      const bookingId = String(row.bookingId);
      push({
        id: `promise:${String(row._id)}`,
        kind: 'PROMISE',
        title: row.description || `Promise: ${row.type}`,
        detail: row.contacts?.length
          ? `${row.contacts.length} contact attempt(s), last ${row.contacts[row.contacts.length - 1].outcome}`
          : null,
        ownerRole: row.ownerRole || 'SUPPORT',
        bookingId,
        since: row.createdAt ?? null,
        dueAt: row.dueAt ?? null,
        href: `/admin/erp?bookingId=${bookingId}`,
      });
    }
    for (const row of requests) {
      push({
        id: `part:${String(row._id)}`,
        kind: 'PART_REQUEST',
        title:
          row.status === 'PENDING'
            ? 'Approve or deny the part request'
            : 'Hand over the approved part',
        detail: `${row.requestedQuantity} unit(s)`,
        ownerRole: 'STORES',
        bookingId: String(row.bookingId),
        technicianId: String(row.technicianId),
        since: row.createdAt ?? null,
        href: '/admin/part-requests',
      });
    }
    for (const row of needsTime) {
      push({
        id: `slot:${String(row._id)}`,
        kind: 'NEEDS_TIME',
        title: 'Give the job a time slot',
        ownerRole: 'DISPATCH',
        bookingId: String(row._id),
        technicianId: String(row.technicianId),
        since: row.assignedAt ?? row.createdAt ?? null,
        href: '/admin/schedule',
      });
    }
    for (const row of followUps) {
      push({
        id: `recovery:${String(row._id)}`,
        kind: 'RECOVERY',
        title: 'Follow up on poor feedback',
        ownerRole: 'SUPPORT',
        bookingId: String(row.bookingId),
        since: row.createdAt ?? null,
        dueAt: row.dueDate ?? null,
        href: '/admin/feedback',
      });
    }
    for (const row of timesheets) {
      push({
        id: `timesheet:${String(row._id)}`,
        kind: 'TIMESHEET',
        title: `Approve hours for ${row.localDate}`,
        ownerRole: 'SUPERVISOR',
        technicianId: String(row.technicianId),
        since: new Date(`${row.localDate}T00:00:00.000+05:30`),
        href: `/admin/people?date=${row.localDate}`,
      });
    }
    for (const row of disputes) {
      push({
        id: `pay:${String(row._id)}`,
        kind: 'PAY_REQUEST',
        title: 'Decide the pay request',
        detail: row.reason,
        ownerRole: 'FINANCE',
        bookingId: row.bookingId ? String(row.bookingId) : null,
        technicianId: String(row.technicianId),
        since: row.createdAt ?? null,
        href: '/admin/pay',
      });
    }
    for (const row of handovers) {
      push({
        id: `cash:${String(row._id)}`,
        kind: 'CASH_HANDOVER',
        title: 'Count and accept the cash handover',
        ownerRole: 'FINANCE',
        technicianId: String(row.technicianId),
        since: row.createdAt ?? null,
        href: '/admin/money',
      });
    }
    for (const row of settlements) {
      push({
        id: `settlement:${String(row._id)}`,
        kind: 'SETTLEMENT',
        title: SETTLEMENT_STEP[row.status] ?? 'Check the settlement',
        ownerRole: 'FINANCE',
        technicianId: String(row.technicianId),
        since: row.createdAt ?? null,
        href: '/admin/settlements',
      });
    }

    let visible = items.filter((item) => this.canSee(caller, item.ownerRole));
    if (Object.keys(scope).length) {
      // Rows that carry no branch of their own take their booking's branch.
      // shortcut: technicians have no branch, so technician-only rows (hours,
      // settlements) show to every branch; add Technician.branchId with branch two.
      const ids = [
        ...new Set(visible.flatMap((i) => (i.bookingId ? [i.bookingId] : []))),
      ];
      const own = new Set(
        (
          await this.bookings
            .find(
              {
                _id: { $in: ids.map((id) => new Types.ObjectId(id)) },
                ...scope,
              },
              { _id: 1 },
            )
            .lean()
            .exec()
        ).map((b) => String(b._id)),
      );
      visible = visible.filter((i) => !i.bookingId || own.has(i.bookingId));
    }

    const far = Number.MAX_SAFE_INTEGER;
    const data: TodoItem[] = visible
      .map((item) => ({ ...item, overdue: !!item.dueAt && item.dueAt < now }))
      .sort(
        (a, b) =>
          Number(b.overdue) - Number(a.overdue) ||
          (a.dueAt?.getTime() ?? far) - (b.dueAt?.getTime() ?? far) ||
          (a.since?.getTime() ?? far) - (b.since?.getTime() ?? far),
      );
    const technicianIds = [
      ...new Set(data.flatMap((i) => (i.technicianId ? [i.technicianId] : []))),
    ];
    const names = await this.technicians
      .find({ _id: { $in: technicianIds } }, { name: 1 })
      .lean()
      .exec();
    const nameOf = new Map(names.map((t) => [String(t._id), t.name]));
    return {
      data: data.map((item) => ({
        ...item,
        technicianName: item.technicianId
          ? (nameOf.get(item.technicianId) ?? null)
          : null,
      })),
      total: data.length,
      overdue: data.filter((i) => i.overdue).length,
    };
  }

  /** Find cases by phone, name, serial number, invoice number or booking id. */
  async search(query: string, branchIds?: unknown[]) {
    const q = String(query || '').trim();
    if (q.length < 3 || q.length > 100) {
      throw new BadRequestException('Type at least 3 characters');
    }
    const escape = (text: string) =>
      text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const text = new RegExp(escape(q), 'i');
    const digits = q.replace(/\D/g, '');
    // "+91 98765 43210" and "09876543210" are the same phone.
    const phone =
      /^[\d\s+()-]+$/.test(q) && digits.length >= 3
        ? new RegExp(escape(digits.slice(-10)))
        : text;
    const people = await this.users
      .find({ $or: [{ phone }, { fullName: text }] }, { _id: 1 })
      .limit(200)
      .lean()
      .exec();
    const rows = await this.bookings
      .find({
        ...branchFilter(branchIds),
        $or: [
          { contactPhone: phone },
          { userId: { $in: people.map((u) => u._id) } },
          { 'productDetails.serialNumber': text },
          { 'invoiceData.spareParts.serialNumber': text },
          { 'jobDetails.invoiceNumber': text },
          ...(Types.ObjectId.isValid(q) && q.length === 24
            ? [{ _id: new Types.ObjectId(q) }]
            : []),
        ],
      })
      .select(
        'status contactPhone createdAt scheduledStart productDetails.serialNumber jobDetails.invoiceNumber',
      )
      .populate('userId', 'fullName phone')
      .populate('serviceId', 'name')
      .populate('technicianId', 'name')
      .sort({ createdAt: -1 })
      .limit(SEARCH_LIMIT + 1)
      .lean()
      .exec();
    return {
      data: rows.slice(0, SEARCH_LIMIT),
      more: rows.length > SEARCH_LIMIT,
    };
  }

  /**
   * Everything recorded on one case, newest first. The caller must already have
   * checked that the booking is in the caller's branch.
   */
  async events(
    booking: Pick<Booking, 'changeHistory'> & Stamped & { _id: unknown },
    caller: DeskCaller,
  ): Promise<TimelineEvent[]> {
    const id = new Types.ObjectId(String(booking._id));
    const either = { bookingId: { $in: [id, String(id)] } };
    const seesPay = this.canSee(caller, 'FINANCE');
    const [visits, parts, promises, receipts, earnings, arrivals] =
      await Promise.all([
        this.visits.find(either).lean<(Visit & Stamped)[]>().exec(),
        this.partMoves
          .find(either)
          .populate('sparePartId', 'name')
          .lean<(PartInventoryTransaction & Stamped)[]>()
          .exec(),
        this.promises.find(either).lean<(CasePromise & Stamped)[]>().exec(),
        this.receipts.find(either).lean<(Receipt & Stamped)[]>().exec(),
        seesPay
          ? this.earnings.find(either).lean<(Earning & Stamped)[]>().exec()
          : [],
        this.clockEvents.find({ bookingId: id }).lean().exec(),
      ]);

    const events: TimelineEvent[] = [];
    const add = (
      at: Date | undefined | null,
      kind: string,
      title: string,
      detail?: string | null,
    ) => {
      if (at)
        events.push({ at: new Date(at), kind, title, detail: detail || null });
    };
    const rupees = (paise: number) => `₹${paise / 100}`;

    add(booking.createdAt, 'BOOKING', 'Booking created');
    for (const row of booking.changeHistory ?? []) {
      const next =
        row.next === null || typeof row.next === 'object'
          ? null
          : `now ${String(row.next)}`;
      add(
        row.at,
        'CHANGE',
        `${row.field} changed by ${row.actorRole.toLowerCase()}`,
        [next, row.reason].filter(Boolean).join('. '),
      );
    }
    for (const row of visits) {
      add(row.timeIn, 'VISIT', `Visit ${row.visitOrder} started`);
      add(
        row.timeOut,
        'VISIT',
        `Visit ${row.visitOrder} ended`,
        row.jobDescription,
      );
    }
    for (const row of parts) {
      const part = row.sparePartId as unknown as { name?: string } | null;
      add(
        row.createdAt,
        'PART',
        `Part ${row.type.toLowerCase()}: ${row.quantity} × ${part?.name ?? 'part'}`,
        [row.returnCondition?.toLowerCase(), row.reason]
          .filter(Boolean)
          .join('. '),
      );
    }
    for (const row of promises) {
      add(
        row.createdAt,
        'PROMISE',
        `Promise made: ${row.type}`,
        row.description,
      );
      for (const c of row.contacts ?? []) {
        add(c.at, 'CONTACT', `${c.channel}: ${c.outcome}`, c.note);
      }
      add(
        row.resolvedAt,
        'PROMISE',
        `Promise ${row.status.toLowerCase()}: ${row.type}`,
        row.resolution,
      );
    }
    for (const row of receipts) {
      add(
        row.recordedAt ?? row.createdAt,
        'MONEY',
        `${row.kind === 'REFUND' ? 'Refunded' : 'Collected'} ${rupees(Math.abs(row.amount))} by ${row.method}`,
        row.reason ?? row.reference,
      );
    }
    for (const row of earnings) {
      add(
        row.earnedAt,
        'PAY',
        `Technician pay ₹${row.amount} (${row.type})`,
        row.description,
      );
    }
    for (const row of arrivals) {
      add(row.capturedAt, 'ARRIVAL', 'Technician at the site', row.reason);
    }
    return events.sort((a, b) => b.at.getTime() - a.at.getTime());
  }
}
