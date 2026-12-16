import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Booking, BookingDocument } from '../bookings/schemas/booking.schema';
import { CasePromise, CasePromiseDocument } from '../case-promise/schemas/case-promise.schema';

@Injectable()
export class ErpService {
  constructor(
    @InjectModel(Booking.name)
    private readonly bookingModel: Model<BookingDocument>,
    @InjectModel(CasePromise.name)
    private readonly casePromiseModel: Model<CasePromiseDocument>,
  ) {}

  async getWorklist(branchIds?: Types.ObjectId[]) {
    const filter: Record<string, unknown> = {
      status: { $in: ['ASSIGNED', 'EN_ROUTE', 'ARRIVED', 'IN_PROGRESS'] },
    };
    if (branchIds?.length) {
      filter['branchId'] = { $in: branchIds };
    }

    return this.bookingModel
      .find(filter)
      .populate('technicianId', 'name phone')
      .populate('serviceId', 'name')
      .sort({ scheduledStart: 1, createdAt: -1 })
      .lean()
      .exec();
  }

  async getCaseTimeline(bookingId: string, branchIds?: Types.ObjectId[]) {
    const filter: Record<string, unknown> = { bookingId };
    if (branchIds?.length) {
      filter['branchId'] = { $in: branchIds };
    }

    const [booking, promises] = await Promise.all([
      this.bookingModel.findById(bookingId).lean().exec(),
      this.casePromiseModel
        .find(filter)
        .populate('ownerId', 'fullName phone role')
        .populate('createdBy', 'fullName phone role')
        .sort({ createdAt: -1 })
        .lean()
        .exec(),
    ]);

    return { booking, promises };
  }

  async getReadiness(branchIds?: Types.ObjectId[]) {
    const filter: Record<string, unknown> = {};
    if (branchIds?.length) {
      filter['branchId'] = { $in: branchIds };
    }

    const [activeJobs, pendingPromises] = await Promise.all([
      this.bookingModel.countDocuments({
        status: { $in: ['EN_ROUTE', 'ARRIVED', 'IN_PROGRESS'] },
        ...filter,
      }).exec(),
      this.casePromiseModel.countDocuments({
        status: 'PENDING',
        ...filter,
      }).exec(),
    ]);

    return {
      activeJobs,
      pendingPromises,
      timestamp: new Date(),
    };
  }
}
