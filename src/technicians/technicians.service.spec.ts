import { Types } from 'mongoose';
import { TechniciansService } from './technicians.service';

describe('TechniciansService – availability helpers', () => {
  const technicianId = new Types.ObjectId().toString();

  function build() {
    const technicianModel: any = {
      find: jest.fn().mockReturnValue({
        exec: jest.fn().mockResolvedValue([]),
      }),
      findById: jest.fn().mockReturnValue({
        exec: jest.fn().mockResolvedValue(null),
      }),
      updateOne: jest.fn().mockReturnValue({
        exec: jest.fn().mockResolvedValue({ modifiedCount: 1 }),
      }),
      findByIdAndUpdate: jest.fn().mockReturnValue({
        exec: jest
          .fn()
          .mockResolvedValue({ _id: technicianId, isActive: false }),
      }),
    };
    const bookingModel: any = {
      exists: jest
        .fn()
        .mockReturnValue({ exec: jest.fn().mockResolvedValue(null) }),
      countDocuments: jest
        .fn()
        .mockReturnValue({ exec: jest.fn().mockResolvedValue(7) }),
      distinct: jest
        .fn()
        .mockReturnValue({ exec: jest.fn().mockResolvedValue([]) }),
    };
    const service = new TechniciansService(
      technicianModel,
      bookingModel,
      {} as any,
    );
    return { service, technicianModel, bookingModel };
  }

  it('derives Fixxer staff availability from live bookings for the admin list', async () => {
    const { service, technicianModel, bookingModel } = build();
    const liveStaff = {
      _id: new Types.ObjectId(),
      employmentType: 'FIXXER_STAFF',
      availabilityStatus: 'AVAILABLE',
    };
    const idleStaff = {
      _id: new Types.ObjectId(),
      employmentType: 'FIXXER_STAFF',
      availabilityStatus: 'ON_JOB',
    };
    const unavailableStaff = {
      _id: new Types.ObjectId(),
      employmentType: 'FIXXER_STAFF',
      availabilityStatus: 'UNAVAILABLE',
    };
    const partner = {
      _id: new Types.ObjectId(),
      employmentType: 'PARTNER',
      availabilityStatus: 'ON_JOB',
    };
    technicianModel.find.mockReturnValue({
      exec: jest
        .fn()
        .mockResolvedValue([liveStaff, idleStaff, unavailableStaff, partner]),
    });
    bookingModel.distinct.mockReturnValue({
      exec: jest.fn().mockResolvedValue([liveStaff._id]),
    });

    await service.findAll();

    expect(liveStaff.availabilityStatus).toBe('ON_JOB');
    expect(idleStaff.availabilityStatus).toBe('AVAILABLE');
    expect(unavailableStaff.availabilityStatus).toBe('UNAVAILABLE');
    expect(partner.availabilityStatus).toBe('ON_JOB');
    expect(bookingModel.distinct).toHaveBeenCalledWith(
      'technicianId',
      expect.objectContaining({
        status: { $in: ['EN_ROUTE', 'IN_PROGRESS'] },
        assignmentStatus: { $ne: 'DECLINED' },
      }),
    );
  });

  it('releases Fixxer staff when no live booking remains', async () => {
    const { service, technicianModel, bookingModel } = build();
    technicianModel.findById.mockReturnValue({
      exec: jest.fn().mockResolvedValue({
        employmentType: 'FIXXER_STAFF',
        availabilityStatus: 'ON_JOB',
      }),
    });

    await expect(service.syncStaffAvailability(technicianId)).resolves.toBe(
      'AVAILABLE',
    );
    expect(bookingModel.exists).toHaveBeenCalledWith(
      expect.objectContaining({
        technicianId: new Types.ObjectId(technicianId),
        status: { $in: ['EN_ROUTE', 'IN_PROGRESS'] },
      }),
    );
    expect(technicianModel.updateOne).toHaveBeenCalledWith(
      { _id: technicianId },
      { $set: { availabilityStatus: 'AVAILABLE' } },
    );
  });

  it('keeps Fixxer staff ON_JOB while another live booking remains', async () => {
    const { service, technicianModel, bookingModel } = build();
    technicianModel.findById.mockReturnValue({
      exec: jest.fn().mockResolvedValue({
        employmentType: 'FIXXER_STAFF',
        availabilityStatus: 'AVAILABLE',
      }),
    });
    bookingModel.exists.mockReturnValue({
      exec: jest.fn().mockResolvedValue({ _id: new Types.ObjectId() }),
    });

    await expect(service.syncStaffAvailability(technicianId)).resolves.toBe(
      'ON_JOB',
    );
    expect(technicianModel.updateOne).toHaveBeenCalledWith(
      { _id: technicianId },
      { $set: { availabilityStatus: 'ON_JOB' } },
    );
  });

  it('does not replace a staff member’s manual UNAVAILABLE status', async () => {
    const { service, technicianModel, bookingModel } = build();
    technicianModel.findById.mockReturnValue({
      exec: jest.fn().mockResolvedValue({
        employmentType: 'FIXXER_STAFF',
        availabilityStatus: 'UNAVAILABLE',
      }),
    });

    await expect(service.syncStaffAvailability(technicianId)).resolves.toBe(
      'UNAVAILABLE',
    );
    expect(bookingModel.exists).not.toHaveBeenCalled();
    expect(technicianModel.updateOne).not.toHaveBeenCalled();
  });

  it('does not apply staff availability rules to partners', async () => {
    const { service, technicianModel, bookingModel } = build();
    technicianModel.findById.mockReturnValue({
      exec: jest.fn().mockResolvedValue({
        employmentType: 'PARTNER',
        availabilityStatus: 'ON_JOB',
      }),
    });

    await expect(
      service.syncStaffAvailability(technicianId),
    ).resolves.toBeNull();
    expect(bookingModel.exists).not.toHaveBeenCalled();
    expect(technicianModel.updateOne).not.toHaveBeenCalled();
  });

  it('releaseFromJob only flips ON_JOB to AVAILABLE (off-duty UNAVAILABLE is kept)', async () => {
    const { service, technicianModel } = build();

    await expect(service.releaseFromJob(technicianId)).resolves.toBe(true);

    expect(technicianModel.updateOne).toHaveBeenCalledWith(
      { _id: technicianId, availabilityStatus: 'ON_JOB' },
      { $set: { availabilityStatus: 'AVAILABLE' } },
    );
  });

  it('hasActiveJob ignores cancelled/completed/rescheduled/declined bookings and can exclude one booking', async () => {
    const { service, bookingModel } = build();
    const excludeId = new Types.ObjectId().toString();

    await expect(service.hasActiveJob(technicianId, excludeId)).resolves.toBe(
      false,
    );

    const filter = bookingModel.exists.mock.calls[0][0];
    expect(String(filter.technicianId)).toBe(technicianId);
    expect(filter.status.$nin).toEqual([
      'CANCELLED',
      'COMPLETED',
      'PAYMENT_COLLECTED',
      'RESCHEDULED',
    ]);
    expect(filter.assignmentStatus).toEqual({ $ne: 'DECLINED' });
    expect(String(filter._id.$ne)).toBe(excludeId);
  });

  it('hasActiveJob is true when an open booking exists', async () => {
    const { service, bookingModel } = build();
    bookingModel.exists.mockReturnValue({
      exec: jest.fn().mockResolvedValue({ _id: new Types.ObjectId() }),
    });

    await expect(service.hasActiveJob(technicianId)).resolves.toBe(true);
  });

  it('recountCompletedJobs stores the real number of completed bookings', async () => {
    const { service, technicianModel, bookingModel } = build();

    await expect(service.recountCompletedJobs(technicianId)).resolves.toBe(7);

    const filter = bookingModel.countDocuments.mock.calls[0][0];
    expect(filter.status).toEqual({ $in: ['COMPLETED', 'PAYMENT_COLLECTED'] });
    expect(technicianModel.updateOne).toHaveBeenCalledWith(
      { _id: technicianId },
      { $set: { totalCompletedJobs: 7 } },
    );
  });

  it('deactivate is refused while the technician holds an open job', async () => {
    const { service, technicianModel, bookingModel } = build();
    bookingModel.exists.mockReturnValue({
      exec: jest.fn().mockResolvedValue({ _id: new Types.ObjectId() }),
    });

    await expect(service.deactivate(technicianId)).rejects.toThrow(/open job/);
    expect(technicianModel.findByIdAndUpdate).not.toHaveBeenCalled();
  });

  it('deactivate works when the technician has no open job', async () => {
    const { service, technicianModel } = build();

    await service.deactivate(technicianId);

    expect(technicianModel.findByIdAndUpdate).toHaveBeenCalledWith(
      technicianId,
      { isActive: false },
      expect.any(Object),
    );
  });
});
