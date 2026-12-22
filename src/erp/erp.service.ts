import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { branchFilter } from '../auth/guards/branch-scope.guard';
import { InjectModel } from '@nestjs/mongoose';
import { isValidCalendarDate } from '../common/calendar-date';
import { MoneyService } from '../money/money.service';
import { Model, Types } from 'mongoose';
import { stripFixxerCodeSecrets } from '../bookings/fixxer-code';
import { Booking, BookingDocument } from '../bookings/schemas/booking.schema';
import {
  CasePromise,
  CasePromiseDocument,
} from '../case-promise/schemas/case-promise.schema';
import {
  Technician,
  TechnicianDocument,
} from '../technicians/schemas/technician.schema';
import {
  TechnicianPartRequest,
  TechnicianPartRequestDocument,
} from '../visits/schemas/technician-part-request.schema';
import {
  Earning,
  EarningDocument,
} from '../technician-platform/schemas/earning.schema';
import {
  SettlementItem,
  SettlementItemClaimStatus,
  SettlementItemDocument,
} from '../technician-platform/settlements/schemas/settlement-item.schema';
import {
  LIVE_JOB_STATUSES,
  TechnicianEngineError,
} from '../technician-engine/technician-engine';
import { TechnicianScheduleService } from '../technician-engine/technician-schedule.service';
import {
  SERVICE_UTC_OFFSET_MINUTES,
  assertNotInPast,
  assertValidSlot,
  isFixxerStaff,
  isWithinWorkingHours,
  nextAvailableHourlySlot,
  planPushAfter,
  serviceDayKey,
  type ScheduledJob,
  type SlotWindow,
} from '../technician-engine/technician-schedule';

const CLOSE_LIST_LIMIT = 100;
const DAY_MS = 24 * 60 * 60 * 1000;

function formatIstHm(at: Date): string {
  return new Date(at.getTime() + SERVICE_UTC_OFFSET_MINUTES * 60_000)
    .toISOString()
    .slice(11, 16);
}

/** IST calendar day; today when omitted, refused when it is not a real date. */
function istDayRange(dateParam?: string): {
  date: string;
  from: Date;
  to: Date;
} {
  const date = dateParam || serviceDayKey(new Date());
  if (!isValidCalendarDate(date)) {
    throw new BadRequestException('date must be a real day as YYYY-MM-DD');
  }
  const from = new Date(`${date}T00:00:00.000+05:30`);
  return { date, from, to: new Date(from.getTime() + DAY_MS) };
}

@Injectable()
export class ErpService {
  constructor(
    @InjectModel(Booking.name)
    private readonly bookingModel: Model<BookingDocument>,
    @InjectModel(CasePromise.name)
    private readonly casePromiseModel: Model<CasePromiseDocument>,
    @InjectModel(Technician.name)
    private readonly technicianModel: Model<TechnicianDocument>,
    @InjectModel(TechnicianPartRequest.name)
    private readonly partRequestModel: Model<TechnicianPartRequestDocument>,
    @InjectModel(Earning.name)
    private readonly earningModel: Model<EarningDocument>,
    @InjectModel(SettlementItem.name)
    private readonly settlementItemModel: Model<SettlementItemDocument>,
    private readonly schedule: TechnicianScheduleService,
    private readonly money: MoneyService,
  ) {}

