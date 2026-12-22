import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  Optional,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ClientSession, Model, Types } from 'mongoose';
import { Booking, BookingDocument, revMatch } from './schemas/booking.schema';
import { User, UserDocument } from '../users/schemas/user.schema';
import { Service, ServiceDocument } from '../services/schemas/service.schema';
import {
  Technician,
  TechnicianDocument,
} from '../technicians/schemas/technician.schema';
import { WarrantiesService } from '../warranties/warranties.service';
import { JobDispatchService } from '../technician-platform/dispatch/job-dispatch.service';
import { NotificationDispatchService } from '../technician-platform/common/notification-dispatch.service';
import { VisitsService } from '../visits/visits.service';
import {
  collectPartsFromVisits,
  computeTechnicianSettlement,
} from '../technician-platform/settlement';
import { CustomerAppliancesService } from '../customer-appliances/customer-appliances.service';
import {
  CasePromise,
  CasePromiseDocument,
} from '../case-promise/schemas/case-promise.schema';
import {
  buildCustomerPricingSummary,
  getCustomerStatusView,
  pickUpcomingVisitSchedule,
  resolveExpectedArrival,
  resolveFrozenEstimatedAmount,
  sanitizeTechnicianForCustomer,
  statusRequiresTechnician,
} from './customer-booking.helpers';
import { ServiceablePincodesService } from '../serviceable-pincodes/serviceable-pincodes.service';
import { BillEmailService } from './bill-email.service';
import {
  decryptFixxerCode,
  fixxerCodesMatch,
  issueFixxerCode,
  stripFixxerCodeSecrets,
} from './fixxer-code';
import { buildJobSheetDefaults, partsFromVisits } from './job-sheet-defaults';
import { TechnicianEngineService } from '../technician-engine/technician-engine.service';
import {
  assertAssignableTechnician,
  assertBookingAssignable,
  TechnicianEngineError,
  activeJobQuery,
  liveJobQuery,
  assertBookingStatusTransition,
  isTechOccupyingStatus,
} from '../technician-engine/technician-engine';
import {
  SlotWindow,
  assertNotInPast,
  assertValidSlot,
  isWithinWorkingHours,
  describeSlotClash,
  isFixxerStaff,
  nextAvailableHourlySlot,
  planOverrunShift,
  planPushAfter,
  SlotShift,
} from '../technician-engine/technician-schedule';
import {
  SlotCheck,
  SlotEligibility,
  TechnicianScheduleService,
  slotCheckHasClash,
} from '../technician-engine/technician-schedule.service';
import { LIVE_JOB_STATUSES } from '../technician-engine/technician-engine';
import { assertValidCalendarDate } from '../common/calendar-date';
import { GstService } from '../gst/gst.service';
import { branchFilter } from '../auth/guards/branch-scope.guard';
import { PayService } from '../pay/pay.service';
import { PeopleService } from '../people/people.service';
import {
  allocateGrossDiscount,
  findStateInAddressText,
  inclusiveInvoiceBreakdown,
  resolveInvoiceSupplyType,
} from '../common/inclusive-invoice';
import { FIXXER_SERVICE_GST_PERCENT, fixxerServiceSac } from '../gst/gst.types';
import {
  BookingAuditContext,
  buildChangeEvent,
  type BookingChangeEventInput,
} from './booking-change-history';

/** Admin-entered staff slot (ISO strings from the API or Dates). */
export type AssignSlotInput = {
  start?: string | Date;
  end?: string | Date;
  /** Override non-overlap soft warnings (requires audit.reason); overlaps auto-shift the slot. */
  override?: boolean;
};

const BOOKING_LEAD_TIME_MINUTES = 2 * 60;
const SLOT_END_MINUTES: Record<string, number> = {
  MORNING: 12 * 60,
  AFTERNOON: 16 * 60,
  EVENING: 20 * 60,
};

function getServiceNow() {
  const parts = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  })
    .formatToParts(new Date())
    .reduce<Record<string, number>>((result, part) => {
      if (part.type !== 'literal') result[part.type] = Number(part.value);
      return result;
    }, {});

  return {
    date: `${parts.year}-${String(parts.month).padStart(2, '0')}-${String(parts.day).padStart(2, '0')}`,
    minutes: parts.hour * 60 + parts.minute,
  };
}

/** Version stamped on every newly generated invoice snapshot. */
export const INVOICE_TEMPLATE_VERSION = 'fixxer-tax-invoice-v2';

/** Indian financial year code (April–March), e.g. 15 Dec 2026 → '26-27'. */
export function invoiceFyCode(date: Date = new Date()): string {
  // Read the month in IST (UTC+5:30, no DST) so the server timezone never matters.
  const ist = new Date(date.getTime() + 330 * 60 * 1000);
  const startYear =
    ist.getUTCMonth() >= 3 ? ist.getUTCFullYear() : ist.getUTCFullYear() - 1;
  const start = String(startYear % 100).padStart(2, '0');
  const end = String((startYear + 1) % 100).padStart(2, '0');
  return `${start}-${end}`;
}

/** Sequential invoice number, e.g. FX/26-27/000123 (15 chars, max 16). */
export function formatSequentialInvoiceNumber(fy: string, seq: number): string {
  return `FX/${fy}/${String(seq).padStart(6, '0')}`;
}

@Injectable()
export class BookingsService {
  constructor(
    @InjectModel(Booking.name)
    private bookingModel: Model<BookingDocument>,
    @InjectModel(Service.name)
    private serviceModel: Model<ServiceDocument>,
    @InjectModel(Technician.name)
    private technicianModel: Model<TechnicianDocument>,
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
    private warrantiesService: WarrantiesService,
    private jobDispatch: JobDispatchService,
    private notificationDispatch: NotificationDispatchService,
    private visitsService: VisitsService,
    private customerAppliancesService: CustomerAppliancesService,
    private serviceablePincodesService: ServiceablePincodesService,
    private gstService: GstService,
    @Optional() private billEmail?: BillEmailService,
    @Optional() private technicianEngine?: TechnicianEngineService,
    @Optional() private technicianSchedule?: TechnicianScheduleService,
    @Optional()
    @InjectModel(CasePromise.name)
    private casePromiseModel?: Model<CasePromiseDocument>,
    @Optional() private people?: PeopleService,
    @Optional() private pay?: PayService,
  ) {}

  private async payRates(booking: { technicianId?: unknown; paidAt?: Date }) {
    // technicianId may be populated.
    const ref = booking.technicianId as { _id?: unknown } | undefined;
    return (await this.pay?.ratesFor(ref?._id ?? ref, booking.paidAt))?.rates;
  }

  /** Save the booking contact number on a Google account that has no phone yet. */
  private async attachBookingPhoneToUser(
    userId: string,
    contactPhone: unknown,
  ) {
    const digits = String(contactPhone || '').replace(/\D/g, '');
    const phone = digits.length >= 10 ? digits.slice(-10) : '';
    if (!phone) return;

    const user = await this.userModel.findById(userId).exec();
    if (!user || user.phone) return;

    const taken = await this.userModel
      .findOne({ phone, _id: { $ne: user._id } })
      .exec();
    if (taken) return;

    user.phone = phone;
    await user.save();
  }

  private findSubCategoryById(
    service: ServiceDocument | Service | any,
    subCategoryId: unknown,
  ) {
    if (!service?.subCategories || !subCategoryId) return null;

    const target = String(subCategoryId);

    return (
      service.subCategories.find((sc: any) => String(sc?._id) === target) ||
      null
    );
  }

  /**
   * Resolve technician for customer payloads. Handles:
   * - populated docs
   * - legacy string technicianId (populate fails)
   * - bare ObjectId left after failed populate
   */
  private async resolveTechnicianForCustomer(
    technicianField: unknown,
  ): Promise<{ _id: string; name: string; phone?: string } | null> {
    const populated = sanitizeTechnicianForCustomer(
      technicianField && typeof technicianField === 'object'
        ? (technicianField as Record<string, any>)
        : null,
    );

    if (populated) return populated;

    const rawId =
      typeof technicianField === 'string'
        ? technicianField
        : technicianField &&
            typeof technicianField === 'object' &&
            ((technicianField as any)._id ||
              (technicianField as any).id ||
              technicianField)
          ? String(
              (technicianField as any)._id ||
                (technicianField as any).id ||
                technicianField,
            )
          : null;

    if (
      !rawId ||
      !Types.ObjectId.isValid(rawId) ||
      String(rawId).length !== 24
    ) {
      return null;
    }

    const tech = await this.technicianModel
      .findById(rawId)
      .select('name phone')
      .lean()
      .exec();

    return sanitizeTechnicianForCustomer(tech as any);
  }

  /**
   * True when the technician is still committed to some booking other than
   * `excludeBookingId` (not cancelled/completed, and not declined by them).
   */
  private async technicianHasOtherActiveJob(
    technicianId: string,
    excludeBookingId?: string,
  ): Promise<boolean> {
    if (!Types.ObjectId.isValid(technicianId)) return false;
    const tech = await this.technicianModel
      .findById(technicianId, { employmentType: 1 })
      .lean()
      .exec();
    // Fixxer staff hold future ASSIGNED slots; only a job they are working now keeps them busy.
    const filter: Record<string, unknown> = {
      ...(isFixxerStaff(tech) ? liveJobQuery() : activeJobQuery()),
      technicianId: new Types.ObjectId(technicianId),
    };
    if (excludeBookingId && Types.ObjectId.isValid(excludeBookingId)) {
      filter._id = { $ne: new Types.ObjectId(excludeBookingId) };
    }
    return !!(await this.bookingModel.exists(filter).exec());
  }

  /**
   * When a booking stops occupying its technician (cancelled, rescheduled,
   * unassigned, reassigned) hand them back to the AVAILABLE pool — unless they
   * still hold another active job (for staff, only a live job counts).
   */
  private async releaseTechnicianIfIdle(
    booking: { _id?: unknown; technicianId?: unknown },
    reason: 'CANCELLED' | 'RELEASED',
  ): Promise<void> {
    if (!this.technicianEngine || !booking?.technicianId) return;
    const rawTechnicianId = booking.technicianId;
    const technicianId =
      typeof rawTechnicianId === 'string' ||
      rawTechnicianId instanceof Types.ObjectId
        ? rawTechnicianId.toString()
        : null;
    if (!technicianId) return;
    const staffStatus =
      await this.technicianEngine.syncStaffAvailability(technicianId);
    if (staffStatus !== null) return;
    if (
      await this.technicianHasOtherActiveJob(technicianId, String(booking._id))
    ) {
      return;
    }
    if (reason === 'CANCELLED') {
      await this.technicianEngine.onJobCancelled(technicianId);
    } else {
      await this.technicianEngine.markAvailable(technicianId);
    }
  }

  /**
   * Technician must be active and AVAILABLE to take `bookingId`. Heals a stale
   * ON_JOB (left behind by a job that ended without releasing them) first.
   * Throws TechnicianEngineError.
   */
  private async assertTechnicianFreeFor(
    tech: TechnicianDocument | null,
    bookingId: string,
  ): Promise<void> {
    if (
      tech?.isActive &&
      tech.availabilityStatus === 'ON_JOB' &&
      !(await this.technicianHasOtherActiveJob(String(tech._id), bookingId))
    ) {
      await this.technicianModel
        .updateOne(
          { _id: tech._id, availabilityStatus: 'ON_JOB' },
          { $set: { availabilityStatus: 'AVAILABLE' } },
        )
        .exec();
      tech.availabilityStatus = 'AVAILABLE';
    }
    assertAssignableTechnician(tech);
  }

