import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { PartOrder, PartOrderDocument } from './schemas/part-order.schema';
import { CreatePartOrderDto } from './dtos/create-part-order.dto';
import { UpdateOrderBillDto } from './dtos/update-order-bill.dto';
import {
  SparePart,
  SparePartDocument,
} from '../spare-parts/schemas/spare-part.schema';
import {
  Appliance,
  ApplianceDocument,
} from '../appliances/schemas/appliance.schema';
import { USER_PUBLIC_POPULATE } from '../users/user-populate';
import { sanitizeContact } from '../common/sanitize';
import {
  allocateGrossDiscount,
  inclusiveInvoiceBreakdown,
  resolveInvoiceSupplyType,
} from '../common/inclusive-invoice';
import { GstService } from '../gst/gst.service';
import { breakdownInvoice } from '../gst/gst.engine';
import type { GstPriceMode, GstSupplyType } from '../gst/gst.types';

export interface CreatePartOrderOptions {
  sourceHelpRequestId?: string;
  acceptedQuote?: { description: string; quantity: number; unitPrice: number };
  paymentMethod?: 'COD' | 'ONLINE';
  invoiceLines?: {
    description: string;
    quantity: number;
    unitPrice: number;
    taxPercent?: number;
    hsn?: string;
    classificationType?: 'HSN' | 'SAC';
    discountAmount?: number;
    discountEligible?: boolean;
  }[];
  discount?: number;
  supplyType?: GstSupplyType;
  placeOfSupply?: string;
  stockAlreadyReserved?: boolean;
}

const CUSTOMER_CANCELLABLE = new Set(['PENDING', 'PROCESSING']);

export function isShopOrderCancellable(status?: string) {
  return CUSTOMER_CANCELLABLE.has(String(status || ''));
}

export function isShopInvoicePosted(status?: string) {
  return String(status || '') === 'DELIVERED';
}

/** @deprecated Prefer GstService / breakdownInvoice — kept for tests that import the old name. */
export function computeInvoiceTotals(
  lineItems: { quantity: number; unitPrice: number; description?: string }[],
  taxPercent = 0,
  priceMode: GstPriceMode = 'INCLUSIVE',
  supplyType: GstSupplyType = 'INTRA',
) {
  const invoice = breakdownInvoice({
    lineItems,
    taxPercent,
    priceMode,
    supplyType,
  });
  return {
    lineItems: invoice.lineItems.map((row) => ({
      description: row.description,
      quantity: row.quantity,
      unitPrice: row.unitPrice,
      amount: row.amount,
      taxableAmount: row.taxableAmount,
      taxAmount: row.taxAmount,
      hsn: row.hsn,
    })),
    subtotal: invoice.subtotal,
    taxAmount: invoice.taxAmount,
    totalAmount: invoice.totalAmount,
    cgstAmount: invoice.cgstAmount,
    sgstAmount: invoice.sgstAmount,
    igstAmount: invoice.igstAmount,
    priceMode: invoice.priceMode,
    supplyType: invoice.supplyType,
  };
}

@Injectable()
export class PartOrdersService {
  constructor(
    @InjectModel(PartOrder.name)
    private partOrderModel: Model<PartOrderDocument>,
    @InjectModel(SparePart.name)
    private sparePartModel: Model<SparePartDocument>,
    @InjectModel(Appliance.name)
    private applianceModel: Model<ApplianceDocument>,
    private readonly gstService: GstService,
  ) {}

  async findAllByUser(userId: string): Promise<any[]> {
    const ownerId = Types.ObjectId.isValid(userId)
      ? new Types.ObjectId(userId)
      : userId;
    const orders = await this.partOrderModel
      .find({
        userId: Types.ObjectId.isValid(userId)
          ? { $in: [ownerId, userId] }
          : userId,
      })
      .populate('items.partId')
      .sort({ createdAt: -1 })
      .exec();
    return orders.map((order) => this.toCustomerOrder(order));
  }

