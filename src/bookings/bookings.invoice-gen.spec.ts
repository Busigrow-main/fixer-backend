import { Test, TestingModule } from '@nestjs/testing';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { BookingsService } from './bookings.service';
import { Booking, BookingSchema, BookingDocument } from './schemas/booking.schema';
import { Service, ServiceSchema, ServiceDocument } from '../services/schemas/service.schema';
import { User, UserSchema } from '../users/schemas/user.schema';
import { Technician, TechnicianSchema } from '../technicians/schemas/technician.schema';
import { WarrantiesService } from '../warranties/warranties.service';
import { JobDispatchService } from '../technician-platform/dispatch/job-dispatch.service';
import { NotificationDispatchService } from '../technician-platform/common/notification-dispatch.service';
import { VisitsService } from '../visits/visits.service';
import { CustomerAppliancesService } from '../customer-appliances/customer-appliances.service';
import { ServiceablePincodesService } from '../serviceable-pincodes/serviceable-pincodes.service';
import { GstService } from '../gst/gst.service';

describe('BookingsService – Invoice Generation', () => {
  jest.setTimeout(30000);

  let service: BookingsService;
  let bookingModel: Model<BookingDocument>;
  let mongod: MongoMemoryServer;
  let module: TestingModule;

  const mockWarranties = { findByBooking: jest.fn().mockResolvedValue([]), registerPartsForBooking: jest.fn(), listInstalledParts: jest.fn().mockResolvedValue([]), listOriginalPartsForClaim: jest.fn().mockResolvedValue([]) };
  const mockDispatch = { broadcastJob: jest.fn() };
  const mockNotification = { notify: jest.fn() };
  const mockServiceablePincodes = {
    isServiceable: jest.fn().mockResolvedValue(true),
    findActiveByPincode: jest.fn().mockResolvedValue({ state: 'Bihar' }),
  };

  let mockVisits: {
    findByBooking: jest.Mock;
    correctCatalogCost: jest.Mock;
  };

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    mockVisits = {
      findByBooking: jest.fn().mockResolvedValue([]),
      correctCatalogCost: jest.fn(async (usage: any) => Number(usage?.cost) || 0),
    };

    module = await Test.createTestingModule({
      imports: [
        MongooseModule.forRoot(mongod.getUri()),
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
        { provide: WarrantiesService, useValue: mockWarranties },
        { provide: JobDispatchService, useValue: mockDispatch },
        { provide: NotificationDispatchService, useValue: mockNotification },
        { provide: VisitsService, useValue: mockVisits },
        { provide: CustomerAppliancesService, useValue: { syncFromBooking: jest.fn(), linkBookingByPhone: jest.fn().mockResolvedValue([]) } },
        {
          provide: ServiceablePincodesService,
          useValue: mockServiceablePincodes,
        },
      ],
    }).compile();

    service = module.get(BookingsService);
    bookingModel = module.get(getModelToken(Booking.name));
  });

  afterAll(async () => {
    await module.close();
    await mongod.stop();
  });

  let serviceDoc: any;
  beforeEach(async () => {
    await bookingModel.deleteMany({});
    const serviceModel = module.get<Model<ServiceDocument>>(getModelToken(Service.name));
    await serviceModel.deleteMany({});
    serviceDoc = await serviceModel.create({
      slug: 'ac-repair',
      name: 'AC Repair',
      title: 'AC Repair',
      startingPrice: '₹499',
      startingPriceNumeric: 49900,
      icon: 'i',
      image: 'i',
      description: 'd',
      subCategories: [{ _id: new Types.ObjectId(), name: 'Gas Refill', price: '₹1199', priceNumeric: 119900 }],
    });
    mockVisits.findByBooking.mockResolvedValue([]);
    mockServiceablePincodes.findActiveByPincode.mockResolvedValue({ state: 'Bihar' });
  });

  it('computes correct totals with parts from visits', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'IN_PROGRESS',
    });

    mockVisits.findByBooking.mockResolvedValue([
      {
        partsUsed: [
          { isThirdParty: true, partName: 'Capacitor', cost: 150, quantity: 2, gstRatePercent: 18, hsnCode: '8532' },
          { isThirdParty: false, sparePartId: { name: 'Filter' }, cost: 200, quantity: 1, gstRatePercent: 18, hsnCode: '8421' },
        ],
      },
    ]);

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });
    expect(result.invoiceData.serviceTotal).toBe(1199);
    expect(result.invoiceData.partsTotal).toBe(500); // 150*2 + 200*1
    expect(result.invoiceData.taxableValue).toBe(1439.83);
    expect(result.invoiceData.taxAmount).toBe(259.17);
    expect(result.invoiceData.totalAmount).toBe(1699);
    expect(result.invoiceData.spareParts).toHaveLength(2);
    expect(result.invoiceData.lineItems.map((line: any) => line.grossAmount)).toEqual([1199, 300, 200]);
    expect(result.invoiceData.lineItems[0].classificationCode).toBe('998713');
  });

  it('mandatory acceptance: repair ₹249 + spare part ₹845 stays ₹1,094 with GST extracted from both', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'IN_PROGRESS',
      invoiceData: { serviceTotal: 249, manualOverride: true },
    });
    mockVisits.findByBooking.mockResolvedValue([
      {
        partsUsed: [
          { isThirdParty: true, partName: 'Spare part 845', cost: 845, quantity: 1, gstRatePercent: 18, hsnCode: '8415' },
        ],
      },
    ]);

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });

    expect(result.invoiceData.serviceTotal).toBe(249);
    expect(result.invoiceData.partsTotal).toBe(845);
    expect(result.invoiceData.totalAmount).toBe(1094);
    expect(result.invoiceData.taxableValue).toBe(927.12);
    expect(result.invoiceData.taxAmount).toBe(166.88);
    expect(result.invoiceData.cgstAmount).toBe(83.44);
    expect(result.invoiceData.sgstAmount).toBe(83.44);
    expect(result.invoiceData.priceMode).toBe('INCLUSIVE');
    expect(result.invoiceData.lineItems.map((line: any) => line.grossAmount)).toEqual([249, 845]);
  });

  it('fresh invoice: configured inventory spare part gets complete inclusive GST breakup, identical for admin and customer', async () => {
    const userId = new Types.ObjectId();
    const booking = await bookingModel.create({
      userId,
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '800014', text: 'MLA Colony, Raja Bazar, Patna, Bihar 800014' },
      status: 'COMPLETED',
      invoiceData: { serviceTotal: 249, manualOverride: true },
    });
    // Legacy usage created before the GST snapshot fix: no GST fields on the
    // usage itself, values only on the populated catalog record.
    mockVisits.findByBooking.mockResolvedValue([
      {
        partsUsed: [
          {
            isThirdParty: false,
            sparePartId: { name: 'LG Drain Drain Pump - Series 333', gstRatePercent: 18, hsnCode: '8517' },
            cost: 748.5,
            quantity: 2,
          },
        ],
      },
    ]);

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });

    expect(result.invoiceData.priceMode).toBe('INCLUSIVE');
    expect(result.invoiceData.totalAmount).toBe(1746);
    expect(result.invoiceData.taxableValue).toBe(1479.66);
    expect(result.invoiceData.taxAmount).toBe(266.34);
    expect(result.invoiceData.cgstAmount).toBe(133.17);
    expect(result.invoiceData.sgstAmount).toBe(133.17);
    expect(result.invoiceData.taxConfigurationComplete).not.toBe(false);
    const pumpLine = result.invoiceData.lineItems.find((l: any) => String(l.description).includes('Drain Pump'));
    expect(pumpLine).toMatchObject({
      classificationCode: '8517',
      taxPercent: 18,
      taxableAmount: 1268.64,
      taxAmount: 228.36,
      grossAmount: 1497,
    });

    const adminRow: any = await service.findOne(booking._id.toString());
    const [customerRow] = await service.findAllByUser(userId.toString());
    expect(customerRow.invoiceData.totalAmount).toBe(adminRow.invoiceData.totalAmount);
    expect(customerRow.invoiceData.taxableValue).toBe(adminRow.invoiceData.taxableValue);
    expect(customerRow.invoiceData.taxAmount).toBe(adminRow.invoiceData.taxAmount);
    const customerPump = customerRow.invoiceData.lineItems.find((l: any) => String(l.description).includes('Drain Pump'));
    expect(customerPump.taxableAmount).toBe(1268.64);
    expect(customerPump.taxAmount).toBe(228.36);
    expect(customerRow.invoiceData.spareParts[0].gstRatePercent).toBe(18);
  });

  it('fresh invoice: configured Voltas remote shows complete inclusive breakdown at unchanged ₹2,916', async () => {
    const userId = new Types.ObjectId();
    const booking = await bookingModel.create({
      userId,
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '800014', text: 'MLA Colony, Raja Bazar, Patna, Bihar 800014' },
      status: 'COMPLETED',
      invoiceData: { serviceTotal: 549, manualOverride: true },
    });
    mockVisits.findByBooking.mockResolvedValue([
      {
        partsUsed: [
          {
            isThirdParty: false,
            sparePartId: { name: 'Voltas Remote Controllers - Series 342', gstRatePercent: 18, hsnCode: '8526' },
            cost: 789,
            quantity: 3,
          },
        ],
      },
    ]);

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });

    expect(result.invoiceData.priceMode).toBe('INCLUSIVE');
    expect(result.invoiceData.serviceTotal).toBe(549);
    expect(result.invoiceData.partsTotal).toBe(2367);
    expect(result.invoiceData.totalAmount).toBe(2916);
    expect(result.invoiceData.taxableValue).toBe(2471.18);
    expect(result.invoiceData.taxAmount).toBe(444.82);
    expect(result.invoiceData.cgstAmount + result.invoiceData.sgstAmount).toBe(444.82);
    expect(result.invoiceData.igstAmount).toBe(0);
    expect(result.invoiceData.placeOfSupply).toBe('Bihar');
    expect(result.invoiceData.supplyType).toBe('INTRA');
    expect(result.invoiceData.taxConfigurationComplete).not.toBe(false);
    expect(result.invoiceData.invoiceNumber).toMatch(/^FX\/\d{2}-\d{2}\/\d{6}$/);
    expect(result.invoiceData.templateVersion).toBe('fixxer-tax-invoice-v2');
    const allocatedNumber = result.invoiceData.invoiceNumber;

    const remoteLine = result.invoiceData.lineItems.find((l: any) => String(l.description).includes('Voltas Remote'));
    expect(remoteLine).toMatchObject({
      classificationCode: '8526',
      taxPercent: 18,
      taxableAmount: 2005.93,
      taxAmount: 361.07,
      grossAmount: 2367,
    });

    const adminRow: any = await service.findOne(booking._id.toString());
    const [customerRow] = await service.findAllByUser(userId.toString());
    expect(customerRow.invoiceData.totalAmount).toBe(adminRow.invoiceData.totalAmount);
    expect(customerRow.invoiceData.taxableValue).toBe(2471.18);
    expect(customerRow.invoiceData.taxAmount).toBe(444.82);
    const customerRemote = customerRow.invoiceData.lineItems.find((l: any) => String(l.description).includes('Voltas Remote'));
    expect(customerRemote.taxableAmount).toBe(2005.93);
    expect(customerRemote.taxAmount).toBe(361.07);
    expect(customerRow.invoiceData.invoiceNumber).toBe(allocatedNumber);

    const regenerated = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });
    expect(regenerated.invoiceData.invoiceNumber).toBe(allocatedNumber);
  });

  it('place of supply follows the customer address on record over a stale stored state', async () => {
    mockServiceablePincodes.findActiveByPincode.mockResolvedValue(null);
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '560001', text: 'Flat 4, MG Road, Bengaluru, Karnataka 560001' },
      status: 'IN_PROGRESS',
      invoiceData: { serviceTotal: 249, manualOverride: true, placeOfSupply: 'Bihar', supplyType: 'INTRA' },
    });

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });

    expect(result.invoiceData.placeOfSupply).toBe('Karnataka');
    expect(result.invoiceData.supplyType).toBe('INTER');
    expect(result.invoiceData.igstAmount).toBe(37.98);
    expect(result.invoiceData.cgstAmount).toBe(0);
    expect(result.invoiceData.totalAmount).toBe(249);
  });

  it('verified pincode record wins over address text and stale stored place of supply', async () => {
    mockServiceablePincodes.findActiveByPincode.mockResolvedValue({ state: 'Karnataka' });
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '560001', text: 'Raja Bazar, Patna, Bihar 800014' },
      status: 'IN_PROGRESS',
      invoiceData: { serviceTotal: 249, manualOverride: true, placeOfSupply: 'Jharkhand', supplyType: 'INTRA' },
    });

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });

    expect(result.invoiceData.placeOfSupply).toBe('Karnataka');
    expect(result.invoiceData.supplyType).toBe('INTER');
    expect(result.invoiceData.igstAmount).toBe(37.98);
    expect(result.invoiceData.cgstAmount).toBe(0);
    expect(result.invoiceData.totalAmount).toBe(249);
  });

  it('uses the frozen estimate when catalog pricing is unavailable', async () => {
    const serviceModel = module.get<Model<ServiceDocument>>(getModelToken(Service.name));
    const subCategoryId = new Types.ObjectId();
    const unpricedService = await serviceModel.create({
      slug: 'unpriced-repair',
      name: 'Repair',
      title: 'Repair',
      startingPrice: 'Contact for price',
      icon: 'i',
      image: 'i',
      description: 'd',
      subCategories: [
        { _id: subCategoryId, name: 'Repair visit', price: 'Contact for price' },
      ],
    });
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: unpricedService._id,
      subCategoryId,
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'IN_PROGRESS',
      estimatedAmount: 899,
    });

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });

    expect(result.invoiceData.serviceTotal).toBe(899);
    expect(result.invoiceData.totalAmount).toBe(899);
  });

  it('rounds fractional part extensions consistently with the invoice line', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'IN_PROGRESS',
      invoiceData: { serviceTotal: 249, manualOverride: true },
    });
    mockVisits.findByBooking.mockResolvedValue([
      {
        partsUsed: [
          {
            isThirdParty: true,
            partName: 'Fractional part',
            cost: 100,
            quantity: 1.5,
            gstRatePercent: 18,
            hsnCode: '8532',
          },
        ],
      },
    ]);

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });

    expect(result.invoiceData.partsTotal).toBe(150);
    expect(result.invoiceData.lineItems[1].quantity).toBe(1.5);
    expect(result.invoiceData.lineItems[1].grossAmount).toBe(150);
    expect(result.invoiceData.totalAmount).toBe(399);
  });

  it('bills only the net inventory quantity retained after a partial return', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'IN_PROGRESS',
    });
    mockVisits.findByBooking.mockResolvedValue([
      {
        partsUsed: [
          { isThirdParty: false, sourcedBy: 'INVENTORY', sparePartId: { name: 'Motor' }, cost: 200, quantity: 3, gstRatePercent: 18, hsnCode: '8501' },
          { isThirdParty: false, sourcedBy: 'INVENTORY', sparePartId: { name: 'Fully returned relay' }, cost: 80, quantity: 0, gstRatePercent: 18, hsnCode: '8536' },
        ],
      },
    ]);

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });
    expect(result.invoiceData.partsTotal).toBe(600);
    expect(result.invoiceData.spareParts).toHaveLength(1);
    expect(result.invoiceData.spareParts[0].quantity).toBe(3);
    expect(result.invoiceData.totalAmount).toBe(1799);
  });

  it('preserves manualOverride serviceTotal', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'IN_PROGRESS',
      invoiceData: { serviceTotal: 750, manualOverride: true },
    });

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });
    expect(result.invoiceData.serviceTotal).toBe(750);
  });

  it('includes additional charges in totalAmount', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'IN_PROGRESS',
      invoiceData: { additionalCharges: [{ label: 'Travel', amount: 100, taxPercent: 18, sacCode: '998715' }] },
    });

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });
    expect(result.invoiceData.serviceTotal).toBe(1199);
    expect(result.invoiceData.taxableValue).toBe(1100.85);
    expect(result.invoiceData.taxAmount).toBe(198.15);
    expect(result.invoiceData.totalAmount).toBe(1299);
  });

  it('keeps ₹249 service + ₹100 part + ₹100 additional charge at ₹449 payable', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'IN_PROGRESS',
      invoiceData: {
        serviceTotal: 249,
        manualOverride: true,
        additionalCharges: [{ label: 'Travel', amount: 100, taxPercent: 18, sacCode: '998715' }],
      },
    });
    mockVisits.findByBooking.mockResolvedValue([
      {
        partsUsed: [
          { isThirdParty: true, partName: 'Capacitor', cost: 100, quantity: 1, gstRatePercent: 18, hsnCode: '8532' },
        ],
      },
    ]);

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });

    expect(result.invoiceData.totalAmount).toBe(449);
    expect(result.invoiceData.taxableValue).toBe(380.52);
    expect(result.invoiceData.cgstAmount).toBe(34.25);
    expect(result.invoiceData.sgstAmount).toBe(34.23);
    expect(result.invoiceData.lineItems.reduce((sum: number, line: any) => sum + line.grossAmount, 0)).toBe(449);
  });

  it('uses IGST for an inter-state repair invoice', async () => {
    mockServiceablePincodes.findActiveByPincode.mockResolvedValue({ state: 'Maharashtra' });
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '400001', text: 'Test' },
      status: 'IN_PROGRESS',
      invoiceData: { serviceTotal: 249, manualOverride: true },
    });

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });

    expect(result.invoiceData.totalAmount).toBe(249);
    expect(result.invoiceData.supplyType).toBe('INTER');
    expect(result.invoiceData.placeOfSupply).toBe('Maharashtra');
    expect(result.invoiceData.igstAmount).toBe(37.98);
    expect(result.invoiceData.cgstAmount).toBe(0);
    expect(result.invoiceData.sgstAmount).toBe(0);
  });

  it('keeps warranty-covered parts zero-priced without requiring tax metadata', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'IN_PROGRESS',
    });
    mockVisits.findByBooking.mockResolvedValue([
      { partsUsed: [{ isThirdParty: false, partName: 'Covered motor', cost: 200, quantity: 1, warrantyCovered: true }] },
    ]);

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });

    expect(result.invoiceData.partsTotal).toBe(0);
    expect(result.invoiceData.totalAmount).toBe(1199);
    expect(result.invoiceData.lineItems[1]).toMatchObject({
      amount: 0,
      grossAmount: 0,
      warrantyCovered: true,
      taxConfigurationComplete: true,
    });
  });

  it('does not regenerate a finalized historical invoice snapshot', async () => {
    const finalizedAt = new Date('2025-01-01T00:00:00.000Z');
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'COMPLETED',
      isBilled: true,
      invoiceData: {
        serviceTotal: 249,
        totalAmount: 349,
        finalizedAt,
        calculationVersion: 2,
        lineItems: [{ description: 'Saved service', quantity: 1, unitPrice: 249, amount: 249, grossAmount: 249 }],
      },
    });
    mockVisits.findByBooking.mockClear();

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });

    expect(mockVisits.findByBooking).not.toHaveBeenCalled();
    expect(result.invoiceData.totalAmount).toBe(349);
    expect(result.invoiceData.lineItems[0].description).toBe('Saved service');
    expect(result.invoiceData.finalizedAt).toEqual(finalizedAt);
  });

  it('keeps a manual service charge of zero', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'IN_PROGRESS',
      invoiceData: { serviceTotal: 0, manualOverride: true },
    });

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });
    expect(result.invoiceData.serviceTotal).toBe(0);
    expect(result.invoiceData.totalAmount).toBe(0);
  });

  it('always recomputes (no sticky guard)', async () => {
    const booking = await bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: serviceDoc._id,
      subCategoryId: serviceDoc.subCategories[0]._id,
      contactPhone: '9999999999',
      addressData: { zip: '110001', text: 'Test' },
      status: 'IN_PROGRESS',
      invoiceData: { serviceTotal: 249 }, // wrong legacy value, no manualOverride
    });

    const result = await service.generateInvoiceData(booking._id.toString(), { returnDetail: false });
    // Should recompute from catalog since manualOverride is not set
    expect(result.invoiceData.serviceTotal).toBe(1199);
  });
});
