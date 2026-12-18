import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { branchFilter } from '../auth/guards/branch-scope.guard';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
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
  LIVE_JOB_STATUSES,
  TechnicianEngineError,
} from '../technician-engine/technician-engine';
import { TechnicianScheduleService } from '../technician-engine/technician-schedule.service';
import {
  assertNotInPast,
  assertValidSlot,
  isFixxerStaff,
  isWithinWorkingHours,
  nextAvailableHourlySlot,
  planPushAfter,
  type ScheduledJob,
  type SlotWindow,
} from '../technician-engine/technician-schedule';

@Injectable()
export class ErpService {
  constructor(
    @InjectModel(Booking.name)
    private readonly bookingModel: Model<BookingDocument>,
    @InjectModel(CasePromise.name)
    private readonly casePromiseModel: Model<CasePromiseDocument>,
    @InjectModel(Technician.name)
    private readonly technicianModel: Model<TechnicianDocument>,
    private readonly schedule: TechnicianScheduleService,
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

    return { booking, promises };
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
    const tech = await this.technicianModel.findById(technicianId).lean().exec();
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
      new Set([
        bookingId,
        ...cascades.map((c) => c.bookingId),
      ]),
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

  async getReadiness(branchIds?: unknown[]) {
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
}
