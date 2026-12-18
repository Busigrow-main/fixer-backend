import { getModelToken, MongooseModule } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { Model, Types } from 'mongoose';
import { User, UserSchema } from '../users/schemas/user.schema';
import {
  Booking,
  BookingDocument,
  BookingSchema,
} from './schemas/booking.schema';
import { BookingsService } from './bookings.service';

describe('BookingsService change history', () => {
  jest.setTimeout(60000);

  let service: BookingsService;
  let bookingModel: Model<BookingDocument>;
  let mongod: MongoMemoryServer;
  let module: TestingModule;
  let bookingId: string;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    module = await Test.createTestingModule({
      imports: [
        MongooseModule.forRoot(mongod.getUri()),
        MongooseModule.forFeature([
          { name: Booking.name, schema: BookingSchema },
          { name: User.name, schema: UserSchema },
        ]),
      ],
      providers: [
        {
          provide: BookingsService,
          useFactory: (model: Model<BookingDocument>) => {
            const svc = Object.create(BookingsService.prototype);
            svc.bookingModel = model;
            svc.populateBookingDetail = async (id: string) =>
              model.findById(id).lean().exec();
            return svc as BookingsService;
          },
          inject: [getModelToken(Booking.name)],
        },
      ],
    }).compile();

    service = module.get(BookingsService);
    bookingModel = module.get(getModelToken(Booking.name));
    await bookingModel.init();
  });

  afterAll(async () => {
    if (module) await module.close();
    if (mongod) await mongod.stop();
  });

  beforeEach(async () => {
    await bookingModel.deleteMany({});
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: new Types.ObjectId(),
      subCategoryId: new Types.ObjectId(),
      contactPhone: '9876543210',
      addressData: { zip: '800001', text: 'Patna' },
      status: 'CONFIRMED',
      invoiceData: { serviceTotal: 499 },
    });
    bookingId = String(booking._id);
  });

  it('appends corrections instead of overwriting prior history events', async () => {
    await service.appendChangeHistory(bookingId, [
      {
        field: 'invoice.serviceTotal',
        previous: 499,
        next: 699,
        actorRole: 'ADMIN',
        actorId: String(new Types.ObjectId()),
        reason: 'Extra labour',
      },
    ]);
    await service.appendChangeHistory(bookingId, [
      {
        field: 'invoice.serviceTotal',
        previous: 699,
        next: 599,
        actorRole: 'ADMIN',
        actorId: String(new Types.ObjectId()),
        reason: 'Correction',
      },
    ]);

    const history = await service.getChangeHistory(bookingId);
    expect(history.total).toBe(2);
    expect(history.data[0].next).toBe(599);
    expect(history.data[1].next).toBe(699);
    expect(history.data[0].reason).toBe('Correction');
  });

  it('writes one technicianId and one status event per assign', async () => {
    const techId = String(new Types.ObjectId());
    const svc = service as any;
    // Partner path; stub everything that isn't history.
    svc.technicianModel = {
      findById: () => ({
        exec: async () => ({
          _id: techId,
          isActive: true,
          employmentType: 'PARTNER',
        }),
      }),
    };
    svc.assertTechnicianFreeFor = async () => undefined;
    svc.prepareAssignmentCode = () => null;
    svc.notificationDispatch = { notify: async () => undefined };
    svc.technicianEngine = undefined;

    await service.assignTechnician(bookingId, techId, {
      actorRole: 'ADMIN',
      actorId: String(new Types.ObjectId()),
    });

    const history = await service.getChangeHistory(bookingId);
    const fields = history.data.map((e: any) => e.field).sort();
    expect(fields).toEqual(['status', 'technicianId']);
  });

  it('logs additionalCharges only when the charge list changes', async () => {
    (service as any).generateInvoiceData = async () => null;
    const admin = {
      actorRole: 'ADMIN' as const,
      actorId: String(new Types.ObjectId()),
    };

    await service.updateInvoiceManual(
      bookingId,
      { additionalCharges: [] },
      admin,
    );
    expect((await service.getChangeHistory(bookingId)).total).toBe(0);

    await service.updateInvoiceManual(
      bookingId,
      { additionalCharges: [{ label: 'Gas refill', amount: 150 }] },
      admin,
    );
    await service.updateInvoiceManual(
      bookingId,
      { additionalCharges: [{ label: 'Gas refill', amount: 150 }] },
      admin,
    );
    const history = await service.getChangeHistory(bookingId);
    expect(history.total).toBe(1);
    expect(history.data[0].field).toBe('invoice.additionalCharges');
  });

  it('records service property changes with previous and next values', async () => {
    await service.updateServiceProperties(
      bookingId,
      { paymentStatus: 'PAID_CASH' },
      { actorRole: 'ADMIN', actorId: String(new Types.ObjectId()) },
    );
    const history = await service.getChangeHistory(bookingId);
    expect(history.total).toBe(1);
    expect(history.data[0].field).toBe('paymentStatus');
    expect(history.data[0].previous).toBe('UNPAID');
    expect(history.data[0].next).toBe('PAID_CASH');
  });

  describe('recordArrival (staff fallback)', () => {
    const admin = () => ({
      actorRole: 'ADMIN' as const,
      actorId: String(new Types.ObjectId()),
    });
    const assigned = async (assignedAt = new Date(Date.now() - 3 * 3600e3)) =>
      bookingModel.updateOne(
        { _id: bookingId },
        { technicianId: new Types.ObjectId(), status: 'ASSIGNED', assignedAt },
      );

    it('sets arrivedAt and logs the old and new value with the reason', async () => {
      await assigned();
      const first = new Date(Date.now() - 2 * 3600e3);
      const second = new Date(Date.now() - 3600e3);
      await service.recordArrival(
        bookingId,
        { at: first.toISOString(), reason: 'Tech called from site' },
        admin(),
      );
      await service.recordArrival(
        bookingId,
        { at: second.toISOString(), reason: 'Wrong time typed' },
        admin(),
      );

      const after: any = await bookingModel.findById(bookingId).lean();
      expect(after.arrivedAt).toEqual(second);
      expect(after.status).toBe('ASSIGNED'); // no status move
      const history = await service.getChangeHistory(bookingId);
      expect(
        history.data.map((e: any) => [e.previous, e.next, e.reason]),
      ).toEqual([
        [first.toISOString(), second.toISOString(), 'Wrong time typed'],
        [null, first.toISOString(), 'Tech called from site'],
      ]);
    });

    it.each([
      [{ at: new Date().toISOString() }, /reason/],
      [{ at: new Date().toISOString(), reason: '   ' }, /reason/],
      [{ at: 'yesterday', reason: 'x' }, /ISO/],
      [
        { at: new Date(Date.now() + 10 * 60e3).toISOString(), reason: 'x' },
        /future/,
      ],
      [
        { at: new Date(Date.now() - 5 * 3600e3).toISOString(), reason: 'x' },
        /before the technician was assigned/,
      ],
    ])('anti case: refuses %j and writes nothing', async (body, message) => {
      await assigned();
      await expect(
        service.recordArrival(bookingId, body, admin()),
      ).rejects.toThrow(message);
      const after: any = await bookingModel.findById(bookingId).lean();
      expect(after.arrivedAt).toBeUndefined();
      expect((await service.getChangeHistory(bookingId)).total).toBe(0);
    });

    it('anti case: refuses a booking with no technician', async () => {
      await expect(
        service.recordArrival(
          bookingId,
          { at: new Date().toISOString(), reason: 'x' },
          admin(),
        ),
      ).rejects.toThrow(/Assign a technician/);
    });
  });
});
