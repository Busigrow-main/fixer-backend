import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose, { Types } from 'mongoose';
import { PeopleService, workedMinutes } from './people.service';
import { ShiftSchema } from './schemas/shift.schema';
import { AvailabilitySchema } from './schemas/availability.schema';
import { ClockEventSchema } from './schemas/clock-event.schema';
import { TimesheetSchema } from './schemas/timesheet.schema';
import { BookingSchema } from '../bookings/schemas/booking.schema';
import { TechnicianSchema } from '../technicians/schemas/technician.schema';
import { EarningSchema } from '../technician-platform/schemas/earning.schema';

describe('PeopleService (shadow)', () => {
  let mongod: MongoMemoryServer;
  let conn: mongoose.Connection;
  let service: PeopleService;
  let timesheetModel: mongoose.Model<any>;
  let earningModel: mongoose.Model<any>;

  const techA = new Types.ObjectId();
  const techB = new Types.ObjectId();
  const day = '2026-12-18';
  const dayStart = new Date(`${day}T00:00:00.000+05:30`);
  const dayMid = new Date(`${day}T12:00:00.000+05:30`);

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    conn = await mongoose.createConnection(mongod.getUri()).asPromise();
    timesheetModel = conn.model('Timesheet', TimesheetSchema);
    earningModel = conn.model('Earning', EarningSchema);
    service = new PeopleService(
      conn.model('Shift', ShiftSchema) as any,
      conn.model('Availability', AvailabilitySchema) as any,
      conn.model('ClockEvent', ClockEventSchema) as any,
      timesheetModel as any,
      earningModel as any,
      conn.model('Technician', TechnicianSchema) as any,
      conn.model('Booking', BookingSchema) as any,
    );
  });

  afterAll(async () => {
    if (conn) await conn.close();
    if (mongod) await mongod.stop();
  });

  beforeEach(async () => {
    await Promise.all([
      timesheetModel.deleteMany({}),
      earningModel.deleteMany({}),
    ]);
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

  it('compares timesheets to earnings for one IST day (S17)', async () => {
    await timesheetModel.create({
      technicianId: techA,
      localDate: day,
      minutesWorked: 480,
      status: 'APPROVED',
    });
    await earningModel.create([
      {
        technicianId: techA,
        amount: 21102,
        type: 'LABOUR',
        paymentMethod: 'CASH',
        earnedAt: dayMid,
        sourceKey: `${String(techA)}:LABOUR:svc`,
      },
      {
        technicianId: techA,
        amount: 900,
        type: 'PARTS',
        paymentMethod: 'CASH',
        earnedAt: dayMid,
        sourceKey: `${String(techA)}:PARTS:p1`,
      },
      {
        technicianId: techB,
        amount: 5000,
        type: 'BONUS',
        paymentMethod: 'UPI',
        earnedAt: dayMid,
        sourceKey: `${String(techB)}:BONUS:b1`,
      },
    ]);

    const report = await service.shadowPayRun(day);

    expect(report.shadow).toBe(true);
    expect(report.date).toBe(day);
    expect(report.rows).toHaveLength(2);

    const rowA = report.rows.find((r) => r.technicianId === String(techA));
    const rowB = report.rows.find((r) => r.technicianId === String(techB));
    expect(rowA?.timesheet).toEqual({
      minutesWorked: 480,
      status: 'APPROVED',
      localDate: day,
    });
    expect(rowA?.earnings).toEqual({
      labour: 21102,
      parts: 900,
      other: 0,
      total: 22002,
      count: 2,
    });
    expect(rowB?.timesheet).toBeNull();
    expect(rowB?.earnings).toEqual({
      labour: 0,
      parts: 0,
      other: 5000,
      total: 5000,
      count: 1,
    });
    expect(report.totals.minutesWorked).toBe(480);
    expect(report.totals.total).toBe(27002);
  });

  it('excludes earnings outside the IST day', async () => {
    await earningModel.create({
      technicianId: techA,
      amount: 999,
      type: 'LABOUR',
      paymentMethod: 'CASH',
      earnedAt: new Date(dayStart.getTime() - 60_000),
      sourceKey: `${String(techA)}:LABOUR:prev`,
    });

    const report = await service.shadowPayRun(day);
    expect(report.rows).toHaveLength(0);
  });

  it('does not write timesheets or earnings (anti)', async () => {
    await timesheetModel.create({
      technicianId: techA,
      localDate: day,
      minutesWorked: 60,
      status: 'DRAFT',
    });
    await earningModel.create({
      technicianId: techA,
      amount: 100,
      type: 'LABOUR',
      paymentMethod: 'CASH',
      earnedAt: dayMid,
      sourceKey: `${String(techA)}:LABOUR:anti`,
    });

    const beforeSheets = await timesheetModel.find().lean();
    const beforeEarnings = await earningModel.find().lean();

    await service.shadowPayRun(day);

    const afterSheets = await timesheetModel.find().lean();
    const afterEarnings = await earningModel.find().lean();
    expect(afterSheets).toEqual(beforeSheets);
    expect(afterEarnings).toEqual(beforeEarnings);
  });

  describe('attendance', () => {
    const tech = String(techA);
    const at = (hm: string) => new Date(`${day}T${hm}:00.000+05:30`);
    const punch = (eventId: string, type: any, hm: string, extra = {}) =>
      service.recordEvent({
        eventId,
        technicianId: tech,
        type,
        capturedAt: at(hm),
        source: 'ADMIN_FALLBACK',
        reason: 'Phone was off',
        ...extra,
      });
    beforeEach(async () => {
      await conn.model('ClockEvent').deleteMany({});
      await Promise.all(Object.values(conn.models).map((m) => m.init()));
    });

    it('counts IN to OUT without the break, and the same punch once', async () => {
      await punch('a', 'IN', '09:00');
      await punch('b', 'BREAK_START', '13:00');
      await punch('c', 'BREAK_END', '13:30');
      await punch('d', 'OUT', '17:00');
      const again = await punch('d', 'OUT', '17:00');
      expect(again.timesheet).toMatchObject({
        minutesWorked: 450,
        status: 'DRAFT',
      });
      expect(await conn.model('ClockEvent').countDocuments()).toBe(4);
      // Anti case: one eventId cannot carry two different punches.
      await expect(punch('d', 'OUT', '18:00')).rejects.toThrow(/another punch/);
    });

    it('a LOCKED day keeps its hours; a late punch or correction never edits them', async () => {
      await punch('a', 'IN', '09:00');
      // Anti case: hours with no OUT cannot be approved.
      const open: any = await timesheetModel.findOne({ technicianId: techA });
      await expect(service.approveTimesheet(String(open._id))).rejects.toThrow(
        /OUT punch/,
      );
      await punch('b', 'OUT', '17:00');
      const id = String(open._id);
      // Anti case: locking skips no step.
      await expect(service.lockTimesheet(id)).rejects.toThrow(/APPROVED/);
      await service.approveTimesheet(id);
      await service.lockTimesheet(id);

      const late = await punch('c', 'IN', '19:00');
      expect(late.timesheet).toMatchObject({
        minutesWorked: 480,
        status: 'LOCKED',
      });
      const fixed = await service.correctTimesheet(
        id,
        30,
        '$status is text, not a field',
        String(new Types.ObjectId()),
      );
      expect(fixed).toMatchObject({ minutesWorked: 480, status: 'LOCKED' });
      expect(fixed.corrections[0]).toMatchObject({
        deltaMinutes: 30,
        afterLock: true,
        reason: '$status is text, not a field',
      });
    });

    it('changing approved hours needs approval again', async () => {
      await punch('a', 'IN', '09:00');
      const { timesheet } = await punch('b', 'OUT', '17:00');
      const id = String(timesheet!._id);
      await service.approveTimesheet(id);
      const fixed = await service.correctTimesheet(
        id,
        -15,
        'Left early',
        String(new Types.ObjectId()),
      );
      expect(fixed.status).toBe('DRAFT');
      const { timesheets } = await service.attendance(day);
      expect(timesheets[0].totalMinutes).toBe(465);
    });

    it('punches that do not pair up add nothing', () => {
      const row = (type: string, hm: string) => ({ type, capturedAt: at(hm) });
      expect(workedMinutes([row('OUT', '10:00')])).toEqual({
        minutes: 0,
        open: false,
      });
      expect(
        workedMinutes([
          row('IN', '09:00'),
          row('IN', '10:00'),
          row('OUT', '11:00'),
        ]).minutes,
      ).toBe(120);
      expect(
        workedMinutes([row('BREAK_END', '09:00'), row('OUT', '10:00')]).minutes,
      ).toBe(0);
    });
  });

  describe('shifts, leave and rejected punches', () => {
    const admin = String(new Types.ObjectId());
    const at = (hm: string) => new Date(`${day}T${hm}:00.000+05:30`);
    const iso = (hm: string) => at(hm).toISOString();
    let staff: Types.ObjectId;

    beforeEach(async () => {
      staff = new Types.ObjectId();
      await conn.collection('technicians').insertOne({
        _id: staff,
        phone: String(staff),
        employmentType: 'FIXXER_STAFF',
      });
    });

    it('publishes a day, replaces it, and names the jobs leave would break', async () => {
      await conn.collection('bookings').insertOne({
        technicianId: staff,
        status: 'ASSIGNED',
        scheduledStart: at('11:00'),
        scheduledEnd: at('12:00'),
      });
      const work = await service.publishShift(
        {
          technicianId: String(staff),
          localDate: day,
          kind: 'WORK',
          start: iso('09:00'),
          end: iso('18:00'),
          breaks: [{ start: iso('13:00'), end: iso('14:00') }],
        },
        admin,
      );
      expect(work.jobsToMove).toHaveLength(0);
      const leave = await service.publishShift(
        { technicianId: String(staff), localDate: day, kind: 'LEAVE' },
        admin,
      );
      expect(leave.jobsToMove).toHaveLength(1);
      const saved = await service.shifts(day, day);
      expect(saved.filter((s) => s.technicianId.equals(staff))).toHaveLength(1);
    });

    it.each([
      ['ends before it starts', iso('18:00'), iso('09:00'), []],
      ['runs into the next day', iso('09:00'), '2026-12-19T01:00:00+05:30', []],
      [
        'has a break outside the shift',
        iso('09:00'),
        iso('12:00'),
        [{ start: iso('13:00'), end: iso('14:00') }],
      ],
    ])('anti case: refuses a shift that %s', async (_n, start, end, breaks) => {
      await expect(
        service.publishShift(
          {
            technicianId: String(staff),
            localDate: day,
            kind: 'WORK',
            start,
            end,
            breaks,
          },
          admin,
        ),
      ).rejects.toThrow('Each time must end after it starts');
    });

    it('a rejected punch leaves the hours but stays on record', async () => {
      const punch = (type: 'IN' | 'OUT', hm: string) =>
        service.recordEvent({
          eventId: `${String(staff)}:${type}:${hm}`,
          technicianId: String(staff),
          type,
          capturedAt: at(hm),
          source: 'ADMIN_FALLBACK',
        });
      await punch('IN', '09:00');
      const wrong = await punch('OUT', '20:00');
      await punch('OUT', '17:00');
      await service.rejectPunch(String(wrong.event._id), 'Left at 5', admin);
      const { timesheets, events } = await service.attendance(day);
      const sheet = timesheets.find((t) => t.technicianId.equals(staff))!;
      expect(sheet.totalMinutes).toBe(480);
      expect(events.filter((e) => e.technicianId.equals(staff))).toHaveLength(
        3,
      );

      await service.approveTimesheet(String(sheet._id));
      await service.lockTimesheet(String(sheet._id));
      await expect(
        service.rejectPunch(String(wrong.event._id), 'Again', admin),
      ).rejects.toThrow('locked');
    });
  });
});
