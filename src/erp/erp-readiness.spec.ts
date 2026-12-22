import { NotFoundException } from '@nestjs/common';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose, { Types } from 'mongoose';
import { BookingSchema } from '../bookings/schemas/booking.schema';
import { CasePromiseSchema } from '../case-promise/schemas/case-promise.schema';
import { TechnicianSchema } from '../technicians/schemas/technician.schema';
import { TechnicianPartRequestSchema } from '../visits/schemas/technician-part-request.schema';
import { EarningSchema } from '../technician-platform/schemas/earning.schema';
import { SettlementItemSchema } from '../technician-platform/settlements/schemas/settlement-item.schema';
import { TechnicianScheduleService } from '../technician-engine/technician-schedule.service';
import { ErpService } from './erp.service';

const ist = (day: string, hhmm: string) =>
  new Date(`${day}T${hhmm}:00.000+05:30`);
const day = '2030-06-18';

describe('ErpService.getBookingReadiness', () => {
  let mongod: MongoMemoryServer;
  let conn: mongoose.Connection;
  let service: ErpService;
  let Booking: mongoose.Model<any>;
  let CasePromise: mongoose.Model<any>;
  let PartRequest: mongoose.Model<any>;
  let Technician: mongoose.Model<any>;
  const branchId = new Types.ObjectId();
  const techId = new Types.ObjectId();
  const freeTechId = new Types.ObjectId();

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    conn = await mongoose.createConnection(mongod.getUri()).asPromise();
    Booking = conn.model('Booking', BookingSchema);
    CasePromise = conn.model('CasePromise', CasePromiseSchema);
    Technician = conn.model('Technician', TechnicianSchema);
    PartRequest = conn.model(
      'TechnicianPartRequest',
      TechnicianPartRequestSchema,
    );
    conn.model('Earning', EarningSchema);
    conn.model('SettlementItem', SettlementItemSchema);
    const schedule = new TechnicianScheduleService(
      Booking as any,
      Technician as any,
    );
    service = new ErpService(
      Booking as any,
      CasePromise as any,
      Technician as any,
      PartRequest as any,
      conn.model('Earning') as any,
      conn.model('SettlementItem') as any,
      schedule,
      {} as any,
    );

    await Technician.collection.insertMany([
      {
        _id: techId,
        name: 'Busy Staff',
        phone: '9999900101',
        employmentType: 'FIXXER_STAFF',
        isActive: true,
        availabilityStatus: 'AVAILABLE',
      },
      {
        _id: freeTechId,
        name: 'Free Staff',
        phone: '9999900102',
        employmentType: 'FIXXER_STAFF',
        isActive: true,
        availabilityStatus: 'AVAILABLE',
        serviceAreas: ['800001'],
      },
    ]);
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
    ]);
  });

  it('is ready when staff is slotted with no open parts or promises', async () => {
    const bookingId = new Types.ObjectId();
    await Booking.collection.insertOne({
      _id: bookingId,
      status: 'ASSIGNED',
      branchId,
      technicianId: techId,
      scheduledStart: ist(day, '10:00'),
      scheduledEnd: ist(day, '11:00'),
      addressData: { zip: '800001' },
    });

    const ready = await service.getBookingReadiness(String(bookingId));
    expect(ready.ready).toBe(true);
    expect(ready.blockers).toEqual([]);
    expect(ready.shortlist).toEqual([]);
  });

  it('lists blockers and a free-staff shortlist when unassigned', async () => {
    const bookingId = new Types.ObjectId();
    await Booking.collection.insertOne({
      _id: bookingId,
      status: 'CONFIRMED',
      branchId,
      addressData: { zip: '800001' },
    });
    await CasePromise.collection.insertOne({
      type: 'CUSTOMER_UPDATE',
      status: 'PENDING',
      bookingId,
      ownerId: new Types.ObjectId(),
      branchId,
    });

    const ready = await service.getBookingReadiness(String(bookingId));
    expect(ready.ready).toBe(false);
    expect(ready.blockers).toEqual(
      expect.arrayContaining(['No technician assigned', '1 pending promise']),
    );
    expect(
      ready.shortlist.some((row) => row.technicianId === String(freeTechId)),
    ).toBe(true);
    expect(ready.shortlist[0].why.join(' ')).toMatch(/free|zone/);
  });

  it('anti case: another branch booking is not found', async () => {
    const bookingId = new Types.ObjectId();
    await Booking.collection.insertOne({
      _id: bookingId,
      status: 'ASSIGNED',
      branchId: new Types.ObjectId(),
      technicianId: techId,
      scheduledStart: ist(day, '10:00'),
      scheduledEnd: ist(day, '11:00'),
    });
    await expect(
      service.getBookingReadiness(String(bookingId), [String(branchId)]),
    ).rejects.toBeInstanceOf(NotFoundException);
  });
});
