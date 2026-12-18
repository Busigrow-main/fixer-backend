import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { PeopleService } from './people.service';
import { ShiftSchema } from './schemas/shift.schema';
import { AvailabilitySchema } from './schemas/availability.schema';
import { ClockEventSchema } from './schemas/clock-event.schema';
import { TimesheetSchema } from './schemas/timesheet.schema';

describe('PeopleService (shadow)', () => {
  let mongod: MongoMemoryServer;
  let conn: mongoose.Connection;
  let service: PeopleService;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    conn = await mongoose.createConnection(mongod.getUri()).asPromise();
    service = new PeopleService(
      conn.model('Shift', ShiftSchema) as any,
      conn.model('Availability', AvailabilitySchema) as any,
      conn.model('ClockEvent', ClockEventSchema) as any,
      conn.model('Timesheet', TimesheetSchema) as any,
    );
  });

  afterAll(async () => {
    await conn.close();
    await mongod.stop();
  });

  it('reports empty shadow collections', async () => {
    const status = await service.shadowStatus();
    expect(status.shadow).toBe(true);
    expect(status.collections).toEqual({
      shifts: 0,
      availability: 0,
      clockEvents: 0,
      timesheets: 0,
    });
  });
});
