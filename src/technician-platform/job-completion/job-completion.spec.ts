import { PayModule } from '../../pay/pay.module';
import { Test, TestingModule } from '@nestjs/testing';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { JobCompletionService } from './job-completion.service';
import { BookingsService } from '../../bookings/bookings.service';
import {
  Booking,
  BookingSchema,
  BookingDocument,
} from '../../bookings/schemas/booking.schema';
import { Service, ServiceSchema } from '../../services/schemas/service.schema';
import { User, UserSchema } from '../../users/schemas/user.schema';
import {
  Technician,
  TechnicianSchema,
} from '../../technicians/schemas/technician.schema';
import {
  SparePartUsage,
  SparePartUsageSchema,
} from '../../visits/schemas/spare-part-usage.schema';
import { EarningsService } from '../earnings/earnings.service';
import { Earning, EarningSchema } from '../schemas/earning.schema';
import { MoneyService } from '../../money/money.service';
import { Receipt, ReceiptSchema } from '../../money/schemas/receipt.schema';
import { BankLine, BankLineSchema } from '../../money/schemas/bank-line.schema';
import {
  CashHandover,
  CashHandoverSchema,
} from '../../money/schemas/cash-handover.schema';
import {
  PayoutAttempt,
  PayoutAttemptSchema,
} from '../../money/schemas/payout-attempt.schema';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { RecordPaymentDto } from './job-payment-admin.controller';
import { VisitsService } from '../../visits/visits.service';
import { WarrantiesService } from '../../warranties/warranties.service';
import { JobDispatchService } from '../dispatch/job-dispatch.service';
import { NotificationDispatchService } from '../common/notification-dispatch.service';
import { CustomerAppliancesService } from '../../customer-appliances/customer-appliances.service';
import { ServiceablePincodesService } from '../../serviceable-pincodes/serviceable-pincodes.service';
import { TechniciansService } from '../../technicians/technicians.service';
import { TechnicianEngineService } from '../../technician-engine/technician-engine.service';
import { issueFixxerCode } from '../../bookings/fixxer-code';
import * as bcrypt from 'bcrypt';
import { GstService } from '../../gst/gst.service';

process.env.FIXXER_CODE_KEY = Buffer.alloc(32, 7).toString('base64');

