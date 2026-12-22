import {
  PayRequest,
  PayRequestSchema,
} from '../../pay/schemas/pay-request.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { Model, Types } from 'mongoose';
import { getModelToken } from '@nestjs/mongoose';

import {
  Earning,
  EarningDocument,
  EarningSchema,
} from '../schemas/earning.schema';
import {
  Settlement,
  SettlementDocument,
  SettlementSchema,
  SettlementPaymentStatus,
  SettlementReconciliationStatus,
  SettlementStatus,
} from './schemas/settlement.schema';
import {
  SettlementItem,
  SettlementItemDocument,
  SettlementItemSchema,
  SettlementItemClaimStatus,
} from './schemas/settlement-item.schema';
import { BankLine, BankLineSchema } from '../../money/schemas/bank-line.schema';
import {
  CashHandover,
  CashHandoverSchema,
} from '../../money/schemas/cash-handover.schema';
import {
  PayoutAttempt,
  PayoutAttemptSchema,
} from '../../money/schemas/payout-attempt.schema';
import { Receipt, ReceiptSchema } from '../../money/schemas/receipt.schema';
import { Booking, BookingSchema } from '../../bookings/schemas/booking.schema';
import { MoneyService } from '../../money/money.service';
import {
  Technician,
  TechnicianSchema,
} from '../../technicians/schemas/technician.schema';
import { SettlementsService } from './settlements.service';
import { SettlementsController } from './settlements.controller';
import { ROLES_KEY } from '../../auth/decorators/roles.decorator';
import { RecordSettlementPaymentDto } from './settlements.dto';

jest.setTimeout(120_000);

