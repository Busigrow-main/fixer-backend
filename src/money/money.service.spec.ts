import { MongoMemoryReplSet } from 'mongodb-memory-server';
import mongoose, { Types } from 'mongoose';
import { BookingSchema } from '../bookings/schemas/booking.schema';
import { TechnicianSchema } from '../technicians/schemas/technician.schema';
import { MoneyService } from './money.service';
import { BankLineSchema } from './schemas/bank-line.schema';
import { CashHandoverSchema } from './schemas/cash-handover.schema';
import { PayoutAttemptSchema } from './schemas/payout-attempt.schema';
import { ReceiptSchema } from './schemas/receipt.schema';

jest.setTimeout(60_000);

describe('MoneyService', () => {
  let mongod: MongoMemoryReplSet;
  let conn: mongoose.Connection;
  let money: MoneyService;
  let Receipt: mongoose.Model<any>;
  let Booking: mongoose.Model<any>;
  const admin = String(new Types.ObjectId());
  const tech = new Types.ObjectId();

  beforeAll(async () => {
    mongod = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    conn = await mongoose.createConnection(mongod.getUri()).asPromise();
    Receipt = conn.model('Receipt', ReceiptSchema);
    Booking = conn.model('Booking', BookingSchema);
    conn.model('Technician', TechnicianSchema);
    money = new MoneyService(
      Receipt,
      conn.model('CashHandover', CashHandoverSchema) as any,
      conn.model('BankLine', BankLineSchema) as any,
      conn.model('PayoutAttempt', PayoutAttemptSchema) as any,
      Booking,
    );
    await Promise.all(Object.values(conn.models).map((m) => m.init()));
    await conn
      .model('Technician')
      .collection.insertOne({ _id: tech, name: 'Asha', phone: '9' });
  });
  beforeEach(async () => {
    await Promise.all(
      ['Receipt', 'Booking', 'CashHandover', 'BankLine'].map((name) =>
        conn.model(name).deleteMany({}),
      ),
    );
  });
  afterAll(async () => {
    await conn.close();
    await mongod.stop();
  });

  /** A booking of `tech`, paid as given (rupees). */
  const paid = async (payments: [any, number][]) => {
    const { insertedId } = await Booking.collection.insertOne({
      technicianId: tech,
    });
    const session = await conn.startSession();
    await session.withTransaction(() =>
      money.recordCollections(
        {
          bookingId: String(insertedId),
          payments: payments.map(([method, amount]) => ({
            method,
            amountPaise: amount * 100,
          })),
          recordedBy: admin,
          recordedByRole: 'ADMIN',
          recordedAt: new Date(),
        },
        session,
      ),
    );
    await session.endSession();
    return String(insertedId);
  };
  const refund = (id: string, rupees: number, key: string) =>
    money.refund(
      id,
      {
        amountPaise: rupees * 100,
        method: 'UPI',
        reason: 'Goodwill',
        idempotencyKey: key,
      },
      admin,
    );

  it('refunds once per key and never more than was collected', async () => {
    const id = await paid([['UPI', 1500]]);
    await refund(id, 150, 'k1');
    await refund(id, 150, 'k1');
    expect(await Receipt.countDocuments({ kind: 'REFUND' })).toBe(1);
    await expect(refund(id, 151, 'k1')).rejects.toThrow(/different amount/);
    await expect(refund(id, 1351, 'k2')).rejects.toThrow(/₹1350/);
    // Two at the same moment: together they are too much, so one must lose.
    const both = await Promise.allSettled([
      refund(id, 1000, 'k3'),
      refund(id, 1000, 'k4'),
    ]);
    expect(both.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    await expect(refund(String(new Types.ObjectId()), 1, 'x')).rejects.toThrow(
      /nothing to refund/,
    );
  });

  it('hands over all held cash once, and a shortage needs a note', async () => {
    await paid([
      ['CASH', 500],
      ['UPI', 1000],
    ]);
    await paid([['CASH', 200]]);
    expect(await money.cashInHand()).toMatchObject([
      { technicianName: 'Asha', total: 70000 },
    ]);
    const both = await Promise.allSettled([
      money.openHandover(String(tech)),
      money.openHandover(String(tech)),
    ]);
    const opened = both.filter((r) => r.status === 'fulfilled');
    expect(opened).toHaveLength(1);
    const handover = (opened[0] as PromiseFulfilledResult<any>).value;
    expect(handover.expected).toBe(70000);
    const id = String(handover._id);

    await expect(money.acceptHandover(id, 'x', admin)).rejects.toThrow(/OPEN/);
    const counted = await money.countHandover(id, 65000, admin);
    expect(counted).toMatchObject({ shortage: 5000, status: 'COUNTED' });
    await expect(money.acceptHandover(id, undefined, admin)).rejects.toThrow(
      /short by ₹50/,
    );
    await money.acceptHandover(id, 'Will be cut from pay', admin);
    await expect(money.countHandover(id, 70000, admin)).rejects.toThrow(
      /ACCEPTED/,
    );
    const day = 24 * 60 * 60 * 1000;
    const close = await money.closeSummary(
      {},
      new Date(Date.now() - day),
      new Date(Date.now() + day),
    );
    expect(close.cashInHand).toEqual([]);
    expect(close.cashHandovers).toHaveLength(1); // the shortage stays visible
  });

  it('imports a statement once but keeps two equal real lines', async () => {
    const csv =
      'Date,Narration,Ref,Credit,Debit\n' +
      '01/12/2026,UPI,A1,"1,000.50",\n' +
      '01/12/2026,UPI,A1,"1,000.50",\n' +
      '02/12/2026,NEFT,B1,,480\n';
    expect(await money.importBankLines('HDFC', csv)).toMatchObject({
      added: 3,
    });
    expect(await money.importBankLines('HDFC', csv)).toMatchObject({
      added: 0,
      alreadyImported: 3,
    });
    const { lines } = await money.bankBoard();
    expect(lines.map((l) => l.amount).sort((a, b) => a - b)).toEqual([
      -48000, 100050, 100050,
    ]);
    for (const [bad, why] of [
      ['date,amount\n31/02/2026,5\n', /Row 2: date/],
      ['date,amount\n01/12/2026,abc\n', /Row 2: "abc"/],
      ['foo,bar\n1,2\n', /name the columns/],
    ] as const) {
      await expect(money.importBankLines('HDFC', bad)).rejects.toThrow(why);
    }
  });

  it('matches a line only to money that fits, and undo frees it again', async () => {
    await paid([['UPI', 1000]]);
    await paid([['UPI', 600]]);
    await paid([['CASH', 1000]]);
    await money.importBankLines('HDFC', 'date,amount\n2026-12-01,1500\n');
    const [line] = (await money.bankBoard()).lines;
    const byAmount = (amount: number, method = 'UPI') =>
      Receipt.findOne({ amount, method }).then((r: any) => String(r._id));
    const match = async (receiptId: string) =>
      money.matchBankLine(String(line._id), 'RECEIPT', receiptId, admin);

    await expect(match(await byAmount(100000, 'CASH'))).rejects.toThrow(/cash/);
    expect(await match(await byAmount(100000))).toMatchObject({
      status: 'PARTIAL',
    });
    // 1000 + 600 is more than the line; the receipt must stay free.
    await expect(match(await byAmount(60000))).rejects.toThrow(/does not fit/);
    expect(
      (await Receipt.findOne({ amount: 60000 })).bankLineId,
    ).toBeUndefined();
    await money.unmatchBankLine(String(line._id));
    expect(await Receipt.countDocuments({ clearing: 'CLEARED' })).toBe(0);
    await money.ignoreBankLine(String(line._id), 'Loan');
    await expect(match(await byAmount(100000))).rejects.toThrow(/IGNORED/);
  });
});
