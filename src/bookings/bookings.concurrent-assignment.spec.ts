import { getModelToken, MongooseModule } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { Model, Types } from 'mongoose';
import { GstService } from '../gst/gst.service';
import {
  Technician,
  TechnicianDocument,
  TechnicianSchema,
} from '../technicians/schemas/technician.schema';
import { TechnicianScheduleService } from '../technician-engine/technician-schedule.service';
import {
  Service,
  ServiceDocument,
  ServiceSchema,
} from '../services/schemas/service.schema';
import { User, UserSchema } from '../users/schemas/user.schema';
import { CustomerAppliancesService } from '../customer-appliances/customer-appliances.service';
import { NotificationDispatchService } from '../technician-platform/common/notification-dispatch.service';
import { JobDispatchService } from '../technician-platform/dispatch/job-dispatch.service';
import { TechnicianEngineService } from '../technician-engine/technician-engine.service';
import { ServiceablePincodesService } from '../serviceable-pincodes/serviceable-pincodes.service';
import { VisitsService } from '../visits/visits.service';
import { WarrantiesService } from '../warranties/warranties.service';
import {
  Booking,
  BookingDocument,
  BookingSchema,
} from './schemas/booking.schema';
import { BookingsService } from './bookings.service';
import { serviceDayKey } from '../technician-engine/technician-schedule';

