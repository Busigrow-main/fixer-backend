import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { branchFilter } from '../auth/guards/branch-scope.guard';
import { Booking, BookingDocument } from '../bookings/schemas/booking.schema';
import {
  CasePromise,
  CasePromiseDocument,
} from '../case-promise/schemas/case-promise.schema';
import { isValidCalendarDate } from '../common/calendar-date';
import { Receipt, ReceiptDocument } from '../money/schemas/receipt.schema';
import {
  JobExpense,
  JobExpenseDocument,
} from '../stock/schemas/job-expense.schema';
import {
  StockEntry,
  StockEntryDocument,
} from '../stock/schemas/stock-entry.schema';
import {
  SupplierCredit,
  SupplierCreditDocument,
} from '../stock/schemas/supplier.schema';
import { serviceDayKey } from '../technician-engine/technician-schedule';
import {
  Earning,
  EarningDocument,
} from '../technician-platform/schemas/earning.schema';
import {
  Technician,
  TechnicianDocument,
} from '../technicians/schemas/technician.schema';
import {
  SparePartUsage,
  SparePartUsageDocument,
} from '../visits/schemas/spare-part-usage.schema';
import { Visit, VisitDocument } from '../visits/schemas/visit.schema';
import { ErpService } from './erp.service';
import { DaySignoff, DaySignoffDocument } from './schemas/day-signoff.schema';

const DAY_MS = 86_400_000;
const MAX_DAYS = 92;
const paise = (rupees: unknown) => Math.round((Number(rupees) || 0) * 100);
const istStart = (day: string) => new Date(`${day}T00:00:00.000+05:30`);

/** Value a quarter (or half) of the way up the sorted list, interpolated. */
export function percentile(values: number[], share: number): number | null {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const at = (sorted.length - 1) * share;
  const low = Math.floor(at);
  const high = Math.ceil(at);
  return sorted[low] + (sorted[high] - sorted[low]) * (at - low);
}

type JobRow = {
  bookingId: string;
  technicianId: string | null;
  paidAt: Date;
  revenuePaise: number;
  refundPaise: number;
  partsPaise: number;
  technicianPaise: number;
  expensePaise: number;
  contributionPaise: number;
  /** Stock parts used with no known purchase cost: the profit is too high. */
  partsWithoutCost: number;
  minutes: number | null;
  firstTimeFix: boolean;
};

/** What the jobs of a period earned after direct costs. All money in paise. */
/** Ids are stored as given: panel-made visits hold text, app-made ones ObjectIds. */
const eitherForm = (ids: Types.ObjectId[]) =>
  ids.flatMap((id) => [id, String(id)]);

@Injectable()
export class BranchReportService {
  constructor(
    @InjectModel(Booking.name)
    private readonly bookings: Model<BookingDocument>,
    @InjectModel(Visit.name) private readonly visits: Model<VisitDocument>,
    @InjectModel(SparePartUsage.name)
    private readonly usages: Model<SparePartUsageDocument>,
    @InjectModel(Earning.name)
    private readonly earnings: Model<EarningDocument>,
    @InjectModel(Receipt.name)
    private readonly receipts: Model<ReceiptDocument>,
    @InjectModel(JobExpense.name)
    private readonly expenses: Model<JobExpenseDocument>,
    @InjectModel(StockEntry.name)
    private readonly entries: Model<StockEntryDocument>,
    @InjectModel(SupplierCredit.name)
    private readonly credits: Model<SupplierCreditDocument>,
    @InjectModel(CasePromise.name)
    private readonly promises: Model<CasePromiseDocument>,
    @InjectModel(Technician.name)
    private readonly technicians: Model<TechnicianDocument>,
    @InjectModel(DaySignoff.name)
    private readonly signoffs: Model<DaySignoffDocument>,
    private readonly erp: ErpService,
  ) {}

  private range(fromDay?: string, toDay?: string) {
    const last = toDay || serviceDayKey(new Date());
    const first = fromDay || `${last.slice(0, 8)}01`;
    if (!isValidCalendarDate(first) || !isValidCalendarDate(last))
      throw new BadRequestException('Dates must be real days as YYYY-MM-DD');
    const from = istStart(first);
    const to = new Date(istStart(last).getTime() + DAY_MS);
    const days = (to.getTime() - from.getTime()) / DAY_MS;
    if (days < 1 || days > MAX_DAYS)
      throw new BadRequestException(`Choose 1 to ${MAX_DAYS} days`);
    return { first, last, from, to };
  }

