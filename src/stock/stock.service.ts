import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ClientSession, Model, Types } from 'mongoose';
import {
  SparePart,
  SparePartDocument,
} from '../spare-parts/schemas/spare-part.schema';
import {
  PurchaseOrder,
  PurchaseOrderDocument,
} from './schemas/purchase-order.schema';
import { JobExpense, JobExpenseDocument } from './schemas/job-expense.schema';
import {
  StockCount,
  StockCountDocument,
  StockEntry,
  StockEntryDocument,
} from './schemas/stock-entry.schema';
import {
  Supplier,
  SupplierCredit,
  SupplierCreditDocument,
  SupplierDocument,
} from './schemas/supplier.schema';
import type {
  ClearQuarantineDto,
  ConsumableDto,
  CountDto,
  CreatePurchaseOrderDto,
  JobExpenseDto,
  ReceiveGoodsDto,
  SettleCreditDto,
  SupplierDto,
} from './stock.dto';

const LIST_LIMIT = 200;
const paise = (rupees: number) => Math.round(rupees * 100);

function objectId(id: string, name: string) {
  if (!Types.ObjectId.isValid(id))
    throw new NotFoundException(`${name} not found`);
  return new Types.ObjectId(id);
}

function isDuplicate(error: unknown) {
  return (error as { code?: number }).code === 11000;
}

/**
 * Split `total` paise over the lines by value (by quantity when they are all
 * free), so the shares always add up to exactly `total`.
 */
export function shareFreight(
  total: number,
  lines: { quantity: number; unitCostPaise: number }[],
): number[] {
  const byValue = lines.map((l) => l.quantity * l.unitCostPaise);
  const weights = byValue.some((v) => v > 0)
    ? byValue
    : lines.map((l) => l.quantity);
  const sum = weights.reduce((a, b) => a + b, 0);
  let given = 0;
  let seen = 0;
  return weights.map((weight) => {
    seen += weight;
    const upTo = Math.round((total * seen) / sum);
    const share = upTo - given;
    given = upTo;
    return share;
  });
}

type Move = {
  key: string;
  kind: StockEntry['kind'];
  sparePartId: Types.ObjectId;
  stockChange: number;
  quarantineChange?: number;
  /** Cost of units coming in; units going out use the average cost. */
  valuePaise?: number;
  bookingId?: Types.ObjectId;
  reason?: string;
  by: Types.ObjectId;
};

/** Suppliers, purchase orders, counts, quarantine and per-job costs. */
@Injectable()
export class StockService {
  constructor(
    @InjectModel(SparePart.name)
    private readonly parts: Model<SparePartDocument>,
    @InjectModel(Supplier.name)
    private readonly suppliers: Model<SupplierDocument>,
    @InjectModel(SupplierCredit.name)
    private readonly credits: Model<SupplierCreditDocument>,
    @InjectModel(PurchaseOrder.name)
    private readonly orders: Model<PurchaseOrderDocument>,
    @InjectModel(StockEntry.name)
    private readonly entries: Model<StockEntryDocument>,
    @InjectModel(StockCount.name)
    private readonly counts: Model<StockCountDocument>,
    @InjectModel(JobExpense.name)
    private readonly expenses: Model<JobExpenseDocument>,
  ) {}

  private async inTransaction<T>(fn: (session: ClientSession) => Promise<T>) {
    const session = await this.parts.db.startSession();
    try {
      return await session.withTransaction(() => fn(session));
    } finally {
      await session.endSession();
    }
  }

  /** Move stock and write its entry. Must run inside a transaction. */
  private async move(input: Move, session: ClientSession) {
    const part = await this.parts
      .findById(input.sparePartId)
      .select('+averageCostPaise')
      .session(session)
      .exec();
    if (!part) throw new NotFoundException('Spare part not found');
    const quarantineChange = input.quarantineChange ?? 0;
    const stock = Number(part.stock) || 0;
    if (stock + input.stockChange < 0)
      throw new ConflictException(`Only ${stock} unit(s) are free to use`);
    if ((part.quarantinedStock || 0) + quarantineChange < 0)
      throw new ConflictException(
        `Only ${part.quarantinedStock || 0} unit(s) are in quarantine`,
      );

    const units = Math.max(
      Math.abs(input.stockChange),
      Math.abs(quarantineChange),
    );
    const known = part.averageCostPaise;
    const valuePaise =
      input.valuePaise ??
      (known === undefined ? undefined : Math.round(known * units));

    let averageCostPaise = known;
    if (input.stockChange > 0 && input.valuePaise !== undefined) {
      const onHand = Math.max(0, stock) + (part.reservedStock || 0);
      // With no known cost, the units already here take the cost of this purchase.
      const before =
        known === undefined
          ? (input.valuePaise / input.stockChange) * onHand
          : known * onHand;
      averageCostPaise =
        (before + input.valuePaise) / (onHand + input.stockChange);
    }
    const left = stock + input.stockChange;
    // Only these fields: older parts miss fields a full save would insist on.
    // A sale in between makes this write conflict, and the transaction retries.
    await this.parts
      .updateOne(
        { _id: part._id },
        {
          $set: {
            stock: left,
            isInStock: left > 0,
            quarantinedStock: (part.quarantinedStock || 0) + quarantineChange,
            ...(averageCostPaise === undefined ? {} : { averageCostPaise }),
          },
        },
        { session },
      )
      .exec();
    const [entry] = await this.entries.create(
      [{ ...input, quarantineChange, valuePaise }],
      { session },
    );
    return entry;
  }

