import { ConflictException } from '@nestjs/common';
import { Types } from 'mongoose';
import { TechnicianJobsService } from '../jobs/technician-jobs.service';
import { TechnicianEngineService } from '../../technician-engine/technician-engine.service';

describe('TechnicianJobsService claim + available (mocked)', () => {
  const technicianId = new Types.ObjectId().toString();
  const bookingId = new Types.ObjectId().toString();

  function buildService(overrides: {
    findOneAndUpdateResult?: any;
    tech?: any;
    booking?: any;
  }) {
    const tech = overrides.tech ?? {
      _id: technicianId,
      isActive: true,
      availabilityStatus: 'AVAILABLE',
      idVerified: true,
      pincode: '400001',
      serviceAreas: ['400001'],
      serviceCategories: ['ac-repair'],
      skills: ['ac-repair'],
    };

    const booking = overrides.booking ?? {
      _id: bookingId,
      rev: 7,
      dispatchStatus: 'OPEN',
      technicianId: null,
      addressData: { zip: '400001', text: 'Andheri' },
      serviceId: { slug: 'ac', name: 'Air Conditioner' },
      status: 'PENDING',
      notifiedTechnicianIds: [new Types.ObjectId(technicianId)],
    };

    const bookingModel: any = {
      findById: jest.fn().mockReturnValue({
        populate: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValue(booking),
        }),
        exec: jest.fn().mockResolvedValue(booking),
      }),
      findOneAndUpdate: jest.fn().mockReturnValue({
        populate: jest.fn().mockReturnValue({
          populate: jest.fn().mockReturnValue({
            exec: jest
              .fn()
              .mockResolvedValue(overrides.findOneAndUpdateResult ?? null),
          }),
        }),
      }),
      find: jest.fn().mockReturnValue({
        populate: jest.fn().mockReturnValue({
          populate: jest.fn().mockReturnValue({
            sort: jest.fn().mockReturnValue({
              exec: jest.fn().mockResolvedValue([booking]),
            }),
          }),
        }),
      }),
      updateMany: jest.fn().mockResolvedValue({ modifiedCount: 0 }),
    };

    const bookingsService: any = {
      findOne: jest.fn(),
      updateStatus: jest.fn(),
      prepareAssignmentCode: jest.fn().mockReturnValue({
        code: '482193',
        fields: {
          fixxerCodeCiphertext: 'cipher',
          fixxerCodeIv: 'iv',
          fixxerCodeAuthTag: 'tag',
          fixxerCodeIssuedAt: new Date(),
        },
      }),
      deliverAssignmentCode: jest.fn(),
    };
    const techniciansService: any = {
      findOne: jest.fn().mockResolvedValue(tech),
      update: jest.fn(),
      releaseFromJob: jest.fn().mockResolvedValue(true),
      syncStaffAvailability: jest.fn().mockResolvedValue(null), // partner technician: not staff
    };
    const jobDispatch: any = {
      expireIfNeeded: jest.fn().mockResolvedValue(false),
      escalateUnclaimedJobs: jest.fn().mockResolvedValue(0),
      notifyJobTaken: jest.fn().mockResolvedValue(undefined),
      resolveCategorySlugs: jest.fn().mockResolvedValue(['ac-repair']),
      broadcastJob: jest.fn().mockResolvedValue({ notified: 1 }),
    };
    const technicianEngine = new TechnicianEngineService(techniciansService);

    const service = new TechnicianJobsService(
      bookingsService,
      techniciansService,
      jobDispatch,
      technicianEngine,
      bookingModel,
    );

    return {
      service,
      bookingModel,
      jobDispatch,
      techniciansService,
      tech,
      booking,
    };
  }

  it('listAvailableJobs returns open jobs matching pincode + category', async () => {
    const { service } = buildService({});
    const jobs = await service.listAvailableJobs(technicianId);
    expect(jobs).toHaveLength(1);
    expect(jobs[0]._id).toBe(bookingId);
  });

  it('claimJob succeeds when findOneAndUpdate returns the booking', async () => {
    const claimed = {
      _id: bookingId,
      dispatchStatus: 'CLAIMED',
      technicianId: technicianId,
      assignmentStatus: 'ACCEPTED',
      status: 'ASSIGNED',
      addressData: { zip: '400001' },
      fixxerCodeCiphertext: 'cipher',
      fixxerCodeIv: 'iv',
      fixxerCodeAuthTag: 'tag',
      toObject() {
        return this;
      },
    };
    const { service, bookingModel, jobDispatch, techniciansService } =
      buildService({
        findOneAndUpdateResult: claimed,
      });

    const result = await service.claimJob(technicianId, bookingId);
    expect(result.status).toBe('ASSIGNED');
    expect(result.fixxerCodeCiphertext).toBeUndefined();
    expect(result.fixxerCodeIv).toBeUndefined();
    expect(result.fixxerCodeAuthTag).toBeUndefined();
    expect(result.fixxerCode).toBeUndefined();
    const update = bookingModel.findOneAndUpdate.mock.calls[0][1];
    expect(update.$set.fixxerCodeCiphertext).toBe('cipher');
    expect(update.$set.fixxerCodeVerifiedAt).toBeNull();
    expect(update.$unset.assignmentEmailSentAt).toBe(1);
    expect(JSON.stringify(update)).not.toContain('482193');
    expect(jobDispatch.notifyJobTaken).toHaveBeenCalled();
    expect(techniciansService.update).toHaveBeenCalledWith(technicianId, {
      availabilityStatus: 'ON_JOB',
    });
  });

  it('claimJob throws ConflictException when another tech already claimed', async () => {
    const { service } = buildService({ findOneAndUpdateResult: null });
    await expect(
      service.claimJob(technicianId, bookingId),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('claimJob includes rev in filter and $inc in update', async () => {
    const claimed = {
      _id: bookingId,
      dispatchStatus: 'CLAIMED',
      technicianId: technicianId,
      assignmentStatus: 'ACCEPTED',
      status: 'ASSIGNED',
      addressData: { zip: '400001' },
      fixxerCodeCiphertext: 'cipher',
      fixxerCodeIv: 'iv',
      fixxerCodeAuthTag: 'tag',
      toObject() {
        return this;
      },
    };
    const { service, bookingModel } = buildService({
      booking: {
        _id: bookingId,
        rev: 9,
        dispatchStatus: 'OPEN',
        technicianId: null,
        addressData: { zip: '400001', text: 'Andheri' },
        serviceId: { slug: 'ac', name: 'Air Conditioner' },
        status: 'PENDING',
        notifiedTechnicianIds: [new Types.ObjectId(technicianId)],
      },
      findOneAndUpdateResult: claimed,
    });
    await service.claimJob(technicianId, bookingId);
    const filter = bookingModel.findOneAndUpdate.mock.calls[0][0];
    expect(filter.rev).toBe(9);
    expect(filter.dispatchStatus).toBe('OPEN');
    const update = bookingModel.findOneAndUpdate.mock.calls[0][1];
    expect(update.$inc.rev).toBe(1);
  });

  it('rejectJob rebroadcasts the job and restores AVAILABLE', async () => {
    const booking = {
      _id: bookingId,
      technicianId: technicianId,
      assignmentStatus: 'PENDING_ACCEPTANCE',
    };
    const { service, jobDispatch, bookingModel, techniciansService } =
      buildService({
        booking,
      });
    bookingModel.findById = jest.fn().mockReturnValue({
      exec: jest.fn().mockResolvedValue(booking),
    });
    bookingModel.findByIdAndUpdate = jest.fn().mockReturnValue({
      exec: jest.fn().mockResolvedValue({ ...booking, dispatchStatus: 'OPEN' }),
    });

    await service.rejectJob(technicianId, bookingId, 'Busy today');
    expect(jobDispatch.broadcastJob).toHaveBeenCalledWith(bookingId);
    const update = bookingModel.findByIdAndUpdate.mock.calls[0][1];
    expect(update.$unset.fixxerCodeCiphertext).toBe(1);
    expect(update.$unset.fixxerCodeIv).toBe(1);
    expect(update.$unset.fixxerCodeAuthTag).toBe(1);
    expect(update.$unset.fixxerCodeVerifiedAt).toBe(1);
    expect(update.$set.technicianId).toBeNull();
    expect(techniciansService.releaseFromJob).toHaveBeenCalledWith(
      technicianId,
    );
  });
});
