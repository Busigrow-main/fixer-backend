process.env.JWT_SECRET ||= 'test-jwt-secret-must-be-32-chars!!';
process.env.FIXXER_CODE_KEY ||= Buffer.alloc(32, 7).toString('base64');

import { INestApplication } from '@nestjs/common';
import { getConnectionToken } from '@nestjs/mongoose';
import { Test } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import { Connection, Types } from 'mongoose';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

/**
 * The requirement document's pilot case, through the real API: one ₹1,500 job,
 * one part landed at ₹420, one ₹480 partner line, a ₹150 refund, then a ₹120
 * revisit. Contribution must be ₹450, then ₹330.
 */
describe('ERP pilot job (e2e)', () => {
  let app: INestApplication<App>;
  let db: Connection;
  const token: Record<string, string> = {};
  const id = () => new Types.ObjectId();
  const imran = id();
  const imranLogin = id();
  const asha = id();
  const service = id();
  const subCategory = id();
  const part = id();
  const today = new Date().toLocaleDateString('en-CA', {
    timeZone: 'Asia/Kolkata',
  });

  const call = async <T = any>(
    who: string,
    method: 'get' | 'post' | 'put' | 'patch',
    path: string,
    body?: object,
    status?: number,
  ): Promise<T> => {
    const res = await request(app.getHttpServer())
      [method](
        /^(jobs|admin\/settlements)/.test(path)
          ? `/v1/${path}`
          : `/api/v1/${path}`,
      )
      .set('Authorization', `Bearer ${token[who] ?? ''}`)
      .send(body);
    const ok = status ? res.status === status : res.status < 300;
    if (!ok)
      throw new Error(
        `${who} ${method} ${path}: ${res.status} ${JSON.stringify(res.body)}`,
      );
    return res.body as T;
  };
  const login = async (who: string, phone: string) => {
    const { access_token } = await call(who, 'post', 'auth/login', {
      phone,
      password: 'pilot-password-1',
    });
    token[who] = access_token;
  };

  beforeAll(async () => {
    if (!/127\.0\.0\.1:\d+\/fixxer-e2e/.test(process.env.MONGO_URI || ''))
      throw new Error('e2e must run on the in-memory database');
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = module.createNestApplication();
    await app.init();
    db = module.get<Connection>(getConnectionToken());
    await Promise.all(Object.values(db.models).map((model) => model.init()));

    const passwordHash = await bcrypt.hash('pilot-password-1', 4);
    await db.model('User').create([
      { phone: '9000000001', fullName: 'Owner', role: 'ADMIN', passwordHash },
      { phone: '9000000002', fullName: 'Second', role: 'ADMIN', passwordHash },
      {
        _id: imranLogin,
        phone: '9000000011',
        fullName: 'Imran',
        role: 'TECHNICIAN',
        passwordHash,
      },
    ]);
    await db.collection('technicians').insertMany([
      {
        _id: imran,
        userId: imranLogin,
        idVerified: true,
        name: 'Imran',
        phone: '9000000011',
        employmentType: 'PARTNER',
        isActive: true,
        availabilityStatus: 'AVAILABLE',
        verificationStatus: 'VERIFIED',
      },
      {
        _id: asha,
        name: 'Asha',
        phone: '9000000012',
        employmentType: 'FIXXER_STAFF',
        isActive: true,
        availabilityStatus: 'AVAILABLE',
      },
    ]);
    // The document's fixture has no taxes.
    await db.collection('services').insertOne({
      _id: service,
      slug: 'ac',
      name: 'AC repair',
      title: 'AC repair',
      startingPrice: '₹480',
      gstRatePercent: 0,
      isActive: true,
      subCategories: [
        {
          _id: subCategory,
          name: 'Fan motor',
          price: '₹480',
          priceNumeric: 48000,
          gstRatePercent: 0,
        },
      ],
    });
    await db.collection('spareparts').insertOne({
      _id: part,
      sku: 'FAN-1',
      slug: 'fan-1',
      name: 'Fan motor',
      applianceTypeSlug: 'ac',
      price: 102000,
      gstRatePercent: 0,
      stock: 0,
      isActive: true,
    });
    await db.collection('serviceablepincodes').insertOne({
      pincode: '800001',
      city: 'Patna',
      state: 'Bihar',
      isActive: true,
    });
    await login('owner', '9000000001');
    await login('second', '9000000002');
    await login('imran', '9000000011');

    const branch =
      (await db.collection('branches').findOne({ code: 'PAT' })) ??
      (await call('owner', 'post', 'admin/staff/branches', {
        name: 'Patna',
        code: 'PAT',
      }));
    const staff = async (who: string, phone: string, role: string) => {
      await call('owner', 'post', 'admin/staff', {
        fullName: who,
        phone,
        password: 'pilot-password-1',
        staffRoles: [role],
        branchIds: [String(branch!._id)],
      });
      await login(who, phone);
    };
    await staff('stores', '9000000003', 'STORES');
    await staff('finance', '9000000004', 'FINANCE');
    await staff('support', '9000000005', 'SUPPORT');
    await staff('dispatch', '9000000006', 'DISPATCH');
    await staff('supervisor', '9000000007', 'SUPERVISOR');
  }, 60_000);

  afterAll(async () => {
    await app?.close();
  });

  it('runs from booking to profit without losing or doubling anything', async () => {
    // Agreed partner rate for the pilot: all of the labour, none of the part.
    const rateStarts = Date.now() + 1500;
    const card = await call('owner', 'post', 'admin/pay/rate-cards', {
      appliesTo: 'PARTNER',
      labourPercent: 100,
      partsPercent: 0,
      effectiveFrom: new Date(rateStarts).toISOString(),
    });
    await call(
      'owner',
      'put',
      `admin/pay/rate-cards/${card._id}/decide`,
      { decision: 'APPROVE' },
      403,
    );
    await call('second', 'put', `admin/pay/rate-cards/${card._id}/decide`, {
      decision: 'APPROVE',
    });

    // Rates only start in the future; wait so the payment uses this one.
    await new Promise((resolve) =>
      setTimeout(resolve, rateStarts - Date.now() + 50),
    );

    // Day 1: the customer books; Asha is on the job and diagnoses it.
    const customer = await call('none', 'post', 'auth/quick-login', {
      phone: '9111111111',
      fullName: 'Meera',
    });
    token.customer = customer.access_token;
    const booking = await call('customer', 'post', 'bookings', {
      serviceId: String(service),
      subCategoryId: String(subCategory),
      contactPhone: '9111111111',
      addressData: { text: 'Boring Road, Patna, Bihar', zip: '800001' },
    });
    const job = String(booking._id);
    // An admin's phone number alone must not open an admin session.
    await call(
      'none',
      'post',
      'auth/quick-login',
      { phone: '9000000001' },
      401,
    );

    const callback = await call('support', 'post', 'case-promises', {
      bookingId: job,
      type: 'CALLBACK',
      description: 'Call Meera with the visit time',
      ownerRole: 'SUPPORT',
      dueAt: new Date(Date.now() + 3_600_000).toISOString(),
    });
    const partPromise = await call('support', 'post', 'case-promises', {
      bookingId: job,
      type: 'PART_REQUEST',
      description: 'Get the fan motor',
      ownerRole: 'STORES',
      dueAt: new Date(Date.now() + 7_200_000).toISOString(),
    });
    const punch = (type: string, minutesAgo: number) =>
      call('supervisor', 'post', 'admin/people/clock-events', {
        eventId: type,
        technicianId: String(asha),
        type,
        capturedAt: new Date(Date.now() - minutesAgo * 60_000).toISOString(),
        reason: 'Entered by office',
      });
    await punch('IN', 3);
    await punch('OUT', 1);
    await punch('OUT', 1).catch(() => undefined); // retry

    // Stores buys the one part: ₹400 + ₹20 delivery.
    const supplier = await call('stores', 'post', 'admin/stock/suppliers', {
      name: 'Patna Parts',
    });
    const order = await call('stores', 'post', 'admin/stock/orders', {
      supplierId: supplier._id,
      lines: [{ sparePartId: String(part), quantity: 1, unitCost: 400 }],
    });
    await call(
      'stores',
      'put',
      `admin/stock/orders/${order._id}/approve`,
      {},
      403,
    );
    await call('finance', 'put', `admin/stock/orders/${order._id}/approve`);
    const delivery = {
      key: 'delivery-1',
      freight: 20,
      lines: [{ sparePartId: String(part), quantity: 1 }],
    };
    await call(
      'stores',
      'post',
      `admin/stock/orders/${order._id}/receive`,
      delivery,
    );
    await call(
      'stores',
      'post',
      `admin/stock/orders/${order._id}/receive`,
      delivery,
    );

    // Day 2: Imran takes the job and the last part.
    await call('dispatch', 'put', `admin/bookings/${job}/assign`, {
      technicianId: String(imran),
    });
    await call('imran', 'post', `jobs/${job}/accept`);
    await call('dispatch', 'put', `admin/bookings/${job}/status`, {
      status: 'EN_ROUTE',
    });
    const visit = await call('dispatch', 'post', 'admin/visits', {
      bookingId: job,
      technicianId: String(imran),
      visitOrder: 1,
    });
    const need = await call('stores', 'post', 'admin/part-requests', {
      visitId: visit._id,
      bookingId: job,
      sparePartId: String(part),
      quantity: 1,
      idempotencyKey: 'need-1',
    });
    const askFor = need._id ?? need.request?._id;
    await call('stores', 'post', `admin/part-requests/${askFor}/approve`);
    const handover = { quantity: 1, idempotencyKey: 'issue-1', rev: 0 };
    const fresh = await db
      .collection('technicianpartrequests')
      .findOne({ _id: new Types.ObjectId(String(askFor)) });
    handover.rev = Number(fresh?.rev) || 0;
    await Promise.all([
      call('stores', 'put', `admin/part-requests/${askFor}/handover`, handover),
      call('stores', 'put', `admin/part-requests/${askFor}/handover`, handover),
    ]);
    const use = { quantity: 1, idempotencyKey: 'use-1' };
    await call('stores', 'post', `admin/part-requests/${askFor}/consume`, use);
    await call('stores', 'post', `admin/part-requests/${askFor}/consume`, use);
    const moves = await db
      .collection('partinventorytransactions')
      .find()
      .toArray();
    expect(moves.map((m) => m.type as string).sort()).toEqual([
      'CONSUME',
      'ISSUE',
      'RESERVE',
    ]);

    // One promise kept does not close the other.
    await call('stores', 'patch', `case-promises/${partPromise._id}`, {
      status: 'RESOLVED',
      resolution: 'Handed to Imran',
    });
    expect(
      (await call('support', 'get', `case-promises/${callback._id}`)).status,
    ).toBe('PENDING');

    // Collect ₹500 cash and ₹1,000 UPI, only after the customer's code.
    const bill = {
      method: 'CASH',
      amount: 500,
      alsoPaid: [{ method: 'UPI', amount: 1000, reference: 'UTR1' }],
    };
    await call('dispatch', 'put', `admin/bookings/${job}/status`, {
      status: 'IN_PROGRESS',
    });
    await call('finance', 'post', `admin/bookings/${job}/receipts`, bill, 400);
    await call(
      'dispatch',
      'put',
      `admin/bookings/${job}/status`,
      { status: 'COMPLETED' },
      400,
    );
    const mine = await call('customer', 'get', 'user/bookings');
    const list = Array.isArray(mine) ? mine : mine.data;
    await call('dispatch', 'put', `admin/bookings/${job}/status`, {
      status: 'COMPLETED',
      fixxerCode: list[0].fixxerCode,
    });
    await call('stores', 'post', `admin/bookings/${job}/receipts`, bill, 403);
    await call(
      'finance',
      'post',
      `admin/bookings/${job}/receipts`,
      { ...bill, amount: 400 },
      400,
    );
    await call('finance', 'post', `admin/bookings/${job}/receipts`, bill);
    await call('finance', 'post', `admin/bookings/${job}/receipts`, bill); // retry
    const refund = {
      method: 'UPI',
      amount: 150,
      reference: 'UTR2',
      reason: 'Goodwill',
      idempotencyKey: 'refund-1',
    };
    await call('finance', 'post', `admin/bookings/${job}/refunds`, refund);
    await call('finance', 'post', `admin/bookings/${job}/refunds`, refund);
    const receipts = await call<any[]>(
      'finance',
      'get',
      `admin/bookings/${job}/receipts`,
    );
    expect(receipts).toHaveLength(3);
    const net = receipts.reduce(
      (sum, r) => sum + (r.kind === 'REFUND' ? -r.amount : r.amount),
      0,
    );
    expect(net).toBe(135000);

    // Imran hands in the cash; it is counted and accepted.
    const cash = await call('finance', 'post', 'admin/cash-handovers', {
      technicianId: String(imran),
    });
    expect(cash.expected).toBe(50000);
    await call('finance', 'put', `admin/cash-handovers/${cash._id}/count`, {
      counted: 500,
    });
    await call('finance', 'put', `admin/cash-handovers/${cash._id}/accept`, {});

    // Exactly one line for Imran, and the refund did not touch it.
    const earnings = await db.collection('earnings').find().toArray();
    expect(
      earnings.map((e) => [String(e.technicianId), e.amount as number]),
    ).toEqual([[String(imran), 480]]);

    // Pay him: one failed try, one good one, proved by the bank statement.
    const prepared = await call('owner', 'post', 'admin/settlements/prepare', {
      settlementDate: today,
    });
    const settlement = String(
      prepared.prepared?.[0]?._id ?? prepared.settlements?.[0]?._id,
    );
    const pay = (
      who: string,
      step: string,
      body: object = {},
      status?: number,
    ) =>
      call(
        who,
        'post',
        `admin/settlements/${settlement}/${step}`,
        body,
        status,
      );
    await pay('second', 'approve');
    await pay('second', 'payable');
    await pay('finance', 'payment', {
      successful: false,
      failureReason: 'Bank offline',
    });
    await pay('finance', 'payment', {
      successful: true,
      paymentReference: 'PAY1',
      paymentMethod: 'BANK_TRANSFER',
    });
    await pay('finance', 'reconcile', { status: 'MATCHED' }, 409);
    await call('finance', 'post', 'admin/bank-lines/import', {
      account: 'HDFC',
      csv: `date,amount,narration,ref\n${today},1000,UPI Meera,UTR1\n${today},-150,Refund,UTR2\n${today},-480,Imran,PAY1\n`,
    });
    const board = await call('finance', 'get', 'admin/bank-lines');
    const lineOf = (amount: number) =>
      board.lines.find((l: any) => l.amount === amount)._id as string;
    const match = (amount: number, kind: string, target: string) =>
      call('finance', 'put', `admin/bank-lines/${lineOf(amount)}/match`, {
        kind,
        id: target,
      });
    await match(
      100000,
      'RECEIPT',
      board.receipts.find((r: any) => r.amount === 100000)._id,
    );
    await match(
      -15000,
      'RECEIPT',
      board.receipts.find((r: any) => r.kind === 'REFUND')._id,
    );
    await match(-48000, 'PAYOUT_ATTEMPT', board.payouts[0]._id);
    await pay('finance', 'reconcile', { status: 'MATCHED' });
    const paid = await call(
      'finance',
      'get',
      `admin/settlements/${settlement}`,
    );
    expect(paid.status).toBe('RECONCILED');
    expect(paid.payoutAttempts.map((a: any) => [a.status, a.amount])).toEqual([
      ['FAILED', 48000],
      ['SUCCESS', 48000],
    ]);

    // Asha's hours are approved and pay her nothing per job.
    const day = await call(
      'supervisor',
      'get',
      `admin/people/attendance?date=${today}`,
    );
    const sheet = day.timesheets.find(
      (t: any) => t.technicianId === String(asha),
    );
    expect(sheet.totalMinutes).toBe(2);
    await call(
      'supervisor',
      'put',
      `admin/people/timesheets/${sheet._id}/approve`,
    );
    expect(
      await db.collection('earnings').countDocuments({ technicianId: asha }),
    ).toBe(0);

    // ₹1,350 − ₹420 − ₹480 = ₹450.
    const report = () =>
      call('finance', 'get', `erp/report?from=${today}&to=${today}`);
    const before = (await report()).totals;
    expect(before).toMatchObject({
      jobs: 1,
      revenuePaise: 150000,
      refundPaise: 15000,
      partsPaise: 42000,
      technicianPaise: 48000,
      contributionPaise: 45000,
      partsWithoutCost: 0,
    });
    // The ₹120 revisit counts only once someone else approves it.
    const revisit = await call('support', 'post', 'admin/stock/expenses', {
      key: 'revisit-1',
      bookingId: job,
      kind: 'REVISIT',
      amount: 120,
      reason: 'Covered second visit',
    });
    expect((await report()).totals.contributionPaise).toBe(45000);
    await call('finance', 'put', `admin/stock/expenses/${revisit._id}/decide`, {
      decision: 'APPROVE',
    });
    expect((await report()).totals.contributionPaise).toBe(33000);

    const story = await call(
      'support',
      'get',
      `erp/case-timeline?bookingId=${job}`,
    );
    expect(story.booking.serviceId.name).toBe('AC repair');
    expect(story.booking.technicianId.name).toBe('Imran');
    // Support sees the case, not what the technician earned.
    expect(JSON.stringify(story.events)).not.toContain('₹480');

    // Only the open callback is left. The day can be signed with a reason.
    const close = await call('finance', 'get', `erp/close?date=${today}`);
    expect(close.counts).toEqual({
      stockNotReturned: 0,
      pendingPromises: 1,
      earningsNotInSettlement: 0,
      cashInHand: 0,
      cashHandovers: 0,
      unmatchedBankLines: 0,
      payoutIssues: 0,
    });
    await call('finance', 'post', 'erp/close/sign', { date: today }, 400);
    await call('finance', 'post', 'erp/close/sign', {
      date: today,
      note: 'Meera asked for a call tomorrow',
    });
    await call('support', 'get', `erp/close?date=${today}`, undefined, 403);
  }, 60_000);
});