  /** Run a keyed move once; the same key again returns the first result. */
  private async once(
    input: Pick<Move, 'key' | 'kind' | 'sparePartId'>,
    run: (session: ClientSession) => Promise<StockEntryDocument>,
  ) {
    const saved = async () => {
      const entry = await this.entries.findOne({ key: input.key }).exec();
      if (
        entry &&
        (entry.kind !== input.kind ||
          !entry.sparePartId.equals(input.sparePartId))
      )
        throw new ConflictException('This key was used for another stock move');
      return entry;
    };
    const earlier = await saved();
    if (earlier) return earlier;
    try {
      return await this.inTransaction(run);
    } catch (error) {
      const winner = isDuplicate(error) ? await saved() : null;
      if (winner) return winner;
      throw error;
    }
  }

  // ---- Suppliers ----

  listSuppliers() {
    return this.suppliers.find().sort({ name: 1 }).lean().exec();
  }

  async createSupplier(dto: SupplierDto) {
    try {
      return await this.suppliers.create({ ...dto, name: dto.name.trim() });
    } catch (error) {
      if (isDuplicate(error))
        throw new ConflictException('A supplier with this name exists');
      throw error;
    }
  }

  // ---- Purchase orders ----

  listOrders(status?: string) {
    return this.orders
      .find(status ? { status: String(status) } : {})
      .populate('supplierId', 'name')
      .sort({ createdAt: -1 })
      .limit(LIST_LIMIT)
      .lean()
      .exec();
  }

  async createOrder(dto: CreatePurchaseOrderDto, userId: string) {
    const supplier = await this.suppliers
      .findOne({ _id: dto.supplierId, isActive: true })
      .lean()
      .exec();
    if (!supplier) throw new NotFoundException('Supplier not found');
    const ids = dto.lines.map((line) => line.sparePartId);
    if (new Set(ids).size !== ids.length)
      throw new BadRequestException('List each part once');
    const parts = await this.parts
      .find({ _id: { $in: ids } }, { name: 1 })
      .lean()
      .exec();
    const nameOf = new Map(parts.map((p) => [String(p._id), p.name]));
    const order = {
      supplierId: supplier._id,
      lines: dto.lines.map((line) => {
        const name = nameOf.get(line.sparePartId);
        if (!name) throw new NotFoundException('Spare part not found');
        return {
          sparePartId: new Types.ObjectId(line.sparePartId),
          name,
          quantity: line.quantity,
          unitCostPaise: paise(line.unitCost),
        };
      }),
      expectedAt: dto.expectedAt ? new Date(dto.expectedAt) : undefined,
      note: dto.note?.trim() || undefined,
      createdBy: new Types.ObjectId(userId),
    };
    // Two orders at once can pick the same number; the loser takes the next one.
    for (let attempt = 0; ; attempt += 1) {
      const last = await this.orders
        .findOne({}, { number: 1 })
        .sort({ number: -1 })
        .lean()
        .exec();
      const next = Number(last?.number.slice(3) ?? 0) + 1;
      try {
        return await this.orders.create({
          ...order,
          number: `PO-${String(next).padStart(6, '0')}`,
        });
      } catch (error) {
        if (!isDuplicate(error) || attempt >= 4) throw error;
      }
    }
  }

