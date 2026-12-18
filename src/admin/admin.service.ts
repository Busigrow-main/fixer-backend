import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { BookingsService } from '../bookings/bookings.service';
import { SparePartsService } from '../spare-parts/spare-parts.service';
import { PartOrdersService } from '../part-orders/part-orders.service';
import { OpsQueueService } from '../ops/ops-queue.service';

@Injectable()
export class AdminService {
  constructor(
    private usersService: UsersService,
    private bookingsService: BookingsService,
    private sparePartsService: SparePartsService,
    private partOrdersService: PartOrdersService,
    private opsQueueService: OpsQueueService,
  ) {}

  async getDashboardStats() {
    const [
      totalUsers,
      totalBookings,
      bookingsByStatus,
      totalSpareParts,
      totalOrders,
      ordersByStatus,
      needsAdminAssignment,
      recentBookings,
      recentApplianceOrders,
      overdueQueue,
    ] = await Promise.all([
      this.usersService.countAll(),
      this.bookingsService.countAll(),
      this.bookingsService.countByStatus(),
      this.sparePartsService.countAll(),
      this.partOrdersService.countAll(),
      this.partOrdersService.countByStatus(),
      this.bookingsService.countNeedsAdminAssignment(),
      this.bookingsService.findAllForAdmin(1, 10),
      this.partOrdersService.findAllForAdmin(1, 10, undefined, 'appliance'),
      this.opsQueueService.listOverdue(),
    ]);

    return {
      users: { total: totalUsers },
      bookings: {
        total: totalBookings,
        byStatus: bookingsByStatus,
        needsAdminAssignment,
        overdueOps: overdueQueue.total,
        recent: recentBookings.data,
      },
      spareParts: { total: totalSpareParts },
      orders: {
        total: totalOrders,
        byStatus: ordersByStatus,
        recentAppliance: recentApplianceOrders.data,
      },
      revenue: await this.bookingsService.getFixxerRevenueStats(),
    };
  }

  async getUsers(page: number, limit: number) {
    return this.usersService.findAll(page, limit);
  }

  async updateUserRole(id: string, role: string) {
    return this.usersService.updateRole(id, role);
  }