  /**
   * Take the technician off a booking: booking goes to `nextStatus`, the
   * assignment + FIXXER code are cleared, and the technician is freed.
   */
  private async detachTechnician(
    existing: BookingDocument,
    nextStatus: string,
    actor: BookingAuditContext,
  ): Promise<any> {
    const id = String(existing._id);
    const previousTechnicianId = String(existing.technicianId);
    const previousStatus = String(existing.status || '').toUpperCase();

    await this.bookingModel
      .findByIdAndUpdate(id, {
        $set: {
          technicianId: null,
          assignmentStatus: null,
          assignedAt: null,
          acceptedAt: null,
          status: nextStatus,
          dispatchStatus: 'NEEDS_ADMIN',
        },
        $unset: {
          scheduledStart: 1,
          scheduledEnd: 1,
          ...(existing.scheduledStart ? { expectedArrivalAt: 1 } : {}),
          fixxerCodeCiphertext: 1,
          fixxerCodeIv: 1,
          fixxerCodeAuthTag: 1,
          fixxerCodeIssuedAt: 1,
          fixxerCodeVerifiedAt: 1,
          assignmentEmailSentAt: 1,
        },
      })
      .exec();

    await this.releaseTechnicianIfIdle(
      { _id: id, technicianId: previousTechnicianId },
      'RELEASED',
    );

    try {
      const previousTech = await this.technicianModel
        .findById(previousTechnicianId, { employmentType: 1 })
        .lean()
        .exec();
      // Fixxer staff have no app access — nothing to notify.
      if (!isFixxerStaff(previousTech)) {
        await this.notificationDispatch.notify(
          previousTechnicianId,
          'JOB_UNASSIGNED',
          'Job unassigned',
          'You have been removed from a service job.',
          { bookingId: id },
        );
      }
    } catch (err) {
      console.error('Unassign notification failed:', err);
    }

    await this.appendChangeHistory(id, [
      {
        field: 'technicianId',
        previous: previousTechnicianId,
        next: null,
        actorRole: actor.actorRole,
        actorId: actor.actorId,
        reason: actor.reason,
      },
      ...(previousStatus !== nextStatus
        ? [
            {
              field: 'status' as const,
              previous: previousStatus,
              next: nextStatus,
              actorRole: actor.actorRole,
              actorId: actor.actorId,
              reason: actor.reason,
            },
          ]
        : []),
    ]);

    return this.populateBookingDetail(id);
  }

  /** Admin: remove the technician from a booking without assigning a replacement. */
  async unassignTechnician(
    id: string,
    audit?: BookingAuditContext,
  ): Promise<any> {
    const existing = await this.bookingModel.findById(id).exec();
    if (!existing) {
      throw new NotFoundException('Booking not found');
    }
    if (!existing.technicianId) {
      throw new BadRequestException(
        'No technician is assigned to this booking',
      );
    }
    const status = String(existing.status || '').toUpperCase();
    if (['CANCELLED', 'COMPLETED', 'PAYMENT_COLLECTED'].includes(status)) {
      throw new BadRequestException(
        'Cannot change the technician on a cancelled or completed job',
      );
    }
    // Keep PENDING / RESCHEDULED as they are; an active job goes back to CONFIRMED.
    const nextStatus =
      status === 'PENDING' || status === 'RESCHEDULED' ? status : 'CONFIRMED';
    return this.detachTechnician(
      existing,
      nextStatus,
      audit || { actorRole: 'ADMIN' },
    );
  }

  /** Full booking detail for admin/customer — always includes populated visits/parts. */
  /**
   * ASSIGNED / EN_ROUTE / IN_PROGRESS without technicianId is corrupt.
   * Heal to CONFIRMED so admin filters and customer copy stay honest.
   * Must run on the raw ObjectId ref — populate() turns missing techs into null
   * and would otherwise demote valid in-progress jobs.
   */
  private async reconcileAssignmentInvariant(booking: {
    _id?: any;
    status?: string;
    technicianId?: any;
  }): Promise<void> {
    if (!booking?._id) return;
    if (!statusRequiresTechnician(booking.status)) return;
    if (booking.technicianId) return;
    await this.bookingModel
      .updateOne({ _id: booking._id }, { $set: { status: 'CONFIRMED' } })
      .exec();
    booking.status = 'CONFIRMED';
  }

  async populateBookingDetail(id: string): Promise<any> {
    // Reconcile against the unpopulated ref before populate() nulls missing techs.
    const raw = await this.bookingModel
      .findById(id)
      .select('status technicianId')
      .lean()
      .exec();
    if (!raw) {
      throw new NotFoundException('Booking not found');
    }
    await this.reconcileAssignmentInvariant(raw as any);

    const booking = await this.bookingModel
      .findById(id)
      .populate([
        'userId',
        'serviceId',
        'technicianId',
        'reviewedBy',
        { path: 'changeHistory.actorId', select: 'fullName phone role' },
      ])
      .lean()
      .exec();

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    const visits = await this.visitsService.findByBooking(id);

    const visitsPlain = visits.map((v) =>
      typeof (v as any).toObject === 'function' ? (v as any).toObject() : v,
    );

    const technicianSettlement = computeTechnicianSettlement({
      rates: await this.payRates(booking as any),
      serviceTotal: (booking as any).invoiceData?.serviceTotal || 0,
      additionalCharges: (booking as any).invoiceData?.additionalCharges || [],
      parts: collectPartsFromVisits(visitsPlain),
    });

    const installedParts = await this.warrantiesService.listInstalledParts(id);

    const parentId = (booking as any).parentId
      ? String((booking as any).parentId)
      : null;

    const originalParts =
      await this.warrantiesService.listOriginalPartsForClaim(parentId);

    const sheetPatch = buildJobSheetDefaults({
      bookingId: id,
      createdAt: (booking as any).createdAt,
      serviceType: (booking as any).serviceType,
      jobDetails: (booking as any).jobDetails,
      parts: partsFromVisits(visitsPlain),
    });
    if (Object.keys(sheetPatch).length) {
      await this.bookingModel.findByIdAndUpdate(id, {
        $set: Object.fromEntries(
          Object.entries(sheetPatch).map(([key, value]) => [
            `jobDetails.${key}`,
            value,
          ]),
        ),
      });
      (booking as any).jobDetails = {
        ...((booking as any).jobDetails || {}),
        ...sheetPatch,
      };
    }

    return stripFixxerCodeSecrets({
      ...booking,
      visits: visitsPlain,
      technicianSettlement,
      installedParts,
      originalParts,
      isWarrantyClaim:
        (booking as any).serviceType === 'WARRANTY_CHECK' || !!parentId,
    });
  }

  async findAllByUser(userId: string): Promise<any[]> {
    // Production data historically stores userId as a plain string even though the
    // schema declares ObjectId. Match both shapes so bookings always surface.
    const userFilter =
      Types.ObjectId.isValid(userId) && String(userId).length === 24
        ? {
            $or: [
              { userId: new Types.ObjectId(userId) },
              { userId: String(userId) },
            ],
          }
        : { userId: String(userId) };

    // Reconcile on raw refs first — populate() nulls missing technician docs.
    const rawBookings = await this.bookingModel
      .find(userFilter)
      .select('_id status technicianId')
      .lean()
      .exec();
    for (const raw of rawBookings as any[]) {
      await this.reconcileAssignmentInvariant(raw);
    }

    const bookings = await this.bookingModel
      .find(userFilter)
      .populate('userId serviceId technicianId feedbackId')
      .sort({ createdAt: -1 })
      .lean()
      .exec();

    const results: any[] = [];

    for (const booking of bookings as any[]) {
      const bookingId = String(booking._id);

      const installedParts =
        await this.warrantiesService.listInstalledParts(bookingId);

      const parentId = booking.parentId ? String(booking.parentId) : null;

      const originalParts =
        await this.warrantiesService.listOriginalPartsForClaim(parentId);

      const isWarrantyClaim =
        booking.serviceType === 'WARRANTY_CHECK' || !!parentId;

      const visitsRaw = await this.visitsService.findByBooking(bookingId);

      const visitsPlain = visitsRaw.map((v) =>
        typeof (v as any).toObject === 'function' ? (v as any).toObject() : v,
      );

      const refreshedInvoice = await this.syncInvoicePartsFromVisits(
        booking,
        visitsPlain,
      );
      booking.invoiceData = refreshedInvoice.invoiceData;
      booking.estimatedAmount = refreshedInvoice.estimatedAmount;

      const upcomingVisit = pickUpcomingVisitSchedule(visitsPlain);

      const schedule = resolveExpectedArrival(booking, upcomingVisit);

      const technician = await this.resolveTechnicianForCustomer(
        booking.technicianId,
      );

      const hasTechnicianAssigned = !!(technician || booking.technicianId);

      const statusView = getCustomerStatusView(booking.status, {
        isWarrantyClaim,
        arrivalAt: booking.arrivalAt,
        hasTechnicianAssigned,
      });

      const pricing = buildCustomerPricingSummary(booking);

      const customerBooking = { ...booking };
      delete customerBooking.adminNotes;
      delete customerBooking.changeHistory;
      delete customerBooking.reviewHistory;
      delete customerBooking.reviewedBy;
      delete customerBooking.reviewedAt;
      delete customerBooking.reviewRemarks;
      if (customerBooking.invoiceData) {
        const invoiceData = customerBooking.invoiceData;
        customerBooking.invoiceData =
          typeof invoiceData.toObject === 'function'
            ? invoiceData.toObject()
            : { ...invoiceData };
        delete customerBooking.invoiceData.manualOverride;
        delete customerBooking.invoiceData.technicianNet;
        delete customerBooking.invoiceData.fixxerNet;
      }

      const row = stripFixxerCodeSecrets({
        ...customerBooking,
        // Keep raw id for debugging; customer UI should prefer `technician`.
        technicianId: technician || booking.technicianId || null,
        technician,
        hasTechnicianAssigned,
        installedParts,
        originalParts,
        isWarrantyClaim,
        upcomingVisit,
        schedule,
        statusView,
        pricing,
        visits: visitsPlain.map((v: any) => ({
          _id: v._id,
          visitOrder: v.visitOrder,
          scheduledDate: v.scheduledDate,
          status: v.status,
        })),
      });
      const jobFinished = booking.status === 'COMPLETED' || booking.jobClosed;
      if (!jobFinished) {
        const code = decryptFixxerCode(booking);
        if (code) row.fixxerCode = code;
      }
      results.push(row);
    }

    return results;
  }

  private async syncInvoicePartsFromVisits(booking: any, _visits: any[]) {
    // Refresh the invoice snapshot from visits; customer prices are GST-inclusive.
    return this.generateInvoiceData(String(booking._id), {
      returnDetail: false,
    });
  }

  async findAllForAdmin(
    page = 1,
    limit = 20,
    status?: string,
    dispatchStatus?: string,
    cancelledBy?: 'CUSTOMER' | 'ADMIN',
    search?: string,
    fromDate?: string,
    toDate?: string,
    branchIds?: unknown[],
  ): Promise<{ data: Booking[]; total: number }> {
    const filter: any = { ...branchFilter(branchIds) };

    if (status && status !== 'ALL') {
      if (status === 'NEEDS_ASSIGNMENT') {
        filter.dispatchStatus = 'NEEDS_ADMIN';
        filter.technicianId = null;
        filter.status = { $ne: 'CANCELLED' };
      } else if (status === 'AWAITING_REVIEW') {
        // Finished jobs with no decision yet (PENDING or never set).
        filter.$and = [
          ...(filter.$and || []),
          {
            $or: [
              { jobClosed: true },
              { status: { $in: ['COMPLETED', 'PAYMENT_COLLECTED'] } },
            ],
          },
          {
            $or: [
              { reviewStatus: 'PENDING' },
              { reviewStatus: { $exists: false } },
              { reviewStatus: null },
            ],
          },
        ];
      } else {
        filter.status = status;
      }
    }

    if (dispatchStatus && dispatchStatus !== 'ALL') {
      filter.dispatchStatus = dispatchStatus;
    }

    if (cancelledBy) {
      filter.cancelledBy = cancelledBy;
    }

    const trimmedSearch = String(search || '').trim();
    if (trimmedSearch) {
      const escapedSearch = trimmedSearch.replace(
        /[.*+?^${}()|[\]\\]/g,
        '\\$&',
      );
      const searchRegex = new RegExp(escapedSearch, 'i');
      const matchingUsers = await this.userModel
        .find({
          $or: [{ phone: searchRegex }, { fullName: searchRegex }],
        })
        .select('_id')
        .lean()
        .exec();

      const searchConditions: any[] = [
        { contactPhone: searchRegex },
        { userId: { $in: matchingUsers.map((user) => user._id) } },
        { 'productDetails.serialNumber': searchRegex },
        { 'invoiceData.spareParts.serialNumber': searchRegex },
        { 'jobDetails.invoiceNumber': searchRegex },
      ];

      if (Types.ObjectId.isValid(trimmedSearch)) {
        searchConditions.push({
          _id: new Types.ObjectId(trimmedSearch),
        });
      }

      filter.$or = searchConditions;
    }

    if (fromDate || toDate) {
      const createdAt: Record<string, Date> = {};

      if (fromDate) {
        const start = new Date(`${fromDate}T00:00:00.000Z`);
        if (Number.isNaN(start.getTime())) {
          throw new BadRequestException('Invalid fromDate');
        }
        createdAt.$gte = start;
      }

      if (toDate) {
        const end = new Date(`${toDate}T23:59:59.999Z`);
        if (Number.isNaN(end.getTime())) {
          throw new BadRequestException('Invalid toDate');
        }
        createdAt.$lte = end;
      }

      filter.createdAt = createdAt;
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.bookingModel
        .find(filter)
        .populate('userId serviceId technicianId reviewedBy')
        .skip(skip)
        .limit(limit)
        .sort({
          createdAt: -1,
          adminEscalatedAt: -1,
        })
        .exec(),

      this.bookingModel.countDocuments(filter).exec(),
    ]);