  private async stepOrder(
    id: string,
    from: PurchaseOrder['status'][],
    set: Partial<PurchaseOrder>,
  ) {
    const order = await this.orders
      .findOneAndUpdate(
        { _id: objectId(id, 'Purchase order'), status: { $in: from } },
        { $set: set },
        { returnDocument: 'after' },
      )
      .exec();
    if (!order)
      throw new ConflictException(
        `Only an order that is ${from.join(' or ').toLowerCase().replace(/_/g, ' ')} can do this`,
      );
    return order;
  }

  approveOrder(id: string, userId: string) {
    return this.stepOrder(id, ['DRAFT'], {
      status: 'ORDERED',
      approvedBy: new Types.ObjectId(userId),
      approvedAt: new Date(),
    });
  }

  cancelOrder(id: string) {
    return this.stepOrder(id, ['DRAFT', 'ORDERED'], { status: 'CANCELLED' });
  }

  /** Accept a short delivery: nothing more will come. */
  closeOrder(id: string) {
    return this.stepOrder(id, ['PARTIALLY_RECEIVED'], { status: 'CLOSED' });
  }

  /** Goods arrive: stock goes up and each part takes its share of the freight. */
  async receive(id: string, dto: ReceiveGoodsDto, userId: string) {
    const orderId = objectId(id, 'Purchase order');
    const by = new Types.ObjectId(userId);
    const freightPaise = paise(dto.freight);
    return this.inTransaction(async (session) => {
      const order = await this.orders.findById(orderId).session(session).exec();
      if (!order) throw new NotFoundException('Purchase order not found');
      const earlier = order.receipts.find((r) => r.key === dto.key);
      if (earlier) {
        const same =
          earlier.freightPaise === freightPaise &&
          earlier.lines.length === dto.lines.length &&
          dto.lines.every((line) =>
            earlier.lines.some(
              (l) =>
                String(l.sparePartId) === line.sparePartId &&
                l.quantity === line.quantity,
            ),
          );
        if (!same)
          throw new ConflictException('This key was used for another delivery');
        return order;
      }
      if (!['ORDERED', 'PARTIALLY_RECEIVED'].includes(order.status))
        throw new ConflictException('Approve the order before receiving goods');
      if (
        new Set(dto.lines.map((l) => l.sparePartId)).size !== dto.lines.length
      )
        throw new BadRequestException('List each part once');

      const rows = dto.lines.map((line) => {
        const ordered = order.lines.find(
          (l) => String(l.sparePartId) === line.sparePartId,
        );
        if (!ordered)
          throw new BadRequestException('A part is not on this order');
        const left = ordered.quantity - ordered.received;
        if (line.quantity > left)
          throw new BadRequestException(
            `${ordered.name}: only ${left} more unit(s) were ordered`,
          );
        ordered.received += line.quantity;
        return { ordered, quantity: line.quantity };
      });
      const freight = shareFreight(
        freightPaise,
        rows.map((r) => ({
          quantity: r.quantity,
          unitCostPaise: r.ordered.unitCostPaise,
        })),
      );
      const lines: PurchaseOrder['receipts'][number]['lines'] = [];
      for (const [i, row] of rows.entries()) {
        const landedPaise =
          row.quantity * row.ordered.unitCostPaise + freight[i];
        await this.move(
          {
            key: `${String(orderId)}:${dto.key}:${String(row.ordered.sparePartId)}`,
            kind: 'PURCHASE',
            sparePartId: row.ordered.sparePartId,
            stockChange: row.quantity,
            valuePaise: landedPaise,
            reason: order.number,
            by,
          },
          session,
        );
        lines.push({
          sparePartId: row.ordered.sparePartId,
          quantity: row.quantity,
          landedPaise,
        });
      }
      order.receipts.push({
        key: dto.key,
        at: new Date(),
        by,
        freightPaise,
        lines,
      });
      order.status = order.lines.every((l) => l.received >= l.quantity)
        ? 'RECEIVED'
        : 'PARTIALLY_RECEIVED';
      return order.save({ session });
    });
  }

  // ---- Stock counts ----

  listCounts() {
    return this.counts
      .find()
      .populate('sparePartId', 'name sku')
      .sort({ createdAt: -1 })
      .limit(LIST_LIMIT)
      .lean()
      .exec();
  }

