import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken, MongooseModule } from '@nestjs/mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { Model, Types } from 'mongoose';
import { AppliancesService } from '../appliances/appliances.service';
import {
  Appliance,
  ApplianceDocument,
  ApplianceSchema,
} from '../appliances/schemas/appliance.schema';
import { Offer, OfferSchema } from '../offers/schemas/offer.schema';
import { OffersService } from '../offers/offers.service';
import {
  PartOrder,
  PartOrderSchema,
} from '../part-orders/schemas/part-order.schema';
import { PartOrdersService } from '../part-orders/part-orders.service';
import {
  ServiceablePincode,
  ServiceablePincodeSchema,
} from '../serviceable-pincodes/schemas/serviceable-pincode.schema';
import { ServiceablePincodesService } from '../serviceable-pincodes/serviceable-pincodes.service';
import {
  SparePart,
  SparePartDocument,
  SparePartSchema,
} from '../spare-parts/schemas/spare-part.schema';
import { SparePartsService } from '../spare-parts/spare-parts.service';
import { CartService } from './cart.service';
import { CheckoutService } from './checkout.service';
import { InstallationService } from './installation.service';
import { ShopCart, ShopCartSchema } from './schemas/cart.schema';
import { ShopService } from './shop.service';
import { GstService } from '../gst/gst.service';