describe('JobCompletionService – No Dual-Source Writes', () => {
  jest.setTimeout(30000);

  let completionService: JobCompletionService;
  let bookingsService: BookingsService;
  let bookingModel: Model<BookingDocument>;
  let mongod: MongoMemoryReplSet;
  let module: TestingModule;

  const techId = new Types.ObjectId().toString();
  let earningModel: Model<any>;
  let receiptModel: Model<any>;
  const receipts = (bookingId: unknown) =>
    receiptModel.find({ bookingId }).lean().exec() as Promise<any[]>;
  const lines = (bookingId: unknown) =>
    earningModel
      .find({ bookingId })
      .sort({ sourceKey: 1 })
      .lean()
      .exec() as Promise<any[]>;
  const mockTechnicians = {
    findOne: jest.fn().mockResolvedValue({
      _id: techId,
      availabilityStatus: 'ON_JOB',
      totalCompletedJobs: 3,
    }),
    update: jest.fn().mockResolvedValue({}),
    releaseFromJob: jest.fn().mockResolvedValue(true),
    syncStaffAvailability: jest.fn().mockResolvedValue(null), // partner technician: not staff
    recountCompletedJobs: jest.fn().mockResolvedValue(4),
  };
  const mockVisits = {
    findByBooking: jest.fn().mockResolvedValue([]),
    updateStatus: jest.fn(),
  };
  const mockWarranties = {
    create: jest.fn().mockResolvedValue({}),
    findByBooking: jest.fn().mockResolvedValue([]),
    registerPartsForBooking: jest.fn(),
    listInstalledParts: jest.fn().mockResolvedValue([]),
    listOriginalPartsForClaim: jest.fn().mockResolvedValue([]),
  };
  const mockDispatch = { broadcastJob: jest.fn() };
  const mockNotification = { notify: jest.fn() };

  beforeAll(async () => {
    mongod = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    module = await Test.createTestingModule({
      imports: [
        MongooseModule.forRoot(mongod.getUri()),
        PayModule,
        MongooseModule.forFeature([
          { name: Booking.name, schema: BookingSchema },
          { name: Service.name, schema: ServiceSchema },
          { name: User.name, schema: UserSchema },
          { name: Technician.name, schema: TechnicianSchema },
          { name: SparePartUsage.name, schema: SparePartUsageSchema },
          { name: Earning.name, schema: EarningSchema },
          { name: Receipt.name, schema: ReceiptSchema },
          { name: CashHandover.name, schema: CashHandoverSchema },
          { name: BankLine.name, schema: BankLineSchema },
          { name: PayoutAttempt.name, schema: PayoutAttemptSchema },
        ]),
      ],
      providers: [
        JobCompletionService,
        BookingsService,
        GstService,
        EarningsService,
        MoneyService,
        { provide: VisitsService, useValue: mockVisits },
        { provide: TechniciansService, useValue: mockTechnicians },
        TechnicianEngineService,
        { provide: WarrantiesService, useValue: mockWarranties },
        { provide: JobDispatchService, useValue: mockDispatch },
        { provide: NotificationDispatchService, useValue: mockNotification },
        {
          provide: CustomerAppliancesService,
          useValue: {
            syncFromBooking: jest.fn(),
            linkBookingByPhone: jest.fn(),
          },
        },
        {
          provide: ServiceablePincodesService,
          useValue: { isServiceable: jest.fn().mockResolvedValue(true) },
        },
      ],
    }).compile();

    completionService = module.get(JobCompletionService);
    bookingsService = module.get(BookingsService);
    bookingModel = module.get(getModelToken(Booking.name));
    earningModel = module.get(getModelToken(Earning.name));
    receiptModel = module.get(getModelToken(Receipt.name));
    await earningModel.syncIndexes(); // the unique sourceKey index must exist
    await receiptModel.syncIndexes();
  });

  afterAll(async () => {
    await module.close();
    await mongod.stop();
  });

  let serviceDoc: any;
  beforeEach(async () => {
    await bookingModel.deleteMany({});
    const serviceModel = module.get<Model<any>>(getModelToken(Service.name));
    await earningModel.deleteMany({});
    await receiptModel.deleteMany({});
    mockTechnicians.findOne.mockReset();
    mockTechnicians.findOne.mockResolvedValue({
      _id: techId,
      availabilityStatus: 'ON_JOB',
      totalCompletedJobs: 3,
    });
    mockTechnicians.update.mockReset();
    mockTechnicians.update.mockResolvedValue({});
    mockVisits.findByBooking.mockReset();
    mockVisits.findByBooking.mockResolvedValue([]);
    mockVisits.updateStatus.mockReset();
    await serviceModel.deleteMany({});
    serviceDoc = await serviceModel.create({
      slug: 'test',
      name: 'Test',
      title: 'Test',
      startingPrice: '₹500',
      startingPriceNumeric: 50000,
      icon: 'i',
      image: 'i',
      description: 'd',
      subCategories: [
        {
          _id: new Types.ObjectId(),
          name: 'Sub',
          price: '₹500',
          priceNumeric: 50000,
        },
      ],
    });
  });

  it('submitCompletion does NOT write completionData.labourCharge or partsCharge', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      technicianId: new Types.ObjectId(techId),
      assignmentStatus: 'ACCEPTED',
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'IN_PROGRESS',
    });

    await completionService.submitCompletion(booking._id.toString(), techId, {
      labourCharge: 999,
      partsCharge: 111,
      remarks: 'Done',
      images: ['img.jpg'],
    });

    const doc = await bookingModel.findById(booking._id).lean().exec();
    // labourCharge should NOT be set (or remain 0 from default)
    expect(doc!.completionData?.labourCharge).toBeFalsy();
    expect(doc!.completionData?.partsCharge).toBeFalsy();
    // remarks and images should be set
    expect(doc!.completionData?.remarks).toBe('Done');
    expect(doc!.completionData?.images).toEqual(['img.jpg']);
  });

  it('submitCompletion calls generateInvoiceData for totals', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      technicianId: new Types.ObjectId(techId),
      assignmentStatus: 'ACCEPTED',
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'IN_PROGRESS',
    });

    const result = await completionService.submitCompletion(
      booking._id.toString(),
      techId,
      {
        remarks: 'All good',
        images: [],
      },
    );

    // The catalog amount is the GST-inclusive customer price.
    expect(result.invoiceData.serviceTotal).toBe(500);
    expect(result.invoiceData.totalAmount).toBe(500);
    expect(result.invoiceData.taxableValue).toBe(423.73);
    expect(result.invoiceData.cgstAmount).toBe(38.14);
    expect(result.invoiceData.sgstAmount).toBe(38.13);
    expect(result.invoiceData.priceMode).toBe('INCLUSIVE');
  });

  it('recordPayment credits labour before GST, 10% inventory commission, and ₹100 self-part fees', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      technicianId: new Types.ObjectId(techId),
      assignmentStatus: 'ACCEPTED',
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'COMPLETED',
      invoiceData: {
        serviceTotal: 500,
        partsTotal: 1200,
        additionalCharges: [],
        totalAmount: 1700,
      },
    });

    mockVisits.findByBooking.mockResolvedValue([
      {
        _id: new Types.ObjectId(),
        status: 'COMPLETED',
        partsUsed: [
          {
            _id: new Types.ObjectId(),
            sourcedBy: 'INVENTORY',
            isThirdParty: false,
            cost: 1000,
            quantity: 1,
          },
          {
            _id: new Types.ObjectId(),
            sourcedBy: 'SELF',
            isThirdParty: true,
            cost: 200,
            quantity: 1,
            partName: 'Fan motor',
            platformFeeApplied: false,
            platformFeeAmount: 100,
          },
        ],
      },
    ]);

    await completionService.recordPayment(
      booking._id.toString(),
      techId,
      'CASH',
    );
    const paidBooking = await bookingModel.findById(booking._id).lean().exec();
    expect(paidBooking?.invoiceData?.totalAmount).toBe(700);
    expect(paidBooking?.invoiceData?.priceMode).toBeUndefined(); // service GST inside, parts GST on top
    expect(
      paidBooking?.invoiceData?.lineItems?.reduce(
        (sum, line) => sum + (line.grossAmount || 0),
        0,
      ),
    ).toBe(700);
    expect(paidBooking?.invoiceData?.taxConfigurationComplete).toBe(false);
    expect(paidBooking?.paymentStatus).toBe('PAID_CASH');

    const id = booking._id.toString();
    const byKey = Object.fromEntries(
      (await lines(booking._id)).map((l) => [l.sourceKey, l.amount]),
    );
    const feeKey = Object.keys(byKey).find((k) =>
      k.startsWith(`${id}:SELF_PART_FEE:`),
    );
    expect(byKey[`${id}:LABOUR:svc`]).toBe(423.73); // ₹500 minus 18% GST inside it
    expect(byKey[`${id}:PARTS:inv`]).toBe(100); // 10% of ₹1000
    expect(byKey[`${id}:PARTS:self`]).toBe(200);
    expect(feeKey && byKey[feeKey]).toBe(-100);
    expect(Object.keys(byKey)).toHaveLength(4);

    // Anti case: the app retries the same payment. Nothing is paid twice,
    // even though the visit still reports the fee as not applied.
    await completionService.recordPayment(id, techId, 'CASH');
    expect(await lines(booking._id)).toHaveLength(4);

    const [receipt, ...extra] = await receipts(booking._id);
    expect(extra).toHaveLength(0); // the retry wrote no second receipt
    expect(receipt).toMatchObject({
      method: 'CASH',
      amount: 70000, // ₹700 bill, in paise
      kind: 'COLLECTION',
      recordedByRole: 'TECHNICIAN',
      recordedBy: techId,
    });
    expect(mockTechnicians.recountCompletedJobs).toHaveBeenCalledWith(techId);
    expect(mockTechnicians.releaseFromJob).toHaveBeenCalledWith(techId);
  });

  const paidJob = () =>
    bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      technicianId: new Types.ObjectId(techId),
      assignmentStatus: 'ACCEPTED',
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'COMPLETED',
      invoiceData: { serviceTotal: 500, partsTotal: 0, totalAmount: 500 },
    });
  const inventoryVisit = () =>
    mockVisits.findByBooking.mockResolvedValue([
      {
        _id: new Types.ObjectId(),
        status: 'COMPLETED',
        partsUsed: [
          {
            _id: new Types.ObjectId(),
            sourcedBy: 'INVENTORY',
            isThirdParty: false,
            cost: 1000,
            quantity: 1,
          },
        ],
      },
    ]);

  it('anti case: a crash after the first ledger line is completed by the retry, once', async () => {
    const booking = await paidJob();
    const id = booking._id.toString();
    inventoryVisit();
    // State left by a crash: only the labour line was written.
    await earningModel.create({
      sourceKey: `${id}:LABOUR:svc`,
      technicianId: new Types.ObjectId(techId),
      bookingId: booking._id,
      amount: 423.73,
      type: 'LABOUR',
      paymentMethod: 'UPI',
      earnedAt: new Date(),
    });

    await completionService.recordPayment(id, techId, 'UPI');

    const keys = (await lines(booking._id)).map((l) => l.sourceKey);
    expect(keys).toEqual([`${id}:LABOUR:svc`, `${id}:PARTS:inv`]);
  });

  it('anti case: a job paid before sourceKey existed gets no new labour/parts lines', async () => {
    const booking = await paidJob();
    mockVisits.findByBooking.mockResolvedValue([]);
    await earningModel.create({
      technicianId: new Types.ObjectId(techId),
      bookingId: booking._id,
      amount: 500,
      type: 'LABOUR',
      paymentMethod: 'UPI',
      earnedAt: new Date(),
    });

    await completionService.recordPayment(
      booking._id.toString(),
      techId,
      'UPI',
    );

    const all = await lines(booking._id);
    expect(all).toHaveLength(1);
    expect(all[0].sourceKey).toBeUndefined();
  });

  it('anti case: a failure mid-payment rolls back the payment status and every line', async () => {
    const booking = await paidJob();
    // A broken usage id makes the fee step throw inside the transaction.
    mockVisits.findByBooking.mockResolvedValue([
      {
        _id: new Types.ObjectId(),
        status: 'COMPLETED',
        partsUsed: [
          {
            _id: 'not-an-id',
            sourcedBy: 'SELF',
            isThirdParty: true,
            cost: 200,
            quantity: 1,
          },
        ],
      },
    ]);

    await expect(
      completionService.recordPayment(booking._id.toString(), techId, 'UPI'),
    ).rejects.toThrow();

    const after: any = await bookingModel.findById(booking._id).lean().exec();
    expect(after.paymentStatus).not.toBe('PAID_ONLINE');
    expect(after.paidAt).toBeUndefined();
    expect(await lines(booking._id)).toHaveLength(0);
    expect(await receipts(booking._id)).toHaveLength(0);
  });

  it('admin cash for a staff job writes receipt, earnings and paid status together', async () => {
    const booking = await paidJob();
    mockVisits.findByBooking.mockResolvedValue([]);
    const adminId = new Types.ObjectId().toString();

    await completionService.recordAdminPayment(
      booking._id.toString(),
      [{ method: 'CASH', amount: 500 }],
      adminId,
    );

    const after: any = await bookingModel.findById(booking._id).lean().exec();
    expect(after.paymentStatus).toBe('PAID_CASH');
    expect(after.paidAt).toBeInstanceOf(Date);
    const [receipt] = await receipts(booking._id);
    expect(receipt).toMatchObject({
      amount: 50000,
      recordedByRole: 'ADMIN',
      recordedBy: adminId,
    });
    expect((await lines(booking._id)).map((l) => l.type)).toEqual(['LABOUR']);
  });

  it('anti case: admin cash with the wrong amount writes nothing', async () => {
    const booking = await paidJob();
    mockVisits.findByBooking.mockResolvedValue([]);

    await expect(
      completionService.recordAdminPayment(
        booking._id.toString(),
        [{ method: 'CASH', amount: 499.99 }],
        new Types.ObjectId().toString(),
      ),
    ).rejects.toThrow(/does not match the bill total ₹500/);

    const after: any = await bookingModel.findById(booking._id).lean().exec();
    expect(after.paidAt).toBeUndefined();
    expect(await receipts(booking._id)).toHaveLength(0);
    expect(await lines(booking._id)).toHaveLength(0);
  });

  it('anti case: admin cash on a booking with no technician is refused', async () => {
    const booking = await paidJob();
    await bookingModel.updateOne(
      { _id: booking._id },
      { $unset: { technicianId: 1 } },
    );
    await expect(
      completionService.recordAdminPayment(
        booking._id.toString(),
        [{ method: 'CASH', amount: 500 }],
        new Types.ObjectId().toString(),
      ),
    ).rejects.toThrow(/Assign a technician/);
  });

  it('a ₹0 warranty bill is marked paid with no receipt', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      technicianId: new Types.ObjectId(techId),
      assignmentStatus: 'ACCEPTED',
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'COMPLETED',
      serviceType: 'WARRANTY_CHECK',
      invoiceData: { serviceTotal: 0, partsTotal: 0, totalAmount: 0 },
    });
    mockVisits.findByBooking.mockResolvedValue([]);

    await completionService.recordPayment(
      booking._id.toString(),
      techId,
      'CASH',
    );

    const after: any = await bookingModel.findById(booking._id).lean().exec();
    expect(after.paymentStatus).toBe('PAID_CASH');
    expect(await receipts(booking._id)).toHaveLength(0);
  });

  it('a split bill writes one receipt per payment and a retry adds none', async () => {
    const booking = await paidJob();
    mockVisits.findByBooking.mockResolvedValue([]);
    const pay = (cash: number, upi: number) =>
      completionService.recordAdminPayment(
        booking._id.toString(),
        [
          { method: 'CASH', amount: cash },
          { method: 'UPI', amount: upi, reference: 'UPI-1' },
        ],
        new Types.ObjectId().toString(),
      );
    await pay(200, 300);
    await pay(200, 300);

    const rows = await receipts(booking._id);
    expect(rows.map((r) => [r.method, r.amount])).toEqual([
      ['CASH', 20000],
      ['UPI', 30000],
    ]);
    expect(await lines(booking._id)).toHaveLength(1);

    // Anti case: another split of the same bill is not the same payment.
    await expect(pay(100, 400)).rejects.toThrow(/already paid/);
    const after: any = await bookingModel.findById(booking._id).lean().exec();
    expect(after.paymentStatus).toBe('PAID_CASH');
    expect(await receipts(booking._id)).toHaveLength(2);
  });

  it('anti case: admin payment cannot skip the customer completion code', async () => {
    const booking = await paidJob();
    await bookingModel.updateOne(
      { _id: booking._id },
      { $set: { status: 'IN_PROGRESS' } },
    );
    await expect(
      completionService.recordAdminPayment(
        booking._id.toString(),
        [{ method: 'CASH', amount: 500 }],
        new Types.ObjectId().toString(),
      ),
    ).rejects.toThrow(/customer code/);
    expect(await receipts(booking._id)).toHaveLength(0);
  });

  it('anti case: the admin payment body needs a known method and a positive amount', async () => {
    const errors = async (body: object) =>
      (await validate(plainToInstance(RecordPaymentDto, body))).length;
    expect(await errors({ method: 'CASH', amount: 367 })).toBe(0);
    expect(await errors({ method: 'UPI', amount: 367 })).toBe(0);
    expect(await errors({ method: 'CHEQUE', amount: 367 })).toBeGreaterThan(0);
    expect(await errors({ method: 'CASH', amount: -1 })).toBeGreaterThan(0);
    expect(await errors({ method: 'CASH', amount: 1.234 })).toBeGreaterThan(0);
    expect(
      await errors({
        method: 'CASH',
        amount: 1,
        alsoPaid: [{ method: 'UPI', amount: -5 }],
      }),
    ).toBeGreaterThan(0);
  });

  it('verifyOtp records the hash check and does not complete the job', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      technicianId: new Types.ObjectId(techId),
      assignmentStatus: 'ACCEPTED',
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'IN_PROGRESS',
      otpRequired: true,
    });

    const sent = await completionService.generateOtp(
      booking._id.toString(),
      techId,
    );
    const stored = await bookingModel.findById(booking._id).lean().exec();
    expect(stored!.completionOtpHash).toBeTruthy();
    expect(stored!.completionOtpHash).not.toBe(sent.devOtp);
    expect(stored!.status).toBe('IN_PROGRESS');

    const verified = await completionService.verifyOtp(
      booking._id.toString(),
      techId,
      sent.devOtp!,
    );
    expect(verified.completionOtpVerified).toBe(true);
    expect(verified.status).toBe('IN_PROGRESS');
    expect(verified.fixxerCodeCiphertext).toBeUndefined();
    const wrong = sent.devOtp!.replace(/.$/, (digit) =>
      digit === '0' ? '1' : '0',
    );
    await expect(
      completionService.verifyOtp(booking._id.toString(), techId, wrong),
    ).rejects.toThrow('Invalid OTP');
  });

  it('closeJob requires the FIXXER CODE and hides the ciphertext', async () => {
    const issued = issueFixxerCode();
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      technicianId: new Types.ObjectId(techId),
      assignmentStatus: 'ACCEPTED',
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'PAYMENT_COLLECTED',
      paymentStatus: 'PAID_CASH',
      customerSignatureUrl: 'https://example.com/sign.png',
      ...issued.fields,
    });

    await expect(
      completionService.closeJob(booking._id.toString(), techId),
    ).rejects.toThrow('does not match');
    const wrong = issued.code.replace(/.$/, (digit) =>
      digit === '0' ? '1' : '0',
    );
    await expect(
      completionService.closeJob(booking._id.toString(), techId, wrong),
    ).rejects.toThrow('does not match');
    expect(
      (await bookingModel.findById(booking._id).lean().exec())!.jobClosed,
    ).not.toBe(true);

    const closed = await completionService.closeJob(
      booking._id.toString(),
      techId,
      issued.code,
    );
    expect(closed.jobClosed).toBe(true);
    expect(closed.fixxerCodeCiphertext).toBeUndefined();
    expect(closed.fixxerCodeIv).toBeUndefined();
    expect(closed.fixxerCodeAuthTag).toBeUndefined();
    expect(closed.fixxerCode).toBeUndefined();

    const doc = await bookingModel.findById(booking._id).lean().exec();
    expect(doc!.fixxerCodeVerifiedAt).toBeInstanceOf(Date);
    expect(doc!.fixxerCodeCiphertext).not.toBe(issued.code);
  });
});