  /** Jobs paid in the period, with everything each one earned and cost to date. */
  private async jobs(
    from: Date,
    to: Date,
    scope: Record<string, unknown>,
  ): Promise<JobRow[]> {
    const inRange = { $gte: from, $lt: to };
    const bookings = await this.bookings
      .find({
        ...scope,
        $or: [
          { paidAt: inRange },
          { paidAt: null, jobClosed: true, jobClosedAt: inRange },
        ],
      })
      .select(
        'technicianId paidAt jobClosedAt arrivedAt invoiceData.totalAmount invoiceData.taxAmount',
      )
      .lean()
      .exec();
    const ids = bookings.map((b) => b._id);
    const byJob = { bookingId: { $in: eitherForm(ids) } };
    const [visits, earnings, refunds, expenses, consumables, followUps] =
      await Promise.all([
        this.visits.find(byJob).lean().exec(),
        this.earnings.find(byJob, { bookingId: 1, amount: 1 }).lean().exec(),
        this.receipts
          .find({ ...byJob, kind: 'REFUND' }, { bookingId: 1, amount: 1 })
          .lean()
          .exec(),
        this.expenses
          .find(
            { ...byJob, status: 'APPROVED' },
            { bookingId: 1, amountPaise: 1 },
          )
          .lean()
          .exec(),
        this.entries
          .find({ ...byJob, kind: 'CONSUMABLE' })
          .lean()
          .exec(),
        this.bookings
          .distinct('parentId', { parentId: { $in: eitherForm(ids) } })
          .exec(),
      ]);
    const usages = await this.usages
      .find({
        visitId: { $in: eitherForm(visits.map((v) => v._id)) },
        isThirdParty: { $ne: true },
      })
      .select('visitId quantity +unitCostPaise')
      .lean()
      .exec();

    const sum = <T extends { bookingId?: unknown }>(
      rows: T[],
      value: (row: T) => number,
    ) => {
      const totals = new Map<string, number>();
      for (const row of rows) {
        const key = String(row.bookingId as Types.ObjectId);
        totals.set(key, (totals.get(key) ?? 0) + value(row));
      }
      return totals;
    };
    const jobOfVisit = new Map(
      visits.map((v) => [String(v._id), v.bookingId] as const),
    );
    const parts = [
      ...usages.map((u) => ({
        bookingId: jobOfVisit.get(String(u.visitId)),
        units: u.quantity ?? 1,
        cost:
          u.unitCostPaise === undefined
            ? undefined
            : Math.round(u.unitCostPaise * (u.quantity ?? 1)),
      })),
      ...consumables.map((c) => ({
        bookingId: c.bookingId,
        units: -c.stockChange,
        cost: c.valuePaise,
      })),
    ];
    const partCost = sum(parts, (p) => p.cost ?? 0);
    const noCost = sum(parts, (p) => (p.cost === undefined ? p.units : 0));
    const pay = sum(earnings, (e) => paise(e.amount));
    const refunded = sum(refunds, (r) => r.amount);
    const spent = sum(expenses, (e) => e.amountPaise);
    const attended = sum(visits, (v) => (v.status === 'SCHEDULED' ? 0 : 1));
    const timed = visits.filter((v) => v.timeIn && v.timeOut);
    const minutes = sum(timed, (v) =>
      Math.max(0, (v.timeOut!.getTime() - v.timeIn!.getTime()) / 60_000),
    );
    const cameBack = new Set(followUps.map(String));

    return bookings.map((booking) => {
      const id = String(booking._id);
      const total = paise(booking.invoiceData?.totalAmount);
      const revenuePaise = total - paise(booking.invoiceData?.taxAmount);
      // Refunds include GST; only the part before GST was ever revenue.
      const refundPaise = total
        ? Math.round(((refunded.get(id) ?? 0) * revenuePaise) / total)
        : (refunded.get(id) ?? 0);
      const partsPaise = partCost.get(id) ?? 0;
      const technicianPaise = pay.get(id) ?? 0;
      const expensePaise = spent.get(id) ?? 0;
      return {
        bookingId: id,
        technicianId: booking.technicianId
          ? String(booking.technicianId)
          : null,
        paidAt: booking.paidAt ?? booking.jobClosedAt!,
        revenuePaise,
        refundPaise,
        partsPaise,
        technicianPaise,
        expensePaise,
        contributionPaise:
          revenuePaise -
          refundPaise -
          partsPaise -
          technicianPaise -
          expensePaise,
        partsWithoutCost: noCost.get(id) ?? 0,
        minutes: minutes.get(id) || this.sameDayMinutes(booking),
        firstTimeFix: (attended.get(id) ?? 0) <= 1 && !cameBack.has(id),
      };
    });
  }