  /**
   * Parse and validate rows from CSV/XLSX upload.
   * Returns validated documents ready for bulkUpsert.
   */
  validateAndTransformRows(rows: any[]): {
    valid: any[];
    errors: { row: number; reason: string }[];
  } {
    const valid: any[] = [];
    const errors: { row: number; reason: string }[] = [];

    const COLUMN_MAP: Record<string, string> = {
      partnumber: 'partNumber',
      'part number': 'partNumber',
      'part no': 'partNumber',
      part_no: 'partNumber',
      sku: 'partNumber',
      'inventory id': 'partNumber',
      'part name': 'name',
      name: 'name',
      mrp: 'price',
      price: 'price',
      'customer price': 'price',
      cost: 'price',
      category: 'category',
      group: 'category',
      appliance: 'category',
      subcategory: 'subCategory',
      'sub category': 'subCategory',
      sub_category: 'subCategory',
      'sub-category': 'subCategory',
      type: 'subCategory',
      'appliance type': 'subCategory',
      'model type': 'subCategory',
      stock: 'stock',
      quantity: 'stock',
      qty: 'stock',
      manufacturer: 'manufacturer',
      brand: 'manufacturer',
      image: 'image',
      'image url': 'image',
      image_url: 'image',
      seller: 'seller',
      description: 'description',
      desc: 'description',
      'product description': 'description',
      details: 'description',
      warranty: 'warranty',
      'warranty period': 'warranty',
      guarantee: 'warranty',
      delivery: 'deliveryEta',
      'delivery eta': 'deliveryEta',
      delivery_eta: 'deliveryEta',
      'delivery time': 'deliveryEta',
      shipping: 'deliveryEta',
      highlights: 'highlights',
      'key points': 'highlights',
      features: 'highlights',
      'key features': 'highlights',
      'compatible models': 'compatibleModels',
      compatible_models: 'compatibleModels',
      compatibility: 'compatibleModels',
      'fits models': 'compatibleModels',
      'supports service': 'supportsServiceBooking',
      'service booking': 'supportsServiceBooking',
      hsn: 'hsnCode',
      'hsn code': 'hsnCode',
      hsncode: 'hsnCode',
      hsn_code: 'hsnCode',
      'gst rate': 'gstRatePercent',
      'gst %': 'gstRatePercent',
      gst: 'gstRatePercent',
      gst_rate: 'gstRatePercent',
      gstratepercent: 'gstRatePercent',
    };

    rows.forEach((rawRow, index) => {
      const transformed: any = {};

      // Map columns dynamically
      Object.keys(rawRow).forEach((key) => {
        const normalizedKey = key.toLowerCase().trim();
        const targetField = COLUMN_MAP[normalizedKey];
        if (
          targetField &&
          rawRow[key] !== undefined &&
          rawRow[key] !== null &&
          rawRow[key] !== ''
        ) {
          const val = rawRow[key];
          transformed[targetField] = typeof val === 'string' ? val.trim() : val;
        }
      });

      // Validate required fields
      if (!transformed.partNumber) {
        errors.push({
          row: index + 2,
          reason: 'Missing required field: partNumber/SKU',
        });
        return;
      }
      if (!transformed.name) {
        errors.push({ row: index + 2, reason: 'Missing required field: name' });
        return;
      }

      // Normalize
      const partNumber = String(transformed.partNumber).toUpperCase();
      const rawPrice = transformed.price || 0;
      const numericPrice = parseFloat(String(rawPrice).replace(/[₹,\s]/g, ''));
      const formattedPrice = isNaN(numericPrice)
        ? '₹0'
        : `₹${numericPrice.toLocaleString('en-IN')}`;

      // Parse pipe-separated lists for highlights and compatibleModels
      const parseList = (val: any): string[] => {
        if (!val) return [];
        return String(val)
          .split('|')
          .map((s) => s.trim())
          .filter(Boolean);
      };

      // Parse boolean for supportsServiceBooking
      const parseBool = (val: any): boolean => {
        if (!val) return false;
        const s = String(val).toLowerCase().trim();
        return ['true', 'yes', '1', 'y'].includes(s);
      };

      // Verified GST metadata: only carried through when the sheet provides
      // a usable rate/HSN — never invented, never defaulted.
      const parsedGstRate = parseFloat(
        String(transformed.gstRatePercent ?? '')
          .replace('%', '')
          .trim(),
      );
      const gstRatePercent =
        Number.isFinite(parsedGstRate) &&
        parsedGstRate >= 0 &&
        parsedGstRate <= 100
          ? parsedGstRate
          : undefined;
      const hsnCode = transformed.hsnCode
        ? String(transformed.hsnCode).trim().toUpperCase()
        : undefined;

      valid.push({
        slug: `part-${partNumber.toLowerCase()}`,
        partNumber,
        name: transformed.name,
        category: transformed.category || 'General',
        subCategory: transformed.subCategory || '',
        price: formattedPrice,
        stock: parseInt(transformed.stock) || 0,
        manufacturer: transformed.manufacturer || 'Generic',
        seller: transformed.seller || 'Fixxer OEM Hub',
        image:
          transformed.image ||
          'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop',
        description:
          transformed.description ||
          `${transformed.name} — Genuine spare part (${partNumber})`,
        warranty: transformed.warranty || '',
        deliveryEta: transformed.deliveryEta || '',
        highlights: parseList(transformed.highlights),
        compatibleModels: parseList(transformed.compatibleModels),
        supportsServiceBooking: parseBool(transformed.supportsServiceBooking),
        ...(gstRatePercent !== undefined ? { gstRatePercent } : {}),
        ...(hsnCode ? { hsnCode } : {}),
      });
    });

    return { valid, errors };
  }

  async processBulkUpload(rows: any[]) {
    const { valid, errors: validationErrors } =
      this.validateAndTransformRows(rows);

    if (valid.length === 0) {
      return {
        totalProcessed: rows.length,
        inserted: 0,
        updated: 0,
        failed: validationErrors.length,
        errors: validationErrors.slice(0, 100),
      };
    }

    const result = await this.sparePartsService.bulkUpsert(valid);
    return {
      ...result,
      failed: result.failed + validationErrors.length,
      errors: [...validationErrors, ...result.errors].slice(0, 100),
    };
  }
}