describe('SettlementsService', () => {
  let mongod: MongoMemoryReplSet;
  let moduleRef: TestingModule;
  let service: SettlementsService;
  let earningModel: Model<EarningDocument>;
  let settlementModel: Model<SettlementDocument>;
  let settlementItemModel: Model<SettlementItemDocument>;

  beforeAll(async () => {
    mongod = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    moduleRef = await Test.createTestingModule({
      imports: [
        MongooseModule.forRoot(mongod.getUri()),
        MongooseModule.forFeature([
          { name: Earning.name, schema: EarningSchema },
          { name: PayRequest.name, schema: PayRequestSchema },
          { name: Settlement.name, schema: SettlementSchema },
          { name: SettlementItem.name, schema: SettlementItemSchema },
          { name: Receipt.name, schema: ReceiptSchema },
          { name: Booking.name, schema: BookingSchema },
          { name: Technician.name, schema: TechnicianSchema },
          { name: CashHandover.name, schema: CashHandoverSchema },
          { name: BankLine.name, schema: BankLineSchema },
          { name: PayoutAttempt.name, schema: PayoutAttemptSchema },
        ]),
      ],
      providers: [SettlementsService, MoneyService],
    }).compile();
    service = moduleRef.get(SettlementsService);
    earningModel = moduleRef.get(getModelToken(Earning.name));
    settlementModel = moduleRef.get(getModelToken(Settlement.name));
    settlementItemModel = moduleRef.get(getModelToken(SettlementItem.name));
    // Concurrency tests rely on the unique indexes; wait for them to exist.
    await Promise.all([settlementModel.init(), settlementItemModel.init()]);
  });

  afterEach(async () => {
    await Promise.all([
      earningModel.deleteMany({}),
      settlementModel.deleteMany({}),
      settlementItemModel.deleteMany({}),
    ]);
  });

  afterAll(async () => {
    await moduleRef.close();
    await mongod.stop();
  });

  it('is idempotent across duplicate preparation runs and sums item snapshots once', async () => {
    const technicianId = new Types.ObjectId();
    await earningModel.create([
      {
        technicianId,
        amount: 1000,
        type: 'LABOUR',
        paymentMethod: 'UPI',
        earnedAt: new Date('2026-11-10T10:00:00.000Z'),
      },
      {
        technicianId,
        amount: -100,
        type: 'SELF_PART_FEE',
        paymentMethod: 'UPI',
        earnedAt: new Date('2026-11-10T11:00:00.000Z'),
      },
    ]);

    await service.prepareAll(undefined, '2026-11-10');
    await service.prepareAll(undefined, '2026-11-10');

    expect(await settlementModel.countDocuments()).toBe(1);
    expect(await settlementItemModel.countDocuments()).toBe(2);
    await expect(settlementModel.findOne().lean()).resolves.toMatchObject({
      status: SettlementStatus.PREPARED,
      totalEarnings: 900,
      netPayable: 900,
    });
  });

  it('handles concurrent workers without duplicate settlements or earning claims', async () => {
    const technicianId = new Types.ObjectId();
    await earningModel.create({
      technicianId,
      amount: 800,
      type: 'LABOUR',
      paymentMethod: 'UPI',
      earnedAt: new Date('2026-11-10T10:00:00.000Z'),
    });

    await Promise.all([
      service.prepareTechnician(
        technicianId.toString(),
        '2026-11-10',
        new Date('2026-11-10T18:30:00.000Z'),
      ),
      service.prepareTechnician(
        technicianId.toString(),
        '2026-11-10',
        new Date('2026-11-10T18:30:00.000Z'),
      ),
    ]);

    expect(await settlementModel.countDocuments()).toBe(1);
    expect(await settlementItemModel.countDocuments()).toBe(1);
  });

  it('includes older unsettled earnings and excludes future and already claimed earnings', async () => {
    const technicianId = new Types.ObjectId();
    const [older, claimed, future] = await earningModel.create([
      {
        technicianId,
        amount: 100,
        type: 'BONUS',
        paymentMethod: 'CASH',
        earnedAt: new Date('2026-11-10T08:00:00.000Z'),
      },
      {
        technicianId,
        amount: 200,
        type: 'BONUS',
        paymentMethod: 'CASH',
        earnedAt: new Date('2026-11-10T09:00:00.000Z'),
      },
      {
        technicianId,
        amount: 300,
        type: 'BONUS',
        paymentMethod: 'CASH',
        earnedAt: new Date('2026-11-11T10:00:00.000Z'),
      },
    ]);
    const priorSettlement = await settlementModel.create({
      technicianId,
      settlementDate: '2026-11-09',
      cutoffAt: new Date('2026-11-09T18:30:00.000Z'),
      status: SettlementStatus.PREPARED,
      paymentStatus: SettlementPaymentStatus.NOT_INITIATED,
      reconciliationStatus: SettlementReconciliationStatus.PENDING,
    });
    await settlementItemModel.create({
      settlementId: priorSettlement._id,
      earningId: claimed._id,
      technicianId,
      amount: claimed.amount,
      earningType: claimed.type,
      earnedAt: claimed.earnedAt,
      customerPaymentMethod: claimed.paymentMethod,
      claimStatus: SettlementItemClaimStatus.FINALIZED,
    });

    const prepared = (await service.prepareAll(undefined, '2026-11-10'))
      .settlements[0];
    const result = await service.getById(prepared!._id.toString());
    expect(result.items.map((item) => String(item.earningId))).toEqual([
      String(older._id),
    ]);
    expect(result.totalEarnings).toBe(100);
    expect(
      result.items.some(
        (item) => String(item.earningId) === String(future._id),
      ),
    ).toBe(false);
  });

  it('recovers stale claimed items after a partial preparation failure', async () => {
    const technicianId = new Types.ObjectId();
    const earning = await earningModel.create({
      technicianId,
      amount: 750,
      type: 'LABOUR',
      paymentMethod: 'CASH',
      earnedAt: new Date('2026-11-10T10:00:00.000Z'),
    });
    const settlement = await settlementModel.create({
      technicianId,
      settlementDate: '2026-11-10',
      cutoffAt: new Date('2026-11-10T18:30:00.000Z'),
      status: SettlementStatus.PREPARING,
      paymentStatus: SettlementPaymentStatus.NOT_INITIATED,
      reconciliationStatus: SettlementReconciliationStatus.PENDING,
      preparationToken: 'stale-run',
      preparationLeaseUntil: new Date(Date.now() - 1000),
    });
    await settlementItemModel.create({
      settlementId: settlement._id,
      earningId: earning._id,
      technicianId,
      amount: earning.amount,
      earningType: earning.type,
      earnedAt: earning.earnedAt,
      customerPaymentMethod: earning.paymentMethod,
      claimStatus: SettlementItemClaimStatus.CLAIMED,
    });

    await service.prepareTechnician(
      technicianId.toString(),
      '2026-11-10',
      new Date('2026-11-10T18:30:00.000Z'),
    );

    expect(
      await settlementItemModel.countDocuments({
        settlementId: settlement._id,
        claimStatus: SettlementItemClaimStatus.FINALIZED,
      }),
    ).toBe(1);
    expect(
      await settlementItemModel.countDocuments({
        settlementId: settlement._id,
        claimStatus: SettlementItemClaimStatus.RELEASED,
      }),
    ).toBe(0);
    await expect(
      settlementModel.findById(settlement._id).lean(),
    ).resolves.toMatchObject({
      status: SettlementStatus.PREPARED,
      totalEarnings: 750,
    });
  });

  it('recovers a failed settlement without creating a second earning claim', async () => {
    const technicianId = new Types.ObjectId();
    const earning = await earningModel.create({
      technicianId,
      amount: 600,
      type: 'BONUS',
      paymentMethod: 'ONLINE',
      earnedAt: new Date('2026-11-10T10:00:00.000Z'),
    });
    const settlement = await settlementModel.create({
      technicianId,
      settlementDate: '2026-11-10',
      cutoffAt: new Date('2026-11-10T18:30:00.000Z'),
      status: SettlementStatus.PREPARATION_FAILED,
      paymentStatus: SettlementPaymentStatus.NOT_INITIATED,
      reconciliationStatus: SettlementReconciliationStatus.PENDING,
    });
    await settlementItemModel.create({
      settlementId: settlement._id,
      earningId: earning._id,
      technicianId,
      amount: earning.amount,
      earningType: earning.type,
      earnedAt: earning.earnedAt,
      customerPaymentMethod: earning.paymentMethod,
      claimStatus: SettlementItemClaimStatus.FINALIZED,
    });

    await service.prepareTechnician(
      technicianId.toString(),
      '2026-11-10',
      new Date('2026-11-10T18:30:00.000Z'),
    );

    expect(
      await settlementItemModel.countDocuments({ earningId: earning._id }),
    ).toBe(1);
    await expect(
      settlementModel.findById(settlement._id).lean(),
    ).resolves.toMatchObject({
      status: SettlementStatus.PREPARED,
      totalEarnings: 600,
    });
  });

  it('requires approval before payment and supports paid reconciliation', async () => {
    const technicianId = new Types.ObjectId();
    const adminId = new Types.ObjectId().toString();
    await earningModel.create({
      technicianId,
      amount: 500,
      type: 'BONUS',
      paymentMethod: 'ONLINE',
      earnedAt: new Date('2026-11-10T10:00:00.000Z'),
    });
    const prepared = (await service.prepareAll(undefined, '2026-11-10'))
      .settlements[0];

    await expect(
      service.recordPayment(
        prepared!._id.toString(),
        {
          paymentReference: 'UTR-1',
          successful: true,
        },
        { userId: adminId },
      ),
    ).rejects.toThrow();

    const approved = await service.approve(prepared!._id.toString(), {
      userId: adminId,
    });
    expect(approved.status).toBe(SettlementStatus.APPROVED);
    await service.markPayable(
      prepared!._id.toString(),
      {},
      { userId: adminId },
    );
    await expect(
      service.recordPayment(
        prepared!._id.toString(),
        {
          successful: false,
          failureReason: 'Bank transfer not found',
        },
        { userId: adminId },
      ),
    ).resolves.toMatchObject({
      status: SettlementStatus.PAYABLE,
      paymentStatus: SettlementPaymentStatus.FAILED,
    });

    const paid = await service.recordPayment(
      prepared!._id.toString(),
      {
        paymentReference: 'UTR-1',
        paymentMethod: 'BANK_TRANSFER',
        successful: true,
      },
      { userId: adminId },
    );
    expect(paid.status).toBe(SettlementStatus.PAID);
    expect(paid.paymentStatus).toBe(SettlementPaymentStatus.SUCCESS);

    // One failed and one successful attempt are kept as evidence.
    const money = moduleRef.get(MoneyService);
    const attempts = await money.listPayoutAttempts(prepared!._id);
    expect(attempts.map((a) => [a.status, a.amount])).toEqual([
      ['FAILED', 50000],
      ['SUCCESS', 50000],
    ]);
    // Anti case: a typed reference is not proof that the bank paid.
    await expect(
      service.reconcile(
        prepared!._id.toString(),
        { status: SettlementReconciliationStatus.MATCHED },
        { userId: adminId },
      ),
    ).rejects.toThrow(/bank statement line/);
    await money.importBankLines(
      'HDFC',
      'date,amount,narration,ref\n10/11/2026,-500.00,NEFT,UTR-1\n',
    );
    const [line] = (await money.bankBoard()).lines;
    await money.matchBankLine(
      String(line._id),
      'PAYOUT_ATTEMPT',
      String(attempts[1]._id),
      adminId,
    );

    const reconciled = await service.reconcile(
      prepared!._id.toString(),
      {
        status: SettlementReconciliationStatus.MATCHED,
        notes: 'Bank statement matched',
      },
      { userId: adminId },
    );
    expect(reconciled.reconciliationStatus).toBe(
      SettlementReconciliationStatus.MATCHED,
    );
    expect(reconciled.status).toBe(SettlementStatus.RECONCILED);
    expect(reconciled.paymentReference).toBe('UTR-1');
    await expect(
      service.recordPayment(
        prepared!._id.toString(),
        {
          paymentReference: 'UTR-1',
          paymentMethod: 'BANK_TRANSFER',
          successful: true,
        },
        { userId: adminId },
      ),
    ).resolves.toMatchObject({ status: SettlementStatus.RECONCILED });
  });

  it('applies an adjustment once when the same idempotency key is retried', async () => {
    const technicianId = new Types.ObjectId();
    const adminId = new Types.ObjectId().toString();
    await earningModel.create({
      technicianId,
      amount: 500,
      type: 'BONUS',
      paymentMethod: 'ONLINE',
      earnedAt: new Date('2026-11-10T10:00:00.000Z'),
    });
    const prepared = (await service.prepareAll(undefined, '2026-11-10'))
      .settlements[0];
    await service.approve(prepared!._id.toString(), { userId: adminId });
    const adjustment = {
      idempotencyKey: '72dd0f52-98cb-4733-aa3e-5547ac4238fb',
      amount: -25,
      reason: 'Corrected overstatement',
    };

    const first = await service.addAdjustment(
      prepared!._id.toString(),
      adjustment,
      { userId: adminId },
    );
    const retry = await service.addAdjustment(
      prepared!._id.toString(),
      adjustment,
      { userId: adminId },
    );
    expect(first.adjustments).toBe(-25);
    expect(retry.adjustments).toBe(-25);
    expect(retry.adjustmentEntries).toHaveLength(1);
    await expect(
      service.addAdjustment(
        prepared!._id.toString(),
        {
          ...adjustment,
          amount: -30,
        },
        { userId: adminId },
      ),
    ).rejects.toThrow(
      'Adjustment idempotency key was already used for a different adjustment',
    );
  });

  it('forbids the settlement preparer from approving their own settlement', async () => {
    const technicianId = new Types.ObjectId();
    const makerId = new Types.ObjectId().toString();
    await earningModel.create({
      technicianId,
      amount: 100,
      type: 'BONUS',
      paymentMethod: 'ONLINE',
      earnedAt: new Date('2026-11-10T10:00:00.000Z'),
    });

    const prepared = (
      await service.prepareAll(undefined, '2026-11-10', { userId: makerId })
    ).settlements[0];

    await expect(
      service.approve(prepared!._id.toString(), { userId: makerId }),
    ).rejects.toMatchObject({ status: 403 });
    await expect(
      settlementModel.findById(prepared!._id).lean(),
    ).resolves.toMatchObject({
      status: SettlementStatus.PREPARED,
      preparedBy: new Types.ObjectId(makerId),
    });
  });

  it('allows only one checker approval when approvals race', async () => {
    const technicianId = new Types.ObjectId();
    const makerId = new Types.ObjectId().toString();
    const checkerId = new Types.ObjectId().toString();
    await earningModel.create({
      technicianId,
      amount: 100,
      type: 'BONUS',
      paymentMethod: 'ONLINE',
      earnedAt: new Date('2026-11-10T10:00:00.000Z'),
    });

    const prepared = (
      await service.prepareAll(undefined, '2026-11-10', { userId: makerId })
    ).settlements[0];
    const approvals = await Promise.allSettled([
      service.approve(prepared!._id.toString(), { userId: checkerId }),
      service.approve(prepared!._id.toString(), { userId: checkerId }),
    ]);

    expect(
      approvals.filter((result) => result.status === 'fulfilled'),
    ).toHaveLength(1);
    await expect(
      settlementModel.findById(prepared!._id).lean(),
    ).resolves.toMatchObject({
      status: SettlementStatus.APPROVED,
      approvedBy: new Types.ObjectId(checkerId),
      preparedBy: new Types.ObjectId(makerId),
    });
  });

  it('requires re-approval by another admin after an adjustment', async () => {
    const technicianId = new Types.ObjectId();
    const adjusterId = new Types.ObjectId().toString();
    const checkerId = new Types.ObjectId().toString();
    await earningModel.create({
      technicianId,
      amount: 500,
      type: 'BONUS',
      paymentMethod: 'ONLINE',
      earnedAt: new Date('2026-11-10T10:00:00.000Z'),
    });

    const prepared = (
      await service.prepareAll(undefined, '2026-11-10')
    ).settlements.find(
      (row: any) => String(row?.technicianId) === String(technicianId),
    );
    await service.approve(prepared!._id.toString(), { userId: adjusterId });

    const adjusted = await service.addAdjustment(
      prepared!._id.toString(),
      {
        idempotencyKey: 'adjust-reapprove-1',
        amount: -25,
        reason: 'Corrected overstatement',
      },
      { userId: adjusterId },
    );
    expect(adjusted.status).toBe(SettlementStatus.PREPARED);

    // The admin who made the adjustment cannot approve it.
    await expect(
      service.approve(prepared!._id.toString(), { userId: adjusterId }),
    ).rejects.toMatchObject({ status: 403 });

    const reapproved = await service.approve(prepared!._id.toString(), {
      userId: checkerId,
    });
    expect(reapproved.status).toBe(SettlementStatus.APPROVED);
  });

  it('releases rejected and cancelled settlement earnings', async () => {
    const adminId = new Types.ObjectId().toString();
    const rejectedTechnicianId = new Types.ObjectId();
    const cancelledTechnicianId = new Types.ObjectId();
    await earningModel.create([
      {
        technicianId: rejectedTechnicianId,
        amount: 250,
        type: 'BONUS',
        paymentMethod: 'ONLINE',
        earnedAt: new Date('2026-11-10T10:00:00.000Z'),
      },
      {
        technicianId: cancelledTechnicianId,
        amount: 350,
        type: 'BONUS',
        paymentMethod: 'ONLINE',
        earnedAt: new Date('2026-11-10T10:00:00.000Z'),
      },
    ]);
    const rejected = (
      await service.prepareAll(undefined, '2026-11-10')
    ).settlements.find(
      (row: any) => String(row?.technicianId) === String(rejectedTechnicianId),
    );
    await service.reject(rejected!._id.toString(), 'Incorrect amount', {
      userId: adminId,
    });
    const cancelled = await service.prepareTechnician(
      cancelledTechnicianId.toString(),
      '2026-11-10',
      new Date('2026-11-10T18:30:00.000Z'),
    );
    await service.cancel(cancelled!._id.toString(), 'Duplicate batch', {
      userId: adminId,
    });

    expect(
      await settlementItemModel.countDocuments({
        claimStatus: SettlementItemClaimStatus.RELEASED,
      }),
    ).toBe(2);
    await expect(
      service.prepareTechnician(
        rejectedTechnicianId.toString(),
        '2026-11-10',
        new Date('2026-11-10T18:30:00.000Z'),
      ),
    ).resolves.toMatchObject({ status: SettlementStatus.REJECTED });
  });

  describe('anti cases', () => {
    const earn = (technicianId: Types.ObjectId, amount: number, day: string) =>
      earningModel.create({
        technicianId,
        amount,
        type: 'BONUS',
        paymentMethod: 'ONLINE',
        earnedAt: new Date(`${day}T10:00:00.000Z`),
      });

    it('pays a rejected batch earning exactly once in a later settlement', async () => {
      const technicianId = new Types.ObjectId();
      const adminId = new Types.ObjectId().toString();
      const earning = await earn(technicianId, 250, '2026-11-10');

      const first = await service.prepareTechnician(
        technicianId.toString(),
        '2026-11-10',
        new Date('2026-11-10T18:30:00.000Z'),
      );
      await service.reject(first!._id.toString(), 'Wrong amount', {
        userId: adminId,
      });

      const next = await service.prepareTechnician(
        technicianId.toString(),
        '2026-11-11',
        new Date('2026-11-11T18:30:00.000Z'),
      );
      expect(next!.totalEarnings).toBe(250);
      // A third run must not claim the same earning again.
      await service.prepareTechnician(
        technicianId.toString(),
        '2026-11-12',
        new Date('2026-11-12T18:30:00.000Z'),
      );
      const active = await settlementItemModel.countDocuments({
        earningId: earning._id,
        claimStatus: {
          $in: [
            SettlementItemClaimStatus.CLAIMED,
            SettlementItemClaimStatus.FINALIZED,
          ],
        },
      });
      expect(active).toBe(1);
    });

    it('refuses an adjustment on a rejected settlement', async () => {
      const technicianId = new Types.ObjectId();
      const adminId = new Types.ObjectId().toString();
      await earn(technicianId, 100, '2026-11-10');
      const prepared = await service.prepareTechnician(
        technicianId.toString(),
        '2026-11-10',
        new Date('2026-11-10T18:30:00.000Z'),
      );
      await service.reject(prepared!._id.toString(), 'Wrong', {
        userId: adminId,
      });

      await expect(
        service.addAdjustment(
          prepared!._id.toString(),
          {
            idempotencyKey: 'adj-on-rejected',
            amount: 10,
            reason: 'Late bonus',
          },
          { userId: adminId },
        ),
      ).rejects.toThrow();
      await expect(
        settlementModel.findById(prepared!._id).lean(),
      ).resolves.toMatchObject({
        status: SettlementStatus.REJECTED,
        adjustments: 0,
      });
    });

    it('refuses to cancel or reject a paid settlement and keeps its items', async () => {
      const technicianId = new Types.ObjectId();
      const makerId = new Types.ObjectId().toString();
      const checkerId = new Types.ObjectId().toString();
      await earn(technicianId, 300, '2026-11-10');
      const prepared = (
        await service.prepareAll(undefined, '2026-11-10', { userId: makerId })
      ).settlements[0];
      const id = prepared!._id.toString();
      await service.approve(id, { userId: checkerId });
      await service.markPayable(id, {}, { userId: checkerId });
      await service.recordPayment(
        id,
        {
          paymentReference: 'UTR-9',
          paymentMethod: 'BANK_TRANSFER',
          successful: true,
        },
        { userId: checkerId },
      );

      await expect(
        service.cancel(id, 'Oops', { userId: checkerId }),
      ).rejects.toThrow();
      await expect(
        service.reject(id, 'Oops', { userId: checkerId }),
      ).rejects.toThrow();
      expect(
        await settlementItemModel.countDocuments({
          settlementId: prepared!._id,
          claimStatus: SettlementItemClaimStatus.RELEASED,
        }),
      ).toBe(0);
    });
  });

  it('restricts settlement operations to administrators and finance', () => {
    expect(Reflect.getMetadata(ROLES_KEY, SettlementsController)).toEqual([
      'ADMIN',
      'FINANCE',
    ]);
  });
});
