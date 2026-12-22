import { getConnectionToken, MongooseModule } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { Connection, Types } from 'mongoose';
import { computeTechnicianSettlement } from '../technician-platform/settlement';
import { SettlementsModule } from '../technician-platform/settlements/settlements.module';
import { SettlementsService } from '../technician-platform/settlements/settlements.service';
import { PayModule } from './pay.module';
import { PayTermsService } from './pay-terms.service';
import { PayService } from './pay.service';

jest.setTimeout(60_000);

const oid = () => new Types.ObjectId();
const DAY = 86_400_000;

describe('PayService', () => {
  let mongo: MongoMemoryReplSet;
  let app: TestingModule;
  let db: Connection;
  let pay: PayService;
  let settlements: SettlementsService;
  const [writer, approver] = [String(oid()), String(oid())];
  let tech: Types.ObjectId;

  const earning = async (amount: number, earnedAt = new Date()) => {
    const _id = oid();
    await db.collection('earnings').insertOne({
      _id,
      technicianId: tech,
      amount,
      type: 'LABOUR',
      earnedAt,
    });
    return _id;
  };
  const card = (extra: object = {}) =>
    pay.createCard(
      {
        appliesTo: 'PARTNER',
        labourPercent: 80,
        partsPercent: 5,
        effectiveFrom: new Date(Date.now() + DAY).toISOString(),
        ...extra,
      },
      writer,
    );

  beforeAll(async () => {
    mongo = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    app = await Test.createTestingModule({
      imports: [
        MongooseModule.forRoot(mongo.getUri()),
        PayModule,
        SettlementsModule,
      ],
    }).compile();
    db = app.get(getConnectionToken());
    await Promise.all(Object.values(db.models).map((m) => m.init()));
    pay = app.get(PayService);
    settlements = app.get(SettlementsService);
  });
  beforeEach(async () => {
    await Promise.all(Object.values(db.models).map((m) => m.deleteMany({})));
    tech = oid();
    await db.collection('technicians').insertOne({
      _id: tech,
      name: 'Imran',
      employmentType: 'PARTNER',
      isActive: true,
    });
  });
  afterAll(async () => {
    await app.close();
    await mongo.stop();
  });

  describe('rate cards', () => {
    it('keeps the current rule until a card is approved and has started', async () => {
      const draft = await card();
      const later = new Date(Date.now() + 2 * DAY);
      expect((await pay.ratesFor(tech, later)).ref.kind).toBe('LEGACY_V1');
      await pay.decideCard(String(draft._id), true, approver);
      expect((await pay.ratesFor(tech)).ref.kind).toBe('LEGACY_V1');
      expect(await pay.ratesFor(tech, later)).toMatchObject({
        rates: { labour: 0.8, parts: 0.05 },
        ref: { kind: 'RATE_CARD', version: 1 },
      });
    });

    it('anti case: the writer cannot approve, and a past start is refused', async () => {
      const draft = await card();
      await expect(
        pay.decideCard(String(draft._id), true, writer),
      ).rejects.toThrow('Someone other than');
      const old = await card({
        effectiveFrom: new Date(Date.now() - DAY).toISOString(),
      });
      await expect(
        pay.decideCard(String(old._id), true, approver),
      ).rejects.toThrow('start date has passed');
    });

    it('anti case: a staff card never changes a partner', async () => {
      const draft = await card({ appliesTo: 'FIXXER_STAFF' });
      await pay.decideCard(String(draft._id), true, approver);
      const at = new Date(Date.now() + 2 * DAY);
      expect((await pay.ratesFor(tech, at)).ref.kind).toBe('LEGACY_V1');
    });

    it('splits the whole bill with no rupee lost', () => {
      const split = computeTechnicianSettlement({
        serviceTotal: 1180,
        parts: [{ cost: 1000, quantity: 1 }],
        rates: { labour: 0.8, parts: 0.05 },
      });
      expect(split.labour).toBe(800);
      expect(split.inventoryCommission).toBe(50);
      expect(split.technicianNet + split.fixxerNet + split.labourGst).toBe(
        split.customerTotal,
      );
    });
  });

  describe('pay requests', () => {
    it('approval adds one new line and leaves the disputed line as it was', async () => {
      const line = await earning(480);
      const dispute = await pay.dispute(
        String(tech),
        String(line),
        'Short ₹50',
      );
      const id = String(dispute._id);
      await expect(
        pay.decideRequest(id, true, undefined, approver),
      ).rejects.toThrow('Set the amount first');
      await pay.proposeAmount(id, 50, writer);
      await expect(
        pay.decideRequest(id, true, undefined, writer),
      ).rejects.toThrow('Someone other than');
      const both = await Promise.allSettled([
        pay.decideRequest(id, true, undefined, approver),
        pay.decideRequest(id, true, undefined, approver),
      ]);
      expect(both.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
      const rows = await db.collection('earnings').find().toArray();
      expect(rows.map((r) => r.amount as number).sort()).toEqual([480, 50]);
      expect(rows.find((r) => r.amount === 50)?.correctsId).toEqual(line);
    });

    it('anti case: nobody disputes another technician line, and a retry is one request', async () => {
      const line = await earning(480);
      await expect(
        pay.dispute(String(oid()), String(line), 'Mine'),
      ).rejects.toThrow('Earning not found');
      const first = await pay.dispute(String(tech), String(line), 'Short');
      const again = await pay.dispute(String(tech), String(line), 'Short');
      expect(again._id).toEqual(first._id);
    });

    it('holds a disputed line out of the settlement, then pays it in the next one', async () => {
      const old = new Date(Date.now() - 2 * DAY);
      const good = await earning(300, old);
      const bad = await earning(480, old);
      const dispute = await pay.dispute(String(tech), String(bad), 'Short');
      const claimed = async () =>
        (await db.collection('settlementitems').find().toArray()).map((r) =>
          String(r.earningId),
        );
      await settlements.prepareAll(new Date(Date.now() - DAY));
      expect(await claimed()).toEqual([String(good)]);
      // Still disputed and nothing new earned: no empty batch.
      expect(
        (await settlements.prepareAll(new Date())).candidateTechnicians,
      ).toBe(0);
      await pay.decideRequest(String(dispute._id), false, 'Correct', approver);
      await settlements.prepareAll(new Date());
      expect((await claimed()).sort()).toEqual(
        [String(good), String(bad)].sort(),
      );
    });
  });

  it('statement shows lines, held disputes and what is still unpaid', async () => {
    const line = await earning(480);
    await earning(100, new Date(Date.now() - 40 * DAY));
    await pay.dispute(String(tech), String(line), 'Short');
    const today = new Date(Date.now() + 330 * 60_000)
      .toISOString()
      .slice(0, 10);
    const result = await pay.statement(String(tech), today, today);
    expect(result).toMatchObject({ total: 480, notYetPaid: 580 });
    expect(result.lines[0]).toMatchObject({ disputed: true, paid: false });
    await expect(
      pay.statement(String(tech), '2026-02-30', today),
    ).rejects.toThrow('real days');
  });

  describe('pay types', () => {
    const terms = (extra: object) =>
      db.collection('pay_terms').insertOne({
        technicianId: tech,
        status: 'ACTIVE',
        decidedAt: new Date(0),
        ...extra,
      });
    const requests = () => pay.listRequests({ technicianId: String(tech) });

    it('monthly staff earn nothing per job, but keep money for their own parts', async () => {
      await terms({
        mode: 'MONTHLY',
        monthlyAmount: 18000,
        effectiveFrom: '2026-01-01',
      });
      const { rates, ref } = await pay.ratesFor(tech);
      expect(ref.kind).toBe('PAY_TERMS');
      expect(
        computeTechnicianSettlement({
          rates,
          serviceTotal: 1180,
          parts: [
            { cost: 500, quantity: 1 },
            { cost: 300, quantity: 1, isThirdParty: true },
          ],
        }),
      ).toMatchObject({
        labour: 0,
        inventoryCommission: 0,
        technicianNet: 200,
        fixxerNet: 1600,
      });
    });

    it('monthly plus per job keeps the job rates', async () => {
      await terms({
        mode: 'MONTHLY_PLUS_JOB',
        monthlyAmount: 9000,
        effectiveFrom: '2026-01-01',
      });
      expect((await pay.ratesFor(tech)).ref.kind).toBe('LEGACY_V1');
    });

    it('pays part of a month, once, after a second person approves', async () => {
      const payTerms = app.get(PayTermsService);
      // 1-10 June per job, then 20 of 30 days at 18000 = 12000.
      await terms({
        mode: 'MONTHLY',
        monthlyAmount: 18000,
        effectiveFrom: '2026-06-11',
      });
      const [first, second] = await Promise.all([
        payTerms.proposeMonth('2026-06', writer),
        payTerms.proposeMonth('2026-06', writer),
      ]);
      expect([...first.proposed, ...second.proposed]).toEqual([
        { technicianId: String(tech), amount: 12000 },
      ]);
      const [row] = await requests();
      const id = String(row._id);
      await expect(
        pay.decideRequest(id, true, undefined, writer),
      ).rejects.toThrow('Someone other');
      await pay.decideRequest(id, true, undefined, approver);
      expect(
        await db.collection('earnings').find({ technicianId: tech }).toArray(),
      ).toMatchObject([{ type: 'SALARY', amount: 12000, forMonth: '2026-06' }]);
      expect(
        (await payTerms.proposeMonth('2026-06', writer)).skipped[0].reason,
      ).toBe('Already proposed');
    });

    it('hourly pay waits until every day is approved', async () => {
      const payTerms = app.get(PayTermsService);
      await terms({
        mode: 'HOURLY',
        hourlyRate: 90,
        effectiveFrom: '2026-01-01',
      });
      const sheet = (localDate: string, status: string) => ({
        technicianId: tech,
        localDate,
        status,
        minutesWorked: 450,
        corrections: [{ deltaMinutes: 30 }],
      });
      await db
        .model('Timesheet')
        .collection.insertMany([
          sheet('2026-06-01', 'APPROVED'),
          sheet('2026-06-02', 'DRAFT'),
        ]);
      const blocked = await payTerms.proposeMonth('2026-06', writer);
      expect(blocked.skipped[0].reason).toContain('1 day(s)');
      await db
        .model('Timesheet')
        .collection.updateMany({}, { $set: { status: 'APPROVED' } });
      const run = await payTerms.proposeMonth('2026-06', writer);
      expect(run.proposed[0].amount).toBe(1440);
    });

    it('anti case: no unfinished month, own approval or back-dating', async () => {
      const payTerms = app.get(PayTermsService);
      await expect(payTerms.proposeMonth('2999-01', writer)).rejects.toThrow(
        'not over',
      );
      const add = (effectiveFrom: string) =>
        payTerms.create(
          {
            technicianId: String(tech),
            mode: 'MONTHLY',
            monthlyAmount: 1,
            effectiveFrom,
          },
          writer,
        );
      const later = String((await add('2999-01-01'))._id);
      await expect(payTerms.decide(later, true, writer)).rejects.toThrow(
        'Someone other',
      );
      expect((await payTerms.decide(later, true, approver)).status).toBe(
        'ACTIVE',
      );
      const old = String((await add('2026-01-01'))._id);
      await expect(payTerms.decide(old, true, approver)).rejects.toThrow(
        'has passed',
      );
    });
  });
});
