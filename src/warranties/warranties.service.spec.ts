import { Types } from 'mongoose';
import { WarrantiesService } from './warranties.service';

describe('WarrantiesService returned inventory handling', () => {
  it('does not register a part warranty when all issued units were returned', async () => {
    const usage = {
      _id: new Types.ObjectId(),
      quantity: 0,
      serialNumber: 'RETURNED-UNIT',
      warrantyMonths: 12,
    };
    const populate = jest.fn().mockReturnValue({
      exec: jest
        .fn()
        .mockResolvedValue([{ _id: new Types.ObjectId(), partsUsed: [usage] }]),
    });
    const visits = { find: jest.fn().mockReturnValue({ populate }) };
    const warranties = { findOne: jest.fn() };
    const service = new WarrantiesService(
      warranties as any,
      {} as any,
      visits as any,
      {} as any,
    );

    await expect(
      service.registerPartsForBooking(new Types.ObjectId().toString()),
    ).resolves.toEqual([]);
    expect(warranties.findOne).not.toHaveBeenCalled();
  });

  it('returns the part warranty expiry for customer display when no warranty record exists yet', async () => {
    const installedAt = new Date();
    const usage = {
      _id: new Types.ObjectId(),
      partName: 'Compressor',
      serialNumber: 'COMP-001',
      warrantyMonths: 6,
      installedAt,
      quantity: 1,
    };
    const expectedEnd = new Date(installedAt);
    expectedEnd.setMonth(expectedEnd.getMonth() + 6);
    const visits = {
      find: jest.fn().mockReturnValue({
        populate: jest.fn().mockReturnValue({
          sort: jest.fn().mockReturnValue({
            exec: jest
              .fn()
              .mockResolvedValue([
                { _id: new Types.ObjectId(), partsUsed: [usage] },
              ]),
          }),
        }),
      }),
    };
    const warranties = {
      find: jest.fn().mockReturnValue({
        exec: jest.fn().mockResolvedValue([]),
      }),
    };
    const service = new WarrantiesService(
      warranties as any,
      {} as any,
      visits as any,
      {} as any,
    );

    await expect(
      service.listInstalledParts(new Types.ObjectId().toString()),
    ).resolves.toMatchObject([
      {
        partName: 'Compressor',
        warrantyMonths: 6,
        warrantyEnd: expectedEnd,
        warrantyStatus: 'ACTIVE',
        covered: true,
      },
    ]);
  });
});
