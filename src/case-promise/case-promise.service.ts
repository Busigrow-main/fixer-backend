import { branchFilter } from '../auth/guards/branch-scope.guard';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Booking, BookingDocument } from '../bookings/schemas/booking.schema';
import {
  CasePromise,
  CasePromiseDocument,
} from './schemas/case-promise.schema';
import {
  CASE_PROMISE_STATUSES,
  CASE_PROMISE_TYPES,
} from './schemas/case-promise.schema';
import {
  CreateCasePromiseDto,
  UpdateCasePromiseDto,
  CasePromiseQueryDto,
  LogContactDto,
} from './dtos/case-promise.dto';

@Injectable()
export class CasePromiseService {
  constructor(
    @InjectModel(CasePromise.name)
    private readonly casePromiseModel: Model<CasePromiseDocument>,
    @InjectModel(Booking.name)
    private readonly bookingModel: Model<BookingDocument>,
  ) {}

  async create(
    bookingId: string,
    userId: string,
    dto: CreateCasePromiseDto,
    branchIds?: unknown[],
  ) {
    if (!Types.ObjectId.isValid(bookingId)) {
      throw new NotFoundException('Booking not found');
    }

    const booking = await this.bookingModel
      .findOne({ _id: bookingId, ...branchFilter(branchIds) })
      .exec();
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    const casePromise = await this.casePromiseModel.create({
      type: dto.type,
      status: 'PENDING',
      bookingId: new Types.ObjectId(bookingId),
      ownerId: new Types.ObjectId(userId),
      createdBy: new Types.ObjectId(userId),
      branchId: (booking as any).branchId,
      description: dto.description?.trim(),
      ownerRole: dto.ownerRole,
      dueAt: dto.dueAt ? new Date(dto.dueAt) : undefined,
    });

    return casePromise;
  }

  async list(query: CasePromiseQueryDto, branchIds?: unknown[]) {
    const filter: Record<string, unknown> = { ...branchFilter(branchIds) };
    if (query.bookingId) filter.bookingId = query.bookingId;
    if (query.type) filter.type = query.type;
    if (query.status) filter.status = query.status;
    if (query.ownerId) filter.ownerId = query.ownerId;

    const page = Math.max(1, parseInt(query.page ?? '1', 10));
    const limit = Math.min(100, Math.max(1, parseInt(query.limit ?? '20', 10)));
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.casePromiseModel
        .find(filter)
        .populate('ownerId', 'fullName phone role')
        .populate('createdBy', 'fullName phone role')
        .populate('resolvedBy', 'fullName phone role')
        .populate('bookingId', 'status assignmentStatus')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      this.casePromiseModel.countDocuments(filter).exec(),
    ]);

    return { data, total, page, limit };
  }

  async getById(id: string, branchIds?: unknown[]) {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException('Case promise not found');
    }

    const promise = await this.casePromiseModel
      .findOne({ _id: id, ...branchFilter(branchIds) })
      .populate('ownerId', 'fullName phone role')
      .populate('createdBy', 'fullName phone role')
      .populate('resolvedBy', 'fullName phone role')
      .populate('bookingId', 'status assignmentStatus')
      .exec();

    if (!promise) {
      throw new NotFoundException('Case promise not found');
    }

    return promise;
  }

  async update(
    id: string,
    userId: string,
    dto: UpdateCasePromiseDto,
    branchIds?: unknown[],
  ) {
    await this.getById(id, branchIds); // 404 when missing or outside the caller's branches

    const updateFields: Record<string, unknown> = {};

    if (dto.status !== undefined) {
      if (!CASE_PROMISE_STATUSES.includes(dto.status)) {
        throw new BadRequestException('Invalid status');
      }
      updateFields.status = dto.status;

      if (dto.status === 'RESOLVED' || dto.status === 'APPROVED') {
        updateFields.resolvedBy = new Types.ObjectId(userId);
        updateFields.resolvedAt = new Date();
      }
    }

    if (dto.resolution !== undefined) {
      updateFields.resolution = dto.resolution.trim() || undefined;
    }

    if (dto.ownerRole) updateFields.ownerRole = dto.ownerRole;
    if (dto.dueAt) updateFields.dueAt = new Date(dto.dueAt);

    const updated = await this.casePromiseModel
      .findByIdAndUpdate(
        id,
        { $set: updateFields },
        { returnDocument: 'after' },
      )
      .exec();

    if (!updated) {
      throw new NotFoundException('Case promise not found');
    }

    return updated;
  }

  /** Log an attempt to reach the customer. Does not close the promise. */
  async logContact(
    id: string,
    userId: string,
    dto: LogContactDto,
    branchIds?: unknown[],
  ) {
    await this.getById(id, branchIds);
    return this.casePromiseModel
      .findByIdAndUpdate(
        id,
        {
          $push: {
            contacts: {
              at: new Date(),
              by: new Types.ObjectId(userId),
              channel: dto.channel,
              outcome: dto.outcome,
              note: dto.note?.trim() || undefined,
            },
          },
        },
        { returnDocument: 'after', runValidators: true },
      )
      .exec();
  }

  /** Only for a promise entered by mistake; one that was worked on is history. */
  async delete(id: string, branchIds?: unknown[]) {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException('Case promise not found');
    }
    const result = await this.casePromiseModel
      .findOneAndDelete({
        _id: id,
        status: 'PENDING',
        'contacts.0': { $exists: false },
        ...branchFilter(branchIds),
      })
      .exec();
    if (!result) {
      await this.getById(id, branchIds);
      throw new ConflictException(
        'This promise has history. Resolve it instead of deleting it.',
      );
    }
    return { deleted: true };
  }

  static getValidTypes(): readonly string[] {
    return CASE_PROMISE_TYPES;
  }

  static getValidStatuses(): readonly string[] {
    return CASE_PROMISE_STATUSES;
  }
}
