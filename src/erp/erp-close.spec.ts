import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose, { Types } from 'mongoose';
import { BookingSchema } from '../bookings/schemas/booking.schema';
import { CasePromiseSchema } from '../case-promise/schemas/case-promise.schema';
import { TechnicianSchema } from '../technicians/schemas/technician.schema';
import { TechnicianPartRequestSchema } from '../visits/schemas/technician-part-request.schema';
import { EarningSchema } from '../technician-platform/schemas/earning.schema';
import {
  SettlementItemClaimStatus,
  SettlementItemSchema,
} from '../technician-platform/settlements/schemas/settlement-item.schema';
import { TechnicianScheduleService } from '../technician-engine/technician-schedule.service';
import { ErpService } from './erp.service';
import { MoneyService } from '../money/money.service';
import { BankLineSchema } from '../money/schemas/bank-line.schema';
import { CashHandoverSchema } from '../money/schemas/cash-handover.schema';
import { PayoutAttemptSchema } from '../money/schemas/payout-attempt.schema';
import { ReceiptSchema } from '../money/schemas/receipt.schema';

const ist = (day: string, hhmm: string) =>
  new Date(`${day}T${hhmm}:00.000+05:30`);

describe('ErpService.getDailyClose', () => {
  let mongod: MongoMemoryServer;
  let conn: mongoose.Connection;
  let service: ErpService;
  let Booking: mongoose.Model<any>;
  let CasePromise: mongoose.Model<any>;
  let PartRequest: mongoose.Model<any>;
  let Earning: mongoose.Model<any>;
  let SettlementItem: mongoose.Model<any>;
  const branchId = new Types.ObjectId();
  const techId = new Types.ObjectId();
  const day = '2030-06-18';

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    conn = await mongoose.createConnection(mongod.getUri()).asPromise();
    Booking = conn.model('Booking', BookingSchema);
    CasePromise = conn.model('CasePromise', CasePromiseSchema);
    conn.model('Technician', TechnicianSchema);
    PartRequest = conn.model(
      'TechnicianPartRequest',
      TechnicianPartRequestSchema,
    );
    Earning = conn.model('Earning', EarningSchema);
    SettlementItem = conn.model('SettlementItem', SettlementItemSchema);
    const schedule = new TechnicianScheduleService(
      Booking as any,
      conn.model('Technician') as any,
    );
    const money = new MoneyService(
      conn.model('Receipt', ReceiptSchema) as any,
      conn.model('CashHandover', CashHandoverSchema) as any,
      conn.model('BankLine', BankLineSchema) as any,
      conn.model('PayoutAttempt', PayoutAttemptSchema) as any,
      Booking as any,
    );
    service = new ErpService(
      Booking as any,
      CasePromise as any,
      conn.model('Technician') as any,
      PartRequest as any,
      Earning as any,
      SettlementItem as any,
      schedule,
      money,
    );
  });

  afterAll(async () => {
    await conn.close();
    await mongod.stop();
  });

  afterEach(async () => {
    await Promise.all([
      Booking.deleteMany({}),
      CasePromise.deleteMany({}),
      PartRequest.deleteMany({}),
      Earning.deleteMany({}),
      SettlementItem.deleteMany({}),
    ]);
  });

  it('lists open stock, pending promises, and day earnings with no settlement claim', async () => {
    const bookingId = new Types.ObjectId();
    const settledEarningId = new Types.ObjectId();
    const openEarningId = new Types.ObjectId();

    await Booking.collection.insertOne({
      _id: bookingId,
      status: 'IN_PROGRESS',
      branchId,
      technicianId: techId,
    });
    await PartRequest.collection.insertOne({
      _id: new Types.ObjectId(),
      bookingId,
      technicianId: techId,
      sparePartId: new Types.ObjectId(),
      visitId: new Types.ObjectId(),
      requestedQuantity: 2,
      approvedQuantity: 2,
      issuedQuantity: 2,
      consumedQuantity: 0,
      unusedReturnedQuantity: 0,
      defectiveReturnedQuantity: 0,
      status: 'ISSUED',
      idempotencyKey: 'close-stock-1',
      events: [],
      updatedAt: ist(day, '12:00'),
    });
    await CasePromise.collection.insertOne({
      type: 'CUSTOMER_UPDATE',
      status: 'PENDING',
      bookingId,
      ownerId: new Types.ObjectId(),
      branchId,
      description: 'Call about delay',
      createdAt: ist(day, '09:00'),
    });
    await Earning.collection.insertMany([
      {
        _id: settledEarningId,
        technicianId: techId,
        bookingId,
        amount: 100,
        type: 'LABOUR',
        paymentMethod: 'CASH',
        earnedAt: ist(day, '11:00'),
        sourceKey: `${String(bookingId)}:LABOUR:svc-settled`,
      },
      {
        _id: openEarningId,
        technicianId: techId,
        bookingId,
        amount: 50,
        type: 'PARTS',
        paymentMethod: 'CASH',
        earnedAt: ist(day, '11:30'),
        sourceKey: `${String(bookingId)}:PARTS:open`,
      },
    ]);
    await SettlementItem.collection.insertOne({
      settlementId: new Types.ObjectId(),
      earningId: settledEarningId,
      technicianId: techId,
      bookingId,
      amount: 100,
      earningType: 'LABOUR',
      claimStatus: SettlementItemClaimStatus.CLAIMED,
    });

    const close = await service.getDailyClose(day);

    expect(close.date).toBe(day);
    expect(close.counts.stockNotReturned).toBe(1);
    expect(close.stockNotReturned[0].outstanding).toBe(2);
    expect(close.stockNotReturned[0].href).toBe('/admin/part-requests');
    expect(close.counts.pendingPromises).toBe(1);
    expect(close.earningsNotInSettlement).toHaveLength(1);
    expect(close.earningsNotInSettlement[0].earningId).toBe(
      String(openEarningId),
    );
    expect(close.cashHandovers).toEqual([]);
    expect(close.unmatchedBankLines).toEqual([]);
    expect(close.payoutIssues).toEqual([]);
  });

  it('anti case: branch scope hides another branch stock and promises', async () => {
    const mine = new Types.ObjectId();
    const other = new Types.ObjectId();
    const otherBranch = new Types.ObjectId();
    await Booking.collection.insertMany([
      { _id: mine, status: 'ASSIGNED', branchId },
      { _id: other, status: 'ASSIGNED', branchId: otherBranch },
    ]);
    await PartRequest.collection.insertMany([
      {
        bookingId: mine,
        technicianId: techId,
        sparePartId: new Types.ObjectId(),
        visitId: new Types.ObjectId(),
        requestedQuantity: 1,
        approvedQuantity: 1,
        issuedQuantity: 1,
        consumedQuantity: 0,
        unusedReturnedQuantity: 0,
        defectiveReturnedQuantity: 0,
        status: 'ISSUED',
        idempotencyKey: 'mine',
        events: [],
      },
      {
        bookingId: other,
        technicianId: techId,
        sparePartId: new Types.ObjectId(),
        visitId: new Types.ObjectId(),
        requestedQuantity: 1,
        approvedQuantity: 1,
        issuedQuantity: 1,
        consumedQuantity: 0,
        unusedReturnedQuantity: 0,
        defectiveReturnedQuantity: 0,
        status: 'ISSUED',
        idempotencyKey: 'other',
        events: [],
      },
    ]);
    await CasePromise.collection.insertMany([
      {
        type: 'PART_REQUEST',
        status: 'PENDING',
        bookingId: mine,
        ownerId: new Types.ObjectId(),
        branchId,
      },
      {
        type: 'PART_REQUEST',
        status: 'PENDING',
        bookingId: other,
        ownerId: new Types.ObjectId(),
        branchId: otherBranch,
      },
    ]);

    const close = await service.getDailyClose(day, [String(branchId)]);
    expect(close.counts.stockNotReturned).toBe(1);
    expect(close.stockNotReturned[0].bookingId).toBe(String(mine));
    expect(close.counts.pendingPromises).toBe(1);
    expect(close.pendingPromises[0].bookingId).toBe(String(mine));
  });
});
