import { MongoMemoryServer } from 'mongodb-memory-server';
import * as mongoose from 'mongoose';
import { SparePartsService } from './spare-parts.service';
import { SparePart, SparePartSchema } from './schemas/spare-part.schema';

describe('Admin spare-part GST persistence (in-memory verification)', () => {
  let mongo: MongoMemoryServer;
  let connection: mongoose.Connection;
  let service: SparePartsService;
  let model: any;

  const emptyModelStub: any = {
    find: () => ({ sort: () => ({ exec: async () => [] }) }),
    findOne: () => ({ exec: async () => null }),
    countDocuments: () => ({ exec: async () => 0 }),
    aggregate: () => ({ exec: async () => [] }),
    updateOne: () => ({ exec: async () => ({ modifiedCount: 1 }) }),
  };
  const searchStub: any = { indexPart: () => {}, deleteFromIndex: () => {} };

  beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
    connection = await mongoose.createConnection(mongo.getUri()).asPromise();
    model = connection.model(SparePart.name, SparePartSchema);
    service = new SparePartsService(
      model,
      emptyModelStub,
      emptyModelStub,
      emptyModelStub,
      emptyModelStub,
      emptyModelStub,
      searchStub,
    );
  });

  afterAll(async () => {
    await connection.close();
    await mongo.stop();
  });

  it('persists verified GST rate and HSN on create and update', async () => {
    const created: any = await service.createPart({
      sku: 'SP-VERIFY-1',
      slug: 'verify-part-1',
      name: 'Verify Remote Controller',
      applianceTypeSlug: 'air-conditioner',
      price: 78900,
      gstRatePercent: 18,
      hsnCode: '8526',
    });
    expect(created.gstRatePercent).toBe(18);
    expect(created.hsnCode).toBe('8526');

    const rawCreated = await model.findById(created._id).lean();
    expect(rawCreated.gstRatePercent).toBe(18);
    expect(rawCreated.hsnCode).toBe('8526');

    const updated: any = await service.updatePart(String(created._id), {
      gstRatePercent: 12,
      hsnCode: '8415',
    });
    expect(updated.gstRatePercent).toBe(12);
    expect(updated.hsnCode).toBe('8415');

    const rawUpdated = await model.findById(created._id).lean();
    expect(rawUpdated.gstRatePercent).toBe(12);
    expect(rawUpdated.hsnCode).toBe('8415');
  });
});
