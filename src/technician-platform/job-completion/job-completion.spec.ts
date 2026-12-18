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
  const mockEarnings = {
    recordEarning: jest.fn(),
    hasJobPayout: jest.fn().mockResolvedValue(false),
  };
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
        MongooseModule.forFeature([
          { name: Booking.name, schema: BookingSchema },
          { name: Service.name, schema: ServiceSchema },
          { name: User.name, schema: UserSchema },
          { name: Technician.name, schema: TechnicianSchema },
          { name: SparePartUsage.name, schema: SparePartUsageSchema },
        ]),
      ],
      providers: [
        JobCompletionService,
        BookingsService,
        GstService,
        { provide: EarningsService, useValue: mockEarnings },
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
  });

  afterAll(async () => {
    await module.close();
    await mongod.stop();
  });

  let serviceDoc: any;
  beforeEach(async () => {
    await bookingModel.deleteMany({});
    const serviceModel = module.get<Model<any>>(getModelToken(Service.name));
    mockEarnings.recordEarning.mockReset();
    mockEarnings.hasJobPayout.mockReset();
    mockEarnings.hasJobPayout.mockResolvedValue(false);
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

    const labourCall = mockEarnings.recordEarning.mock.calls.find(
      (c) => c[0].type === 'LABOUR',
    );
    const commissionCall = mockEarnings.recordEarning.mock.calls.find(
      (c) => c[0].type === 'PARTS' && c[0].description?.includes('commission'),
    );
    const selfPartsCall = mockEarnings.recordEarning.mock.calls.find(
      (c) =>
        c[0].type === 'PARTS' && c[0].description?.includes('Self-sourced'),
    );
    const feeCall = mockEarnings.recordEarning.mock.calls.find(
      (c) => c[0].type === 'SELF_PART_FEE',
    );

    expect(labourCall[0].amount).toBe(423.73); // ₹500 minus 18% GST inside it
    expect(commissionCall[0].amount).toBe(100); // 10% of ₹1000
    expect(selfPartsCall[0].amount).toBe(200);
    expect(feeCall[0].amount).toBe(-100);
    expect(mockTechnicians.recountCompletedJobs).toHaveBeenCalledWith(techId);
    expect(mockTechnicians.releaseFromJob).toHaveBeenCalledWith(techId);
  });

  it('recordPayment does not re-credit labour/parts if payout already exists', async () => {
    mockEarnings.hasJobPayout.mockResolvedValue(true);
    const booking = await bookingModel.create({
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

    await completionService.recordPayment(
      booking._id.toString(),
      techId,
      'UPI',
    );

    expect(
      mockEarnings.recordEarning.mock.calls.filter((c) =>
        ['LABOUR', 'PARTS'].includes(c[0].type),
      ),
    ).toHaveLength(0);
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
