import { ConflictException, ForbiddenException } from '@nestjs/common';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose, { Types } from 'mongoose';
import { CashHandoverService } from './cash-handover.service';
import { CashHandoverSchema } from './schemas/cash-handover.schema';
import { ReceiptSchema } from './schemas/receipt.schema';
import { BookingSchema } from '../bookings/schemas/booking.schema';

describe('CashHandoverService (A6)', () => {
  let mongod: MongoMemoryServer;
  let conn: mongoose.Connection;
  let service: CashHandoverService;
  let handoverModel: mongoose.Model<any>;
  let receiptModel: mongoose.Model<any>;
  let bookingModel: mongoose.Model<any>;

  const techA = new Types.ObjectId();
  const techB = new Types.ObjectId();
  const adminId = new Types.ObjectId();
  const branchId = new Types.ObjectId();
  const day = '2026-12-22';
  const dayMid = new Date(`${day}T11:30:00.000+05:30`);
  const prevDay = new Date('2026-12-21T23:00:00.000+05:30');

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    conn = await mongoose.createConnection(mongod.getUri()).asPromise();
    handoverModel = conn.model('CashHandover', CashHandoverSchema);
    receiptModel = conn.model('Receipt', ReceiptSchema);
    bookingModel = conn.model('Booking', BookingSchema);
    service = new CashHandoverService(
      handoverModel as any,
      receiptModel as any,
      bookingModel as any,
    );
  });

  afterAll(async () => {
    if (conn) await conn.close();
    if (mongod) await mongod.stop();
  });

  beforeEach(async () => {
    await Promise.all([
      handoverModel.deleteMany({}),
      receiptModel.deleteMany({}),
      bookingModel.deleteMany({}),
    ]);
  });

  async function seedBooking(technicianId: Types.ObjectId) {
    return bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: new Types.ObjectId(),
      subCategoryId: new Types.ObjectId(),
      technicianId,
      branchId,
      contactPhone: '9876543210',
      addressData: { text: 'Patna', zip: '800001' },
      status: 'COMPLETED',
    });
  }

  it('opens a handover summing only CASH receipts for that tech and IST day, and links handoverId', async () => {
    const bkA1 = await seedBooking(techA);
    const bkA2 = await seedBooking(techA);
    const bkB = await seedBooking(techB);

    const r1 = await receiptModel.create({
      bookingId: bkA1._id,
      branchId,
      method: 'CASH',
      amount: 24900,
      kind: 'COLLECTION',
      idempotencyKey: `${String(bkA1._id)}:COLLECTION`,
      recordedBy: String(adminId),
      recordedByRole: 'ADMIN',
      recordedAt: dayMid,
    });
    // UPI receipt on same day should be ignored
    await receiptModel.create({
      bookingId: bkA2._id,
      branchId,
      method: 'UPI',
      amount: 50000,
      kind: 'COLLECTION',
      idempotencyKey: `${String(bkA2._id)}:COLLECTION`,
      recordedBy: String(adminId),
      recordedByRole: 'ADMIN',
      recordedAt: dayMid,
    });
    // Other technician's CASH receipt should be ignored
    await receiptModel.create({
      bookingId: bkB._id,
      branchId,
      method: 'CASH',
      amount: 30000,
      kind: 'COLLECTION',
      idempotencyKey: `${String(bkB._id)}:COLLECTION`,
      recordedBy: String(adminId),
      recordedByRole: 'ADMIN',
      recordedAt: dayMid,
    });
    // Previous day CASH receipt should be ignored
    const bkPrev = await seedBooking(techA);
    await receiptModel.create({
      bookingId: bkPrev._id,
      branchId,
      method: 'CASH',
      amount: 10000,
      kind: 'COLLECTION',
      idempotencyKey: `${String(bkPrev._id)}:COLLECTION`,
      recordedBy: String(adminId),
      recordedByRole: 'ADMIN',
      recordedAt: prevDay,
    });

    const handover = await service.open({
      technicianId: String(techA),
      localDate: day,
    });

    expect(handover.status).toBe('OPEN');
    expect(handover.expected).toBe(24900);
    expect(handover.shortage).toBe(24900);
    expect(handover.receiptIds.map(String)).toEqual([String(r1._id)]);

    const linked = await receiptModel.findById(r1._id).lean();
    expect(String(linked?.handoverId)).toBe(String(handover._id));

    // Idempotent reopen returns the same handover without duplicating
    const again = await service.open({
      technicianId: String(techA),
      localDate: day,
    });
    expect(String(again._id)).toBe(String(handover._id));
  });

  it('counts cash, computes shortage, accepts, and locks against recount', async () => {
    const bk = await seedBooking(techA);
    await receiptModel.create({
      bookingId: bk._id,
      branchId,
      method: 'CASH',
      amount: 50000,
      kind: 'COLLECTION',
      idempotencyKey: `${String(bk._id)}:COLLECTION`,
      recordedBy: String(adminId),
      recordedByRole: 'ADMIN',
      recordedAt: dayMid,
    });

    const opened = await service.open({
      technicianId: String(techA),
      localDate: day,
    });

    const counted = await service.count(
      String(opened._id),
      { counted: 48000, note: '₹20 short' },
      String(adminId),
    );
    expect(counted.status).toBe('COUNTED');
    expect(counted.counted).toBe(48000);
    expect(counted.shortage).toBe(2000);

    const accepted = await service.accept(String(opened._id), String(adminId));
    expect(accepted.status).toBe('ACCEPTED');
    expect(String(accepted.acceptedBy)).toBe(String(adminId));

    await expect(
      service.count(String(opened._id), { counted: 50000 }, String(adminId)),
    ).rejects.toThrow(ConflictException);
  });

  it('refuses self-acceptance by the technician (anti)', async () => {
    const opened = await service.open({
      technicianId: String(techA),
      localDate: day,
    });
    await service.count(String(opened._id), { counted: 0 }, String(adminId));

    await expect(
      service.accept(String(opened._id), String(techA)),
    ).rejects.toThrow(ForbiddenException);
  });

  it('refuses accepting an OPEN handover before it is counted (anti)', async () => {
    const opened = await service.open({
      technicianId: String(techA),
      localDate: day,
    });

    await expect(
      service.accept(String(opened._id), String(adminId)),
    ).rejects.toThrow(ConflictException);
  });
});
