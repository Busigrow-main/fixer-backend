process.env.JWT_SECRET ||= 'test-jwt-secret-must-be-32-chars!!';
import { BadRequestException, ConflictException } from '@nestjs/common';
import { getConnectionToken, MongooseModule } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { Connection, Types } from 'mongoose';
import { CasePromiseModule } from '../case-promise/case-promise.module';
import { CasePromiseService } from '../case-promise/case-promise.service';
import { ServicesModule } from '../services/services.module';
import { SparePartsModule } from '../spare-parts/spare-parts.module';
import { CaseDeskService } from './case-desk.service';
import { ErpModule } from './erp.module';

jest.setTimeout(60_000);

const oid = () => new Types.ObjectId();
const HOUR = 3_600_000;

describe('ERP desk', () => {
  let mongo: MongoMemoryServer;
  let app: TestingModule;
  let db: Connection;
  let desk: CaseDeskService;
  let promises: CasePromiseService;
  const [here, elsewhere, support] = [oid(), oid(), oid()];
  const admin = { role: 'ADMIN' };

  const booking = async (extra: Record<string, unknown> = {}) => {
    const _id = oid();
    await db.collection('bookings').insertOne({
      _id,
      branchId: here,
      status: 'CONFIRMED',
      contactPhone: '9876543210',
      createdAt: new Date(),
      ...extra,
    });
    return _id;
  };
  const partRequest = (bookingId: Types.ObjectId) =>
    db.collection('technician_part_requests').insertOne({
      bookingId,
      technicianId: oid(),
      status: 'PENDING',
      requestedQuantity: 1,
      createdAt: new Date(),
    });

  beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
    app = await Test.createTestingModule({
      imports: [
        MongooseModule.forRoot(mongo.getUri()),
        ServicesModule,
        SparePartsModule,
        ErpModule,
        CasePromiseModule,
      ],
    }).compile();
    db = app.get(getConnectionToken());
    desk = app.get(CaseDeskService);
    promises = app.get(CasePromiseService);
  });
  afterEach(() => db.dropDatabase());
  afterAll(async () => {
    await app.close();
    await mongo.stop();
  });

  it('puts an overdue promise above work with no due time', async () => {
    const id = await booking();
    await partRequest(id);
    await promises.create(String(id), String(support), {
      type: 'CALLBACK',
      bookingId: String(id),
      description: 'Call by noon',
      dueAt: new Date(Date.now() - HOUR).toISOString(),
    });
    const { data, overdue } = await desk.todo(admin);
    expect(data.map((i) => [i.kind, i.overdue])).toEqual([
      ['PROMISE', true],
      ['PART_REQUEST', false],
    ]);
    expect(overdue).toBe(1);
  });

  it('lists finished jobs with no payment, and everything waiting for approval', async () => {
    const done = {
      status: 'COMPLETED',
      technicianId: oid(),
      invoiceData: { totalAmount: 590 },
    };
    const id = await booking(done);
    await booking({ ...done, paymentStatus: 'PAID_CASH' });
    await booking({ ...done, paymentStatus: 'WARRANTY_SERVICE' });
    await booking({ ...done, createdAt: new Date(Date.now() - 800 * HOUR) });
    const waiting = { createdAt: new Date(), technicianId: oid() };
    const add = (name: string, row: object) =>
      db.collection(name).insertOne({ ...waiting, ...row });
    await add('job_expenses', { bookingId: id, status: 'PROPOSED' });
    await add('stock_counts', { difference: -2, status: 'PROPOSED' });
    await add('stock_counts', { difference: 0, status: 'MATCHED' });
    await add('purchase_orders', { number: 'PO-1', status: 'DRAFT' });
    await add('pay_terms', { effectiveFrom: '2030-01-01', status: 'DRAFT' });
    await add('pay_rate_cards', { version: 1, status: 'DRAFT' });

    const kinds = async (caller: object) =>
      (await desk.todo(caller)).data.map((i) => i.kind).sort();
    const finance = ['JOB_COST', 'PURCHASE_ORDER', 'STOCK_COUNT', 'UNPAID'];
    expect(await kinds(admin)).toEqual(
      [...finance, 'PAY_TYPE', 'RATE_CARD'].sort(),
    );
    const staff = (role: string, branch = here) => ({
      role: 'STAFF',
      staffRoles: [role],
      branchIds: [String(branch)],
    });
    expect(await kinds(staff('FINANCE'))).toEqual(finance);
    expect(await kinds(staff('SUPPORT'))).toEqual([]);
    expect(await kinds(staff('FINANCE', elsewhere))).toEqual([
      'PURCHASE_ORDER',
      'STOCK_COUNT',
    ]);
  });

  it('shows each team only its own work, and a branch owner all of it', async () => {
    const id = await booking();
    await partRequest(id);
    await promises.create(String(id), String(support), {
      type: 'CALLBACK',
      bookingId: String(id),
    });
    const kinds = async (role: string) =>
      (
        await desk.todo({
          role: 'STAFF',
          staffRoles: [role],
          branchIds: [String(here)],
        })
      ).data.map((i) => i.kind);
    expect(await kinds('STORES')).toEqual(['PART_REQUEST']);
    expect(await kinds('SUPPORT')).toEqual(['PROMISE']);
    expect(await kinds('FINANCE')).toEqual([]);
    expect((await kinds('BRANCH_OWNER')).sort()).toEqual([
      'PART_REQUEST',
      'PROMISE',
    ]);
  });

  it('anti case: another branch never appears in the list or in search', async () => {
    const id = await booking({ branchId: elsewhere });
    await partRequest(id);
    const { data } = await desk.todo({
      role: 'STAFF',
      staffRoles: ['STORES'],
      branchIds: [String(here)],
    });
    expect(data).toEqual([]);
    expect((await desk.search('9876543210', [String(here)])).data).toEqual([]);
  });

  it('finds a case by phone in any format, serial, name and id', async () => {
    const userId = oid();
    await db.collection('users').insertOne({ _id: userId, fullName: 'Asha D' });
    const id = await booking({
      userId,
      productDetails: { serialNumber: 'SN-(77)' },
    });
    for (const q of ['+91 98765 43210', '43210', 'sn-(77)', 'asha', String(id)])
      expect((await desk.search(q)).data.map((b) => String(b._id))).toEqual([
        String(id),
      ]);
    await expect(desk.search('98')).rejects.toBeInstanceOf(BadRequestException);
  });

  it('timeline has every kind of event, and hides pay from support', async () => {
    const id = await booking({
      changeHistory: [
        { at: new Date(), actorRole: 'ADMIN', field: 'status', next: 'DONE' },
      ],
    });
    await db.collection('earnings').insertOne({
      bookingId: id,
      amount: 480,
      type: 'LABOUR',
      earnedAt: new Date(),
    });
    await db.collection('receipts').insertOne({
      bookingId: id,
      amount: 150000,
      method: 'CASH',
      kind: 'COLLECTION',
      recordedAt: new Date(),
    });
    const promise = await promises.create(String(id), String(support), {
      type: 'CALLBACK',
      bookingId: String(id),
    });
    await promises.logContact(String(promise._id), String(support), {
      channel: 'CALL',
      outcome: 'NO_ANSWER',
    });
    const row = await db.collection('bookings').findOne({ _id: id });
    const kinds = async (caller: object) =>
      new Set((await desk.events(row as never, caller)).map((e) => e.kind));
    const all = await kinds(admin);
    for (const kind of [
      'BOOKING',
      'CHANGE',
      'PROMISE',
      'CONTACT',
      'MONEY',
      'PAY',
    ])
      expect(all).toContain(kind);
    expect(
      await kinds({ role: 'STAFF', staffRoles: ['SUPPORT'] }),
    ).not.toContain('PAY');
  });

  it('anti case: a promise with a contact logged cannot be deleted', async () => {
    const id = await booking();
    const make = () =>
      promises.create(String(id), String(support), {
        type: 'CALLBACK',
        bookingId: String(id),
      });
    const worked = await make();
    await promises.logContact(String(worked._id), String(support), {
      channel: 'CALL',
      outcome: 'REACHED',
    });
    await expect(promises.delete(String(worked._id))).rejects.toBeInstanceOf(
      ConflictException,
    );
    const mistake = await make();
    expect(await promises.delete(String(mistake._id))).toEqual({
      deleted: true,
    });
  });
});