describe('Fixxer shop APIs', () => {
  jest.setTimeout(60000);

  let mongod: MongoMemoryServer;
  let module: TestingModule;
  let shopService: ShopService;
  let appliancesService: AppliancesService;
  let cartService: CartService;
  let checkoutService: CheckoutService;
  let installationService: InstallationService;
  let partOrdersService: PartOrdersService;
  let applianceModel: Model<ApplianceDocument>;
  let sparePartModel: Model<SparePartDocument>;
  let userId: string;
  let otherUserId: string;
  let fridge: ApplianceDocument;
  let part: SparePartDocument;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    module = await Test.createTestingModule({
      imports: [
        MongooseModule.forRoot(mongod.getUri()),
        MongooseModule.forFeature([
          { name: Appliance.name, schema: ApplianceSchema },
          { name: SparePart.name, schema: SparePartSchema },
          { name: ShopCart.name, schema: ShopCartSchema },
          { name: Offer.name, schema: OfferSchema },
          { name: PartOrder.name, schema: PartOrderSchema },
          { name: ServiceablePincode.name, schema: ServiceablePincodeSchema },
        ]),
      ],
      providers: [
        AppliancesService,
        OffersService,
        PartOrdersService,
        GstService,
        ServiceablePincodesService,
        InstallationService,
        CartService,
        CheckoutService,
        ShopService,
        {
          provide: SparePartsService,
          useFactory: (model: Model<SparePartDocument>) => ({
            findById: (id: string) => model.findById(id).exec(),
            tryDecrementStock: async (id: string, quantity: number) => {
              const updated = await model
                .findOneAndUpdate(
                  { _id: id, stock: { $gte: quantity } },
                  { $inc: { stock: -quantity, soldCount: quantity } },
                  { returnDocument: 'after' },
                )
                .exec();
              return updated ? true : false;
            },
            restoreStock: async (id: string, quantity: number) => {
              await model
                .updateOne(
                  { _id: id },
                  {
                    $inc: { stock: quantity, soldCount: -quantity },
                    $set: { isInStock: true },
                  },
                )
                .exec();
            },
            listForShop: async (limit = 8, page = 1) => {
              const filter = { isActive: true };
              const [items, total] = await Promise.all([
                model
                  .find(filter)
                  .sort({ isFeatured: -1, soldCount: -1, createdAt: -1 })
                  .skip((page - 1) * limit)
                  .limit(limit)
                  .lean()
                  .exec(),
                model.countDocuments(filter).exec(),
              ]);
              return { items, total };
            },
          }),
          inject: [getModelToken(SparePart.name)],
        },
      ],
    }).compile();

    shopService = module.get(ShopService);
    appliancesService = module.get(AppliancesService);
    cartService = module.get(CartService);
    checkoutService = module.get(CheckoutService);
    installationService = module.get(InstallationService);
    partOrdersService = module.get(PartOrdersService);
    applianceModel = module.get(getModelToken(Appliance.name));
    sparePartModel = module.get(getModelToken(SparePart.name));
    await Promise.all([
      applianceModel.init(),
      sparePartModel.init(),
      module.get(getModelToken(ShopCart.name)).init(),
    ]);
  });

  afterAll(async () => {
    if (module) await module.close();
    if (mongod) await mongod.stop();
  });

  beforeEach(async () => {
    userId = new Types.ObjectId().toString();
    otherUserId = new Types.ObjectId().toString();
    await Promise.all([
      applianceModel.deleteMany({}),
      sparePartModel.deleteMany({}),
      module.get(getModelToken(ShopCart.name)).deleteMany({}),
      module.get(getModelToken(Offer.name)).deleteMany({}),
      module.get(getModelToken(PartOrder.name)).deleteMany({}),
      module.get(getModelToken(ServiceablePincode.name)).deleteMany({}),
    ]);

    fridge = await applianceModel.create({
      slug: 'samsung-fridge',
      name: 'Samsung 265L Fridge',
      brand: 'Samsung',
      modelNumber: 'RT28',
      sku: 'FR-1',
      price: 28990,
      originalPrice: 32990,
      nlcPrice: 20000,
      images: ['https://img.example/fridge.jpg'],
      applianceCategory: 'refrigerator',
      inStock: true,
      productWarrantyYears: 1,
      isActive: true,
      isBestseller: true,
      customerRating: { average: 4.5, count: 18 },
    });

    await applianceModel.create({
      slug: 'voltas-ac',
      name: 'Voltas 1.5 Ton',
      brand: 'Voltas',
      modelNumber: '185V',
      sku: 'AC-1',
      price: 32990,
      originalPrice: 39990,
      nlcPrice: 25000,
      capacityTon: 1.5,
      starRating: 5,
      acType: 'split',
      isInverter: true,
      images: ['https://img.example/ac.jpg'],
      applianceCategory: 'ac',
      inStock: true,
      isActive: true,
      installationIncluded: true,
    });

    part = await sparePartModel.create({
      sku: 'SP-1',
      slug: 'compressor-relay',
      name: 'Compressor relay',
      applianceTypeSlug: 'refrigerator',
      price: 125000,
      mrp: 150000,
      stock: 4,
      isInStock: true,
      warrantyMonths: 6,
      isActive: true,
      isFeatured: true,
      soldCount: 12,
      imageUrls: ['https://img.example/part.jpg'],
      rating: { average: 4.2, count: 9 },
      installationDifficulty: { type: 'Hard' },
    });

    await module.get(getModelToken(ServiceablePincode.name)).create({
      pincode: '800001',
      city: 'Patna',
      state: 'Bihar',
      isActive: true,
    });

    await module.get(getModelToken(Offer.name)).create({
      title: 'Shop 10',
      discountText: '10% OFF',
      couponCode: 'SHOP10',
      audience: 'SHOP',
      isActive: true,
    });
  });

  it('GET shop home returns appliances and parts together as cards', async () => {
    const home = await shopService.getHome();
    expect(home.products.length).toBe(3);
    expect(home.appliances).toHaveLength(2);
    expect(home.parts).toHaveLength(1);
    expect(home.pagination).toMatchObject({
      page: 1,
      applianceTotal: 2,
      partTotal: 1,
      hasMore: false,
    });
    expect(home.applianceCategories).toEqual([
      { slug: 'ac', productCount: 1 },
      { slug: 'refrigerator', productCount: 1 },
    ]);
    const fridgeCard = home.products.find(
      (card) => card.slug === 'samsung-fridge',
    );
    expect(fridgeCard).toMatchObject({
      productType: 'appliance',
      applianceCategory: 'refrigerator',
      name: 'Samsung 265L Fridge',
      price: 28990,
      originalPrice: 32990,
      discount: 12,
      rating: 4.5,
      reviewCount: 18,
      isBestseller: true,
      image: 'https://img.example/fridge.jpg',
      brand: 'Samsung',
      isInStock: true,
      warrantyMonths: 12,
    });
    expect(home.parts[0]).toMatchObject({
      productType: 'part',
      name: 'Compressor relay',
      price: 1250,
      originalPrice: 1500,
      discount: 17,
      isBestseller: true,
      isInStock: true,
      stock: 4,
      warrantyMonths: 6,
    });
  });

  it('lists refrigerators through the generic catalog and loads detail by slug', async () => {
    const listed = await appliancesService.findCatalog({
      type: 'refrigerators',
      sort: 'price_asc',
      page: 1,
      limit: 12,
    });
    expect(listed.total).toBe(1);
    expect(listed.products[0].applianceCategory).toBe('refrigerator');
    expect(listed.products[0].slug).toBe('samsung-fridge');

    const detail = await appliancesService.findBySlug('samsung-fridge');
    expect(detail.product.applianceCategory).toBe('refrigerator');
    expect(detail.product.price).toBe(28990);

    await expect(
      appliancesService.findCatalog({ type: 'toaster' } as any),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('returns installation options and charges for a pincode', async () => {
    const options = await installationService.getOptions(
      String(fridge._id),
      '800001',
      'appliance',
    );
    expect(options.serviceable).toBe(true);
    expect(
      options.options.some(
        (row) => row.id === 'standard' && row.charge === 499,
      ),
    ).toBe(true);
  });

  it('adds, updates, coupons, and clears a cart', async () => {
    const added = await cartService.addItem(userId, {
      productType: 'part',
      productId: String(part._id),
      quantity: 2,
      installationOptionId: 'professional',
    });
    expect(added.items).toHaveLength(1);
    expect(added.items[0].unitPrice).toBe(1250);
    expect(added.items[0].installationCharge).toBe(499);
    expect(added.itemsSubtotal).toBe(2500);

    const itemId = added.items[0].itemId;
    const updated = await cartService.updateItem(userId, itemId, {
      quantity: 1,
    });
    expect(updated.items[0].quantity).toBe(1);

    const withCoupon = await cartService.applyCoupon(userId, 'shop10');
    expect(withCoupon.coupons[0].code).toBe('SHOP10');
    expect(withCoupon.discount).toBe(125);

    const cleared = await cartService.clear(userId);
    expect(cleared.items).toHaveLength(0);
    expect(cleared.coupons).toHaveLength(0);
  });

  it('quotes checkout totals and creates a COD order from the cart', async () => {
    await cartService.addItem(userId, {
      productType: 'appliance',
      productId: String(fridge._id),
      quantity: 1,
      installationOptionId: 'standard',
    });

    const quote = await checkoutService.quote(userId, '800001');
    expect(quote.serviceable).toBe(true);
    expect(quote.items[0].unitPrice).toBe(28990);
    expect(quote.installationCharge).toBe(499);
    expect(quote.total).toBe(28990 + 499);
    expect(quote.taxBreakdown.totalAmount).toBe(quote.total);

    await expect(
      checkoutService.quote(userId, '999999'),
    ).resolves.toMatchObject({
      serviceable: false,
    });

    const placed = await checkoutService.checkout(userId, {
      pincode: '800001',
      paymentMethod: 'COD',
      contactData: {
        name: 'Asha',
        phone: '9876543210',
        address: 'Patna',
      },
    });
    expect(placed.orders).toHaveLength(1);
    expect(placed.paymentMethod).toBe('COD');
    expect(placed.orders[0].paymentMethod).toBe('COD');
    expect(placed.orders[0].orderType).toBe('appliance');
    expect(placed.orders[0].invoiceData.totalAmount).toBe(quote.total);

    const cart = await cartService.getCart(userId);
    expect(cart.items).toHaveLength(0);

    const orderId = String(placed.orders[0]._id);
    const mine = await partOrdersService.findOneForUser(orderId, userId);
    expect(String(mine._id)).toBe(orderId);
    await expect(
      partOrdersService.findOneForUser(orderId, otherUserId),
    ).rejects.toBeInstanceOf(NotFoundException);

    const tracking = await partOrdersService.findTrackingForUser(
      orderId,
      userId,
    );
    expect(tracking.status).toBe('PENDING');
    expect(tracking.courierTracking).toBeNull();
  });

  it('uses IGST when the configured delivery state differs from the supplier state', async () => {
    const interstateAppliance = await applianceModel.create({
      slug: 'interstate-ac',
      name: 'Interstate test AC',
      brand: 'Fixxer',
      modelNumber: 'I1',
      sku: 'INTER-AC-1',
      price: 10000,
      nlcPrice: 7000,
      capacityTon: 1,
      starRating: 5,
      acType: 'split',
      isInverter: true,
      images: ['image'],
      applianceCategory: 'ac',
      inStock: true,
      isActive: true,
      installationIncluded: true,
      gstRatePercent: 18,
      hsnCode: '8415',
    });
    await module.get(getModelToken(ServiceablePincode.name)).create({
      pincode: '400001',
      city: 'Mumbai',
      state: 'Maharashtra',
      isActive: true,
    });
    await cartService.addItem(userId, {
      productType: 'appliance',
      productId: String(interstateAppliance._id),
      quantity: 1,
    });

    const quote = await checkoutService.quote(userId, '400001');
    const placed = await checkoutService.checkout(userId, {
      pincode: '400001',
      paymentMethod: 'COD',
      contactData: { name: 'Asha', phone: '9876543210', address: 'Mumbai' },
    });
    const invoice = placed.orders[0].invoiceData;

    expect(quote.supplyType).toBe('INTER');
    expect(quote.taxBreakdown.igstAmount).toBe(1525.42);
    expect(quote.total).toBe(10000);
    expect(invoice.supplyType).toBe('INTER');
    expect(invoice.placeOfSupply).toBe('Maharashtra');
    expect(invoice.igstAmount).toBe(1525.42);
    expect(invoice.totalAmount).toBe(quote.total);
  });

  it('mandatory acceptance: ₹845 spare part stays ₹845 from cart through checkout invoice (never ₹996.10)', async () => {
    const pricedPart = await sparePartModel.create({
      sku: 'SP-845',
      slug: 'part-845',
      name: 'Part 845',
      applianceTypeSlug: 'air-conditioner',
      price: 84500,
      stock: 10,
      isInStock: true,
      gstRatePercent: 18,
      hsnCode: '8415',
    });

    const added = await cartService.addItem(userId, {
      productType: 'part',
      productId: String(pricedPart._id),
      quantity: 1,
    });
    expect(added.items[0].unitPrice).toBe(845);
    expect(added.total).toBe(845);

    const quote = await checkoutService.quote(userId, '800001');
    expect(quote.items[0].unitPrice).toBe(845);
    expect(quote.total).toBe(845);
    expect(quote.taxBreakdown.totalAmount).toBe(845);
    expect(quote.taxBreakdown.taxableValue).toBe(716.1);
    expect(quote.taxBreakdown.cgstAmount).toBe(64.45);
    expect(quote.taxBreakdown.sgstAmount).toBe(64.45);

    const placed = await checkoutService.checkout(userId, {
      pincode: '800001',
      paymentMethod: 'COD',
      contactData: { name: 'Asha', phone: '9876543210', address: 'Patna' },
    });
    const order = placed.orders[0];
    expect(order.items[0].priceAtPurchase).toBe('845');
    expect(order.invoiceData.totalAmount).toBe(845);
    expect(order.invoiceData.totalAmount).toBe(quote.total);
    expect(order.invoiceData.lineItems[0]).toMatchObject({
      unitPrice: 845,
      amount: 845,
      taxableAmount: 716.1,
      cgstAmount: 64.45,
      sgstAmount: 64.45,
    });

    await cartService.addItem(userId, {
      productType: 'part',
      productId: String(pricedPart._id),
      quantity: 2,
    });
    const quoteQty2 = await checkoutService.quote(userId, '800001');
    expect(quoteQty2.total).toBe(1690);
    const placedQty2 = await checkoutService.checkout(userId, {
      pincode: '800001',
      paymentMethod: 'COD',
      contactData: { name: 'Asha', phone: '9876543210', address: 'Patna' },
    });
    expect(placedQty2.orders[0].invoiceData.totalAmount).toBe(1690);
    expect(placedQty2.orders[0].invoiceData.lineItems[0].amount).toBe(1690);
  });

  it('allocates a mixed-cart discount across a part and multiple appliance invoices', async () => {
    const pricedPart = await sparePartModel.create({
      sku: 'SP-MIXED-100',
      slug: 'mixed-cart-part',
      name: 'Mixed cart part',
      applianceTypeSlug: 'refrigerator',
      price: 10000,
      stock: 5,
      isInStock: true,
      gstRatePercent: 18,
      hsnCode: '8532',
    });
    const firstAppliance = await applianceModel.create({
      slug: 'mixed-ac-one',
      name: 'Mixed cart AC one',
      brand: 'Fixxer',
      modelNumber: 'A1',
      sku: 'MIX-AC-1',
      price: 10000,
      nlcPrice: 7000,
      capacityTon: 1,
      starRating: 5,
      acType: 'split',
      isInverter: true,
      images: ['image'],
      applianceCategory: 'ac',
      inStock: true,
      isActive: true,
      installationIncluded: true,
      gstRatePercent: 18,
      hsnCode: '8415',
    });
    const secondAppliance = await applianceModel.create({
      slug: 'mixed-ac-two',
      name: 'Mixed cart AC two',
      brand: 'Fixxer',
      modelNumber: 'A2',
      sku: 'MIX-AC-2',
      price: 5000,
      nlcPrice: 3000,
      capacityTon: 1,
      starRating: 5,
      acType: 'split',
      isInverter: false,
      images: ['image'],
      applianceCategory: 'ac',
      inStock: true,
      isActive: true,
      installationIncluded: true,
      gstRatePercent: 18,
      hsnCode: '8415',
    });
    await cartService.addItem(userId, {
      productType: 'part',
      productId: String(pricedPart._id),
      quantity: 1,
    });
    await cartService.addItem(userId, {
      productType: 'appliance',
      productId: String(firstAppliance._id),
      quantity: 1,
    });
    await cartService.addItem(userId, {
      productType: 'appliance',
      productId: String(secondAppliance._id),
      quantity: 1,
    });
    await cartService.applyCoupon(userId, 'shop10');

    const quote = await checkoutService.quote(userId, '800001');
    const placed = await checkoutService.checkout(userId, {
      pincode: '800001',
      paymentMethod: 'COD',
      contactData: { name: 'Asha', phone: '9876543210', address: 'Patna' },
    });

    const orders = placed.orders;
    expect(quote.itemsSubtotal).toBe(15100);
    expect(quote.discount).toBe(1510);
    expect(quote.total).toBe(13590);
    expect(quote.taxBreakdown.totalAmount).toBe(quote.total);
    expect(orders).toHaveLength(3);
    expect(
      orders.filter((order) => order.orderType === 'appliance'),
    ).toHaveLength(2);
    expect(
      orders.reduce((sum, order) => sum + order.invoiceData.totalAmount, 0),
    ).toBe(quote.total);
    expect(
      orders.reduce((sum, order) => sum + order.invoiceData.discount, 0),
    ).toBe(quote.discount);
    expect(
      orders.find((order) => order.orderType === 'part')?.invoiceData
        .lineItems[0].amount,
    ).toBe(90);
    expect(
      orders
        .filter((order) => order.orderType === 'appliance')
        .map((order) => order.invoiceData.lineItems[0].amount),
    ).toEqual([9000, 4500]);
    expect(
      orders
        .filter((order) => order.orderType === 'appliance')
        .map((order) => order.applianceItem.price),
    ).toEqual([10000, 5000]);
  });

  it('allocates a delivery charge to only one of multiple appliance invoices', async () => {
    const firstAppliance = await applianceModel.create({
      slug: 'delivery-ac-one',
      name: 'Delivery AC one',
      brand: 'Fixxer',
      modelNumber: 'D1',
      sku: 'DEL-AC-1',
      price: 10000,
      nlcPrice: 7000,
      capacityTon: 1,
      starRating: 5,
      acType: 'split',
      isInverter: true,
      images: ['image'],
      applianceCategory: 'ac',
      inStock: true,
      isActive: true,
      gstRatePercent: 18,
      hsnCode: '8415',
    });
    const secondAppliance = await applianceModel.create({
      slug: 'delivery-ac-two',
      name: 'Delivery AC two',
      brand: 'Fixxer',
      modelNumber: 'D2',
      sku: 'DEL-AC-2',
      price: 5000,
      nlcPrice: 3000,
      capacityTon: 1,
      starRating: 5,
      acType: 'split',
      isInverter: false,
      images: ['image'],
      applianceCategory: 'ac',
      inStock: true,
      isActive: true,
      gstRatePercent: 18,
      hsnCode: '8415',
    });

    const result = await (checkoutService as any).createOrders(
      userId,
      {
        pincode: '800001',
        paymentMethod: 'COD',
        contactData: { name: 'Asha', phone: '9876543210', address: 'Patna' },
      },
      {
        items: [
          {
            productType: 'appliance',
            productId: String(firstAppliance._id),
            slug: firstAppliance.slug,
            name: firstAppliance.name,
            quantity: 1,
            unitPrice: 10000,
            installationCharge: 0,
            discountAmount: 0,
            gstRatePercent: 18,
            hsnCode: '8415',
          },
          {
            productType: 'appliance',
            productId: String(secondAppliance._id),
            slug: secondAppliance.slug,
            name: secondAppliance.name,
            quantity: 1,
            unitPrice: 5000,
            installationCharge: 0,
            discountAmount: 0,
            gstRatePercent: 18,
            hsnCode: '8415',
          },
        ],
        itemsSubtotal: 15000,
        installationCharge: 0,
        deliveryCharge: 125,
        discount: 0,
        total: 15125,
      },
      [],
    );

    const orders = result.orders as any[];
    expect(
      orders.reduce((sum, order) => sum + order.invoiceData.totalAmount, 0),
    ).toBe(15125);
    expect(
      orders
        .flatMap((order) => order.invoiceData.lineItems)
        .filter((line) => line.description === 'Delivery'),
    ).toHaveLength(1);
  });

  it('rejects cart quantity above stock and does not quote the oversold total', async () => {
    await expect(
      cartService.addItem(userId, {
        productType: 'part',
        productId: String(part._id),
        quantity: 5,
      }),
    ).rejects.toBeInstanceOf(BadRequestException);

    const added = await cartService.addItem(userId, {
      productType: 'part',
      productId: String(part._id),
      quantity: 1,
    });
    await expect(
      cartService.updateItem(userId, added.items[0].itemId, { quantity: 9 }),
    ).rejects.toBeInstanceOf(BadRequestException);

    const cartModel = module.get(getModelToken(ShopCart.name));
    await cartModel.updateOne(
      { userId: new Types.ObjectId(userId) },
      { $set: { 'items.0.quantity': 99 } },
    );
    const quote = await checkoutService.quote(userId, '800001');
    expect(quote.issues[0]).toMatch(/out of stock/i);
    expect(quote.items[0].billedQuantity).toBe(4);
    expect(quote.itemsSubtotal).toBe(5000);
  });

  it('serializes parallel checkout and decrements spare-part stock', async () => {
    await cartService.addItem(userId, {
      productType: 'part',
      productId: String(part._id),
      quantity: 1,
    });

    const contact = {
      pincode: '800001' as const,
      paymentMethod: 'COD' as const,
      contactData: { name: 'Asha', phone: '9876543210', address: 'Patna' },
    };
    const results = await Promise.allSettled([
      checkoutService.checkout(userId, contact),
      checkoutService.checkout(userId, contact),
    ]);

    const fulfilled = results.filter((row) => row.status === 'fulfilled');
    const rejected = results.filter((row) => row.status === 'rejected');
    expect(fulfilled).toHaveLength(1);
    expect(rejected).toHaveLength(1);

    const refreshed = await sparePartModel.findById(part._id).exec();
    expect(refreshed?.stock).toBe(3);

    const orders = await partOrdersService.findAllByUser(userId);
    expect(orders).toHaveLength(1);
  });

  it('prevents shop purchase of technician-reserved stock', async () => {
    // part starts with stock=4. Simulate technician reservation: 2 units reserved,
    // leaving only 2 sellable units.
    await sparePartModel
      .updateOne({ _id: part._id }, { $set: { stock: 2, reservedStock: 2 } })
      .exec();

    // Verify stock reflects reservation
    const refreshed = await sparePartModel.findById(part._id).exec();
    expect(refreshed?.stock).toBe(2);
    expect(refreshed?.reservedStock).toBe(2);

    // Trying to buy 3 units should fail (only 2 sellable)
    await expect(
      cartService.addItem(userId, {
        productType: 'part',
        productId: String(part._id),
        quantity: 3,
      }),
    ).rejects.toBeInstanceOf(BadRequestException);

    // Buying 1 unit should succeed
    await cartService.addItem(userId, {
      productType: 'part',
      productId: String(part._id),
      quantity: 1,
    });

    const contact = {
      pincode: '800001' as const,
      paymentMethod: 'COD' as const,
      contactData: { name: 'Asha', phone: '9876543210', address: 'Patna' },
    };
    const placed = await checkoutService.checkout(userId, contact);
    expect(placed.orders).toHaveLength(1);

    const after = await sparePartModel.findById(part._id).exec();
    expect(after?.stock).toBe(1);
    expect(after?.reservedStock).toBe(2);
  });

  it('merges parallel adds of the same part into one cart line', async () => {
    const payload = {
      productType: 'part' as const,
      productId: String(part._id),
      quantity: 1,
    };
    const [first, second] = await Promise.all([
      cartService.addItem(userId, payload),
      cartService.addItem(userId, payload),
    ]);
    const cart = await cartService.getCart(userId);
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].quantity).toBe(2);
    expect(first.items).toHaveLength(1);
    expect(second.items).toHaveLength(1);
    expect(Math.max(first.items[0].quantity, second.items[0].quantity)).toBe(2);
  });
});