  async findAllForAdmin(
    page = 1,
    limit = 20,
    status?: string,
    orderType?: 'part' | 'appliance',
    cancelledBy?: 'CUSTOMER' | 'ADMIN',
  ): Promise<{ data: PartOrder[]; total: number }> {
    const filter: Record<string, unknown> = {};

    if (status && status !== 'ALL') {
      filter.status = status;
    }

    if (orderType) {
      filter.orderType = orderType;
    }

    if (cancelledBy) {
      filter.cancelledBy = cancelledBy;
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.partOrderModel
        .find(filter)
        .populate([USER_PUBLIC_POPULATE, { path: 'items.partId' }])
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .exec(),

      this.partOrderModel.countDocuments(filter).exec(),
    ]);

    return { data, total };
  }

  async findOne(id: string): Promise<PartOrder> {
    const order = await this.partOrderModel
      .findById(id)
      .populate([USER_PUBLIC_POPULATE, { path: 'items.partId' }])
      .exec();

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async findOneForUser(id: string, userId: string): Promise<any> {
    const ownerId = Types.ObjectId.isValid(userId)
      ? new Types.ObjectId(userId)
      : userId;
    const order = await this.partOrderModel
      .findOne({
        _id: id,
        userId: Types.ObjectId.isValid(userId)
          ? { $in: [ownerId, userId] }
          : userId,
      })
      .populate('items.partId')
      .exec();

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return this.toCustomerOrder(order);
  }

  async findTrackingForUser(id: string, userId: string) {
    const order = await this.findOneForUser(id, userId);
    const doc = order as any;
    return {
      orderId: String(doc._id),
      orderType: doc.orderType,
      status: doc.status,
      paymentStatus: doc.paymentStatus,
      paymentMethod: doc.paymentMethod ?? null,
      courierTracking: doc.courierTracking ?? null,
      cancelledAt: doc.cancelledAt ?? null,
      cancelledBy: doc.cancelledBy ?? null,
      cancellationReason: doc.cancellationReason ?? null,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
      canCancel: Boolean(doc.canCancel),
      invoiceAvailable: Boolean(doc.invoiceAvailable),
    };
  }

  async findBySourceHelpRequestId(
    sourceHelpRequestId: string,
  ): Promise<PartOrder | null> {
    if (!Types.ObjectId.isValid(sourceHelpRequestId)) return null;
    return this.partOrderModel
      .findOne({ sourceHelpRequestId: new Types.ObjectId(sourceHelpRequestId) })
      .populate([USER_PUBLIC_POPULATE, { path: 'items.partId' }])
      .exec();
  }

  async create(
    createOrderDto: CreatePartOrderDto,
    userId: string,
    options: CreatePartOrderOptions = {},
  ): Promise<PartOrder> {
    if (options.sourceHelpRequestId) {
      const existing = await this.findBySourceHelpRequestId(
        options.sourceHelpRequestId,
      );
      if (existing) return existing;
    }

    const orderType = createOrderDto.orderType ?? 'part';
    const contactData = sanitizeContact(createOrderDto.contactData || {});
    if (
      !contactData.name ||
      contactData.phone.length !== 10 ||
      !contactData.address
    ) {
      throw new BadRequestException(
        'Enter a valid name, 10-digit phone, and address',
      );
    }

    if (orderType === 'appliance') {
      if (!createOrderDto.applianceItem) {
        throw new BadRequestException(
          'applianceItem is required for appliance enquiries',
        );
      }

      const submitted = createOrderDto.applianceItem;
      const appliance =
        submitted.applianceId && Types.ObjectId.isValid(submitted.applianceId)
          ? await this.applianceModel
              .findById(submitted.applianceId)
              .lean()
              .exec()
          : await this.applianceModel
              .findOne({ slug: submitted.slug, isActive: true })
              .lean()
              .exec();
      if (!appliance || appliance.isActive === false) {
        throw new NotFoundException('Appliance not found');
      }
      if (appliance.inStock === false) {
        throw new BadRequestException('This appliance is out of stock');
      }

      const applianceItem = {
        applianceId: appliance._id,
        slug: appliance.slug,
        name: appliance.name,
        brand: appliance.brand,
        modelNumber: appliance.modelNumber,
        price: Number(appliance.price) || 0,
        quantity: submitted.quantity,
        gstRatePercentAtPurchase: appliance.gstRatePercent,
        hsnCodeAtPurchase: appliance.hsnCode,
        productWarrantyYearsAtPurchase: appliance.productWarrantyYears ?? 0,
        compressorWarrantyYearsAtPurchase:
          appliance.compressorWarrantyYears ?? 0,
      };

      const createdOrder = new this.partOrderModel({
        orderType: 'appliance',
        contactData,
        applianceItem,
        items: [],
        userId: Types.ObjectId.isValid(userId)
          ? new Types.ObjectId(userId)
          : userId,
        paymentMethod:
          options.paymentMethod === 'ONLINE' ? 'COD' : options.paymentMethod,
        invoiceData: this.invoiceFromOptions(options, [
          {
            description: applianceItem.name,
            quantity: applianceItem.quantity,
            unitPrice: applianceItem.price,
            taxPercent: appliance.gstRatePercent,
            hsn: appliance.hsnCode,
            classificationType: 'HSN',
          },
        ]),
      });

      return createdOrder.save();
    }

    const items = createOrderDto.items ?? [];

    if (items.length === 0) {
      throw new BadRequestException('At least one spare part is required');
    }

    const partIds = items.map((item) => item.partId);
    const parts = await this.sparePartModel
      .find({ _id: { $in: partIds } })
      .lean()
      .exec();
    const partsById = new Map(parts.map((part) => [String(part._id), part]));
    const reserved: { id: string; quantity: number }[] = [];
    const orderItems = [];
    try {
      for (const item of items) {
        const part = partsById.get(String(item.partId));
        if (!part) {
          throw new NotFoundException(`Spare part ${item.partId} not found`);
        }
        if (part.isActive === false || part.isInStock === false) {
          throw new BadRequestException(`${part.name} is out of stock`);
        }
        const stock = Number(part.stock);
        if (part.stock != null && !(stock > 0 && stock >= item.quantity)) {
          throw new BadRequestException(`${part.name} is out of stock`);
        }
        if (!options.stockAlreadyReserved && part.stock != null && stock > 0) {
          const updated = await this.sparePartModel
            .findOneAndUpdate(
              { _id: part._id, stock: { $gte: item.quantity } },
              { $inc: { stock: -item.quantity, soldCount: item.quantity } },
              { returnDocument: 'after' },
            )
            .exec();
          if (!updated) {
            throw new BadRequestException(`${part.name} is out of stock`);
          }
          if (updated.stock <= 0) {
            updated.isInStock = false;
            await updated.save();
          }
          reserved.push({ id: String(part._id), quantity: item.quantity });
        }
        const unitPrice =
          Math.round(((Number(part.price) || 0) / 100) * 100) / 100;
        orderItems.push({
          partId: part._id,
          quantity: item.quantity,
          priceAtPurchase: String(unitPrice),
          gstRatePercentAtPurchase: part.gstRatePercent,
          hsnCodeAtPurchase: part.hsnCode,
          warrantyMonthsAtPurchase: Math.max(
            0,
            Number(part.warrantyMonths) || 0,
          ),
        });
      }
    } catch (err) {
      for (const row of reserved) {
        await this.sparePartModel
          .updateOne(
            { _id: row.id },
            {
              $inc: { stock: row.quantity, soldCount: -row.quantity },
              $set: { isInStock: true },
            },
          )
          .exec();
      }
      throw err;
    }

    const catalogLines = orderItems.map((item, index) => ({
      description:
        partsById.get(String(items[index].partId))?.name || 'Spare part',
      quantity: item.quantity,
      unitPrice: Number(item.priceAtPurchase),
      taxPercent: item.gstRatePercentAtPurchase,
      hsn: item.hsnCodeAtPurchase,
      classificationType: 'HSN' as const,
    }));
    const invoiceData = this.invoiceFromOptions(options, catalogLines);

    const createdOrder = new this.partOrderModel({
      orderType: 'part',
      contactData,
      items: orderItems,
      userId: Types.ObjectId.isValid(userId)
        ? new Types.ObjectId(userId)
        : userId,
      sourceHelpRequestId: options.sourceHelpRequestId
        ? new Types.ObjectId(options.sourceHelpRequestId)
        : undefined,
      paymentMethod:
        options.paymentMethod === 'ONLINE' ? 'COD' : options.paymentMethod,
      invoiceData,
    });

    try {
      return await createdOrder.save();
    } catch (error: any) {
      if (options.sourceHelpRequestId && error?.code === 11000) {
        const existing = await this.findBySourceHelpRequestId(
          options.sourceHelpRequestId,
        );
        if (existing) return existing;
      }
      for (const row of reserved) {
        await this.sparePartModel
          .updateOne(
            { _id: row.id },
            {
              $inc: { stock: row.quantity, soldCount: -row.quantity },
              $set: { isInStock: true },
            },
          )
          .exec();
      }
      throw error;
    }
  }

  async abortIfUnpaid(id: string): Promise<void> {
    await this.partOrderModel
      .deleteOne({
        _id: id,
        status: 'PENDING',
        $or: [
          { paymentStatus: 'UNPAID' },
          { paymentStatus: null },
          { paymentStatus: { $exists: false } },
        ],
      })
      .exec();
  }

  async cancelOrder(id: string, userId: string, reason: string): Promise<any> {
    const ownerId = Types.ObjectId.isValid(userId)
      ? new Types.ObjectId(userId)
      : userId;
    const order = await this.partOrderModel
      .findOne({
        _id: id,
        userId: ownerId,
      })
      .exec();

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (order.status === 'CANCELLED') {
      throw new BadRequestException('Order is already cancelled');
    }

    if (!isShopOrderCancellable(order.status)) {
      throw new BadRequestException(
        'This order can no longer be cancelled once it has been dispatched',
      );
    }

    const trimmedReason = String(reason || '').trim();

    if (!trimmedReason) {
      throw new BadRequestException('Cancellation reason is required');
    }

    if (trimmedReason.length > 500) {
      throw new BadRequestException(
        'Cancellation reason cannot exceed 500 characters',
      );
    }

    order.status = 'CANCELLED';
    order.cancellationReason = trimmedReason;
    order.cancelledAt = new Date();
    order.cancelledBy = 'CUSTOMER';

    await this.restoreOrderStock(order);
    await order.save();

    const updatedOrder = await this.partOrderModel
      .findById(order._id)
      .populate([USER_PUBLIC_POPULATE, { path: 'items.partId' }])
      .exec();

    if (!updatedOrder) {
      throw new NotFoundException('Order not found');
    }

    return this.toCustomerOrder(updatedOrder);
  }

  private invoiceFromOptions(
    options: CreatePartOrderOptions,
    fallbackLines: CreatePartOrderOptions['invoiceLines'] = [],
  ) {
    const lines = options.invoiceLines?.length
      ? options.invoiceLines
      : options.acceptedQuote
        ? [
            {
              description: options.acceptedQuote.description,
              quantity: options.acceptedQuote.quantity,
              unitPrice: options.acceptedQuote.unitPrice,
            },
          ]
        : fallbackLines;
    if (!lines.length) return undefined;
    const requestedDiscount = Math.max(0, Number(options.discount) || 0);
    const explicitDiscounts = lines.some(
      (line: any) => line.discountAmount != null,
    );
    const discountShares = explicitDiscounts
      ? lines.map((line: any) => Math.max(0, Number(line.discountAmount) || 0))
      : allocateGrossDiscount(
          requestedDiscount,
          lines.map((line: any) =>
            line.discountEligible === false
              ? 0
              : Number(line.quantity) * Number(line.unitPrice),
          ),
        );
    const lineInputs = lines.map((line: any, index: number) => ({
      description: line.description,
      quantity: line.quantity,
      unitPrice: line.unitPrice,
      taxPercent: line.taxPercent,
      classificationCode: line.hsn,
      classificationType: line.classificationType || 'HSN',
      discountAmount: discountShares[index],
      discountEligible: line.discountEligible !== false,
      taxConfigRequired: Number(line.quantity) * Number(line.unitPrice) > 0,
    }));
    const supplyType = options.supplyType;
    const totals = inclusiveInvoiceBreakdown(
      this.gstService,
      lineInputs,
      supplyType,
    );
    const discount =
      Math.round(
        totals.lineItems.reduce(
          (sum: number, line: any) => sum + Number(line.discountAmount || 0),
          0,
        ) * 100,
      ) / 100;
    return {
      lineItems: totals.lineItems,
      subtotal: totals.subtotal,
      taxPercent: totals.taxPercent,
      taxAmount: totals.taxAmount,
      cgstAmount: totals.cgstAmount,
      sgstAmount: totals.sgstAmount,
      igstAmount: totals.igstAmount,
      priceMode: totals.priceMode,
      supplyType: totals.supplyType,
      discount,
      totalAmount: totals.totalAmount,
      taxConfigurationComplete: totals.taxConfigurationComplete,
      taxConfigurationIssues: totals.taxConfigurationIssues,
      calculationVersion: 2,
      placeOfSupply: options.placeOfSupply,
      generatedAt: new Date(),
    };
  }

  buildDefaultBillLines(order: PartOrder): {
    description: string;
    quantity: number;
    unitPrice: number;
    taxPercent?: number;
    hsn?: string;
    classificationType?: 'HSN' | 'SAC';
    discountEligible?: boolean;
  }[] {
    if (order.orderType === 'appliance' && order.applianceItem) {
      const item = order.applianceItem;

      return [
        {
          description: item.modelNumber
            ? `${item.name} (${item.modelNumber})`
            : item.name,
          quantity: item.quantity ?? 1,
          unitPrice: item.price ?? 0,
          taxPercent: item.gstRatePercentAtPurchase,
          hsn: item.hsnCodeAtPurchase,
          classificationType: 'HSN' as const,
          discountEligible: true,
        },
      ];
    }

    return (order.items ?? []).map((row: any) => {
      const part = row.partId;
      const snapshotPrice = Number(row.priceAtPurchase);
      const pricePaise = typeof part?.price === 'number' ? part.price : 0;

      return {
        description: part?.name || 'Spare Part',
        quantity: row.quantity ?? 1,
        unitPrice:
          Number.isFinite(snapshotPrice) && snapshotPrice >= 0
            ? snapshotPrice
            : Math.round((pricePaise / 100) * 100) / 100,
        taxPercent: row.gstRatePercentAtPurchase ?? part?.gstRatePercent,
        hsn: row.hsnCodeAtPurchase ?? part?.hsnCode,
        classificationType: 'HSN' as const,
        discountEligible: true,
      };
    });
  }

  async upsertBill(id: string, dto: UpdateOrderBillDto): Promise<PartOrder> {
    const order = await this.partOrderModel
      .findById(id)
      .populate('items.partId')
      .exec();

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (
      order.invoiceData?.finalizedAt ||
      order.paymentStatus === 'PAID' ||
      order.isBilled
    ) {
      throw new BadRequestException(
        'Finalized or paid invoices cannot be edited; use an audited correction instead',
      );
    }

    if (!dto.lineItems?.length) {
      throw new BadRequestException('At least one line item is required');
    }

    const existingInvoice =
      order.invoiceData &&
      typeof (order.invoiceData as any).toObject === 'function'
        ? (order.invoiceData as any).toObject()
        : { ...(order.invoiceData || {}) };

    const oldLines = existingInvoice.lineItems || [];
    const legacyInvoiceRateIsConfigured =
      existingInvoice.taxConfigurationComplete === true ||
      Number(existingInvoice.taxAmount) > 0;
    const invoiceRate =
      dto.taxPercent ??
      (legacyInvoiceRateIsConfigured ? existingInvoice.taxPercent : undefined);
    const placeOfSupply =
      dto.placeOfSupply !== undefined
        ? String(dto.placeOfSupply).trim()
        : String(existingInvoice.placeOfSupply || '').trim();
    const supplyType: GstSupplyType | undefined =
      dto.supplyType === 'INTER' || dto.supplyType === 'INTRA'
        ? dto.supplyType
        : existingInvoice.supplyType === 'INTER' ||
            existingInvoice.supplyType === 'INTRA'
          ? existingInvoice.supplyType
          : undefined;
    if (!placeOfSupply || !supplyType) {
      throw new BadRequestException(
        'Verified place of supply and supply type are required to calculate invoice GST',
      );
    }
    const resolvedSupplyType = resolveInvoiceSupplyType(placeOfSupply);
    if (resolvedSupplyType && resolvedSupplyType !== supplyType) {
      throw new BadRequestException(
        'Supply type does not match the configured place of supply',
      );
    }
    const requestedDiscount = Math.max(
      0,
      Number(existingInvoice.discount) || 0,
    );
    const hasLineDiscount = dto.lineItems.some(
      (line: any) => line.discountAmount != null,
    );
    const discountShares = hasLineDiscount
      ? dto.lineItems.map((line: any) =>
          Math.max(0, Number(line.discountAmount) || 0),
        )
      : allocateGrossDiscount(
          requestedDiscount,
          dto.lineItems.map((line: any, index: number) =>
            line.discountEligible === false ||
            oldLines[index]?.discountEligible === false
              ? 0
              : Number(line.quantity) * Number(line.unitPrice),
          ),
        );
    const gst = inclusiveInvoiceBreakdown(
      this.gstService,
      dto.lineItems.map((line: any, index: number) => ({
        description: line.description,
        quantity: line.quantity,
        unitPrice: line.unitPrice,
        taxPercent:
          line.taxPercent ?? oldLines[index]?.taxPercent ?? invoiceRate,
        classificationCode: line.hsn ?? oldLines[index]?.hsn,
        classificationType:
          line.classificationType ??
          oldLines[index]?.classificationType ??
          'HSN',
        discountAmount: discountShares[index],
        discountEligible:
          line.discountEligible ?? oldLines[index]?.discountEligible ?? true,
      })),
      supplyType,
    );
    const discount =
      Math.round(
        gst.lineItems.reduce(
          (sum: number, line: any) => sum + Number(line.discountAmount || 0),
          0,
        ) * 100,
      ) / 100;

    const updated = await this.partOrderModel
      .findByIdAndUpdate(
        id,
        {
          invoiceData: {
            ...existingInvoice,
            lineItems: gst.lineItems,
            subtotal: gst.subtotal,
            taxPercent: gst.taxPercent,
            taxAmount: gst.taxAmount,
            cgstAmount: gst.cgstAmount,
            sgstAmount: gst.sgstAmount,
            igstAmount: gst.igstAmount,
            totalAmount: gst.totalAmount,
            priceMode: gst.priceMode,
            notes: dto.notes ?? existingInvoice.notes,
            placeOfSupply,
            supplyType: gst.supplyType,
            soldBy:
              dto.soldBy !== undefined
                ? {
                    name:
                      dto.soldBy.name?.trim() || existingInvoice.soldBy?.name,
                    address:
                      dto.soldBy.address?.trim() ||
                      existingInvoice.soldBy?.address,
                    gstin:
                      dto.soldBy.gstin?.trim() || existingInvoice.soldBy?.gstin,
                    pan: dto.soldBy.pan?.trim() || existingInvoice.soldBy?.pan,
                    phone:
                      dto.soldBy.phone?.trim() || existingInvoice.soldBy?.phone,
                    email:
                      dto.soldBy.email?.trim() || existingInvoice.soldBy?.email,
                    website:
                      dto.soldBy.website?.trim() ||
                      existingInvoice.soldBy?.website,
                  }
                : existingInvoice.soldBy,
            generatedAt: existingInvoice.generatedAt ?? new Date(),
            finalizedAt: existingInvoice.finalizedAt,
            discount,
            taxConfigurationComplete: gst.taxConfigurationComplete,
            taxConfigurationIssues: gst.taxConfigurationIssues,
            calculationVersion: 2,
          },
        },
        { returnDocument: 'after' },
      )
      .populate([USER_PUBLIC_POPULATE, { path: 'items.partId' }])
      .exec();

    if (!updated) {
      throw new NotFoundException('Order not found');
    }

    return updated;
  }

  async markPaymentComplete(id: string): Promise<PartOrder> {
    const order = await this.partOrderModel
      .findById(id)
      .populate('items.partId')
      .exec();

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (
      order.paymentStatus === 'PAID' ||
      order.invoiceData?.finalizedAt ||
      order.isBilled
    ) {
      return order;
    }

    let invoiceData = order.invoiceData;

    if (!invoiceData?.lineItems?.length) {
      const defaults = this.buildDefaultBillLines(order);

      if (!defaults.length) {
        throw new BadRequestException(
          'Cannot generate bill: no line items on this order',
        );
      }

      const supplyType: GstSupplyType | undefined =
        order.invoiceData?.supplyType === 'INTER' ||
        order.invoiceData?.supplyType === 'INTRA'
          ? order.invoiceData.supplyType
          : undefined;
      const discountShares = allocateGrossDiscount(
        Number((order.invoiceData as any)?.discount) || 0,
        defaults.map((line) =>
          line.discountEligible === false ? 0 : line.quantity * line.unitPrice,
        ),
      );
      const computed = inclusiveInvoiceBreakdown(
        this.gstService,
        defaults.map((line, index) => ({
          description: line.description,
          quantity: line.quantity,
          unitPrice: line.unitPrice,
          taxPercent: line.taxPercent,
          classificationCode: line.hsn,
          classificationType: line.classificationType,
          discountAmount: discountShares[index],
          discountEligible: line.discountEligible,
        })),
        supplyType,
      );

      invoiceData = {
        lineItems: computed.lineItems as any,
        subtotal: computed.subtotal,
        taxPercent: computed.taxPercent,
        taxAmount: computed.taxAmount,
        cgstAmount: computed.cgstAmount,
        sgstAmount: computed.sgstAmount,
        igstAmount: computed.igstAmount,
        totalAmount: computed.totalAmount,
        priceMode: 'INCLUSIVE',
        supplyType: computed.supplyType,
        taxConfigurationComplete: computed.taxConfigurationComplete,
        taxConfigurationIssues: computed.taxConfigurationIssues,
        discount: discountShares.reduce((sum, value) => sum + value, 0),
        calculationVersion: 2,
        generatedAt: new Date(),
      } as any;
    }

    const updated = await this.partOrderModel
      .findByIdAndUpdate(
        id,
        {
          paymentStatus: 'PAID',
          isBilled: true,
          status: order.status === 'PENDING' ? 'PROCESSING' : order.status,
          invoiceData: {
            ...invoiceData,
            finalizedAt: new Date(),
          },
        },
        { returnDocument: 'after' },
      )
      .populate([USER_PUBLIC_POPULATE, { path: 'items.partId' }])
      .exec();

    if (!updated) {
      throw new NotFoundException('Order not found');
    }

    return updated;
  }

  async updateStatus(
    id: string,
    status: string,
    reason?: string,
  ): Promise<PartOrder> {
    /*
     * Admin cancellation is handled separately so that
     * cancellation metadata is always recorded correctly.
     */
    if (status === 'CANCELLED') {
      const order = await this.partOrderModel.findById(id).exec();

      if (!order) {
        throw new NotFoundException('Order not found');
      }

      if (order.status === 'CANCELLED') {
        throw new BadRequestException('Order is already cancelled');
      }

      if (!isShopOrderCancellable(order.status)) {
        throw new BadRequestException(
          'This order can no longer be cancelled once it has been dispatched',
        );
      }

      const trimmedReason = String(reason || '').trim();

      if (!trimmedReason) {
        throw new BadRequestException('Cancellation reason is required');
      }

      if (trimmedReason.length > 500) {
        throw new BadRequestException(
          'Cancellation reason cannot exceed 500 characters',
        );
      }

      order.status = 'CANCELLED';
      order.cancellationReason = trimmedReason;
      order.cancelledAt = new Date();
      order.cancelledBy = 'ADMIN';

      await this.restoreOrderStock(order);
      await order.save();

      return order;
    }

    if (status === 'DELIVERED') {
      return this.postInvoiceOnDelivery(id);
    }

    /*
     * Preserve the existing behavior for every
     * non-cancellation status update.
     */
    const updatedOrder = await this.partOrderModel
      .findByIdAndUpdate(id, { status }, { returnDocument: 'after' })
      .exec();

    if (!updatedOrder) {
      throw new NotFoundException('Order not found');
    }

    return updatedOrder;
  }

  async attachTracking(
    id: string,
    trackingData: {
      courierName: string;
      trackingNumber: string;
    },
  ): Promise<PartOrder> {
    const updatedOrder = await this.partOrderModel
      .findByIdAndUpdate(
        id,
        {
          courierTracking: trackingData,
          status: 'DISPATCHED',
        },
        { returnDocument: 'after' },
      )
      .exec();

    if (!updatedOrder) {
      throw new NotFoundException('Order not found');
    }

    return updatedOrder;
  }

  async countByStatus(): Promise<Record<string, number>> {
    const results = await this.partOrderModel
      .aggregate([
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 },
          },
        },
      ])
      .exec();

    const counts: Record<string, number> = {};

    results.forEach((r: { _id: string; count: number }) => {
      counts[r._id] = r.count;
    });

    return counts;
  }

  async countAll(): Promise<number> {
    return this.partOrderModel.countDocuments().exec();
  }

  async countByOrderType(orderType: 'part' | 'appliance'): Promise<number> {
    return this.partOrderModel.countDocuments({ orderType }).exec();
  }

  private toCustomerOrder(order: PartOrderDocument | PartOrder) {
    const doc =
      typeof (order as PartOrderDocument).toObject === 'function'
        ? (order as PartOrderDocument).toObject()
        : order;
    const status = String((doc as PartOrder).status || 'PENDING');
    return {
      ...doc,
      canCancel: isShopOrderCancellable(status),
      invoiceAvailable: isShopInvoicePosted(status),
    };
  }

  private async restoreOrderStock(order: PartOrderDocument) {
    if (order.orderType === 'appliance') return;
    for (const item of order.items || []) {
      const partId = (item.partId as any)?._id || item.partId;
      const quantity = Number(item.quantity) || 0;
      if (!partId || quantity < 1) continue;
      await this.sparePartModel
        .updateOne(
          { _id: partId },
          {
            $inc: { stock: quantity, soldCount: -quantity },
            $set: { isInStock: true },
          },
        )
        .exec();
    }
  }

  private async postInvoiceOnDelivery(id: string) {
    const order = await this.partOrderModel.findById(id).exec();
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    if (order.status === 'CANCELLED') {
      throw new BadRequestException(
        'A cancelled order cannot be marked delivered',
      );
    }

    const isFinalized = !!(
      order.invoiceData?.finalizedAt ||
      order.paymentStatus === 'PAID' ||
      order.isBilled
    );

    const current =
      order.invoiceData &&
      typeof (order.invoiceData as any).toObject === 'function'
        ? (order.invoiceData as any).toObject()
        : { ...(order.invoiceData || {}) };
    let invoiceData = current;
    if (!invoiceData?.lineItems?.length && !isFinalized) {
      const defaults = this.buildDefaultBillLines(order);
      if (!defaults.length) {
        throw new BadRequestException(
          'Cannot post invoice: no line items on this order',
        );
      }
      const supplyType: GstSupplyType | undefined =
        invoiceData?.supplyType === 'INTER' ||
        invoiceData?.supplyType === 'INTRA'
          ? invoiceData.supplyType
          : undefined;
      const discountShares = allocateGrossDiscount(
        Number(invoiceData?.discount) || 0,
        defaults.map((line) =>
          line.discountEligible === false ? 0 : line.quantity * line.unitPrice,
        ),
      );
      const computed = inclusiveInvoiceBreakdown(
        this.gstService,
        defaults.map((line, index) => ({
          description: line.description,
          quantity: line.quantity,
          unitPrice: line.unitPrice,
          taxPercent: line.taxPercent,
          classificationCode: line.hsn,
          classificationType: line.classificationType,
          discountAmount: discountShares[index],
          discountEligible: line.discountEligible,
        })),
        supplyType,
      );
      invoiceData = {
        ...invoiceData,
        lineItems: computed.lineItems as any,
        subtotal: computed.subtotal,
        taxPercent: computed.taxPercent,
        taxAmount: computed.taxAmount,
        cgstAmount: computed.cgstAmount,
        sgstAmount: computed.sgstAmount,
        igstAmount: computed.igstAmount,
        totalAmount: computed.totalAmount,
        priceMode: computed.priceMode,
        generatedAt: invoiceData?.generatedAt ?? new Date(),
        notes: invoiceData?.notes,
        placeOfSupply: invoiceData?.placeOfSupply,
        supplyType: computed.supplyType,
        taxConfigurationComplete: computed.taxConfigurationComplete,
        taxConfigurationIssues: computed.taxConfigurationIssues,
        discount: discountShares.reduce((sum, value) => sum + value, 0),
        calculationVersion: 2,
        soldBy: invoiceData?.soldBy,
      };
    }

    const updated = await this.partOrderModel
      .findByIdAndUpdate(
        id,
        {
          status: 'DELIVERED',
          isBilled: true,
          invoiceData: {
            ...invoiceData,
            finalizedAt: invoiceData.finalizedAt ?? new Date(),
          },
        },
        { returnDocument: 'after' },
      )
      .populate([USER_PUBLIC_POPULATE, { path: 'items.partId' }])
      .exec();

    if (!updated) {
      throw new NotFoundException('Order not found');
    }
    return updated;
  }
}
