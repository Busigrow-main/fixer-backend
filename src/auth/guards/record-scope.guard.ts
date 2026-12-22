import {
  ExecutionContext,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection, Types } from 'mongoose';
import { branchFilter, BranchScopeGuard } from './branch-scope.guard';

type ScopedRequest = {
  route?: { path?: string };
  params?: Record<string, string>;
  body?: { bookingId?: unknown };
  branchScope?: { branchIds: unknown[] };
};

/**
 * Admin routes that name a record in the path, and how that record finds its
 * branch: its own branchId, or its booking's. New routes under these paths are
 * covered without a decorator.
 */
const RECORDS = [
  { path: /\/bookings\/:id(\/|$)/, param: 'id', collection: 'bookings' },
  {
    path: /\/part-requests\/:requestId(\/|$)/,
    param: 'requestId',
    collection: 'technician_part_requests',
    viaBooking: true,
  },
  {
    path: /\/visits\/booking\/:bookingId(\/|$)/,
    param: 'bookingId',
    collection: 'bookings',
  },
  {
    path: /\/visits\/:id(\/|$)/,
    param: 'id',
    collection: 'visits',
    viaBooking: true,
  },
  {
    path: /\/feedback-follow-ups\/:id(\/|$)/,
    param: 'id',
    collection: 'feedbackfollowups',
    viaBooking: true,
  },
  {
    path: /\/cash-handovers\/:id(\/|$)/,
    param: 'id',
    collection: 'cashhandovers',
  },
];

/** BranchScopeGuard, plus: a record from another branch is "not found". */
@Injectable()
export class RecordScopeGuard extends BranchScopeGuard {
  constructor(
    reflector: Reflector,
    @InjectConnection() private readonly connection: Connection,
  ) {
    super(reflector);
  }

  // The base check is synchronous; Nest accepts either.
  override canActivate(context: ExecutionContext): any {
    super.canActivate(context);
    const request = context.switchToHttp().getRequest<ScopedRequest>();
    const branchIds = request.branchScope?.branchIds;
    return branchIds?.length ? this.inScope(request, branchIds) : true;
  }

  private async inScope(request: ScopedRequest, branchIds: unknown[]) {
    const path = request.route?.path ?? '';
    const record = RECORDS.find((row) => row.path.test(path));
    let bookingId: unknown = request.body?.bookingId;
    if (record) {
      const row = await this.find(
        record.collection,
        request.params?.[record.param],
        record.viaBooking ? {} : branchFilter(branchIds),
      );
      if (!row) throw new NotFoundException('Not found');
      if (record.viaBooking) bookingId = row.bookingId;
    }
    if (
      bookingId &&
      !(await this.find('bookings', bookingId, branchFilter(branchIds)))
    )
      throw new NotFoundException('Not found');
    return true;
  }

  private async find(
    collection: string,
    id: unknown,
    filter: Record<string, unknown>,
  ) {
    const text = String(id as string);
    if (!Types.ObjectId.isValid(text)) return null;
    return this.connection
      .collection(collection)
      .findOne(
        { ...filter, _id: new Types.ObjectId(text) },
        { projection: { bookingId: 1 } },
      );
  }
}
