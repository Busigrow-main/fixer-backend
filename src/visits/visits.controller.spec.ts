import { VisitsController } from './visits.controller';

describe('VisitsController.addSparePart', () => {
  it('records the signed-in admin as the actor', async () => {
    const addSparePartToVisit = jest.fn().mockResolvedValue({});
    const controller = new VisitsController({ addSparePartToVisit } as any);

    await controller.addSparePart(
      'visit1',
      { partName: 'Pipe' },
      { user: { userId: 'admin42' } },
    );

    expect(addSparePartToVisit).toHaveBeenCalledWith(
      'visit1',
      { partName: 'Pipe' },
      { actorRole: 'ADMIN', actorId: 'admin42' },
    );
  });
});