describe('BookingsService – concurrent staff assignment', () => {
  jest.setTimeout(120_000);

  let replicaSet: MongoMemoryReplSet;
  let moduleRef: TestingModule;
  let bookingsService: BookingsService;
  let bookingModel: Model<BookingDocument>;
  let technicianModel: Model<TechnicianDocument>;
  let serviceModel: Model<ServiceDocument>;
  let technicianSchedule: TechnicianScheduleService;
  const originalFixxerCodeKey = process.env.FIXXER_CODE_KEY;

  beforeAll(async () => {
    process.env.FIXXER_CODE_KEY = Buffer.alloc(32, 7).toString('base64');
    replicaSet = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    moduleRef = await Test.createTestingModule({
      imports: [
        MongooseModule.forRoot(replicaSet.getUri()),
        MongooseModule.forFeature([
          { name: Booking.name, schema: BookingSchema },
          { name: Service.name, schema: ServiceSchema },
          { name: User.name, schema: UserSchema },
          { name: Technician.name, schema: TechnicianSchema },
        ]),
      ],
      providers: [
        BookingsService,
        GstService,
        TechnicianScheduleService,
        {
          provide: WarrantiesService,
          useValue: {
            create: jest.fn(),
            listInstalledParts: jest.fn().mockResolvedValue([]),
            listOriginalPartsForClaim: jest.fn().mockResolvedValue([]),
          },
        },
        {
          provide: JobDispatchService,
          useValue: {
            broadcastJob: jest.fn(),
            resolveCategorySlugs: jest.fn().mockResolvedValue([]),
          },
        },
        {
          provide: NotificationDispatchService,
          useValue: { notify: jest.fn() },
        },
        {
          provide: VisitsService,
          useValue: { findByBooking: jest.fn().mockResolvedValue([]) },
        },
        {
          provide: CustomerAppliancesService,
          useValue: { linkBookingByPhone: jest.fn().mockResolvedValue([]) },
        },
        {
          provide: ServiceablePincodesService,
          useValue: { isServiceable: jest.fn().mockResolvedValue(true) },
        },
        {
          provide: TechnicianEngineService,
          useValue: { onAdminAssigned: jest.fn().mockResolvedValue(undefined) },
        },
      ],
    }).compile();

    bookingsService = moduleRef.get(BookingsService);
    bookingModel = moduleRef.get(getModelToken(Booking.name));
    technicianModel = moduleRef.get(getModelToken(Technician.name));
    serviceModel = moduleRef.get(getModelToken(Service.name));
    technicianSchedule = moduleRef.get(TechnicianScheduleService);
  });

  afterAll(async () => {
    await moduleRef?.close();
    await replicaSet?.stop();
    if (originalFixxerCodeKey === undefined) {
      delete process.env.FIXXER_CODE_KEY;
    } else {
      process.env.FIXXER_CODE_KEY = originalFixxerCodeKey;
    }
  });

  it('moves a simultaneous same-slot assignment forward by one hour', async () => {
    const subCategoryId = new Types.ObjectId();
    const service = await serviceModel.create({
      slug: 'concurrent-test',
      name: 'Concurrent test',
      title: 'Concurrent test',
      startingPrice: '₹100',
      icon: 'test',
      image: 'test',
      description: 'Test service',
      subCategories: [
        {
          _id: subCategoryId,
          name: 'Test',
          price: '₹100',
          priceNumeric: 10000,
        },
      ],
    });
    const technician = await technicianModel.create({
      name: 'Concurrent test technician',
      phone: `test-${new Types.ObjectId().toString()}`,
      employmentType: 'FIXXER_STAFF',
      isActive: true,
      availabilityStatus: 'AVAILABLE',
    });
    const bookings = await bookingModel.create([
      {
        userId: new Types.ObjectId(),
        serviceId: service._id,
        subCategoryId,
        contactPhone: '9999999999',
        addressData: { zip: '800001', text: 'Isolated test address' },
        status: 'PENDING',
      },
      {
        userId: new Types.ObjectId(),
        serviceId: service._id,
        subCategoryId,
        contactPhone: '9999999998',
        addressData: { zip: '800001', text: 'Isolated test address' },
        status: 'PENDING',
      },
    ]);
    const day = serviceDayKey(new Date(Date.now() + 48 * 60 * 60 * 1000));
    const start = new Date(`${day}T10:00:00+05:30`);
    const slot = { start, end: new Date(start.getTime() + 60 * 60 * 1000) };
    const assign = (bookingId: Types.ObjectId) =>
      bookingsService
        .assignTechnician(
          bookingId.toString(),
          technician._id.toString(),
          { actorRole: 'ADMIN' },
          slot,
        )
        .then(() => ({ ok: true as const }))
        .catch((error: unknown) => ({ ok: false as const, error }));

    const results = await Promise.all(
      bookings.map((booking) => assign(booking._id)),
    );
    expect(results.every((result) => result.ok)).toBe(true);

    const persisted = await bookingModel
      .find({ _id: { $in: bookings.map((booking) => booking._id) } })
      .sort({ scheduledStart: 1 })
      .lean()
      .exec();
    const assigned = persisted.filter(
      (booking) =>
        String(booking.technicianId) === String(technician._id) &&
        booking.status === 'ASSIGNED',
    );
    expect(assigned).toHaveLength(2);
    expect(assigned.every((booking) => booking.assignmentStatus === 'ACCEPTED')).toBe(true);
    expect(assigned.map((booking) => booking.scheduledStart?.getTime())).toEqual([
      start.getTime(),
      start.getTime() + 60 * 60 * 1000,
    ]);
    expect(assigned[0].scheduledEnd?.getTime()).toBe(assigned[1].scheduledStart?.getTime());
    expect(persisted.every((booking) => String(booking.technicianId) === String(technician._id))).toBe(true);
  });

  it('warns and refuses off-duty staff slots until the technician is back on duty', async () => {
    const subCategoryId = new Types.ObjectId();
    const service = await serviceModel.create({
      slug: `off-duty-test-${new Types.ObjectId().toString()}`,
      name: 'Off-duty test',
      title: 'Off-duty test',
      startingPrice: '₹100',
      icon: 'test',
      image: 'test',
      description: 'Test service',
      subCategories: [
        {
          _id: subCategoryId,
          name: 'Test',
          price: '₹100',
          priceNumeric: 10000,
        },
      ],
    });
    const technician = await technicianModel.create({
      name: 'Off-duty test technician',
      phone: `test-${new Types.ObjectId().toString()}`,
      employmentType: 'FIXXER_STAFF',
      isActive: true,
      availabilityStatus: 'UNAVAILABLE',
    });
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: service._id,
      subCategoryId,
      contactPhone: '9999999999',
      addressData: { zip: '800001', text: 'Isolated test address' },
      status: 'PENDING',
    });
    const day = serviceDayKey(new Date(Date.now() + 48 * 60 * 60 * 1000));
    const start = new Date(`${day}T10:00:00+05:30`);
    const slot = { start, end: new Date(start.getTime() + 60 * 60 * 1000) };

    const preview = await technicianSchedule.checkSlot(
      technician._id.toString(),
      slot,
      booking._id.toString(),
    );
    expect(preview.technicianUnavailable).toBe(true);

    const conflict = await bookingsService
      .assignTechnician(
        booking._id.toString(),
        technician._id.toString(),
        { actorRole: 'ADMIN' },
        slot,
      )
      .catch((error: unknown) => error as { status?: number; response?: unknown });
    expect(conflict).toMatchObject({
      status: 409,
      response: expect.objectContaining({
        code: 'SLOT_CONFLICT',
        technicianUnavailable: true,
      }),
    });
    const unchangedBooking = await bookingModel.findById(booking._id).lean().exec();
    expect(unchangedBooking?.status).toBe('PENDING');
    expect(unchangedBooking?.technicianId).toBeFalsy();

    await technicianModel.updateOne(
      { _id: technician._id },
      { $set: { availabilityStatus: 'AVAILABLE' } },
    );
    await expect(
      bookingsService.assignTechnician(
        booking._id.toString(),
        technician._id.toString(),
        { actorRole: 'ADMIN' },
        slot,
      ),
    ).resolves.toBeDefined();
  });

  it('allows the same technician to be assigned another non-overlapping slot', async () => {
    const subCategoryId = new Types.ObjectId();
    const service = await serviceModel.create({
      slug: `sequential-test-${new Types.ObjectId().toString()}`,
      name: 'Sequential test',
      title: 'Sequential test',
      startingPrice: '₹100',
      icon: 'test',
      image: 'test',
      description: 'Test service',
      subCategories: [
        {
          _id: subCategoryId,
          name: 'Test',
          price: '₹100',
          priceNumeric: 10000,
        },
      ],
    });
    const technician = await technicianModel.create({
      name: 'Sequential test technician',
      phone: `test-${new Types.ObjectId().toString()}`,
      employmentType: 'FIXXER_STAFF',
      isActive: true,
      availabilityStatus: 'AVAILABLE',
    });
    const bookings = await bookingModel.create([
      {
        userId: new Types.ObjectId(),
        serviceId: service._id,
        subCategoryId,
        contactPhone: '9999999999',
        addressData: { zip: '800001', text: 'Isolated test address' },
        status: 'PENDING',
      },
      {
        userId: new Types.ObjectId(),
        serviceId: service._id,
        subCategoryId,
        contactPhone: '9999999998',
        addressData: { zip: '800001', text: 'Isolated test address' },
        status: 'PENDING',
      },
    ]);
    const day = serviceDayKey(new Date(Date.now() + 48 * 60 * 60 * 1000));
    const firstStart = new Date(`${day}T10:00:00+05:30`);
    const secondStart = new Date(`${day}T11:00:00+05:30`);
    const schedule = (index: number, start: Date) =>
      bookingsService.assignTechnician(
        bookings[index]._id.toString(),
        technician._id.toString(),
        { actorRole: 'ADMIN' },
        { start, end: new Date(start.getTime() + 60 * 60 * 1000) },
      );

    await expect(schedule(0, firstStart)).resolves.toBeDefined();
    await expect(schedule(1, secondStart)).resolves.toBeDefined();

    const assigned = await bookingModel
      .find({ _id: { $in: bookings.map((booking) => booking._id) } })
      .sort({ scheduledStart: 1 })
      .lean()
      .exec();
    expect(assigned).toHaveLength(2);
    expect(
      assigned.every(
        (booking) => String(booking.technicianId) === String(technician._id),
      ),
    ).toBe(true);
    expect(assigned.map((booking) => booking.status)).toEqual([
      'ASSIGNED',
      'ASSIGNED',
    ]);
    expect(assigned.map((booking) => booking.assignmentStatus)).toEqual([
      'ACCEPTED',
      'ACCEPTED',
    ]);
    expect(assigned[0].scheduledEnd?.getTime()).toBe(
      assigned[1].scheduledStart?.getTime(),
    );

    await expect(
      bookingsService.rescheduleSlot(
        bookings[1]._id.toString(),
        {
          start: firstStart,
          end: new Date(firstStart.getTime() + 60 * 60 * 1000),
        },
        { actorRole: 'ADMIN' },
      ),
    ).resolves.toMatchObject({ autoShiftedByHours: 1 });

    const rescheduled = await bookingModel
      .find({ _id: { $in: bookings.map((booking) => booking._id) } })
      .sort({ scheduledStart: 1 })
      .lean()
      .exec();
    expect(rescheduled.map((booking) => booking.scheduledStart?.getTime())).toEqual([
      firstStart.getTime(),
      secondStart.getTime(),
    ]);
  });
});