  async count(dto: CountDto, userId: string) {
    const part = await this.parts
      .findById(dto.sparePartId)
      .select('+averageCostPaise')
      .lean()
      .exec();
    if (!part) throw new NotFoundException('Spare part not found');
    if (dto.unitCost && part.averageCostPaise !== undefined)
      throw new BadRequestException(
        'This part already has a purchase cost. Only a purchase can change it.',
      );
    const expected = (Number(part.stock) || 0) + (part.reservedStock || 0);
    const difference = dto.counted - expected;
    if (difference && !dto.reason?.trim())
      throw new BadRequestException(
        `The system has ${expected}. Give a reason for the difference.`,
      );
    return this.counts.create({
      sparePartId: part._id,
      expected,
      counted: dto.counted,
      difference,
      reason: dto.reason?.trim() || undefined,
      unitCostPaise: dto.unitCost ? paise(dto.unitCost) : undefined,
      status: difference || dto.unitCost ? 'PROPOSED' : 'MATCHED',
      countedBy: new Types.ObjectId(userId),
    });
  }

  /** The difference is applied, not the count, so sales since the count stay right. */
  async decideCount(id: string, approve: boolean, userId: string) {
    const by = new Types.ObjectId(userId);
    return this.inTransaction(async (session) => {
      const count = await this.counts
        .findById(objectId(id, 'Stock count'))
        .session(session)
        .exec();
      if (!count) throw new NotFoundException('Stock count not found');
      if (count.status !== 'PROPOSED')
        throw new ConflictException('This count is already decided');
      if (approve) {
        if (count.countedBy.equals(by))
          throw new ForbiddenException(
            'Someone other than the person who counted must approve it',
          );
        if (count.difference)
          await this.move(
            {
              key: `COUNT:${id}`,
              kind: 'COUNT',
              sparePartId: count.sparePartId,
              stockChange: count.difference,
              reason: count.reason,
              by,
            },
            session,
          );
        // After the move, so opening stock is never counted as profit.
        if (count.unitCostPaise)
          await this.parts
            .updateOne(
              { _id: count.sparePartId, averageCostPaise: { $exists: false } },
              { $set: { averageCostPaise: count.unitCostPaise } },
              { session },
            )
            .exec();
      }
      count.status = approve ? 'APPROVED' : 'REJECTED';
      count.decidedBy = by;
      count.decidedAt = new Date();
      return count.save({ session });
    });
  }

  // ---- Quarantine, supplier credits, consumables ----

  clearQuarantine(dto: ClearQuarantineDto, userId: string) {
    const sparePartId = new Types.ObjectId(dto.sparePartId);
    const input: Move = {
      key: `QUARANTINE:${dto.key}`,
      kind: dto.action,
      sparePartId,
      stockChange: dto.action === 'RESTOCK' ? dto.quantity : 0,
      quarantineChange: -dto.quantity,
      reason: dto.reason.trim(),
      by: new Types.ObjectId(userId),
    };
    return this.once(input, async (session) => {
      if (dto.action === 'SUPPLIER_RETURN') {
        const supplier = await this.suppliers
          .exists({ _id: dto.supplierId })
          .session(session);
        if (!supplier) throw new NotFoundException('Supplier not found');
        await this.credits.create(
          [
            {
              supplierId: supplier._id,
              sparePartId,
              quantity: dto.quantity,
              expectedPaise: paise(dto.expectedCredit ?? 0),
            },
          ],
          { session },
        );
      }
      return this.move(input, session);
    });
  }

  listCredits(status?: string) {
    return this.credits
      .find(status ? { status: String(status) } : {})
      .populate('supplierId', 'name')
      .populate('sparePartId', 'name sku')
      .sort({ createdAt: -1 })
      .limit(LIST_LIMIT)
      .lean()
      .exec();
  }

  /** The supplier pays, sends new units, or refuses. */
  async settleCredit(id: string, dto: SettleCreditDto, userId: string) {
    const by = new Types.ObjectId(userId);
    return this.inTransaction(async (session) => {
      const credit = await this.credits
        .findById(objectId(id, 'Supplier credit'))
        .session(session)
        .exec();
      if (!credit) throw new NotFoundException('Supplier credit not found');
      if (credit.status !== 'OPEN')
        throw new ConflictException('This supplier credit is already settled');
      if (dto.outcome === 'REPLACED')
        await this.move(
          {
            key: `REPLACEMENT:${id}`,
            kind: 'REPLACEMENT',
            sparePartId: credit.sparePartId,
            stockChange: credit.quantity,
            reason: dto.note.trim(),
            by,
          },
          session,
        );
      credit.status = dto.outcome;
      if (dto.outcome === 'CREDITED')
        credit.receivedPaise = paise(dto.received ?? 0);
      credit.note = dto.note.trim();
      credit.settledAt = new Date();
      credit.settledBy = by;
      return credit.save({ session });
    });
  }