    return { data, total };
  }

  async countNeedsAdminAssignment(): Promise<number> {
    return this.bookingModel
      .countDocuments({
        dispatchStatus: 'NEEDS_ADMIN',
        technicianId: null,
        status: { $ne: 'CANCELLED' },
      })
      .exec();
  }

  async findOne(id: string): Promise<any> {
    const booking = await this.bookingModel.findById(id).exec();

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    // Always rebuild parts and totals from visits. A manual service fee is kept.
    try {
      await this.generateInvoiceData(id, {
        returnDetail: false,
      });
    } catch (err) {
      console.error('[findOne] generateInvoiceData failed:', err?.message);
    }

    return this.populateBookingDetail(id);
  }

  /**
   * shortcut: the ERP pilot has one branch (Patna, code PAT), so every new
   * booking goes there; pick the branch from the pincode once a second opens.
   */
  private async pilotBranchId(): Promise<Types.ObjectId | undefined> {
    const branch = await (this.bookingModel as any).db
      .collection('branches')
      .findOne({ code: 'PAT', isActive: true }, { projection: { _id: 1 } });
    return branch?._id;
  }

  async create(createBookingDto: any, userId: string): Promise<Booking> {
    console.log('BOOKING ADDRESS DATA:', createBookingDto.addressData);

    const pincode = String(createBookingDto.addressData?.zip || '').trim();

    console.log('BOOKING PINCODE:', pincode);

    if (!/^\d{6}$/.test(pincode)) {
      throw new BadRequestException('Please enter a valid 6-digit pincode');
    }

    const isServiceable =
      await this.serviceablePincodesService.isServiceable(pincode);

    if (!isServiceable) {
      throw new BadRequestException(
        'Sorry, Fixxer is  not fixing in this area.',
      );
    }

    const preferredVisitDate = createBookingDto.preferredVisitDate;
    const preferredVisitSlot = createBookingDto.preferredVisitSlot;
    if (preferredVisitDate) {
      assertValidCalendarDate(preferredVisitDate, 'preferredVisitDate');
    }
    if (
      preferredVisitSlot &&
      !Object.prototype.hasOwnProperty.call(
        SLOT_END_MINUTES,
        preferredVisitSlot,
      )
    ) {
      throw new BadRequestException('Please select a valid visit window.');
    }
    const serviceNow = getServiceNow();
    if (preferredVisitDate && preferredVisitDate < serviceNow.date) {
      throw new BadRequestException(
        'Please select today or a future visit date.',
      );
    }
    if (
      preferredVisitDate === serviceNow.date &&
      preferredVisitSlot &&
      SLOT_END_MINUTES[preferredVisitSlot] <=
        serviceNow.minutes + BOOKING_LEAD_TIME_MINUTES
    ) {
      throw new BadRequestException(
        'That visit window has ended. Please choose another time.',
      );
    }

    if (createBookingDto.serviceId) {
      const service = await this.serviceModel
        .findById(createBookingDto.serviceId)
        .exec();

      if (!service) {
        throw new BadRequestException('Service not found');
      }

      if (createBookingDto.subCategoryId) {
        const subCat = this.findSubCategoryById(
          service,
          createBookingDto.subCategoryId,
        );

        if (!subCat) {
          throw new BadRequestException(
            `subCategoryId ${createBookingDto.subCategoryId} does not exist in service ${service.slug}`,
          );
        }
      }
    }

    const createdBooking = new this.bookingModel({
      ...createBookingDto,

      // Normalize so new rows are ObjectIds; findAllByUser still accepts legacy strings.
      userId: Types.ObjectId.isValid(userId)
        ? new Types.ObjectId(userId)
        : userId,

      dispatchStatus: 'OPEN',
      // Server-owned: never taken from the request body.
      branchId: await this.pilotBranchId(),
    });

    const savedBooking = await createdBooking.save();

    await this.attachBookingPhoneToUser(userId, createBookingDto.contactPhone);

    const withInvoice = await this.generateInvoiceData(
      savedBooking._id.toString(),
    );

    void this.jobDispatch.broadcastJob(savedBooking._id.toString());

    // Link to existing serial mappings for this phone (non-blocking)
    void this.customerAppliancesService.linkBookingByPhone(
      savedBooking._id.toString(),
      savedBooking.contactPhone,
    );

    return withInvoice;
  }

  async cancelBooking(
    id: string,
    userId: string,
    reason: string,
  ): Promise<any> {
    const userFilter =
      Types.ObjectId.isValid(userId) && String(userId).length === 24
        ? {
            $or: [
              {
                userId: new Types.ObjectId(userId),
              },
              {
                userId: String(userId),
              },
            ],
          }
        : { userId: String(userId) };

    const booking = await this.bookingModel
      .findOne({
        _id: id,
        ...userFilter,
      })
      .exec();

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (booking.status === 'CANCELLED') {
      throw new BadRequestException('Booking is already cancelled');
    }

    const nonCancellableStatuses = [
      'IN_PROGRESS',
      'COMPLETED',
      'PAYMENT_COLLECTED',
    ];

    if (nonCancellableStatuses.includes(booking.status)) {
      throw new BadRequestException('This booking can no longer be cancelled');
    }

    const trimmedReason = String(reason || '').trim();

    if (!trimmedReason) {
      throw new BadRequestException('Cancellation reason is required');
    }

    if (trimmedReason.length > 500) {
      throw new BadRequestException(
        'Cancellation reason cannot exceed 500 characters',
      );
    }

    booking.status = 'CANCELLED';
    booking.dispatchStatus = 'EXPIRED';

    // Store customer cancellation details
    booking.cancellationReason = trimmedReason;
    booking.cancelledAt = new Date();
    booking.cancelledBy = 'CUSTOMER';

    await booking.save();
    await this.releaseTechnicianIfIdle(booking, 'CANCELLED');

    return this.populateBookingDetail(id);
  }

  private async lockServiceWarranty(id: string) {
    const booking = await this.bookingModel.findById(id).exec();

    if (!booking) return;

    if (booking.warrantyExpiry) {
      const existingService = await this.warrantiesService.findByBooking(id);

      if (existingService.some((w) => w.type === 'SERVICE')) {
        return;
      }
    }

    const period = booking.jobDetails?.warrantyPeriod || '60 Days';

    const daysMatch = String(period).match(/(\d+)/);

    const days = daysMatch ? parseInt(daysMatch[1], 10) : 60;

    const expiryDate = new Date();

    expiryDate.setDate(expiryDate.getDate() + days);

    await this.bookingModel
      .findByIdAndUpdate(id, {
        warrantyExpiry: expiryDate,
      })
      .exec();

    await this.appendChangeHistory(id, [
      {
        field: 'warrantyExpiry',
        previous: booking.warrantyExpiry || null,
        next: expiryDate,
        actorRole: 'SYSTEM',
        reason: 'lock-service-warranty',
      },
    ]);

    const existingService = await this.warrantiesService.findByBooking(id);

    if (existingService.some((w) => w.type === 'SERVICE')) {
      return;
    }

    await this.warrantiesService.create({
      bookingId: booking._id,
      warrantyType: 'IN_HOUSE',
      type: 'SERVICE',
      description: `Base Service Warranty (${period})`,
      startDate: new Date(),
      endDate: expiryDate,
      status: 'ACTIVE',
    });
  }

  async registerWarrantiesOnComplete(id: string) {
    await this.lockServiceWarranty(id);
    await this.warrantiesService.registerPartsForBooking(id);
  }

  async requireFixxerCode(id: string, submitted?: string): Promise<void> {
    const booking = await this.bookingModel.findById(id).exec();
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }
    if (booking.fixxerCodeVerifiedAt) return;
    if (!booking.technicianId) {
      throw new BadRequestException(
        'Assign a technician before closing this job',
      );
    }
    if (!booking.fixxerCodeCiphertext) {
      throw new BadRequestException(
        'FIXXER CODE has not been issued for this job',
      );
    }

    const stored = decryptFixxerCode(booking);
    if (!fixxerCodesMatch(stored, submitted)) {
      throw new BadRequestException('FIXXER CODE does not match');
    }

    await this.bookingModel.findByIdAndUpdate(id, {
      fixxerCodeVerifiedAt: new Date(),
    });
  }

  prepareAssignmentCode() {
    try {
      return issueFixxerCode();
    } catch (err) {
      const detail =
        err instanceof Error ? err.message.replace(/^FATAL:\s*/, '') : '';
      throw new BadRequestException(
        detail ||
          'FIXXER_CODE_KEY is not configured. Set a 32-byte key in the API runtime env (openssl rand -base64 32) and restart the server.',
      );
    }
  }

  async deliverAssignmentCode(bookingId: string, code: string): Promise<void> {
    if (!this.billEmail) return;
    try {
      await this.billEmail.sendAssignment(bookingId, code);
    } catch (err) {
      console.error('Assignment email failed:', err);
    }
  }

  async clearAssignmentCode(bookingId: string): Promise<void> {
    await this.bookingModel.findByIdAndUpdate(bookingId, {
      $unset: {
        fixxerCodeCiphertext: 1,
        fixxerCodeIv: 1,
        fixxerCodeAuthTag: 1,
        fixxerCodeIssuedAt: 1,
        fixxerCodeVerifiedAt: 1,
        assignmentEmailSentAt: 1,
      },
    });
  }

  /** Append-only; corrections must call this again — never rewrite prior events. */
  /**
   * Staff fallback (the admin panel stands in for the app): record when the
   * technician reached the site. Needs a reason; the old value stays in changeHistory.
   */
  async recordArrival(
    id: string,
    body: { at?: unknown; reason?: unknown },
    audit: BookingAuditContext,
  ): Promise<any> {
    const reason = typeof body.reason === 'string' ? body.reason.trim() : '';
    if (!reason || reason.length > 500) {
      throw new BadRequestException('Give a reason (up to 500 characters)');
    }
    const at = new Date(typeof body.at === 'string' ? body.at : NaN);
    if (Number.isNaN(at.getTime())) {
      throw new BadRequestException('at must be an ISO date-time');
    }
    if (at.getTime() > Date.now() + 60_000) {
      throw new BadRequestException('Arrival cannot be in the future');
    }
    const booking = await this.bookingModel
      .findById(id)
      .select('technicianId branchId status assignedAt createdAt arrivedAt')
      .lean()
      .exec();
    if (!booking) throw new NotFoundException('Booking not found');
    if (!booking.technicianId) {
      throw new BadRequestException('Assign a technician first');
    }
    if (booking.status === 'CANCELLED') {
      throw new BadRequestException('Booking is cancelled');
    }
    const earliest =
      booking.assignedAt || (booking as { createdAt?: Date }).createdAt;
    if (earliest && at < new Date(earliest)) {
      throw new BadRequestException(
        'Arrival cannot be before the technician was assigned',
      );
    }

    await this.bookingModel.updateOne({ _id: id }, { arrivedAt: at }).exec();
    await this.appendChangeHistory(id, [
      {
        field: 'arrivedAt',
        previous: booking.arrivedAt
          ? new Date(booking.arrivedAt).toISOString()
          : null,
        next: at.toISOString(),
        actorRole: audit.actorRole,
        actorId: audit.actorId,
        reason,
      },
    ]);
    await this.people?.recordEvent({
      eventId: `${id}:SITE_ARRIVE:ADMIN:${at.toISOString()}`,
      technicianId: String(booking.technicianId),
      type: 'SITE_ARRIVE',
      bookingId: id,
      branchId: booking.branchId,
      capturedAt: at,
      source: 'ADMIN_FALLBACK',
      reason,
      recordedBy: audit.actorId,
    });
    return this.populateBookingDetail(id);
  }

  async appendChangeHistory(
    bookingId: string,
    events: BookingChangeEventInput[],
  ): Promise<void> {
    if (!events.length) return;
    await this.bookingModel
      .updateOne(
        { _id: bookingId },
        { $push: { changeHistory: { $each: events.map(buildChangeEvent) } } },
      )
      .exec();
  }

  async getChangeHistory(id: string) {
    const booking = await this.bookingModel
      .findById(id)
      .select('changeHistory')
      .populate('changeHistory.actorId', 'fullName phone role')
      .lean()
      .exec();
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }
    const history = Array.isArray((booking as any).changeHistory)
      ? [...(booking as any).changeHistory].reverse()
      : [];
    return { bookingId: id, data: history, total: history.length };
  }

  async updateStatus(
    id: string,
    status: string,
    reason?: string,
    fixxerCode?: string,
    audit?: BookingAuditContext,
  ): Promise<any> {
    const nextStatus = String(status || '').toUpperCase();
    const actor = audit || { actorRole: 'ADMIN' as const, reason };

    /*
     * Admin cancellation needs to store the cancellation
     * reason, timestamp and actor separately from the
     * normal booking lifecycle status.
     */
    if (nextStatus === 'CANCELLED') {
      const booking = await this.bookingModel.findById(id).exec();

      if (!booking) {
        throw new NotFoundException('Booking not found');
      }

      if (String(booking.status || '').toUpperCase() === 'CANCELLED') {
        throw new BadRequestException('Booking is already cancelled');
      }

      const trimmedReason = String(reason || '').trim();

      if (!trimmedReason) {
        throw new BadRequestException('Cancellation reason is required');
      }

      if (trimmedReason.length > 500) {
        throw new BadRequestException(
          'Cancellation reason cannot exceed 500 characters',
        );
      }

      const previousStatus = booking.status;
      booking.status = 'CANCELLED';
      booking.dispatchStatus = 'EXPIRED';
      booking.cancellationReason = trimmedReason;
      booking.cancelledAt = new Date();
      booking.cancelledBy = 'ADMIN';

      await booking.save();
      await this.releaseTechnicianIfIdle(booking, 'CANCELLED');
      await this.appendChangeHistory(id, [
        {
          field: 'status',
          previous: previousStatus,
          next: 'CANCELLED',
          actorRole: actor.actorRole,
          actorId: actor.actorId,
          reason: trimmedReason,
        },
      ]);

      return this.populateBookingDetail(id);
    }

    const existing = await this.bookingModel.findById(id).exec();

    if (!existing) {
      throw new NotFoundException('Booking not found');
    }

    const previousStatus = String(existing.status || '').toUpperCase();

    try {
      assertBookingStatusTransition(previousStatus, nextStatus);
    } catch (err) {
      if (err instanceof TechnicianEngineError) {
        throw new BadRequestException(err.message);
      }
      throw err;
    }

    if (statusRequiresTechnician(nextStatus) && !existing.technicianId) {
      throw new BadRequestException(
        'Assign a technician before setting this status. Use the Assigned Technician control — ASSIGNED requires a real technician on the booking.',
      );
    }

    // Moving back to PENDING / CONFIRMED means the job is no longer assigned:
    // take the technician off it and free them.
    if (
      (nextStatus === 'PENDING' || nextStatus === 'CONFIRMED') &&
      existing.technicianId &&
      previousStatus !== nextStatus
    ) {
      return this.detachTechnician(existing, nextStatus, {
        ...actor,
        reason: actor.reason || reason,
      });
    }

    // Re-activating a booking whose technician is not currently held by it
    // (e.g. RESCHEDULED -> ASSIGNED): the technician must be free again.
    const reservesTechnician =
      !!existing.technicianId &&
      isTechOccupyingStatus(nextStatus) &&
      !isTechOccupyingStatus(previousStatus);
    if (reservesTechnician) {
      const tech = await this.technicianModel
        .findById(existing.technicianId)
        .exec();
      if (isFixxerStaff(tech)) {
        await this.assertStaffSlotStillFree(existing);
      } else {
        try {
          await this.assertTechnicianFreeFor(tech, id);
        } catch (err) {
          if (err instanceof TechnicianEngineError) {
            throw new BadRequestException(
              `${err.message}. They may be on another job now — assign a different technician.`,
            );
          }
          throw err;
        }
      }
    }

    if (nextStatus === 'COMPLETED' && previousStatus !== 'COMPLETED') {
      await this.requireFixxerCode(id, fixxerCode);
    }

    /*
     * Preserve the existing behavior for every
     * non-cancellation status update.
     */
    const updatedBooking = await this.bookingModel
      .findByIdAndUpdate(
        id,
        { status: nextStatus },
        { returnDocument: 'after' },
      )
      .exec();

    if (!updatedBooking) {
      throw new NotFoundException('Booking not found');
    }

    if (existing.technicianId && this.technicianEngine) {
      await this.technicianEngine.syncStaffAvailability(
        String(existing.technicianId),
      );
    }

    if (reservesTechnician && this.technicianEngine) {
      await this.technicianEngine.markOnJob(String(existing.technicianId));
    }

    // Rescheduled: technician stays linked but is free for other work meanwhile.
    if (nextStatus === 'RESCHEDULED' && previousStatus !== 'RESCHEDULED') {
      await this.releaseTechnicianIfIdle(updatedBooking, 'RELEASED');
    }

    if (
      nextStatus === 'CONFIRMED' &&
      previousStatus !== 'CONFIRMED' &&
      this.billEmail
    ) {
      try {
        await this.billEmail.sendConfirmation(id);
      } catch (err) {
        console.error('Confirmation email failed:', err);
      }
    }

    if (nextStatus === 'COMPLETED') {
      try {
        await this.generateInvoiceData(id, { returnDetail: false });

        await this.registerWarrantiesOnComplete(id);
      } catch (err) {
        console.error('Invoice/Warranty lock failed:', err);
      }

      if (
        previousStatus !== 'COMPLETED' &&
        existing.technicianId &&
        this.technicianEngine
      ) {
        try {
          await this.technicianEngine.applyStatusStepAvailability(
            String(existing.technicianId),
            'COMPLETED',
          );
        } catch (err) {
          console.error('Availability release on COMPLETED failed:', err);
        }
      }

      if (previousStatus !== 'COMPLETED' && this.billEmail) {
        try {
          await this.billEmail.sendForBooking(id);
        } catch (err) {
          console.error('Closing bill email failed:', err);
        }
      }

      if (previousStatus !== 'COMPLETED') {
        await this.markAwaitingQualityReview(id);
      }
    }

    if (previousStatus !== nextStatus) {
      await this.appendChangeHistory(id, [
        {
          field: 'status',
          previous: previousStatus,
          next: nextStatus,
          actorRole: actor.actorRole,
          actorId: actor.actorId,
          reason: actor.reason || reason,
        },
      ]);
    }

    return this.populateBookingDetail(id);
  }

  /**
   * Admin assign. Partners: unchanged (must be AVAILABLE, accept in the app).
   * Fixxer staff: a slot is required; overlaps move the slot forward by whole hours.
   * Non-overlap soft clashes may be overridden with an audit reason.
   * Staff jobs are accepted on assignment and stay ASSIGNED until the technician is on the way.
   */
  async assignTechnician(
    id: string,
    technicianId: string,
    audit?: BookingAuditContext,
    slot?: AssignSlotInput,
  ): Promise<any> {
    const existing = await this.bookingModel.findById(id).exec();
    if (!existing) {
      throw new NotFoundException('Booking not found');
    }

    const previousTechnicianId = existing.technicianId
      ? String(existing.technicianId)
      : '';
    const sameTechnician = previousTechnicianId === String(technicianId);
    let staffSlot: SlotWindow | null = null;

    try {
      assertBookingAssignable(existing.status);
      const tech = await this.technicianModel.findById(technicianId).exec();
      if (tech && isFixxerStaff(tech)) {
        if (!tech.isActive) {
          throw new TechnicianEngineError('Technician is not active');
        }
        staffSlot = this.requireStaffSlot(slot, audit);
      } else if (sameTechnician && isTechOccupyingStatus(existing.status)) {
        // Re-selecting the current assignee is fine while this booking occupies them.
        // A RESCHEDULED booking doesn't, so they must be free again (may be on another job).
        if (!tech?.isActive) {
          throw new TechnicianEngineError(
            'Technician is not active and available',
          );
        }
      } else {
        await this.assertTechnicianFreeFor(tech, id);
      }
    } catch (err) {
      if (err instanceof TechnicianEngineError) {
        throw new BadRequestException(err.message);
      }
      throw err;
    }

    const requestedStaffSlot = staffSlot;
    let autoShiftedHours = 0;
    const keepCode = sameTechnician && !!existing.fixxerCodeCiphertext;
    const issued = keepCode ? null : this.prepareAssignmentCode();
    const now = new Date();

    const $set: Record<string, unknown> = {
      technicianId: new Types.ObjectId(technicianId),
      status: 'ASSIGNED',
      assignmentStatus: 'PENDING_ACCEPTANCE',
      assignedAt: now,
      acceptedAt: null,
      declinedAt: null,
      declineReason: null,
      dispatchStatus: 'ADMIN_ASSIGNED',
      ...(issued ? { ...issued.fields, fixxerCodeVerifiedAt: null } : {}),
    };
    const $unset: Record<string, 1> = issued
      ? { assignmentEmailSentAt: 1 }
      : {};

    // Preserve original scheduling window before any slot change (Gate 0 S9).
    const existingWindow =
      existing.scheduledStart && existing.scheduledEnd
        ? [existing.scheduledStart, existing.scheduledEnd]
        : undefined;
    const windowChanging =
      existingWindow &&
      ((staffSlot &&
        (staffSlot.start.getTime() !== existing.scheduledStart!.getTime() ||
          staffSlot.end.getTime() !== existing.scheduledEnd!.getTime())) ||
        (!staffSlot && existing.scheduledStart));

    if (staffSlot) {
      // Admin-managed staff: no accept step in the app.
      Object.assign($set, {
        assignmentStatus: 'ACCEPTED',
        acceptedAt: now,
        scheduledStart: staffSlot.start,
        scheduledEnd: staffSlot.end,
        expectedArrivalAt: staffSlot.start,
      });
      // The first window is kept for good; later changes never overwrite it.
      if (
        windowChanging &&
        existingWindow &&
        !existing.originalWindow?.length
      ) {
        $set['originalWindow'] = existingWindow;
      }
    } else if (existing.scheduledStart) {
      // Moving a slotted booking to a partner drops the staff slot.
      Object.assign($unset, {
        scheduledStart: 1,
        scheduledEnd: 1,
        expectedArrivalAt: 1,
      });
      // The first window is kept for good; later changes never overwrite it.
      if (
        windowChanging &&
        existingWindow &&
        !existing.originalWindow?.length
      ) {
        $set['originalWindow'] = existingWindow;
      }
    }
    const update: Record<string, unknown> = { $set, $inc: { rev: 1 } };
    if (Object.keys($unset).length) {
      update.$unset = $unset;
    }

    let slotCheck: SlotCheck | null = null;
    const eligibility = staffSlot
      ? await this.eligibilityOf(existing)
      : undefined;
    const updatedBooking = staffSlot
      ? await this.schedule().withTechnicianLock(
          technicianId,
          async (session) => {
            const requested = requestedStaffSlot!;
            const jobs = await this.schedule().jobsForTechnicianDay(
              technicianId,
              requested.start,
              session,
            );
            const plan = nextAvailableHourlySlot(requested, jobs, id);
            if (!plan) {
              slotCheck = await this.schedule().checkSlot(
                technicianId,
                requested,
                id,
                session,
                eligibility,
              );
              throw this.slotConflict(slotCheck);
            }
            staffSlot = plan.window;
            autoShiftedHours = plan.shiftedHours;
            slotCheck = await this.schedule().checkSlot(
              technicianId,
              staffSlot,
              id,
              session,
              eligibility,
            );
            this.assertSlotCheck(slotCheck, !!slot?.override);
            Object.assign($set, {
              scheduledStart: staffSlot.start,
              scheduledEnd: staffSlot.end,
              expectedArrivalAt: staffSlot.start,
            });
            return this.bookingModel
              .findOneAndUpdate(
                { _id: id, ...revMatch(existing.rev) },
                update,
                {
                  returnDocument: 'after',
                  session,
                },
              )
              .exec();
          },
        )
      : await this.bookingModel
          .findOneAndUpdate({ _id: id, ...revMatch(existing.rev) }, update, {
            returnDocument: 'after',
          })
          .exec();

    if (!updatedBooking) {
      // It existed above, so someone else changed it in between.
      throw new ConflictException(
        'Booking was changed by someone else. Reload and try again.',
      );
    }

    // Create CUSTOMER_UPDATE promise when the scheduling window changed (Gate 0 S9).
    if (windowChanging && existingWindow && this.casePromiseModel) {
      await this.casePromiseModel.create({
        type: 'CUSTOMER_UPDATE',
        status: 'PENDING',
        bookingId: new Types.ObjectId(id),
        // Ops (the admin who moved the slot) owes the customer the update.
        ownerId: new Types.ObjectId(audit?.actorId || technicianId),
        createdBy: audit?.actorId
          ? new Types.ObjectId(audit.actorId)
          : undefined,
        branchId: (existing as any).branchId,
        description: `Scheduled window changed from ${existingWindow[0].toISOString()} to ${existingWindow[1].toISOString()}`,
      });
    }

    if (issued) {
      await this.deliverAssignmentCode(id, issued.code);
    }

    if (this.technicianEngine) {
      await this.technicianEngine.onAdminAssigned({ technicianId });
    }

    // Free the previous technician — unless they've since taken another job
    // (e.g. this booking was RESCHEDULED and they were assigned elsewhere).
    if (previousTechnicianId && previousTechnicianId !== String(technicianId)) {
      await this.releaseTechnicianIfIdle(
        { _id: id, technicianId: previousTechnicianId },
        'RELEASED',
      );
    }

    // Fixxer staff have no app access — only partners get the app notification.
    if (!staffSlot) {
      await this.notificationDispatch.notify(
        technicianId,
        'NEW_JOB',
        'New job assigned',
        'You have been assigned a new service job.',
        { bookingId: id },
      );
    }

    const actorRole = audit?.actorRole || 'ADMIN';
    const events: BookingChangeEventInput[] = [];
    if (previousTechnicianId !== String(technicianId)) {
      events.push({
        field: 'technicianId',
        previous: previousTechnicianId || null,
        next: technicianId,
        actorRole,
        actorId: audit?.actorId,
        reason: audit?.reason,
      });
      if (String(existing.status || '').toUpperCase() !== 'ASSIGNED') {
        events.push({
          field: 'status',
          previous: existing.status,
          next: 'ASSIGNED',
          actorRole,
          actorId: audit?.actorId,
          reason: audit?.reason,
        });
      }
    }
    const slotChanged =
      (existing.scheduledStart
        ? new Date(existing.scheduledStart).getTime()
        : null) !== (staffSlot ? staffSlot.start.getTime() : null) ||
      (existing.scheduledEnd
        ? new Date(existing.scheduledEnd).getTime()
        : null) !== (staffSlot ? staffSlot.end.getTime() : null);
    if (slotChanged) {
      const scheduleAudit = autoShiftedHours
        ? {
            ...audit,
            actorRole,
            reason: `Automatically moved ${autoShiftedHours} hour${autoShiftedHours === 1 ? '' : 's'} to avoid an overlap`,
          }
        : audit;
      events.push(
        this.scheduleEvent(
          existing,
          staffSlot,
          actorRole,
          scheduleAudit,
          slotCheck,
        ),
      );
    }
    await this.appendChangeHistory(id, events);

    const detail = await this.populateBookingDetail(id);
    return autoShiftedHours
      ? { ...detail, autoShiftedByHours: autoShiftedHours }
      : detail;
  }

  /**
   * Admin "change time" for a Fixxer-staff booking.
   * - Not started (ASSIGNED): move the slot freely; overlaps move this booking forward
   *   by whole hours, while other soft clashes can be overridden with a reason.
   *   Also completes acceptance.
   * - On the way / in progress: only the END can change (extend / shorten). Extending
   *   pushes that technician's later not-started jobs forward right away, cascading.
   */
  async rescheduleSlot(
    id: string,
    slot: AssignSlotInput,
    audit?: BookingAuditContext,
  ): Promise<any> {
    const existing = await this.bookingModel.findById(id).exec();
    if (!existing) throw new NotFoundException('Booking not found');
    if (!existing.technicianId) {
      throw new BadRequestException(
        'Assign a technician before setting a time',
      );
    }
    const technicianId = String(existing.technicianId);
    const tech = await this.technicianModel
      .findById(technicianId)
      .lean()
      .exec();
    if (!isFixxerStaff(tech)) {
      throw new BadRequestException(
        'Time slots are only used for Fixxer technicians',
      );
    }
    const status = String(existing.status || '').toUpperCase();
    const live = (LIVE_JOB_STATUSES as readonly string[]).includes(status);
    if (status !== 'ASSIGNED' && !live) {
      throw new BadRequestException(
        'Only an active job (assigned, on the way or in progress) can be re-timed',
      );
    }

    let window: SlotWindow;
    try {
      // A running job keeps its start; only the end moves.
      const input =
        live && existing.scheduledStart
          ? { ...slot, start: existing.scheduledStart }
          : slot;
      window = this.requireStaffSlot(input, audit, { runningJob: live });
    } catch (err) {
      if (err instanceof TechnicianEngineError)
        throw new BadRequestException(err.message);
      throw err;
    }
    const requestedWindow = window;
    let autoShiftedHours = 0;
    // Working hours are soft: running past 9 PM needs "anyway" + a reason.
    const hoursClash: SlotCheck | null =
      live && !isWithinWorkingHours(window)
        ? {
            conflicts: [],
            technicianUnavailable: false,
            outsideWorkingHours: true,
            nextFreeStart: null,
            freeTechnicians: [],
          }
        : null;
    if (hoursClash && !slot.override) throw this.slotConflict(hoursClash);

    const eligibility = await this.eligibilityOf(existing);
    const now = new Date();
    // Recorded in history so an out-of-hours extension shows as an override.
    let slotCheck: SlotCheck | null = hoursClash;
    let pushed: SlotShift[] = [];
    await this.schedule().withTechnicianLock(technicianId, async (session) => {
      window = requestedWindow;
      if (!live) {
        const jobs = await this.schedule().jobsForTechnicianDay(
          technicianId,
          requestedWindow.start,
          session,
        );
        const plan = nextAvailableHourlySlot(requestedWindow, jobs, id);
        if (!plan) {
          slotCheck = await this.schedule().checkSlot(
            technicianId,
            requestedWindow,
            id,
            session,
            eligibility,
          );
          throw this.slotConflict(slotCheck);
        }
        window = plan.window;
        autoShiftedHours = plan.shiftedHours;
        slotCheck = await this.schedule().checkSlot(
          technicianId,
          window,
          id,
          session,
          eligibility,
        );
        this.assertSlotCheck(slotCheck, !!slot.override);
      }
      await this.bookingModel
        .updateOne(
          { _id: id, status: existing.status },
          {
            $set: {
              scheduledStart: window.start,
              scheduledEnd: window.end,
              ...(live ? {} : { expectedArrivalAt: window.start }),
              ...(existing.assignmentStatus !== 'ACCEPTED'
                ? { assignmentStatus: 'ACCEPTED', acceptedAt: now }
                : {}),
            },
          },
          { session },
        )
        .exec();
      if (live) {
        const jobs = await this.schedule().jobsForTechnicianDay(
          technicianId,
          window.start,
          session,
        );
        const plan = planPushAfter(jobs, id, now);
        pushed = await this.applyShifts(
          session,
          technicianId,
          plan.shifts,
          'Pushed: earlier job was extended',
          now,
          audit,
        );
      }
    });

    const scheduleAudit = autoShiftedHours
      ? {
          ...audit,
          actorRole: audit?.actorRole || 'ADMIN',
          reason: `Automatically moved ${autoShiftedHours} hour${autoShiftedHours === 1 ? '' : 's'} to avoid an overlap`,
        }
      : audit;
    await this.appendChangeHistory(id, [
      this.scheduleEvent(
        existing,
        window,
        audit?.actorRole || 'ADMIN',
        scheduleAudit,
        slotCheck,
      ),
    ]);
    const detail = await this.populateBookingDetail(id);
    return pushed.length || autoShiftedHours
      ? {
          ...detail,
          ...(pushed.length ? { pushedBookings: pushed.length } : {}),
          ...(autoShiftedHours ? { autoShiftedByHours: autoShiftedHours } : {}),
        }
      : detail;
  }

  /**
   * Overrun rule for one Fixxer technician (cron): if a job is past its end and not
   * closed, push their later not-started jobs forward in 1-hour steps. Never moves a
   * job past 9 PM — those are reported as overflow and left for the admin.
   */
  async applyOverrunShift(
    technicianId: string,
    now = new Date(),
  ): Promise<{ shifted: number; overflow: string[] }> {
    const schedule = this.schedule();
    const preview = planOverrunShift(
      await schedule.jobsForTechnicianDay(technicianId, now),
      now,
    );
    if (!preview.shifts.length)
      return { shifted: 0, overflow: preview.overflow };

    const applied = await schedule.withTechnicianLock(
      technicianId,
      async (session) => {
        const plan = planOverrunShift(
          await schedule.jobsForTechnicianDay(technicianId, now, session),
          now,
        );
        const moved = await this.applyShifts(
          session,
          technicianId,
          plan.shifts,
          'Auto-shifted: previous job not closed on time',
          now,
        );
        return { moved, overflow: plan.overflow };
      },
    );

    return { shifted: applied.moved.length, overflow: applied.overflow };
  }

  /**
   * Write planned shifts (not-started jobs only, guarded on their current start so a
   * concurrent change wins) with an append-only `schedule` history event each.
   */
  private async applyShifts(
    session: ClientSession,
    technicianId: string,
    shifts: SlotShift[],
    reason: string,
    now: Date,
    audit?: BookingAuditContext,
  ): Promise<SlotShift[]> {
    const applied: SlotShift[] = [];
    for (const shift of shifts) {
      const res = await this.bookingModel
        .updateOne(
          {
            _id: shift.bookingId,
            technicianId: new Types.ObjectId(technicianId),
            status: 'ASSIGNED',
            scheduledStart: shift.from.start,
          },
          {
            $set: {
              scheduledStart: shift.to.start,
              scheduledEnd: shift.to.end,
              expectedArrivalAt: shift.to.start,
            },
            $push: {
              changeHistory: buildChangeEvent({
                field: 'schedule',
                previous: { start: shift.from.start, end: shift.from.end },
                next: { start: shift.to.start, end: shift.to.end },
                actorRole: audit?.actorRole || 'SYSTEM',
                actorId: audit?.actorId,
                reason,
                at: now,
              }),
            },
          },
          { session },
        )
        .exec();
      if (res.modifiedCount) applied.push(shift);
    }
    return applied;
  }

  /** Service categories + pincode of a booking, for "who else is free" suggestions. */
  async slotEligibilityFor(
    bookingId: string,
  ): Promise<SlotEligibility | undefined> {
    if (!Types.ObjectId.isValid(bookingId)) return undefined;
    const booking = await this.bookingModel
      .findById(bookingId, { serviceId: 1, addressData: 1 })
      .lean()
      .exec();
    return booking ? this.eligibilityOf(booking) : undefined;
  }

  private async eligibilityOf(booking: {
    serviceId?: unknown;
    addressData?: { zip?: string };
  }): Promise<SlotEligibility | undefined> {
    try {
      const categories = booking.serviceId
        ? await this.jobDispatch.resolveCategorySlugs(booking.serviceId as any)
        : [];
      return { categories, zip: booking.addressData?.zip };
    } catch {
      return { zip: booking.addressData?.zip };
    }
  }

  private schedule(): TechnicianScheduleService {
    if (!this.technicianSchedule) {
      throw new BadRequestException('Scheduling is not available');
    }
    return this.technicianSchedule;
  }

  /** Validate an admin slot; an override must carry a reason. Throws TechnicianEngineError. */
  private requireStaffSlot(
    slot: AssignSlotInput | undefined,
    audit?: BookingAuditContext,
    opts: { runningJob?: boolean } = {},
  ): SlotWindow {
    if (!slot?.start || !slot?.end) {
      throw new TechnicianEngineError(
        'Pick a date, start time and duration to schedule a Fixxer technician',
      );
    }
    const window = assertValidSlot(slot);
    const now = new Date();
    if (opts.runningJob) {
      // A running job keeps its (past) start; only its new end must be ahead.
      if (window.end.getTime() <= now.getTime()) {
        throw new TechnicianEngineError('The new end time has already passed');
      }
    } else {
      assertNotInPast(window, now);
    }
    if (slot.override && !String(audit?.reason || '').trim()) {
      throw new TechnicianEngineError(
        'Give a reason to assign over a busy slot',
      );
    }
    return window;
  }

  private slotConflict(check: SlotCheck): ConflictException {
    return new ConflictException({
      statusCode: 409,
      code: 'SLOT_CONFLICT',
      message: describeSlotClash(check),
      conflicts: check.conflicts,
      technicianUnavailable: check.technicianUnavailable,
      offRota: check.offRota ?? null,
      outsideWorkingHours: check.outsideWorkingHours,
      nextFreeStart: check.nextFreeStart,
      freeTechnicians: check.freeTechnicians,
    });
  }

  private assertSlotCheck(check: SlotCheck, allowSoftOverride: boolean): void {
    if (
      check.conflicts.length > 0 ||
      (slotCheckHasClash(check) && !allowSoftOverride)
    ) {
      throw this.slotConflict(check);
    }
  }

  private scheduleEvent(
    existing: { scheduledStart?: Date | null; scheduledEnd?: Date | null },
    next: SlotWindow | null,
    actorRole: BookingAuditContext['actorRole'],
    audit: BookingAuditContext | undefined,
    check: SlotCheck | null,
  ): BookingChangeEventInput {
    const overridden = !!check && slotCheckHasClash(check);
    const reason = overridden
      ? `Assigned over busy slot (${describeSlotClash(check)}) — ${String(audit?.reason || '').trim()}`
      : audit?.reason;
    return {
      field: 'schedule',
      previous: existing.scheduledStart
        ? { start: existing.scheduledStart, end: existing.scheduledEnd }
        : null,
      next: next ? { start: next.start, end: next.end } : null,
      actorRole,
      actorId: audit?.actorId,
      reason,
    };
  }

  /**
   * Re-activating a staff booking (e.g. RESCHEDULED → ASSIGNED): its slot must exist
   * and still be free. To move it, use "change time" / assign with override.
   */
  private async assertStaffSlotStillFree(
    existing: BookingDocument,
  ): Promise<void> {
    if (!existing.scheduledStart || !existing.scheduledEnd) {
      throw new BadRequestException(
        'Set a time slot for this Fixxer technician first (assign again with a time).',
      );
    }
    try {
      assertNotInPast(
        { start: existing.scheduledStart, end: existing.scheduledEnd },
        new Date(),
      );
    } catch {
      throw new BadRequestException(
        "This job's time slot has passed. Assign again with a new time.",
      );
    }
    const check = await this.schedule().checkSlot(
      String(existing.technicianId),
      { start: existing.scheduledStart, end: existing.scheduledEnd },
      String(existing._id),
    );
    if (slotCheckHasClash(check)) {
      throw new BadRequestException(
        `${describeSlotClash(check)} Assign again with a new time or another technician.`,
      );
    }
  }

  private jobDetailsHasContent(
    details: Record<string, any> | null | undefined,
  ): boolean {
    if (!details) return false;

    return Object.values(details).some(
      (v) =>
        typeof v === 'string' && v.trim().length > 0 && v.trim() !== '60 Days',
    );
  }

  private productDetailsHasContent(
    details: Record<string, any> | null | undefined,
  ): boolean {
    if (!details) return false;

    return Object.values(details).some(
      (v) => typeof v === 'string' && v.trim().length > 0,
    );
  }

  async updateJobDetails(
    id: string,
    details: any,
    role: 'ADMIN' | 'TECHNICIAN' = 'ADMIN',
  ): Promise<any> {
    const existing = await this.bookingModel.findById(id).exec();

    if (!existing) {
      throw new NotFoundException('Booking not found');
    }

    if (existing.sheetLockedAt && role !== 'ADMIN') {
      throw new BadRequestException('Job sheet is locked');
    }

    const incomingEmpty = !this.jobDetailsHasContent(details);

    const existingHasContent = this.jobDetailsHasContent(
      existing.jobDetails as any,
    );

    if (incomingEmpty && existingHasContent) {
      throw new BadRequestException(
        'Refusing to overwrite job sheet with empty details',
      );
    }

    const setOps: Record<string, any> = {
      jobSheetUpdatedAt: new Date(),
      jobSheetUpdatedBy: role,
    };

    for (const [key, value] of Object.entries(details)) {
      if (value !== undefined) {
        setOps[`jobDetails.${key}`] = value;
      }
    }

    await this.bookingModel
      .findByIdAndUpdate(id, {
        $set: setOps,
        $inc: { jobSheetRevision: 1 },
      })
      .exec();

    return this.populateBookingDetail(id);
  }

  async updateProductDetails(
    id: string,
    details: any,
    role: 'ADMIN' | 'TECHNICIAN' = 'ADMIN',
  ): Promise<any> {
    const existing = await this.bookingModel.findById(id).exec();

    if (!existing) {
      throw new NotFoundException('Booking not found');
    }

    if (existing.sheetLockedAt && role !== 'ADMIN') {
      throw new BadRequestException('Job sheet is locked');
    }

    const incomingEmpty = !this.productDetailsHasContent(details);

    const existingHasContent = this.productDetailsHasContent(
      existing.productDetails as any,
    );

    if (incomingEmpty && existingHasContent) {
      throw new BadRequestException(
        'Refusing to overwrite product details with empty values',
      );
    }

    const setOps: Record<string, any> = {
      jobSheetUpdatedAt: new Date(),
      jobSheetUpdatedBy: role,
    };

    for (const [key, value] of Object.entries(details)) {
      if (value !== undefined) {
        setOps[`productDetails.${key}`] = value;
      }
    }

    await this.bookingModel
      .findByIdAndUpdate(id, {
        $set: setOps,
        $inc: { jobSheetRevision: 1 },
      })
      .exec();

    await this.generateInvoiceData(id, { returnDetail: false });

    // When a serial is saved, establish/refresh phone ↔ serial mapping
    if (details?.serialNumber) {
      const refreshed = await this.bookingModel.findById(id).lean().exec();

      if (refreshed) {
        void this.customerAppliancesService.syncFromBooking(
          refreshed as any,
          role,
        );
      }
    }

    return this.populateBookingDetail(id);
  }

  async updateServiceProperties(
    id: string,
    data: {
      serviceType?: string;
      paymentStatus?: string;
    },
    audit?: BookingAuditContext,
  ): Promise<any> {
    const existing = await this.bookingModel.findById(id).exec();
    if (!existing) {
      throw new NotFoundException('Booking not found');
    }

    const booking = await this.bookingModel
      .findByIdAndUpdate(id, data, { returnDocument: 'after' })
      .exec();

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    const events: BookingChangeEventInput[] = [];
    if (
      data.serviceType !== undefined &&
      data.serviceType !== existing.serviceType
    ) {
      events.push({
        field: 'serviceType',
        previous: existing.serviceType,
        next: data.serviceType,
        actorRole: audit?.actorRole || 'ADMIN',
        actorId: audit?.actorId,
        reason: audit?.reason,
      });
    }
    if (
      data.paymentStatus !== undefined &&
      data.paymentStatus !== existing.paymentStatus
    ) {
      events.push({
        field: 'paymentStatus',
        previous: existing.paymentStatus,
        next: data.paymentStatus,
        actorRole: audit?.actorRole || 'ADMIN',
        actorId: audit?.actorId,
        reason: audit?.reason,
      });
    }
    await this.appendChangeHistory(id, events);

    return this.populateBookingDetail(id);
  }

  private parseNumericPrice(price: string | number): number {
    if (typeof price === 'number') {
      return price;
    }

    if (!price) return 0;

    // Extract numeric part from strings like "Starting at ₹249" or "₹1,499.00"
    const cleaned = price.toString().replace(/,/g, '');

    const match = cleaned.match(/(\d+)/);

    return match ? parseFloat(match[1]) : 0;
  }

  async updateInvoiceManual(
    id: string,
    data: {
      serviceTotal?: number;
      additionalCharges?: any[];
    },
    audit?: BookingAuditContext,
  ): Promise<any> {
    const booking = await this.bookingModel.findById(id).exec();

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (
      booking.isBilled ||
      booking.paidAt ||
      booking.invoiceData?.finalizedAt
    ) {
      throw new BadRequestException(
        'Finalized or paid invoices cannot be edited; create an audited correction instead',
      );
    }

    const setOps: Record<string, any> = {};
    const events: BookingChangeEventInput[] = [];
    const actorRole = audit?.actorRole || 'ADMIN';

    if (data.serviceTotal !== undefined) {
      setOps['invoiceData.serviceTotal'] = data.serviceTotal;

      setOps['invoiceData.manualOverride'] = true;
      events.push({
        field: 'invoice.serviceTotal',
        previous: booking.invoiceData?.serviceTotal ?? null,
        next: data.serviceTotal,
        actorRole,
        actorId: audit?.actorId,
        reason: audit?.reason,
      });
    }

    if (data.additionalCharges !== undefined) {
      setOps['invoiceData.additionalCharges'] = data.additionalCharges;
      const previousCharges = booking.invoiceData?.additionalCharges ?? [];
      const chargesKey = (list: any[]) =>
        JSON.stringify(
          (list || []).map((c) => [
            String(c?.label ?? ''),
            Number(c?.amount) || 0,
          ]),
        );
      if (chargesKey(previousCharges) !== chargesKey(data.additionalCharges)) {
        events.push({
          field: 'invoice.additionalCharges',
          previous: previousCharges,
          next: data.additionalCharges,
          actorRole,
          actorId: audit?.actorId,
          reason: audit?.reason,
        });
      }
    }

    if (Object.keys(setOps).length > 0) {
      await this.bookingModel
        .findByIdAndUpdate(id, {
          $set: setOps,
        })
        .exec();
      await this.appendChangeHistory(id, events);
    }

    return this.generateInvoiceData(id);
  }

  async finalizeInvoice(
    id: string,
    fixxerCode?: string,
    audit?: BookingAuditContext,
  ): Promise<any> {
    await this.requireFixxerCode(id, fixxerCode);

    const existing = await this.bookingModel.findById(id).exec();
    if (!existing) {
      throw new NotFoundException('Booking not found');
    }
    if (existing.invoiceData?.finalizedAt || existing.paidAt) {
      return this.populateBookingDetail(id);
    }

    // Calculate the first final snapshot before setting isBilled.
    await this.generateInvoiceData(id, { returnDetail: false });
    await this.ensureSequentialInvoiceNumber(
      id,
      (existing as any).jobDetails?.invoiceNumber,
    );
    const previousStatus = existing.status;

    const finalizedAt = new Date();
    const booking = await this.bookingModel
      .findByIdAndUpdate(
        id,
        {
          $set: {
            isBilled: true,
            status: 'COMPLETED',
            sheetLockedAt: finalizedAt,
            sheetLockedBy: 'SYSTEM',
            'invoiceData.finalizedAt': finalizedAt,
            'invoiceData.calculationVersion': 2,
          },
        },
        { returnDocument: 'after' },
      )
      .exec();

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    try {
      await this.registerWarrantiesOnComplete(id);
    } catch (err) {
      console.error('Warranty registration on finalize failed:', err);
    }

    if (booking.technicianId && this.technicianEngine) {
      try {
        await this.technicianEngine.applyStatusStepAvailability(
          String(booking.technicianId),
          'COMPLETED',
        );
      } catch (err) {
        console.error('Availability release on finalize failed:', err);
      }
    }

    const detail = await this.generateInvoiceData(id);

    if (this.billEmail) {
      try {
        await this.billEmail.sendForBooking(id);
      } catch (err) {
        console.error('Bill email failed:', err);
      }
    }

    await this.markAwaitingQualityReview(id);

    if (String(previousStatus || '').toUpperCase() !== 'COMPLETED') {
      await this.appendChangeHistory(id, [
        {
          field: 'status',
          previous: previousStatus,
          next: 'COMPLETED',
          actorRole: audit?.actorRole || 'ADMIN',
          actorId: audit?.actorId,
          reason: audit?.reason || 'finalize-invoice',
        },
      ]);
    }

    return detail;
  }

  async unlockSheet(id: string): Promise<any> {
    const booking = await this.bookingModel
      .findByIdAndUpdate(
        id,
        {
          $unset: {
            sheetLockedAt: 1,
            sheetLockedBy: 1,
          },
        },
        { returnDocument: 'after' },
      )
      .exec();

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    return this.populateBookingDetail(id);
  }

  async addAdminNote(id: string, note: string): Promise<Booking> {
    const booking = await this.bookingModel
      .findByIdAndUpdate(
        id,
        { $push: { adminNotes: note } },
        { returnDocument: 'after' },
      )
      .exec();

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    return booking;
  }

  /**
   * Return the booking's invoice number, allocating the next sequential
   * FY number (FX/26-27/000123) when none exists yet. Allocation is atomic
   * ($inc on a per-FY counter document) and idempotent: an existing number
   * (including every historical FX-… number) is always preserved, and
   * concurrent calls for the same booking converge on the persisted value.
   */
  /**
   * Gives a booking its GST invoice number once, when the bill is finalized or
   * paid (never for drafts). Counter and booking are written in one transaction
   * so a lost race rolls the counter back: the series has no gaps.
   */
  async ensureSequentialInvoiceNumber(
    bookingId: string,
    existingNumber?: string | null,
  ): Promise<string> {
    const current = String(existingNumber || '').trim();
    if (current) return current;

    const db = (this.bookingModel as any).db;
    const counters = db.collection('invoicecounters');
    const session = await db.startSession();
    let invoiceNumber = '';
    try {
      await session.withTransaction(async () => {
        const fresh: any = await this.bookingModel
          .findById(bookingId)
          .select('jobDetails.invoiceNumber')
          .session(session)
          .lean()
          .exec();
        const stored = String(fresh?.jobDetails?.invoiceNumber || '').trim();
        if (stored) {
          invoiceNumber = stored;
          return;
        }
        const fy = invoiceFyCode(new Date());
        const counter = await counters.findOneAndUpdate(
          { _id: `FX-${fy}` },
          { $inc: { seq: 1 }, $setOnInsert: { fy } },
          { upsert: true, returnDocument: 'after', session },
        );
        invoiceNumber = formatSequentialInvoiceNumber(
          fy,
          Number(counter?.seq) || 1,
        );
        await this.bookingModel
          .updateOne(
            { _id: bookingId },
            {
              $set: {
                'jobDetails.invoiceNumber': invoiceNumber,
                'invoiceData.invoiceNumber': invoiceNumber,
              },
            },
            { session },
          )
          .exec();
      });
    } finally {
      await session.endSession();
    }
    return invoiceNumber;
  }

  async generateInvoiceData(
    id: string,
    opts: { returnDetail?: boolean } = {
      returnDetail: true,
    },
  ): Promise<any> {
    const booking = await this.bookingModel.findById(id).exec();

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    const invoiceSnapshot = booking.invoiceData as any;
    const hasStoredInvoice = !!(
      invoiceSnapshot?.generatedAt ||
      invoiceSnapshot?.finalizedAt ||
      invoiceSnapshot?.calculationVersion ||
      invoiceSnapshot?.lineItems?.length ||
      Number(invoiceSnapshot?.totalAmount) > 0 ||
      Number(invoiceSnapshot?.serviceTotal) > 0 ||
      Number(invoiceSnapshot?.partsTotal) > 0
    );
    const isPaid =
      !!booking.paidAt ||
      ['PAID_CASH', 'PAID_ONLINE', 'PAID', 'PAYMENT_COLLECTED'].includes(
        String(booking.paymentStatus || '').toUpperCase(),
      );
    if (
      hasStoredInvoice &&
      (invoiceSnapshot?.finalizedAt || isPaid || booking.isBilled)
    ) {
      return opts.returnDetail === false
        ? booking
        : this.populateBookingDetail(id);
    }

    const visits = await this.visitsService.findByBooking(id);

    // --- Service Total ---
    let serviceTotal: number;
    let serviceLabel = 'Service charge';
    const serviceDoc: ServiceDocument | null = booking.serviceId
      ? await this.serviceModel.findById(booking.serviceId).exec()
      : null;
    const serviceSubCategory: any = serviceDoc
      ? this.findSubCategoryById(serviceDoc, booking.subCategoryId)
      : null;
    const sacCode =
      serviceSubCategory?.sacCode ||
      serviceDoc?.sacCode ||
      fixxerServiceSac(serviceDoc?.slug || serviceDoc?.name || serviceLabel);
    const serviceRate = Number(
      serviceSubCategory?.gstRatePercent ??
        serviceDoc?.gstRatePercent ??
        FIXXER_SERVICE_GST_PERCENT,
    );

    if (booking.invoiceData?.manualOverride) {
      serviceTotal = Number(booking.invoiceData.serviceTotal) || 0;
    } else if (booking.serviceType === 'WARRANTY_CHECK') {
      serviceTotal = 0;
    } else {
      serviceTotal = 0;

      if (serviceDoc) {
        serviceLabel = serviceDoc.name || serviceDoc.title || serviceLabel;

        if (serviceSubCategory) {
          // Prefer numeric field; fall back to string parse for legacy data
          serviceTotal =
            serviceSubCategory.priceNumeric != null
              ? serviceSubCategory.priceNumeric / 100
              : this.parseNumericPrice(serviceSubCategory.price);
          if (serviceSubCategory.name) {
            serviceLabel = `${serviceDoc.name || serviceLabel} — ${serviceSubCategory.name}`;
          }
        }

        if (!serviceTotal) {
          serviceTotal =
            (serviceDoc as any).startingPriceNumeric != null
              ? (serviceDoc as any).startingPriceNumeric / 100
              : this.parseNumericPrice(serviceDoc.startingPrice);
        }
      }

      if (!serviceTotal && Number(booking.estimatedAmount) > 0) {
        serviceTotal = Number(booking.estimatedAmount);
      }
    }

    // --- Parts Total ---
    let partsTotal = 0;

    const sparePartsSummary: {
      partName: string;
      quantity: number;
      cost: number;
      isThirdParty: boolean;
      warrantyCovered?: boolean;
      warrantyMonths?: number;
      serialNumber?: string;
      gstRatePercent?: number;
      hsnCode?: string;
    }[] = [];

    for (const visit of visits as any[]) {
      if (!visit.partsUsed) continue;

      for (const usage of visit.partsUsed) {
        if (usage.quantity != null && Number(usage.quantity) <= 0) continue;
        const quantity = usage.quantity || 1;

        let partName = '';
        let cost = 0;

        if (usage.warrantyCovered) {
          partName =
            usage.partName || usage.sparePartId?.name || 'Warranty replacement';

          cost = 0;
        } else if (usage.isThirdParty) {
          partName = usage.partName || 'Generic Part';

          cost = usage.cost || 0;
        } else if (usage.sparePartId) {
          partName = usage.partName || usage.sparePartId.name || 'Spare Part';

          cost = await this.visitsService.correctCatalogCost(usage);
        }

        partsTotal +=
          Math.round((cost * quantity + Number.EPSILON) * 100) / 100;

        sparePartsSummary.push({
          partName,
          quantity,
          cost,
          isThirdParty: !!usage.isThirdParty,
          warrantyCovered: !!usage.warrantyCovered,
          warrantyMonths: Number(usage.warrantyMonths) || undefined,
          serialNumber: usage.serialNumber || undefined,
          gstRatePercent:
            usage.gstRatePercent ?? usage.sparePartId?.gstRatePercent,
          hsnCode: usage.hsnCode ?? usage.sparePartId?.hsnCode,
        });
      }
    }

    // --- Additional Charges ---
    const additionalCharges = booking.invoiceData?.additionalCharges || [];

    const additionalTotal = additionalCharges.reduce(
      (sum: number, c: any) =>
        sum +
        Math.round(((Number(c.amount) || 0) + Number.EPSILON) * 100) / 100,
      0,
    );

    const placeRecord =
      typeof this.serviceablePincodesService.findActiveByPincode === 'function'
        ? await this.serviceablePincodesService.findActiveByPincode(
            String(booking.addressData?.zip || ''),
          )
        : null;
    // Place of supply for services follows the recipient address on record:
    // verified pincode record first, then the state named in the booking
    // address, and only then any previously stored value. This prevents a
    // stale stored state (e.g. supplier state) from silently overriding a
    // customer address in another state. Finalized invoices return early
    // above and are never rewritten here.
    const placeOfSupply =
      placeRecord?.state?.trim() ||
      findStateInAddressText(booking.addressData?.text) ||
      booking.invoiceData?.placeOfSupply ||
      undefined;
    const resolvedSupplyType = resolveInvoiceSupplyType(placeOfSupply);
    const supplyTypeConfigured = !!(
      resolvedSupplyType ||
      booking.invoiceData?.supplyType ||
      typeof this.serviceablePincodesService.findActiveByPincode !== 'function'
    );
    const supplyType =
      resolvedSupplyType ||
      (booking.invoiceData?.supplyType === 'INTER' ? 'INTER' : 'INTRA');
    const invoiceLines: any[] = [
      ...(serviceTotal > 0
        ? [
            {
              description: serviceLabel,
              quantity: 1,
              unitPrice: serviceTotal,
              taxPercent: serviceRate,
              classificationCode: sacCode,
              classificationType: 'SAC' as const,
              supplyType,
            },
          ]
        : []),
      ...sparePartsSummary.map((part) => ({
        description: part.partName || 'Spare part',
        quantity: part.quantity || 1,
        unitPrice: part.warrantyCovered ? 0 : part.cost || 0,
        taxPercent: part.gstRatePercent,
        classificationCode: part.hsnCode,
        classificationType: 'HSN' as const,
        supplyType,
        taxConfigRequired: !part.warrantyCovered,
        warrantyCovered: !!part.warrantyCovered,
        // Service prices are GST-inclusive; spare parts on a repair bill get GST on top.
        priceMode: 'EXCLUSIVE' as const,
      })),
      ...additionalCharges.map((charge: any) => ({
        description: charge.label || 'Additional repair charge',
        quantity: 1,
        unitPrice: Number(charge.amount) || 0,
        taxPercent: charge.taxPercent,
        classificationCode: charge.sacCode,
        classificationType: 'SAC' as const,
        supplyType,
      })),
    ];
    const requestedDiscount = Math.max(
      0,
      Number((booking.invoiceData as any)?.discountAmount) || 0,
    );
    const discountShares = allocateGrossDiscount(
      requestedDiscount,
      invoiceLines.map((line) => line.quantity * line.unitPrice),
    );
    const discountAmount = discountShares.reduce(
      (sum, amount) => sum + amount,
      0,
    );
    const computedGst = inclusiveInvoiceBreakdown(
      this.gstService,
      invoiceLines.map((line, index) => ({
        ...line,
        discountAmount: discountShares[index],
      })),
      supplyType,
    );
    const gst = supplyTypeConfigured
      ? computedGst
      : {
          ...computedGst,
          supplyType: undefined,
          cgstAmount: 0,
          sgstAmount: 0,
          igstAmount: 0,
          taxConfigurationComplete: false,
          taxConfigurationIssues: [
            ...computedGst.taxConfigurationIssues,
            'Place of supply requires verified supplier/customer state configuration',
          ],
          lineItems: computedGst.lineItems.map((line) => ({
            ...line,
            supplyType: undefined,
            cgstAmount: undefined,
            sgstAmount: undefined,
            igstAmount: undefined,
            taxConfigurationComplete: false,
          })),
        };
    const totalAmount = gst.totalAmount;

    const settlement = computeTechnicianSettlement({
      rates: await this.payRates(booking as any),
      serviceTotal,
      serviceTaxPercent: serviceRate,
      additionalCharges,
      parts: collectPartsFromVisits(visits as any[]),
    });

    const estimatedAmount = resolveFrozenEstimatedAmount(
      booking.estimatedAmount,
      serviceTotal,
    );

    // Drafts carry no GST number; it is given at finalize or payment
    // (ensureSequentialInvoiceNumber), and an existing one is kept as is.
    const invoiceNumber =
      String((booking as any).jobDetails?.invoiceNumber || '').trim() ||
      undefined;

    await this.bookingModel
      .findByIdAndUpdate(id, {
        $set: {
          estimatedAmount,
          ...(invoiceNumber
            ? {
                'jobDetails.invoiceNumber': invoiceNumber,
                'invoiceData.invoiceNumber': invoiceNumber,
              }
            : {}),
          'invoiceData.templateVersion': INVOICE_TEMPLATE_VERSION,
          'invoiceData.generatedAt': new Date(),
          'invoiceData.partsTotal': partsTotal,
          'invoiceData.serviceTotal': serviceTotal,
          'invoiceData.additionalCharges': additionalCharges,
          'invoiceData.spareParts': sparePartsSummary,
          'invoiceData.totalAmount': totalAmount,
          'invoiceData.lineItems': gst.lineItems.map((line: any) => ({
            ...line,
            grossAmount: line.grossAmount ?? line.amount,
            amount: line.amount,
          })),
          'invoiceData.taxableValue': gst.taxableValue,
          'invoiceData.taxPercent': gst.taxPercent,
          'invoiceData.taxAmount': gst.taxAmount,
          'invoiceData.cgstAmount': gst.cgstAmount,
          'invoiceData.sgstAmount': gst.sgstAmount,
          'invoiceData.igstAmount': gst.igstAmount,
          'invoiceData.priceMode': gst.priceMode,
          'invoiceData.supplyType': gst.supplyType,
          'invoiceData.placeOfSupply': placeOfSupply,
          'invoiceData.sacCode': sacCode,
          'invoiceData.taxConfigurationComplete':
            gst.taxConfigurationComplete && supplyTypeConfigured,
          'invoiceData.taxConfigurationIssues': [
            ...gst.taxConfigurationIssues,
            ...(supplyTypeConfigured
              ? []
              : [
                  'Place of supply requires verified supplier/customer state configuration',
                ]),
          ],
          'invoiceData.classificationIssues': gst.classificationIssues || [],
          'invoiceData.discountAmount': discountAmount,
          'invoiceData.calculationVersion': 2,
          'invoiceData.technicianNet': settlement.technicianNet,
          'invoiceData.fixxerNet': settlement.fixxerNet,
          // Client-side invoice printer; keep path stable for ops tooling.
          'invoiceData.url': `/my-bookings?invoice=${id}`,
        },
      })
      .exec();

    if (opts.returnDetail === false) {
      return this.bookingModel.findById(id).exec() as any;
    }

    return this.populateBookingDetail(id);
  }

  private isJobFinished(booking: { status?: string; jobClosed?: boolean }) {
    return (
      booking.jobClosed === true ||
      booking.status === 'COMPLETED' ||
      booking.status === 'PAYMENT_COLLECTED'
    );
  }

  /**
   * Queue a finished job for supervisor QA. Never overwrites a prior decision
   * and never touches payment, close flags, or earnings.
   */
  async markAwaitingQualityReview(id: string): Promise<void> {
    await this.bookingModel
      .updateOne(
        {
          _id: id,
          $or: [{ reviewStatus: { $exists: false } }, { reviewStatus: null }],
        },
        { $set: { reviewStatus: 'PENDING' } },
      )
      .exec();
  }

  async submitQualityReview(
    id: string,
    reviewerId: string,
    status: 'APPROVED' | 'NEEDS_FOLLOW_UP',
    remarks?: string,
  ): Promise<any> {
    const booking = await this.bookingModel.findById(id).exec();
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }
    if (!this.isJobFinished(booking)) {
      throw new BadRequestException(
        'Quality review is only available for completed jobs',
      );
    }

    const trimmedRemarks = String(remarks || '').trim();
    if (status === 'NEEDS_FOLLOW_UP' && !trimmedRemarks) {
      throw new BadRequestException(
        'Remarks are required when marking needs follow-up',
      );
    }
    if (trimmedRemarks.length > 2000) {
      throw new BadRequestException(
        'Review remarks cannot exceed 2000 characters',
      );
    }

    const at = new Date();
    const by = new Types.ObjectId(reviewerId);
    const entry = {
      status,
      by,
      at,
      ...(trimmedRemarks ? { remarks: trimmedRemarks } : {}),
    };

    // Only review fields — paid/completed/earnings stay untouched.
    await this.bookingModel
      .updateOne(
        { _id: id },
        {
          $set: {
            reviewStatus: status,
            reviewedBy: by,
            reviewedAt: at,
            reviewRemarks: trimmedRemarks || undefined,
          },
          $push: {
            reviewHistory: entry,
            changeHistory: buildChangeEvent({
              field: 'reviewStatus',
              previous: booking.reviewStatus || null,
              next: status,
              actorRole: 'ADMIN',
              actorId: reviewerId,
              reason: trimmedRemarks,
              at,
            }),
          },
        },
      )
      .exec();

    return this.populateBookingDetail(id);
  }

  async createCorrectiveBooking(id: string): Promise<any> {
    const original = await this.bookingModel.findById(id).exec();
    if (!original) {
      throw new NotFoundException('Booking not found');
    }
    if (!this.isJobFinished(original)) {
      throw new BadRequestException(
        'Corrective bookings can only be created from completed jobs',
      );
    }

    const corrective = new this.bookingModel({
      userId: original.userId,
      serviceId: original.serviceId,
      subCategoryId: original.subCategoryId,
      contactPhone: original.contactPhone,
      addressData: original.addressData,
      description: `CORRECTIVE FOLLOW-UP for Booking #${id.slice(-6).toUpperCase()}. Original issue: ${original.description || ''}`,
      status: 'PENDING',
      serviceType: original.serviceType || 'REPAIR',
      paymentStatus: 'UNPAID',
      parentId: original._id,
      productDetails: original.productDetails,
      dispatchStatus: 'OPEN',
      branchId: (original as any).branchId,
    });

    const saved = await corrective.save();

    await this.bookingModel
      .findByIdAndUpdate(id, {
        $push: { correctiveBookingIds: saved._id },
      })
      .exec();

    // Keep original paid/closed/review state exactly as-is.
    void this.jobDispatch.broadcastJob(saved._id.toString());

    return this.populateBookingDetail(saved._id.toString());
  }

  async claimWarranty(id: string, userId: string): Promise<any> {
    const originalBooking = await this.bookingModel.findById(id).exec();

    if (!originalBooking) {
      throw new NotFoundException('Booking not found');
    }

    if (String(originalBooking.userId) !== String(userId)) {
      throw new NotFoundException('Booking not found');
    }

    if (!this.isJobFinished(originalBooking)) {
      throw new BadRequestException(
        'Warranty can only be claimed for completed services',
      );
    }

    if (!originalBooking.warrantyExpiry) {
      await this.lockServiceWarranty(id);
    }

    const refreshed = await this.bookingModel.findById(id).exec();

    if (!refreshed?.warrantyExpiry || new Date() > refreshed.warrantyExpiry) {
      throw new BadRequestException(
        'Warranty has expired or is not applicable',
      );
    }

    if (
      originalBooking.claimBookingIds &&
      originalBooking.claimBookingIds.length > 0
    ) {
      throw new BadRequestException(
        'A warranty claim has already been initiated for this booking.',
      );
    }

    const claimBooking = new this.bookingModel({
      userId: originalBooking.userId,
      serviceId: originalBooking.serviceId,
      subCategoryId: originalBooking.subCategoryId,
      contactPhone: originalBooking.contactPhone,
      addressData: originalBooking.addressData,
      description: `WARRANTY CLAIM for Booking #${id.slice(-6).toUpperCase()}. Original Issue: ${originalBooking.description}`,
      status: 'PENDING',
      serviceType: 'WARRANTY_CHECK',
      paymentStatus: 'WARRANTY_SERVICE',
      parentId: originalBooking._id,
      productDetails: originalBooking.productDetails,
      dispatchStatus: 'OPEN',
      branchId: (originalBooking as any).branchId,
    });

    const saved = await claimBooking.save();

    await this.bookingModel
      .findByIdAndUpdate(id, {
        $push: {
          claimBookingIds: saved._id,
        },
      })
      .exec();

    void this.jobDispatch.broadcastJob(saved._id.toString());

    return this.populateBookingDetail(saved._id.toString());
  }

  async getFixxerRevenueStats() {
    // Paid tech collections + admin-finalized COMPLETED/billed jobs (invoice may exist while paymentStatus is still UNPAID).
    const paid = await this.bookingModel
      .find({
        $or: [
          {
            paymentStatus: {
              $in: ['PAID_CASH', 'PAID_ONLINE'],
            },
          },
          {
            status: {
              $in: ['PAYMENT_COLLECTED', 'COMPLETED'],
            },
          },
          {
            paidAt: {
              $exists: true,
              $ne: null,
            },
          },
          { isBilled: true },
        ],
      })
      .select(
        '_id paidAt jobClosedAt updatedAt invoiceData paymentStatus jobPaymentMethod isBilled status',
      )
      .lean()
      .exec();

    const ids = paid.map((b) => String(b._id));

    const visits = await this.visitsService.findByBookingIds(ids);

    const visitsByBooking = new Map<string, any[]>();

    for (const visit of visits as any[]) {
      const bid = String(visit.bookingId);

      if (!visitsByBooking.has(bid)) {
        visitsByBooking.set(bid, []);
      }

      visitsByBooking.get(bid)!.push(visit);
    }

    const now = new Date();

    const startOfDay = new Date(now);

    startOfDay.setHours(0, 0, 0, 0);

    const startOfWeek = new Date(startOfDay);

    const weekday = startOfWeek.getDay();

    startOfWeek.setDate(
      startOfWeek.getDate() - (weekday === 0 ? 6 : weekday - 1),
    );

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    // customerTotal is what customers paid (with GST); customerTotalExTax is the
    // same money minus GST on the invoice (GST is owed to the government).
    const empty = {
      collections: 0,
      customerTotal: 0,
      taxAmount: 0,
      customerTotalExTax: 0,
      fixxerNet: 0,
      technicianNet: 0,
    };

    const daily = { ...empty };
    const weekly = { ...empty };
    const monthly = { ...empty };

    const recent: Array<{
      bookingId: string;
      collectedAt: Date;
      customerTotal: number;
      taxAmount: number;
      customerTotalExTax: number;
      fixxerNet: number;
      technicianNet: number;
      paymentMethod?: string;
    }> = [];

    const add = (
      bucket: typeof empty,
      row: {
        customerTotal: number;
        taxAmount: number;
        customerTotalExTax: number;
        fixxerNet: number;
        technicianNet: number;
      },
    ) => {
      bucket.collections += 1;
      bucket.customerTotal += row.customerTotal;
      bucket.taxAmount += row.taxAmount;
      bucket.customerTotalExTax += row.customerTotalExTax;
      bucket.fixxerNet += row.fixxerNet;
      bucket.technicianNet += row.technicianNet;
    };

    for (const booking of paid as any[]) {
      const invoice = booking.invoiceData || {};

      let customerTotal = Number(invoice.totalAmount) || 0;

      let fixxerNet = invoice.fixxerNet;

      let technicianNet = invoice.technicianNet;

      if (fixxerNet == null || technicianNet == null) {
        const settlement = computeTechnicianSettlement({
          serviceTotal: invoice.serviceTotal || 0,
          additionalCharges: invoice.additionalCharges || [],
          parts: collectPartsFromVisits(
            visitsByBooking.get(String(booking._id)) || [],
          ),
        });

        // The invoice total is what was billed; the split is only a fallback.
        customerTotal = customerTotal || settlement.customerTotal;

        fixxerNet = settlement.fixxerNet;

        technicianNet = settlement.technicianNet;
      }

      fixxerNet = Number(fixxerNet) || 0;
      technicianNet = Number(technicianNet) || 0;
      customerTotal = Number(customerTotal) || 0;
      const taxAmount = Math.min(
        customerTotal,
        Math.max(0, Number(invoice.taxAmount) || 0),
      );
      const customerTotalExTax =
        Math.round((customerTotal - taxAmount) * 100) / 100;

      // Skip empty shells (COMPLETED with no invoice yet).
      if (customerTotal <= 0 && fixxerNet <= 0 && technicianNet <= 0) {
        continue;
      }

      const collectedAt = new Date(
        booking.paidAt ||
          booking.jobClosedAt ||
          invoice.generatedAt ||
          booking.updatedAt ||
          now,
      );

      const row = {
        bookingId: String(booking._id),
        collectedAt,
        customerTotal,
        taxAmount,
        customerTotalExTax,
        fixxerNet,
        technicianNet,
        paymentMethod: booking.jobPaymentMethod || booking.paymentStatus,
      };

      recent.push(row);

      if (collectedAt >= startOfDay) {
        add(daily, row);
      }

      if (collectedAt >= startOfWeek) {
        add(weekly, row);
      }

      if (collectedAt >= startOfMonth) {
        add(monthly, row);
      }
    }

    recent.sort((a, b) => b.collectedAt.getTime() - a.collectedAt.getTime());

    const roundBucket = (b: typeof empty) => ({
      collections: b.collections,
      customerTotal: Math.round(b.customerTotal * 100) / 100,
      taxAmount: Math.round(b.taxAmount * 100) / 100,
      customerTotalExTax: Math.round(b.customerTotalExTax * 100) / 100,
      fixxerNet: Math.round(b.fixxerNet * 100) / 100,
      technicianNet: Math.round(b.technicianNet * 100) / 100,
    });

    return {
      daily: roundBucket(daily),
      weekly: roundBucket(weekly),
      monthly: roundBucket(monthly),
      recent: recent.slice(0, 25),
    };
  }

  async countByStatus(): Promise<Record<string, number>> {
    const results = await this.bookingModel
      .aggregate([
        {
          $group: {
            _id: '$status',
            count: {
              $sum: 1,
            },
          },
        },
      ])
      .exec();

    const counts: Record<string, number> = {};

    results.forEach((r: any) => {
      counts[r._id] = r.count;
    });

    return counts;
  }

  async countAll(): Promise<number> {
    return this.bookingModel.countDocuments().exec();
  }
}