  /** Arrival to close, for jobs without visit times. Overnight gaps are not work. */
  private sameDayMinutes(job: { arrivedAt?: Date; jobClosedAt?: Date }) {
    if (!job.arrivedAt || !job.jobClosedAt) return null;
    const ms = job.jobClosedAt.getTime() - job.arrivedAt.getTime();
    return ms > 0 &&
      serviceDayKey(job.arrivedAt) === serviceDayKey(job.jobClosedAt)
      ? ms / 60_000
      : null;
  }

  /** Salaries (spread over the days of their month), bonuses and other corrections. */
  private async payOutsideJobs(from: Date, to: Date) {
    const months = new Set<string>();
    for (let at = from.getTime(); at < to.getTime(); at += DAY_MS)
      months.add(serviceDayKey(new Date(at)).slice(0, 7));
    const [salaries, rest] = await Promise.all([
      this.earnings
        .find({ type: 'SALARY', forMonth: { $in: [...months] } })
        .lean()
        .exec(),
      this.earnings
        .find({
          bookingId: null,
          type: { $ne: 'SALARY' },
          earnedAt: { $gte: from, $lt: to },
        })
        .lean()
        .exec(),
    ]);
    const inMonth = (month: string) => {
      const [year, number] = month.split('-').map(Number);
      const start = istStart(`${month}-01`).getTime();
      const days = new Date(Date.UTC(year, number, 0)).getUTCDate();
      const overlap =
        Math.min(start + days * DAY_MS, to.getTime()) -
        Math.max(start, from.getTime());
      return Math.max(0, overlap) / (days * DAY_MS);
    };
    return (
      rest.reduce((total, row) => total + paise(row.amount), 0) +
      Math.round(
        salaries.reduce(
          (total, row) => total + paise(row.amount) * inMonth(row.forMonth!),
          0,
        ),
      )
    );
  }

