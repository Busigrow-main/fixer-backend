process.env.JWT_SECRET ||= 'test-jwt-secret-must-be-32-chars!!';
import { getConnectionToken, MongooseModule } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { Connection, Types } from 'mongoose';
import { BranchReportService, percentile } from './branch-report.service';
import { ErpModule } from './erp.module';

jest.setTimeout(60_000);

const oid = () => new Types.ObjectId();
const at = (time: string) => new Date(`2026-06-15T${time}:00.000+05:30`);

describe('branch report', () => {
  let mongo: MongoMemoryReplSet;
  let app: TestingModule;
  let db: Connection;
  let reports: BranchReportService;
  const patna = oid();
  const gaya = oid();
  const imran = oid();
  const put = (name: string, ...rows: object[]) =>
    db.collection(name).insertMany(rows);

  beforeAll(async () => {
    mongo = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    app = await Test.createTestingModule({
      imports: [MongooseModule.forRoot(mongo.getUri()), ErpModule],
    }).compile();
    reports = app.get(BranchReportService);
    db = app.get(getConnectionToken());
    await Promise.all(Object.values(db.models).map((m) => m.init()));

    const [job, visit, other] = [oid(), oid(), oid()];
    const booking = { technicianId: imran, paidAt: at('18:00') };
    await put(
      'bookings',
      {
        ...booking,
        _id: job,
        branchId: patna,
        invoiceData: { totalAmount: 1500, taxAmount: 0 },
      },
      {
        ...booking,
        _id: other,
        branchId: gaya,
        arrivedAt: at('10:00'),
        jobClosedAt: at('12:00'),
        // 1180 with GST is 1000 of revenue.
        invoiceData: { totalAmount: 1180, taxAmount: 180 },
      },
      // Came back about the Gaya job.
      { _id: oid(), branchId: gaya, parentId: other, createdAt: at('19:00') },
      // Not paid: counts nowhere.
      { _id: oid(), branchId: patna, invoiceData: { totalAmount: 900 } },
    );
    await put('visits', {
      _id: visit,
      bookingId: job,
      status: 'COMPLETED',
      timeIn: at('11:00'),
      timeOut: at('12:30'),
    });
    await put(
      'sparepartusages',
      {
        visitId: visit,
        isThirdParty: false,
        quantity: 1,
        unitCostPaise: 42000,
      },
      { visitId: visit, isThirdParty: true, quantity: 1 },
    );
    await put(
      'earnings',
      { technicianId: imran, bookingId: job, amount: 480, type: 'LABOUR' },
      { technicianId: imran, bookingId: other, amount: 400, type: 'LABOUR' },
      {
        technicianId: oid(),
        amount: 3000,
        type: 'SALARY',
        forMonth: '2026-06',
        earnedAt: new Date('2026-07-02'),
      },
    );
    await put('receipts', {
      bookingId: job,
      kind: 'REFUND',
      amount: 15000,
      idempotencyKey: 'r',
    });
    await put(
      'job_expenses',
      { key: '1', bookingId: job, amountPaise: 12000, status: 'APPROVED' },
      { key: '2', bookingId: job, amountPaise: 99900, status: 'PROPOSED' },
    );
    await put('stock_entries', {
      key: 's',
      kind: 'SCRAP',
      stockChange: 0,
      valuePaise: 5000,
      createdAt: at('09:00'),
    });
  });
  afterAll(async () => {
    await app.close();
    await mongo.stop();
  });

  it('matches the pilot: 1350 - 420 part - 480 pay - 120 revisit = 330', async () => {
    const { totals, outcomes } = await reports.report(
      '2026-06-01',
      '2026-06-30',
      [patna],
    );
    expect(totals).toMatchObject({
      jobs: 1,
      revenuePaise: 150000,
      refundPaise: 15000,
      partsPaise: 42000,
      technicianPaise: 48000,
      expensePaise: 12000,
      contributionPaise: 33000,
      profitPaise: 33000,
      partsWithoutCost: 0,
      // A branch never sees company-wide money.
      otherPayPaise: null,
      stockLossPaise: null,
    });
    expect(outcomes).toMatchObject({
      firstTimeFixShare: 1,
      correctiveJobs: 0,
      // 480 in 1.5 hours.
      technicianPerHourMedianPaise: 32000,
    });
  });

  it('the company total takes off salaries and stock losses', async () => {
    const { totals, outcomes } = await reports.report(
      '2026-06-01',
      '2026-06-30',
    );
    expect(totals).toMatchObject({
      jobs: 2,
      contributionPaise: 33000 + 60000,
      otherPayPaise: 300000,
      stockLossPaise: 5000,
      profitPaise: 93000 - 300000 - 5000,
    });
    expect(outcomes.firstTimeFixShare).toBe(0.5);
    expect(outcomes.correctiveJobs).toBe(1);
    // Half the month carries half the salary.
    const half = await reports.report('2026-06-16', '2026-06-30');
    expect(half.totals).toMatchObject({ jobs: 0, otherPayPaise: 150000 });
  });

  it('percentiles interpolate', () => {
    expect(percentile([40, 10, 20, 30], 0.5)).toBe(25);
    expect(percentile([40, 10, 20, 30], 0.25)).toBe(17.5);
    expect(percentile([], 0.5)).toBeNull();
  });

  it('a day is signed once, and open items need a reason', async () => {
    const user = String(oid());
    await db.model('CasePromise').create({
      bookingId: oid(),
      branchId: patna,
      type: 'CALLBACK',
      ownerId: oid(),
      status: 'PENDING',
    });
    await expect(
      reports.sign('2026-06-15', undefined, user, [patna]),
    ).rejects.toThrow('still open');
    const signed = await reports.sign('2026-06-15', 'call due tomorrow', user, [
      patna,
    ]);
    expect(signed).toMatchObject({ openItems: 1, note: 'call due tomorrow' });
    await expect(
      reports.sign('2026-06-15', 'again', user, [patna]),
    ).rejects.toThrow('already signed');
    expect(await reports.signoff('2026-06-15', [gaya])).toBeNull();
    await expect(
      reports.sign('2999-01-01', 'x', user, [patna]),
    ).rejects.toThrow('not happened');
  });
});
