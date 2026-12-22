import { BadRequestException } from '@nestjs/common';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose, { Types } from 'mongoose';
import { BookingSchema } from '../bookings/schemas/booking.schema';
import { CasePromiseSchema } from '../case-promise/schemas/case-promise.schema';
import { TechnicianSchema } from '../technicians/schemas/technician.schema';
import { TechnicianScheduleService } from '../technician-engine/technician-schedule.service';
import { ErpService } from './erp.service';

/** IST wall-clock → UTC instant. */
const ist = (day: string, hhmm: string) =>
  new Date(`${day}T${hhmm}:00.000+05:30`);

describe('ErpService.getChangePreview', () => {
  let mongod: MongoMemoryServer;
  let conn: mongoose.Connection;
  let service: ErpService;
  let Booking: mongoose.Model<any>;
  let Technician: mongoose.Model<any>;
  const branchId = new Types.ObjectId();
  const techId = new Types.ObjectId();
  /** A weekday far enough ahead that assertNotInPast still passes. */
  const day = '2030-06-18';

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    conn = await mongoose.createConnection(mongod.getUri()).asPromise();
    Booking = conn.model('Booking', BookingSchema);
    Technician = conn.model('Technician', TechnicianSchema);
    const CasePromise = conn.model('CasePromise', CasePromiseSchema);
    const schedule = new TechnicianScheduleService(
      Booking as any,
      Technician as any,
    );
    service = new ErpService(
      Booking as any,
      CasePromise as any,
      Technician as any,
      {} as any,
      {} as any,
      {} as any,
      schedule,
      {} as any,
    );

    await Technician.create({
      _id: techId,
      name: 'Staff One',
      phone: '9999900001',
      employmentType: 'FIXXER_STAFF',
      isActive: true,
      availabilityStatus: 'AVAILABLE',
    });
  });

  afterAll(async () => {
    await conn.close();
    await mongod.stop();
  });

  afterEach(async () => {
    await Booking.deleteMany({});
  });

  it('dry-runs a live extend and reports cascades without writing', async () => {
    const liveId = new Types.ObjectId();
    const laterId = new Types.ObjectId();
    await Booking.collection.insertMany([
      {
        _id: liveId,
        status: 'IN_PROGRESS',
        technicianId: techId,
        branchId,
        rev: 3,
        scheduledStart: ist(day, '10:00'),
        scheduledEnd: ist(day, '11:00'),
      },
      {
        _id: laterId,
        status: 'ASSIGNED',
        technicianId: techId,
        branchId,
        rev: 1,
        scheduledStart: ist(day, '11:00'),
        scheduledEnd: ist(day, '12:00'),
      },
    ]);

    const preview = await service.getChangePreview(
      String(liveId),
      ist(day, '10:00').toISOString(),
      ist(day, '12:00').toISOString(),
    );

    expect(preview.rev).toBe(3);
    expect(preview.live).toBe(true);
    expect(preview.proposed.end.toISOString()).toBe(
      ist(day, '12:00').toISOString(),
    );
    expect(preview.cascades).toHaveLength(1);
    expect(preview.cascades[0].bookingId).toBe(String(laterId));
    expect(preview.cascades[0].from.start.toISOString()).toBe(
      ist(day, '11:00').toISOString(),
    );
    expect(preview.cascades[0].to.start.toISOString()).toBe(
      ist(day, '12:00').toISOString(),
    );
    expect(preview.customersToNotify).toEqual(
      expect.arrayContaining([String(liveId), String(laterId)]),
    );
    expect(preview.reservationsReleased).toEqual([]);
    expect(preview.reapprovalNeeded).toBe(false);

    // Anti case: nothing was persisted.
    const later = await Booking.findById(laterId).lean().exec();
    expect(later!.scheduledStart.toISOString()).toBe(
      ist(day, '11:00').toISOString(),
    );
    expect(later!.scheduledEnd.toISOString()).toBe(
      ist(day, '12:00').toISOString(),
    );
  });

  it('shifts an ASSIGNED retarget forward when the requested slot is busy', async () => {
    const targetId = new Types.ObjectId();
    const blockerId = new Types.ObjectId();
    await Booking.collection.insertMany([
      {
        _id: blockerId,
        status: 'ASSIGNED',
        technicianId: techId,
        branchId,
        scheduledStart: ist(day, '10:00'),
        scheduledEnd: ist(day, '11:00'),
      },
      {
        _id: targetId,
        status: 'ASSIGNED',
        technicianId: techId,
        branchId,
        rev: 2,
        scheduledStart: ist(day, '14:00'),
        scheduledEnd: ist(day, '15:00'),
      },
    ]);

    const preview = await service.getChangePreview(
      String(targetId),
      ist(day, '10:00').toISOString(),
      ist(day, '11:00').toISOString(),
    );

    expect(preview.live).toBe(false);
    expect(preview.autoShiftedHours).toBe(1);
    expect(preview.proposed.start.toISOString()).toBe(
      ist(day, '11:00').toISOString(),
    );
    expect(preview.cascades).toEqual([]);

    const blocker = await Booking.findById(blockerId).lean().exec();
    expect(blocker!.scheduledStart.toISOString()).toBe(
      ist(day, '10:00').toISOString(),
    );
  });

  it('anti case: refuses a non-staff technician booking', async () => {
    const partnerId = new Types.ObjectId();
    const bookingId = new Types.ObjectId();
    await Technician.create({
      _id: partnerId,
      name: 'Partner',
      phone: '9999900002',
      employmentType: 'PARTNER',
      isActive: true,
    });
    await Booking.collection.insertOne({
      _id: bookingId,
      status: 'ASSIGNED',
      technicianId: partnerId,
      branchId,
      scheduledStart: ist(day, '10:00'),
      scheduledEnd: ist(day, '11:00'),
    });

    await expect(
      service.getChangePreview(
        String(bookingId),
        ist(day, '12:00').toISOString(),
        ist(day, '13:00').toISOString(),
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
