import { MongoMemoryReplSet } from 'mongodb-memory-server';
import * as mongoose from 'mongoose';
import { Types } from 'mongoose';
import {
  BookingsService,
  formatSequentialInvoiceNumber,
  invoiceFyCode,
} from './bookings.service';
import { Booking, BookingSchema } from './schemas/booking.schema';

describe('sequential FY invoice numbering', () => {
  let mongo: MongoMemoryReplSet;
  let connection: mongoose.Connection;
  let bookingModel: any;
  let service: BookingsService;

  const createBooking = async (invoiceNumber?: string) =>
    bookingModel.create({
      userId: new Types.ObjectId(),
      serviceId: new Types.ObjectId(),
      subCategoryId: new Types.ObjectId(),
      contactPhone: '9999999999',
      addressData: { zip: '800014', text: 'Patna, Bihar 800014' },
      status: 'COMPLETED',
      ...(invoiceNumber ? { jobDetails: { invoiceNumber } } : {}),
    });

  beforeAll(async () => {
    mongo = await MongoMemoryReplSet.create({ replSet: { count: 1 } }); // numbering uses a transaction
    connection = await mongoose.createConnection(mongo.getUri()).asPromise();
    bookingModel = connection.model(Booking.name, BookingSchema);
    service = Object.create(BookingsService.prototype);
    (service as any).bookingModel = bookingModel;
  });

  afterAll(async () => {
    await connection.close();
    await mongo.stop();
  });

  it('formats FY codes at the April boundary', () => {
    expect(invoiceFyCode(new Date('2026-12-15T12:00:00+05:30'))).toBe('26-27');
    expect(invoiceFyCode(new Date('2027-03-31T23:59:00+05:30'))).toBe('26-27');
    expect(invoiceFyCode(new Date('2027-04-01T00:00:00+05:30'))).toBe('27-28');
    // Anti case: 1 Apr 00:30 IST is still 31 Mar in UTC, but the IST year has turned.
    expect(invoiceFyCode(new Date('2027-03-31T19:00:00Z'))).toBe('27-28');
    expect(invoiceFyCode(new Date('2027-03-31T18:29:00Z'))).toBe('26-27');
    expect(formatSequentialInvoiceNumber('26-27', 123)).toBe('FX/26-27/000123');
    expect(
      formatSequentialInvoiceNumber('26-27', 123).length,
    ).toBeLessThanOrEqual(16);
  });

  it('allocates unique sequential numbers under concurrency', async () => {
    const bookings = await Promise.all(
      Array.from({ length: 20 }, () => createBooking()),
    );
    const numbers = await Promise.all(
      bookings.map((b) =>
        service.ensureSequentialInvoiceNumber(String(b._id), undefined),
      ),
    );

    expect(new Set(numbers).size).toBe(20);
    for (const n of numbers) expect(n).toMatch(/^FX\/\d{2}-\d{2}\/\d{6}$/);
    const seqs = numbers
      .map((n) => Number(n.split('/')[2]))
      .sort((a, b) => a - b);
    expect(seqs).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
  });

  it('is idempotent for the same booking under concurrency', async () => {
    const booking = await createBooking();
    const results = await Promise.all(
      Array.from({ length: 5 }, () =>
        service.ensureSequentialInvoiceNumber(String(booking._id), undefined),
      ),
    );
    expect(new Set(results).size).toBe(1);

    const again = await service.ensureSequentialInvoiceNumber(
      String(booking._id),
      results[0],
    );
    expect(again).toBe(results[0]);

    const persisted = await bookingModel.findById(booking._id).lean();
    expect(persisted.jobDetails.invoiceNumber).toBe(results[0]);
  });

  it('anti case: racing calls for one booking leave no gap in the series', async () => {
    const counters = connection.collection('invoicecounters');
    const before =
      Number((await counters.findOne({ fy: invoiceFyCode() }))?.seq) || 0;
    const booking = await createBooking();
    const results = await Promise.all(
      Array.from({ length: 5 }, () =>
        service.ensureSequentialInvoiceNumber(String(booking._id), undefined),
      ),
    );
    expect(new Set(results).size).toBe(1);
    const after =
      Number((await counters.findOne({ fy: invoiceFyCode() }))?.seq) || 0;
    expect(after).toBe(before + 1); // the four losers rolled back

    const next = await createBooking();
    const nextNumber = await service.ensureSequentialInvoiceNumber(
      String(next._id),
      undefined,
    );
    expect(Number(nextNumber.split('/')[2])).toBe(after + 1);
  });

  it('writes the number to both the job sheet and the invoice', async () => {
    const booking = await createBooking();
    const number = await service.ensureSequentialInvoiceNumber(
      String(booking._id),
      undefined,
    );
    const persisted = await bookingModel.findById(booking._id).lean();
    expect(persisted.jobDetails.invoiceNumber).toBe(number);
    expect(persisted.invoiceData.invoiceNumber).toBe(number);
  });

  it('preserves historical invoice numbers untouched', async () => {
    const booking = await createBooking('FX-ED3C9566');
    const result = await service.ensureSequentialInvoiceNumber(
      String(booking._id),
      'FX-ED3C9566',
    );
    expect(result).toBe('FX-ED3C9566');
    const persisted = await bookingModel.findById(booking._id).lean();
    expect(persisted.jobDetails.invoiceNumber).toBe('FX-ED3C9566');
  });
});
