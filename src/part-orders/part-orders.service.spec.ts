import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { getModelToken, MongooseModule } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { PartOrdersService } from './part-orders.service';
import { PartOrder, PartOrderDocument, PartOrderSchema } from './schemas/part-order.schema';
import { SparePart, SparePartDocument, SparePartSchema } from '../spare-parts/schemas/spare-part.schema';
import { Appliance, ApplianceDocument, ApplianceSchema } from '../appliances/schemas/appliance.schema';
import { User, UserSchema } from '../users/schemas/user.schema';
import { GstService } from '../gst/gst.service';

describe('PartOrdersService Shop compatibility', () => {
  jest.setTimeout(60000);

  let service: PartOrdersService;
  let partOrderModel: Model<PartOrderDocument>;
  let sparePartModel: Model<SparePartDocument>;
  let applianceModel: Model<ApplianceDocument>;
  let mongod: MongoMemoryServer;
  let module: TestingModule;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    module = await Test.createTestingModule({
      imports: [
        MongooseModule.forRoot(mongod.getUri()),
        MongooseModule.forFeature([
          { name: PartOrder.name, schema: PartOrderSchema },
          { name: SparePart.name, schema: SparePartSchema },
          { name: Appliance.name, schema: ApplianceSchema },
          { name: User.name, schema: UserSchema },
        ]),
      ],
      providers: [PartOrdersService, GstService],
    }).compile();
    service = module.get(PartOrdersService);
    partOrderModel = module.get(getModelToken(PartOrder.name));
    sparePartModel = module.get(getModelToken(SparePart.name));
    applianceModel = module.get(getModelToken(Appliance.name));
    await Promise.all([partOrderModel.init(), sparePartModel.init(), applianceModel.init()]);
  });

  afterAll(async () => {
    if (module) await module.close();
    if (mongod) await mongod.stop();
  });

  beforeEach(async () => {
    await Promise.all([partOrderModel.deleteMany({}), sparePartModel.deleteMany({}), applianceModel.deleteMany({})]);
  });

  const contactData = { name: 'Customer', phone: '9876543210', address: 'Patna' };

  it('creates a part order with catalog warranty and ignores a client warranty value', async () => {
    const part = await sparePartModel.create({
      sku: 'SP-TEST-1', slug: 'part-test-1', name: 'Test part',
      applianceTypeSlug: 'refrigerator', price: 125000, warrantyMonths: 12, stock: 10, isInStock: true,
    });
    const order = await service.create({
      orderType: 'part', contactData,
      items: [{ partId: String(part._id), quantity: 2, warrantyMonthsAtPurchase: 99 } as any],
    }, new Types.ObjectId().toString());

    expect(order.items[0].partId.toString()).toBe(String(part._id));
    expect(order.items[0].quantity).toBe(2);
    expect(order.items[0].warrantyMonthsAtPurchase).toBe(12);
  });

  it('snapshots appliance warranty fields from the catalog, not the submitted item', async () => {
    const appliance = await applianceModel.create({
      slug: 'ac-test-1', name: 'Test AC', brand: 'Fixxer', modelNumber: 'M1', sku: 'AC-1',
      price: 30000, nlcPrice: 25000, capacityTon: 1.5, starRating: 5, acType: 'split',
      isInverter: true, images: ['image'], applianceCategory: 'ac',
      productWarrantyYears: 1, compressorWarrantyYears: 10,
    });
    const order = await service.create({
      orderType: 'appliance', contactData,
      applianceItem: {
        applianceId: String(appliance._id), slug: appliance.slug, name: appliance.name,
        quantity: 1, productWarrantyYearsAtPurchase: 90, compressorWarrantyYearsAtPurchase: 90,
      } as any,
    }, new Types.ObjectId().toString());

    expect(order.applianceItem?.productWarrantyYearsAtPurchase).toBe(1);
    expect(order.applianceItem?.compressorWarrantyYearsAtPurchase).toBe(10);
  });

  it('keeps historical orders without snapshots readable and retains customer listing/cancellation', async () => {
    const userId = new Types.ObjectId();
    const part = await sparePartModel.create({
      sku: 'SP-TEST-2', slug: 'part-test-2', name: 'Test part 2',
      applianceTypeSlug: 'refrigerator', price: 5000, stock: 10, isInStock: true,
    });
    const historical = await partOrderModel.create({
      userId, orderType: 'part', contactData,
      items: [{ partId: part._id, quantity: 1 }],
    });
    expect(historical.items[0].warrantyMonthsAtPurchase).toBeUndefined();
    expect(await partOrderModel.countDocuments({ userId }).exec()).toBe(1);
    const listed = await service.findAllByUser(String(userId));
    expect(listed).toHaveLength(1);
    expect(listed[0].canCancel).toBe(true);
    expect(listed[0].invoiceAvailable).toBe(false);

    const cancelled = await service.cancelOrder(String(historical._id), String(userId), 'Changed my mind');
    expect(cancelled.status).toBe('CANCELLED');
    expect(cancelled.cancelledBy).toBe('CUSTOMER');
    expect(cancelled.canCancel).toBe(false);
    expect(cancelled.invoiceAvailable).toBe(false);
  });

  it('blocks cancel after dispatch and posts the invoice only on delivery', async () => {
    const userId = new Types.ObjectId();
    const part = await sparePartModel.create({
      sku: 'SP-TEST-DELIVER', slug: 'part-deliver', name: 'Deliver part',
      applianceTypeSlug: 'refrigerator', price: 25000, stock: 5, isInStock: true,
    });
    const order = await service.create({
      contactData, items: [{ partId: String(part._id), quantity: 1 }],
    }, String(userId));
    const id = String((order as any)._id);

    await service.attachTracking(id, { courierName: 'Delhivery', trackingNumber: 'DL-1' });
    await expect(
      service.cancelOrder(id, String(userId), 'Too late'),
    ).rejects.toBeInstanceOf(BadRequestException);
    await expect(
      service.updateStatus(id, 'CANCELLED', 'Admin too late'),
    ).rejects.toBeInstanceOf(BadRequestException);

    const pendingView = await service.findOneForUser(id, String(userId));
    expect(pendingView.canCancel).toBe(false);
    expect(pendingView.invoiceAvailable).toBe(false);

    const delivered = await service.updateStatus(id, 'DELIVERED');
    expect(delivered.status).toBe('DELIVERED');
    expect(delivered.isBilled).toBe(true);
    expect(delivered.invoiceData?.finalizedAt).toBeTruthy();
    expect(delivered.invoiceData?.lineItems?.length).toBeGreaterThan(0);

    const customer = await service.findOneForUser(id, String(userId));
    expect(customer.canCancel).toBe(false);
    expect(customer.invoiceAvailable).toBe(true);
  });

  it('preserves admin billing, mark-paid, and tracking behavior', async () => {
    const part = await sparePartModel.create({
      sku: 'SP-TEST-3', slug: 'part-test-3', name: 'Test part 3',
      applianceTypeSlug: 'refrigerator', price: 12500, stock: 10, isInStock: true,
    });
    const userId = new Types.ObjectId();
    const order = await service.create({
      contactData, items: [{ partId: String(part._id), quantity: 1 }],
    }, String(userId));
    await service.upsertBill(String((order as any)._id), {
      lineItems: [{ description: 'Test part 3', quantity: 1, unitPrice: 125 }],
    });
    const paid = await service.markPaymentComplete(String((order as any)._id));
    expect(paid.paymentStatus).toBe('PAID');
    expect(paid.isBilled).toBe(true);
    expect(paid.status).toBe('PROCESSING');
    const paidCustomerOrder = await service.findOneForUser(String(order._id), String(userId));
    expect(paidCustomerOrder).toMatchObject({
      status: 'PROCESSING',
      paymentStatus: 'PAID',
      invoiceAvailable: false,
    });
    expect((await service.findAllByUser(String(userId)))[0].status).toBe('PROCESSING');

    const tracked = await service.attachTracking(String((order as any)._id), {
      courierName: 'Courier', trackingNumber: 'TRACK-1',
    });
    expect(tracked.status).toBe('DISPATCHED');
    expect(tracked.courierTracking?.trackingNumber).toBe('TRACK-1');
    expect(await service.findTrackingForUser(String(order._id), String(userId))).toMatchObject({
      status: 'DISPATCHED',
      courierTracking: { courierName: 'Courier', trackingNumber: 'TRACK-1' },
    });
    expect(await service.findOneForUser(String(order._id), String(userId))).toMatchObject({
      status: 'DISPATCHED',
      courierTracking: { courierName: 'Courier', trackingNumber: 'TRACK-1' },
    });
  });

  it('ignores a client-supplied price and rejects a zero-stock part', async () => {
    const part = await sparePartModel.create({
      sku: 'SP-TEST-4', slug: 'part-test-4', name: 'Priced part',
      applianceTypeSlug: 'refrigerator', price: 45000, stock: 8, isInStock: true,
    });
    const order = await service.create({
      contactData,
      items: [{ partId: String(part._id), quantity: 1, price: 1, unitPrice: 1 } as any],
    }, new Types.ObjectId().toString());
    expect(order.items[0].priceAtPurchase).toBe('450');
    expect(order.invoiceData?.lineItems?.[0]?.unitPrice).toBe(450);

    const empty = await sparePartModel.create({
      sku: 'SP-TEST-5', slug: 'part-test-5', name: 'Empty stock',
      applianceTypeSlug: 'refrigerator', price: 45000, stock: 0, isInStock: true,
    });
    await expect(
      service.create({
        contactData,
        items: [{ partId: String(empty._id), quantity: 1 }],
      }, new Types.ObjectId().toString()),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