  /** Gas, tape and similar used on a job without charging the customer. */
  useConsumable(dto: ConsumableDto, userId: string) {
    const input: Move = {
      key: `CONSUMABLE:${dto.key}`,
      kind: 'CONSUMABLE',
      sparePartId: new Types.ObjectId(dto.sparePartId),
      stockChange: -dto.quantity,
      bookingId: new Types.ObjectId(dto.bookingId),
      reason: dto.reason.trim(),
      by: new Types.ObjectId(userId),
    };
    return this.once(input, (session) => this.move(input, session));
  }

  listEntries(sparePartId?: string) {
    return this.entries
      .find(
        sparePartId ? { sparePartId: objectId(sparePartId, 'Spare part') } : {},
      )
      .populate('sparePartId', 'name sku')
      .sort({ createdAt: -1 })
      .limit(LIST_LIMIT)
      .lean()
      .exec();
  }

  /** Units and cost value of everything held. */
  async levels(search?: string) {
    const text = String(search ?? '')
      .trim()
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = text
      ? {
          $or: ['name', 'sku', 'partNumber'].map((field) => ({
            [field]: { $regex: text, $options: 'i' },
          })),
        }
      : {};
    const [data, totals] = await Promise.all([
      this.parts
        .find(match)
        .select(
          'name sku stock reservedStock quarantinedStock price +averageCostPaise',
        )
        .sort({ quarantinedStock: -1, name: 1 })
        .limit(LIST_LIMIT)
        .lean()
        .exec(),
      this.parts.aggregate<{
        units: number;
        valuePaise: number;
        withoutCost: number;
      }>([
        {
          $set: {
            held: {
              $add: [
                { $ifNull: ['$stock', 0] },
                { $ifNull: ['$reservedStock', 0] },
              ],
            },
          },
        },
        { $match: { held: { $gt: 0 } } },
        {
          $group: {
            _id: null,
            units: { $sum: '$held' },
            valuePaise: {
              $sum: {
                $multiply: ['$held', { $ifNull: ['$averageCostPaise', 0] }],
              },
            },
            withoutCost: {
              $sum: {
                $cond: [
                  { $eq: [{ $type: '$averageCostPaise' }, 'missing'] },
                  '$held',
                  0,
                ],
              },
            },
          },
        },
      ]),
    ]);
    const total = totals[0] ?? { units: 0, valuePaise: 0, withoutCost: 0 };
    return {
      data,
      units: total.units,
      valuePaise: Math.round(total.valuePaise),
      unitsWithoutCost: total.withoutCost,
    };
  }

  // ---- Job expenses ----

  listExpenses(filter: { bookingId?: string; status?: string }) {
    return this.expenses
      .find({
        ...(filter.bookingId
          ? { bookingId: objectId(filter.bookingId, 'Booking') }
          : {}),
        ...(filter.status ? { status: String(filter.status) } : {}),
      })
      .sort({ createdAt: -1 })
      .limit(LIST_LIMIT)
      .lean()
      .exec();
  }

  async addExpense(dto: JobExpenseDto, userId: string) {
    const row = {
      key: dto.key,
      bookingId: new Types.ObjectId(dto.bookingId),
      kind: dto.kind,
      amountPaise: paise(dto.amount),
      reason: dto.reason.trim(),
      createdBy: new Types.ObjectId(userId),
    };
    try {
      return await this.expenses.create(row);
    } catch (error) {
      if (!isDuplicate(error)) throw error;
      const first = await this.expenses.findOne({ key: dto.key }).exec();
      if (
        !first?.bookingId.equals(row.bookingId) ||
        first.amountPaise !== row.amountPaise
      )
        throw new ConflictException('This key was used for another expense');
      return first;
    }
  }

  async decideExpense(id: string, approve: boolean, userId: string) {
    const expenseId = objectId(id, 'Expense');
    const by = new Types.ObjectId(userId);
    const updated = await this.expenses
      .findOneAndUpdate(
        {
          _id: expenseId,
          status: 'PROPOSED',
          ...(approve ? { createdBy: { $ne: by } } : {}),
        },
        {
          $set: {
            status: approve ? 'APPROVED' : 'REJECTED',
            decidedBy: by,
            decidedAt: new Date(),
          },
        },
        { returnDocument: 'after' },
      )
      .exec();
    if (updated) return updated;
    const row = await this.expenses.findById(expenseId).lean().exec();
    if (!row) throw new NotFoundException('Expense not found');
    if (row.status !== 'PROPOSED')
      throw new ConflictException('This expense is already decided');
    throw new ForbiddenException(
      'Someone other than the person who added the expense must approve it',
    );
  }
}