  async report(fromDay?: string, toDay?: string, branchIds?: unknown[]) {
    const { first, last, from, to } = this.range(fromDay, toDay);
    const scope = branchFilter(branchIds);
    const scoped = Object.keys(scope).length > 0;
    const inRange = { $gte: from, $lt: to };
    const companyOnly = <T>(read: () => Promise<T[]>) =>
      scoped ? Promise.resolve<T[]>([]) : read();
    const [jobs, revisits, latePromises, writeOffs, credits, otherPay] =
      await Promise.all([
        this.jobs(from, to, scope),
        this.bookings
          .countDocuments({
            ...scope,
            parentId: { $ne: null },
            createdAt: inRange,
          })
          .exec(),
        this.promises
          .countDocuments({
            ...scope,
            status: 'PENDING',
            dueAt: { $lt: new Date() },
          })
          .exec(),
        // One stock room serves every branch, so only company totals carry these.
        companyOnly(() =>
          this.entries
            .find({
              kind: { $in: ['SCRAP', 'COUNT', 'SUPPLIER_RETURN'] },
              createdAt: inRange,
            })
            .lean()
            .exec(),
        ),
        companyOnly(() =>
          this.credits
            .find({
              status: { $in: ['CREDITED', 'REPLACED'] },
              settledAt: inRange,
            })
            .lean()
            .exec(),
        ),
        // Technicians have no branch, so pay outside jobs is a company cost.
        scoped ? Promise.resolve(0) : this.payOutsideJobs(from, to),
      ]);

    const add = (key: keyof JobRow) =>
      jobs.reduce((total, job) => total + Number(job[key]), 0);
    const lossPaise = writeOffs.reduce(
      (total, row) =>
        // A count can also find extra stock, which is a gain.
        total +
        (row.valuePaise ?? 0) *
          (row.stockChange > 0 && row.kind === 'COUNT' ? -1 : 1),
      0,
    );
    const creditPaise = credits.reduce(
      (total, row) =>
        total +
        (row.status === 'REPLACED'
          ? row.expectedPaise
          : (row.receivedPaise ?? 0)),
      0,
    );
    const contributionPaise = add('contributionPaise');

    const byTechnician = new Map<
      string,
      { payPaise: number; minutes: number; jobs: number }
    >();
    for (const job of jobs) {
      // A job without times would count its pay but not its hours.
      if (!job.technicianId || !job.minutes) continue;
      const row = byTechnician.get(job.technicianId) ?? {
        payPaise: 0,
        minutes: 0,
        jobs: 0,
      };
      row.payPaise += job.technicianPaise;
      row.minutes += job.minutes;
      row.jobs += 1;
      byTechnician.set(job.technicianId, row);
    }
    const names = new Map(
      (
        await this.technicians
          .find({ _id: { $in: [...byTechnician.keys()] } }, { name: 1 })
          .lean()
          .exec()
      ).map((t) => [String(t._id), t.name] as const),
    );
    const technicians = [...byTechnician].map(([technicianId, row]) => ({
      technicianId,
      name: names.get(technicianId) ?? null,
      jobs: row.jobs,
      hours: row.minutes / 60,
      perHourPaise: Math.round((row.payPaise * 60) / row.minutes),
    }));
    const hourly = technicians.map((t) => t.perHourPaise);
    const share = (part: number) => (jobs.length ? part / jobs.length : null);

    return {
      from: first,
      to: last,
      totals: {
        jobs: jobs.length,
        revenuePaise: add('revenuePaise'),
        refundPaise: add('refundPaise'),
        partsPaise: add('partsPaise'),
        technicianPaise: add('technicianPaise'),
        expensePaise: add('expensePaise'),
        contributionPaise,
        otherPayPaise: scoped ? null : otherPay,
        stockLossPaise: scoped ? null : lossPaise,
        supplierCreditPaise: scoped ? null : creditPaise,
        profitPaise: scoped
          ? contributionPaise
          : contributionPaise - otherPay - lossPaise + creditPaise,
        partsWithoutCost: add('partsWithoutCost'),
      },
      outcomes: {
        firstTimeFixShare: share(jobs.filter((j) => j.firstTimeFix).length),
        correctiveJobs: revisits,
        overduePromises: latePromises,
        contributionPerJobPaise: share(contributionPaise),
        technicianPerHourMedianPaise: percentile(hourly, 0.5),
        technicianPerHourP25Paise: percentile(hourly, 0.25),
        jobsWithoutTimes: jobs.filter((j) => !j.minutes).length,
      },
      technicians,
      // Worst first: those are the ones to look into.
      jobs: jobs
        .sort((a, b) => a.contributionPaise - b.contributionPaise)
        .slice(0, 200),
    };
  }

  // ---- Signing a day off ----

  private scopeKey(branchIds?: unknown[]) {
    return branchIds?.length ? branchIds.map(String).sort().join(',') : 'ALL';
  }

  async signoff(date: string, branchIds?: unknown[]) {
    return this.signoffs
      .findOne({ localDate: date, scope: this.scopeKey(branchIds) })
      .populate('signedBy', 'fullName')
      .lean()
      .exec();
  }

  /** Freeze the day's report. Open items are allowed, but need an explanation. */
  async sign(
    date: string,
    note: string | undefined,
    userId: string,
    branchIds?: unknown[],
  ) {
    if (date > serviceDayKey(new Date()))
      throw new BadRequestException('This day has not happened yet');
    const report = await this.erp.getDailyClose(date, branchIds);
    const openItems = Object.values(report.counts).reduce((a, b) => a + b, 0);
    if (openItems && !note?.trim())
      throw new BadRequestException(
        `${openItems} item(s) are still open. Write why the day can close.`,
      );
    try {
      await this.signoffs.create({
        localDate: report.date,
        scope: this.scopeKey(branchIds),
        report,
        openItems,
        note: note?.trim() || undefined,
        signedBy: new Types.ObjectId(userId),
        signedAt: new Date(),
      });
    } catch (error) {
      if ((error as { code?: number }).code === 11000)
        throw new ConflictException('This day is already signed');
      throw error;
    }
    return this.signoff(report.date, branchIds);
  }
}
