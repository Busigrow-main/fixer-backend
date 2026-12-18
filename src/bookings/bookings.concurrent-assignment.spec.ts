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
import {
  CasePromise,
  CasePromiseSchema,
} from '../case-promise/schemas/case-promise.schema';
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
          { name: CasePromise.name, schema: CasePromiseSchema },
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

  it('keeps the first window, tells ops, and works on bookings saved before rev existed', async () => {
    const subCategoryId = new Types.ObjectId();
    const service = await serviceModel.create({
      slug: 'window-test',
      name: 'Window test',
      title: 'Window test',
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
      name: 'Window test technician',
      phone: `test-${new Types.ObjectId().toString()}`,
      employmentType: 'FIXXER_STAFF',
      isActive: true,
      availabilityStatus: 'AVAILABLE',
    });
    // Insert raw so the booking has no rev field, like data saved before S3.
    const bookingId = new Types.ObjectId();
    await bookingModel.collection.insertOne({
      _id: bookingId,
      userId: new Types.ObjectId(),
      serviceId: service._id,
      subCategoryId,
      contactPhone: '9999999997',
      addressData: { zip: '800001', text: 'Isolated test address' },
      status: 'PENDING',
      changeHistory: [],
    });
    const adminId = new Types.ObjectId().toString();
    const day = serviceDayKey(new Date(Date.now() + 72 * 60 * 60 * 1000));
    const at = (hour: number) => {
      const start = new Date(
        `${day}T${String(hour).padStart(2, '0')}:00:00+05:30`,
      );
      return { start, end: new Date(start.getTime() + 60 * 60 * 1000) };
    };
    const assignAt = (hour: number) =>
      bookingsService.assignTechnician(
        bookingId.toString(),
        technician._id.toString(),
        { actorRole: 'ADMIN', actorId: adminId },
        at(hour),
      );

    await assignAt(10);
    await assignAt(12);
    await assignAt(14);

    const saved = await bookingModel.findById(bookingId).lean().exec();
    expect(saved?.scheduledStart?.getTime()).toBe(at(14).start.getTime());
    expect(saved?.originalWindow?.map((d) => new Date(d).getTime())).toEqual([
      at(10).start.getTime(),
      at(10).end.getTime(),
    ]);
    expect(saved?.rev).toBe(3);
    const promises = await moduleRef
      .get(getModelToken(CasePromise.name))
      .find({ bookingId })
      .lean()
      .exec();
    expect(promises).toHaveLength(2);
    expect(promises.every((p: any) => String(p.ownerId) === adminId)).toBe(
      true,
    );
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
    expect(
      assigned.every((booking) => booking.assignmentStatus === 'ACCEPTED'),
    ).toBe(true);
    expect(
      assigned.map((booking) => booking.scheduledStart?.getTime()),
    ).toEqual([start.getTime(), start.getTime() + 60 * 60 * 1000]);
    expect(assigned[0].scheduledEnd?.getTime()).toBe(
      assigned[1].scheduledStart?.getTime(),
    );
    expect(
      persisted.every(
        (booking) => String(booking.technicianId) === String(technician._id),
      ),
    ).toBe(true);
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
    expect(
      rescheduled.map((booking) => booking.scheduledStart?.getTime()),
    ).toEqual([firstStart.getTime(), secondStart.getTime()]);
  });
});
