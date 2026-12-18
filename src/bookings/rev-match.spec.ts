import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose, { Types } from 'mongoose';
import { BookingSchema, revMatch } from './schemas/booking.schema';

describe('revMatch (optimistic lock on bookings saved before rev existed)', () => {
  let mongod: MongoMemoryServer;
  let Booking: mongoose.Model<any>;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    await mongoose.connect(mongod.getUri());
    Booking = mongoose.model('RevMatchBooking', BookingSchema);
  });
  afterAll(async () => {
    await mongoose.disconnect();
    await mongod.stop();
  });

  it('updates an older booking that has no rev field', async () => {
    const _id = new Types.ObjectId();
    await Booking.collection.insertOne({ _id, status: 'ASSIGNED' }); // no rev, like old prod data
    const hydrated = await Booking.findById(_id).exec();
    expect(hydrated.rev).toBe(0); // reads back as 0 though the field is missing

    const updated = await Booking.findOneAndUpdate(
      { _id, ...revMatch(hydrated.rev) },
      { $set: { status: 'EN_ROUTE' }, $inc: { rev: 1 } },
      { returnDocument: 'after' },
    ).exec();
    expect(updated?.status).toBe('EN_ROUTE');
    expect(updated?.rev).toBe(1);
  });

  it('anti case: a stale rev loses the race and writes nothing', async () => {
    const _id = new Types.ObjectId();
    await Booking.collection.insertOne({ _id, status: 'ASSIGNED', rev: 2 });
    const lost = await Booking.findOneAndUpdate(
      { _id, ...revMatch(1) },
      { $set: { status: 'EN_ROUTE' }, $inc: { rev: 1 } },
    ).exec();
    expect(lost).toBeNull();
    const row = await Booking.collection.findOne({ _id });
    expect(row).toMatchObject({ status: 'ASSIGNED', rev: 2 });
  });

  it('anti case: rev 0 does not match a booking already at rev 1', async () => {
    const _id = new Types.ObjectId();
    await Booking.collection.insertOne({ _id, rev: 1 });
    expect(await Booking.findOne({ _id, ...revMatch(0) }).exec()).toBeNull();
  });
});
