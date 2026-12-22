import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose, { Types } from 'mongoose';
import { BranchScopeGuard } from '../auth/guards/branch-scope.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { BookingSchema } from '../bookings/schemas/booking.schema';
import { CasePromiseSchema } from '../case-promise/schemas/case-promise.schema';
import { ErpService } from './erp.service';

const ctx = (user: unknown) => {
  const req: any = { user };
  return {
    req,
    context: {
      switchToHttp: () => ({ getRequest: () => req }),
      getHandler: () => undefined,
      getClass: () => undefined,
    } as any,
  };
};

describe('ERP access guards', () => {
  it('lets an ERP staff role through via staffRoles', () => {
    const reflector = {
      getAllAndOverride: () => ['SUPPORT'],
    } as unknown as Reflector;
    const { context } = ctx({ role: 'CUSTOMER', staffRoles: ['SUPPORT'] });
    expect(new RolesGuard(reflector).canActivate(context)).toBe(true);
  });

  it('anti case: a customer with no staff role is refused', () => {
    const reflector = {
      getAllAndOverride: () => ['SUPPORT', 'ADMIN'],
    } as unknown as Reflector;
    const { context } = ctx({ role: 'CUSTOMER', staffRoles: [] });
    expect(() => new RolesGuard(reflector).canActivate(context)).toThrow(
      ForbiddenException,
    );
  });

  it('gives a super-admin (no branches) every branch', () => {
    const { req, context } = ctx({ role: 'ADMIN', branchIds: [] });
    expect(new BranchScopeGuard(new Reflector()).canActivate(context)).toBe(
      true,
    );
    expect(req.branchScope).toBeUndefined();
  });

  it('anti case: staff with no branch are refused, not given every branch', () => {
    const { context } = ctx({
      role: 'CUSTOMER',
      staffRoles: ['DISPATCH'],
      branchIds: [],
    });
    expect(() =>
      new BranchScopeGuard(new Reflector()).canActivate(context),
    ).toThrow(ForbiddenException);
  });

  it('scopes branch staff to their branches', () => {
    const { req, context } = ctx({
      role: 'CUSTOMER',
      staffRoles: ['DISPATCH'],
      branchIds: ['b1'],
    });
    new BranchScopeGuard(new Reflector()).canActivate(context);
    expect(req.branchScope).toEqual({ branchIds: ['b1'] });
  });
});

describe('ErpService branch scoping', () => {
  let mongod: MongoMemoryServer;
  let conn: mongoose.Connection;
  let service: ErpService;
  let Booking: mongoose.Model<any>;
  const branchA = new Types.ObjectId();
  const branchB = new Types.ObjectId();

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    conn = await mongoose.createConnection(mongod.getUri()).asPromise();
    Booking = conn.model('Booking', BookingSchema);
    const CasePromise = conn.model('CasePromise', CasePromiseSchema);
    service = new ErpService(
      Booking as any,
      CasePromise as any,
      {} as any,
      {} as any,
      {} as any,
      {} as any,
      {} as any,
      {} as any,
    );
    await Booking.collection.insertMany([
      { status: 'ASSIGNED', branchId: branchA },
      { status: 'EN_ROUTE', branchId: branchA },
      { status: 'IN_PROGRESS', branchId: branchB },
    ]);
  });
  afterAll(async () => {
    await conn.close();
    await mongod.stop();
  });

  it('worklist shows only the caller branch and is paginated', async () => {
    const page = await service.getWorklist([String(branchA)], '1', '1');
    expect(page.pagination).toEqual({ page: 1, limit: 1, total: 2 });
    expect(page.data).toHaveLength(1);
    expect(String(page.data[0].branchId)).toBe(String(branchA));
  });

  it('anti case: a scoped user with only invalid branch ids sees nothing', async () => {
    const page = await service.getWorklist(['not-an-id'], '1', '50');
    expect(page.pagination.total).toBe(0);
  });

  it('anti case: limit is capped at 100', async () => {
    const page = await service.getWorklist(undefined, '1', '5000');
    expect(page.pagination.limit).toBe(100);
    expect(page.pagination.total).toBe(3);
  });

  it('anti case: another branch booking timeline is not found', async () => {
    const other = await Booking.findOne({ branchId: branchB }).lean().exec();
    await expect(
      service.getCaseTimeline(String(other!._id), [String(branchA)]),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('anti case: an invalid booking id is not found, not a crash', async () => {
    await expect(
      service.getCaseTimeline('nope', undefined),
    ).rejects.toBeInstanceOf(NotFoundException);
  });
});
