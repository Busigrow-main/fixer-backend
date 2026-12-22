import { getConnectionToken, MongooseModule } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { Connection, Types } from 'mongoose';
import { shareFreight, StockService } from './stock.service';
import { StockModule } from './stock.module';

jest.setTimeout(60_000);

describe('stock and purchasing', () => {
  let mongo: MongoMemoryReplSet;
  let module: TestingModule;
  let stock: StockService;
  let db: Connection;
  const ravi = String(new Types.ObjectId());
  const meera = String(new Types.ObjectId());

  const part = async (fields: Record<string, unknown> = {}) => {
    const { insertedId } = await db.collection('spareparts').insertOne({
      name: 'Fan motor',
      sku: String(new Types.ObjectId()),
      price: 90000,
      stock: 0,
      reservedStock: 0,
      quarantinedStock: 0,
      isActive: true,
      ...fields,
    });
    return String(insertedId);
  };
  const read = (id: string) =>
    db.collection('spareparts').findOne({ _id: new Types.ObjectId(id) });
  const supplier = async () =>
    String(
      (await stock.createSupplier({ name: String(new Types.ObjectId()) }))._id,
    );

  beforeAll(async () => {
    mongo = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    module = await Test.createTestingModule({
      imports: [MongooseModule.forRoot(mongo.getUri()), StockModule],
    }).compile();
    await module.init();
    stock = module.get(StockService);
    db = module.get(getConnectionToken());
    await Promise.all(Object.values(db.models).map((model) => model.init()));
  });
  afterAll(async () => {
    await module.close();
    await mongo.stop();
  });

  it('freight shares always add up to the freight', () => {
    const shares = shareFreight(10000, [
      { quantity: 1, unitCostPaise: 100 },
      { quantity: 1, unitCostPaise: 100 },
      { quantity: 1, unitCostPaise: 100 },
    ]);
    expect(shares.reduce((a, b) => a + b, 0)).toBe(10000);
    expect(shareFreight(100, [{ quantity: 2, unitCostPaise: 0 }])).toEqual([
      100,
    ]);
  });

  it('buys a part: 400 + 20 freight lands at 420', async () => {
    const id = await part();
    const order = await stock.createOrder(
      {
        supplierId: await supplier(),
        lines: [{ sparePartId: id, quantity: 2, unitCost: 400 }],
      },
      ravi,
    );
    const goods = {
      key: 'd1',
      freight: 20,
      lines: [{ sparePartId: id, quantity: 1 }],
    };
    await expect(stock.receive(String(order._id), goods, ravi)).rejects.toThrow(
      'Approve the order',
    );
    await stock.approveOrder(String(order._id), meera);
    const [first, again] = [
      await stock.receive(String(order._id), goods, ravi),
      await stock.receive(String(order._id), goods, ravi),
    ];
    expect(first.status).toBe('PARTIALLY_RECEIVED');
    expect(again.receipts).toHaveLength(1);
    expect(await read(id)).toMatchObject({
      stock: 1,
      isInStock: true,
      averageCostPaise: 42000,
    });
    await expect(
      stock.receive(String(order._id), { ...goods, freight: 1 }, ravi),
    ).rejects.toThrow('another delivery');
    await expect(
      stock.receive(
        String(order._id),
        {
          key: 'd2',
          freight: 0,
          lines: [{ sparePartId: id, quantity: 2 }],
        },
        ravi,
      ),
    ).rejects.toThrow('only 1 more');
    // 1 at 420 and 1 at 400 average to 410.
    const done = await stock.receive(
      String(order._id),
      { key: 'd3', freight: 0, lines: [{ sparePartId: id, quantity: 1 }] },
      ravi,
    );
    expect(done.status).toBe('RECEIVED');
    expect((await read(id))!.averageCostPaise).toBe(41000);
  });

  it('a count changes stock only after someone else approves it', async () => {
    const id = await part({ stock: 5, reservedStock: 1 });
    await expect(
      stock.count({ sparePartId: id, counted: 4 }, ravi),
    ).rejects.toThrow('The system has 6');
    const count = await stock.count(
      { sparePartId: id, counted: 4, reason: 'two missing' },
      ravi,
    );
    await expect(
      stock.decideCount(String(count._id), true, ravi),
    ).rejects.toThrow('Someone other');
    expect((await read(id))!.stock).toBe(5);
    // One is sold between the count and the approval.
    await db
      .collection('spareparts')
      .updateOne({ _id: new Types.ObjectId(id) }, { $inc: { stock: -1 } });
    await stock.decideCount(String(count._id), true, meera);
    expect((await read(id))!.stock).toBe(2);
    await expect(
      stock.decideCount(String(count._id), true, meera),
    ).rejects.toThrow('already decided');
  });

  it('an opening count gives a part its first cost, without a profit', async () => {
    const id = await part({ stock: 2 });
    const dto = {
      sparePartId: id,
      counted: 3,
      reason: 'opening',
      unitCost: 90,
    };
    const count = await stock.count(dto, ravi);
    await stock.decideCount(String(count._id), true, meera);
    expect(await read(id)).toMatchObject({ stock: 3, averageCostPaise: 9000 });
    const [entry] = await stock.listEntries(id);
    expect(entry.valuePaise).toBeUndefined();
    await expect(stock.count(dto, ravi)).rejects.toThrow('already has');
  });

  it('returns a faulty part to the supplier and gets a replacement', async () => {
    const id = await part({ quarantinedStock: 1, averageCostPaise: 42000 });
    const move = {
      key: 'q1',
      sparePartId: id,
      quantity: 1,
      action: 'SUPPLIER_RETURN' as const,
      supplierId: await supplier(),
      expectedCredit: 420,
      reason: 'dead on arrival',
    };
    await stock.clearQuarantine(move, ravi);
    await stock.clearQuarantine(move, ravi);
    expect(await read(id)).toMatchObject({ quarantinedStock: 0, stock: 0 });
    const credits = (await stock.listCredits('OPEN')).filter(
      (row) => row.expectedPaise === 42000,
    );
    expect(credits).toHaveLength(1);
    await expect(
      stock.clearQuarantine({ ...move, key: 'q2' }, ravi),
    ).rejects.toThrow('Only 0');
    const id2 = String(credits[0]._id);
    await stock.settleCredit(id2, { outcome: 'REPLACED', note: 'new' }, meera);
    await expect(
      stock.settleCredit(id2, { outcome: 'REPLACED', note: 'new' }, meera),
    ).rejects.toThrow('already settled');
    expect((await read(id))!.stock).toBe(1);
  });

  it('two people taking the last unit at once: one gets it', async () => {
    const id = await part({ stock: 1, averageCostPaise: 5000 });
    const use = (key: string) =>
      stock.useConsumable(
        {
          key,
          sparePartId: id,
          quantity: 1,
          bookingId: String(new Types.ObjectId()),
          reason: 'gas',
        },
        ravi,
      );
    const results = await Promise.allSettled([use('c1'), use('c2')]);
    expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    expect((await read(id))!.stock).toBe(0);
    const [entry] = await stock.listEntries(id);
    expect(entry).toMatchObject({ stockChange: -1, valuePaise: 5000 });
  });

  it('a job expense counts only after someone else approves it', async () => {
    const dto = {
      key: 'e1',
      bookingId: String(new Types.ObjectId()),
      kind: 'REVISIT' as const,
      amount: 120,
      reason: 'second trip',
    };
    const row = await stock.addExpense(dto, ravi);
    expect(String((await stock.addExpense(dto, ravi))._id)).toBe(
      String(row._id),
    );
    await expect(
      stock.decideExpense(String(row._id), true, ravi),
    ).rejects.toThrow('Someone other');
    expect(
      (await stock.decideExpense(String(row._id), true, meera)).status,
    ).toBe('APPROVED');
  });
});
