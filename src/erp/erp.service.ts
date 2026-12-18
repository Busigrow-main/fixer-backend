import { Injectable, NotFoundException } from '@nestjs/common';
import { branchFilter } from '../auth/guards/branch-scope.guard';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Booking, BookingDocument } from '../bookings/schemas/booking.schema';
import {
  CasePromise,
  CasePromiseDocument,
} from '../case-promise/schemas/case-promise.schema';

@Injectable()
export class ErpService {
  constructor(
    @InjectModel(Booking.name)
    private readonly bookingModel: Model<BookingDocument>,
    @InjectModel(CasePromise.name)
    private readonly casePromiseModel: Model<CasePromiseDocument>,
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

    const [promises] = await Promise.all([
      this.casePromiseModel
        .find({ bookingId, ...scope })
        .populate('ownerId', 'fullName phone role')
        .populate('createdBy', 'fullName phone role')
        .sort({ createdAt: -1 })
        .lean()
        .exec(),
    ]);

    return { booking, promises };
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