  async getWorklist(
    branchIds?: unknown[],
    pageParam?: string,
    limitParam?: string,
  ) {
    const filter: Record<string, unknown> = {
      status: { $in: ['ASSIGNED', 'EN_ROUTE', 'IN_PROGRESS'] },
      ...branchFilter(branchIds),
    };
    const page = Math.max(1, parseInt(pageParam ?? '1', 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(limitParam ?? '50', 10) || 50),
    );

    const [data, total] = await Promise.all([
      this.bookingModel
        .find(filter)
        .populate('technicianId', 'name phone')
        .populate('serviceId', 'name')
        .sort({ scheduledStart: 1, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean()
        .exec(),
      this.bookingModel.countDocuments(filter).exec(),
    ]);
    return { data, pagination: { page, limit, total } };
  }

  async getCaseTimeline(bookingId: string, branchIds?: unknown[]) {
    if (!bookingId || !Types.ObjectId.isValid(bookingId)) {
      throw new NotFoundException('Booking not found');
    }
    const scope = branchFilter(branchIds);
    // The booking itself must be in the caller's branch, not only its promises.
    const booking = await this.bookingModel
      .findOne({ _id: bookingId, ...scope })
      .populate('serviceId', 'name')
      .populate('technicianId', 'name')
      .lean()
      .exec();
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    const bookingObjectId = new Types.ObjectId(bookingId);
    const promises = await this.casePromiseModel
      .find({
        bookingId: { $in: [bookingObjectId, bookingId] },
        ...scope,
      })
      .populate('ownerId', 'fullName phone role')
      .populate('createdBy', 'fullName phone role')
      .sort({ createdAt: -1 })
      .lean()
      .exec();

    return { booking: stripFixxerCodeSecrets(booking), promises };
  }

  /**
   * Dry run of `BookingsService.rescheduleSlot` / `applyShifts`.
   * Returns the cascades that would be written — never mutates bookings.
   */
  async getChangePreview(
    bookingId: string,
    newStartParam: string,
    newEndParam: string,
    branchIds?: unknown[],
  ) {
    if (!bookingId || !Types.ObjectId.isValid(bookingId)) {
      throw new NotFoundException('Booking not found');
    }
    const newStart = new Date(newStartParam);
    const newEnd = new Date(newEndParam);
    if (
      Number.isNaN(newStart.getTime()) ||
      Number.isNaN(newEnd.getTime()) ||
      newEnd.getTime() <= newStart.getTime()
    ) {
      throw new BadRequestException(
        'newStart and newEnd must be valid ISO times with end after start',
      );
    }

    const scope = branchFilter(branchIds);
    const booking = await this.bookingModel
      .findOne({ _id: bookingId, ...scope })
      .lean()
      .exec();
    if (!booking) throw new NotFoundException('Booking not found');
    if (!booking.technicianId) {
      throw new BadRequestException(
        'Assign a technician before previewing a time change',
      );
    }

    const technicianId = String(booking.technicianId);
    const tech = await this.technicianModel
      .findById(technicianId)
      .lean()
      .exec();
    if (!isFixxerStaff(tech)) {
      throw new BadRequestException(
        'Time slots are only used for Fixxer technicians',
      );
    }

    const status = String(booking.status || '').toUpperCase();
    const live = (LIVE_JOB_STATUSES as readonly string[]).includes(status);
    if (status !== 'ASSIGNED' && !live) {
      throw new BadRequestException(
        'Only an active job (assigned, on the way or in progress) can be re-timed',
      );
    }

    let requested: SlotWindow;
    try {
      const input =
        live && booking.scheduledStart
          ? { start: booking.scheduledStart, end: newEnd }
          : { start: newStart, end: newEnd };
      requested = assertValidSlot(input);
      if (live) {
        if (requested.end.getTime() <= Date.now()) {
          throw new BadRequestException('The new end time has already passed');
        }
      } else {
        assertNotInPast(requested, new Date());
      }
    } catch (err) {
      if (err instanceof BadRequestException) throw err;
      if (err instanceof TechnicianEngineError) {
        throw new BadRequestException(err.message);
      }
      throw err;
    }

    const now = new Date();
    const jobs = await this.schedule.jobsForTechnicianDay(
      technicianId,
      requested.start,
    );

    let proposed = requested;
    let autoShiftedHours = 0;
    let cascades: {
      bookingId: string;
      from: { start: Date; end: Date };
      to: { start: Date; end: Date };
    }[] = [];
    let overflow: string[] = [];

    if (!live) {
      const plan = nextAvailableHourlySlot(requested, jobs, bookingId);
      if (!plan) {
        throw new BadRequestException(
          'No free same-day slot fits this window before 9 PM',
        );
      }
      proposed = plan.window;
      autoShiftedHours = plan.shiftedHours;
    } else {
      const simulated: ScheduledJob[] = jobs.map((job) =>
        job.bookingId === bookingId
          ? { ...job, start: proposed.start, end: proposed.end }
          : job,
      );
      if (!simulated.some((job) => job.bookingId === bookingId)) {
        simulated.push({
          bookingId,
          status,
          start: proposed.start,
          end: proposed.end,
        });
      }
      const plan = planPushAfter(simulated, bookingId, now);
      cascades = plan.shifts.map((shift) => ({
        bookingId: shift.bookingId,
        from: { start: shift.from.start, end: shift.from.end },
        to: { start: shift.to.start, end: shift.to.end },
      }));
      overflow = plan.overflow;
    }

    const customersToNotify = Array.from(
      new Set([bookingId, ...cascades.map((c) => c.bookingId)]),
    );

    return {
      bookingId,
      rev: Number(booking.rev) || 0,
      live,
      proposed: { start: proposed.start, end: proposed.end },
      autoShiftedHours,
      outsideWorkingHours: !isWithinWorkingHours(proposed),
      cascades,
      overflow,
      customersToNotify,
      reservationsReleased: [] as string[],
      reapprovalNeeded: false,
    };
  }

  async getReadiness(branchIds?: unknown[], bookingId?: string) {
    if (bookingId) {
      return this.getBookingReadiness(bookingId, branchIds);
    }

    const filter = branchFilter(branchIds);

    const [activeJobs, pendingPromises] = await Promise.all([
      this.bookingModel
        .countDocuments({
          status: { $in: ['EN_ROUTE', 'IN_PROGRESS'] },
          ...filter,
        })
        .exec(),
      this.casePromiseModel
        .countDocuments({
          status: 'PENDING',
          ...filter,
        })
        .exec(),
    ]);

    return {
      activeJobs,
      pendingPromises,
      timestamp: new Date(),
    };
  }

  /**
   * Per-booking readiness (R6 / architecture readiness/:bookingId).
   * Blockers from assignment, slot, open parts and pending promises; shortlist
   * from free Fixxer staff when the job still needs a technician or a slot.
   */
  async getBookingReadiness(bookingId: string, branchIds?: unknown[]) {
    if (!bookingId || !Types.ObjectId.isValid(bookingId)) {
      throw new NotFoundException('Booking not found');
    }
    const scope = branchFilter(branchIds);
    const booking = await this.bookingModel
      .findOne({ _id: bookingId, ...scope })
      .lean()
      .exec();
    if (!booking) throw new NotFoundException('Booking not found');

    const status = String(booking.status || '').toUpperCase();
    const blockers: string[] = [];
    const technicianId = booking.technicianId
      ? String(booking.technicianId)
      : '';

    if (!technicianId) {
      blockers.push('No technician assigned');
    } else {
      const tech = await this.technicianModel
        .findById(technicianId)
        .lean()
        .exec();
      if (isFixxerStaff(tech)) {
        if (!booking.scheduledStart || !booking.scheduledEnd) {
          blockers.push('Fixxer staff job needs a time slot');
        }
        if (tech?.availabilityStatus === 'UNAVAILABLE') {
          blockers.push('Assigned technician is marked unavailable');
        } else if (booking.scheduledStart && booking.scheduledEnd) {
          const check = await this.schedule.checkSlot(
            technicianId,
            { start: booking.scheduledStart, end: booking.scheduledEnd },
            bookingId,
          );
          if (check.offRota)
            blockers.push(
              'Assigned technician is unavailable: slot is outside their shift',
            );
        }
      }
    }

    const bookingObjectId = new Types.ObjectId(bookingId);
    const [pendingPromiseCount, openParts] = await Promise.all([
      this.casePromiseModel
        .countDocuments({
          bookingId: { $in: [bookingObjectId, bookingId] },
          status: 'PENDING',
          ...scope,
        })
        .exec(),
      this.partRequestModel
        .find({
          bookingId: { $in: [bookingObjectId, bookingId] },
          status: {
            $in: ['PENDING', 'APPROVED', 'PARTIALLY_ISSUED', 'ISSUED'],
          },
        })
        .select(
          'status issuedQuantity consumedQuantity unusedReturnedQuantity defectiveReturnedQuantity approvedQuantity',
        )
        .lean()
        .exec(),
    ]);

    if (pendingPromiseCount > 0) {
      blockers.push(
        `${pendingPromiseCount} pending promise${pendingPromiseCount === 1 ? '' : 's'}`,
      );
    }

    let outstandingParts = 0;
    let awaitingIssue = 0;
    let awaitingApproval = 0;
    for (const row of openParts) {
      if (row.status === 'PENDING') {
        awaitingApproval += 1;
        continue;
      }
      const outstanding =
        Number(row.issuedQuantity || 0) -
        Number(row.consumedQuantity || 0) -
        Number(row.unusedReturnedQuantity || 0) -
        Number(row.defectiveReturnedQuantity || 0);
      if (outstanding > 0) outstandingParts += outstanding;
      const toIssue =
        Number(row.approvedQuantity || 0) - Number(row.issuedQuantity || 0);
      if (toIssue > 0) awaitingIssue += toIssue;
    }
    if (awaitingApproval > 0) {
      blockers.push(
        `${awaitingApproval} part request${awaitingApproval === 1 ? '' : 's'} awaiting approval`,
      );
    }
    if (awaitingIssue > 0) {
      blockers.push(`${awaitingIssue} approved unit(s) not yet issued`);
    }
    if (outstandingParts > 0) {
      blockers.push(
        `${outstandingParts} issued unit(s) not consumed or returned`,
      );
    }

    const needsShortlist =
      !technicianId ||
      blockers.some(
        (b) => b.includes('time slot') || b.includes('unavailable'),
      );

    let shortlist: { technicianId: string; name: string; why: string[] }[] = [];
    if (needsShortlist) {
      const zip =
        (booking as { addressData?: { zip?: string } }).addressData?.zip ||
        undefined;
      const windowStart =
        booking.scheduledStart instanceof Date
          ? booking.scheduledStart
          : this.nextFreeHour(new Date());
      const durationMs =
        booking.scheduledStart && booking.scheduledEnd
          ? Math.max(
              60 * 60 * 1000,
              new Date(booking.scheduledEnd).getTime() -
                new Date(booking.scheduledStart).getTime(),
            )
          : 60 * 60 * 1000;
      const window: SlotWindow = {
        start: windowStart,
        end: new Date(windowStart.getTime() + durationMs),
      };
      const free = await this.schedule.freeStaffFor(
        window,
        technicianId || undefined,
        bookingId,
        zip ? { zip } : undefined,
      );
      shortlist = free.slice(0, 5).map((tech) => {
        const why = [
          `free ${formatIstHm(window.start)}-${formatIstHm(window.end)}`,
        ];
        if (zip) why.push(`zone: ${zip}`);
        return {
          technicianId: tech._id,
          name: tech.name,
          why,
        };
      });
    }

    return {
      bookingId,
      ready: blockers.length === 0,
      blockers,
      shortlist,
      status,
      timestamp: new Date(),
    };
  }

  /** Next full hour from 10 AM to 7 PM IST; tomorrow 10 AM when today is over. */
  private nextFreeHour(now: Date): Date {
    const hour = 60 * 60 * 1000;
    const opens = istDayRange().from.getTime() + 10 * hour;
    const next = Math.max(
      opens,
      opens + Math.ceil((now.getTime() - opens) / hour) * hour,
    );
    return new Date(next <= opens + 9 * hour ? next : opens + DAY_MS);
  }

  /**
   * Daily close: everything still open for the day. Stock not returned, promises,
   * earnings in no settlement, cash not handed over, bank lines, failed payouts.
   */
  async getDailyClose(dateParam?: string, branchIds?: unknown[]) {
    const { date, from, to } = istDayRange(dateParam);
    const scope = branchFilter(branchIds);
    const scoped = Object.keys(scope).length > 0;

    const branchBookingIds = scoped
      ? (
          await this.bookingModel
            .find({ ...scope }, { _id: 1 })
            .lean()
            .exec()
        ).map((row) => row._id)
      : null;

    const stockFilter: Record<string, unknown> = {
      status: { $in: ['APPROVED', 'PARTIALLY_ISSUED', 'ISSUED'] },
      $expr: {
        $gt: [
          {
            $subtract: [
              '$issuedQuantity',
              {
                $add: [
                  '$consumedQuantity',
                  '$unusedReturnedQuantity',
                  '$defectiveReturnedQuantity',
                ],
              },
            ],
          },
          0,
        ],
      },
    };
    if (branchBookingIds) {
      stockFilter.bookingId = { $in: branchBookingIds };
    }

    const promiseFilter: Record<string, unknown> = {
      status: 'PENDING',
      ...scope,
    };

    const [
      stockNotReturned,
      pendingPromises,
      dayEarnings,
      stockCount,
      promiseCount,
      money,
    ] = await Promise.all([
      this.partRequestModel
        .find(stockFilter)
        .select(
          'bookingId technicianId sparePartId issuedQuantity consumedQuantity unusedReturnedQuantity defectiveReturnedQuantity status updatedAt',
        )
        .sort({ updatedAt: -1 })
        .limit(CLOSE_LIST_LIMIT)
        .lean()
        .exec(),
      this.casePromiseModel
        .find(promiseFilter)
        .select('bookingId type status description ownerId createdAt branchId')
        .sort({ createdAt: -1 })
        .limit(CLOSE_LIST_LIMIT)
        .lean()
        .exec(),
      this.earningModel
        .find({
          earnedAt: { $gte: from, $lt: to },
          ...(branchBookingIds ? { bookingId: { $in: branchBookingIds } } : {}),
        })
        .select('technicianId bookingId amount type earnedAt sourceKey')
        .sort({ earnedAt: -1 })
        .lean()
        .exec(),
      this.partRequestModel.countDocuments(stockFilter).exec(),
      this.casePromiseModel.countDocuments(promiseFilter).exec(),
      this.money.closeSummary(scope, from, to),
    ]);

    const earningIds = dayEarnings.map((row) => row._id);
    const claimed =
      earningIds.length === 0
        ? []
        : await this.settlementItemModel
            .find({
              earningId: { $in: earningIds },
              claimStatus: {
                $in: [
                  SettlementItemClaimStatus.CLAIMED,
                  SettlementItemClaimStatus.FINALIZED,
                ],
              },
            })
            .select('earningId')
            .lean()
            .exec();
    const claimedIds = new Set(claimed.map((row) => String(row.earningId)));
    const unsettled = dayEarnings.filter(
      (row) => !claimedIds.has(String(row._id)),
    );
    const earningsNotInSettlement = unsettled
      .slice(0, CLOSE_LIST_LIMIT)
      .map((row) => ({
        earningId: String(row._id),
        technicianId: String(row.technicianId),
        bookingId: row.bookingId ? String(row.bookingId) : null,
        amount: row.amount,
        type: row.type,
        earnedAt: row.earnedAt,
        sourceKey: row.sourceKey ?? null,
      }));

    return {
      date,
      timezone: 'Asia/Kolkata',
      utcOffsetMinutes: SERVICE_UTC_OFFSET_MINUTES,
      stockNotReturned: stockNotReturned.map((row) => {
        const outstanding =
          Number(row.issuedQuantity || 0) -
          Number(row.consumedQuantity || 0) -
          Number(row.unusedReturnedQuantity || 0) -
          Number(row.defectiveReturnedQuantity || 0);
        return {
          requestId: String(row._id),
          bookingId: String(row.bookingId),
          technicianId: String(row.technicianId),
          sparePartId: String(row.sparePartId),
          status: row.status,
          outstanding,
          href: '/admin/part-requests',
        };
      }),
      pendingPromises: pendingPromises.map((row) => ({
        promiseId: String(row._id),
        bookingId: String(row.bookingId),
        type: row.type,
        description: row.description ?? null,
        createdAt: (row as { createdAt?: Date }).createdAt ?? null,
        href: `/admin/erp?bookingId=${String(row.bookingId)}`,
      })),
      earningsNotInSettlement,
      cashInHand: money.cashInHand,
      cashHandovers: money.cashHandovers,
      unmatchedBankLines: money.unmatchedBankLines,
      payoutIssues: money.payoutIssues,
      // Real totals: the lists above stop at a limit.
      counts: {
        stockNotReturned: stockCount,
        pendingPromises: promiseCount,
        earningsNotInSettlement: unsettled.length,
        cashInHand: money.cashInHand.length,
        cashHandovers: money.cashHandovers.length,
        unmatchedBankLines: money.bankLineCount,
        payoutIssues: money.payoutIssues.length,
      },
    };
  }
}
