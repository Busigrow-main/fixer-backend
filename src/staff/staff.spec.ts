process.env.JWT_SECRET ||= 'test-jwt-secret-must-be-32-chars!!';
import { INestApplication } from '@nestjs/common';
import { getConnectionToken, MongooseModule } from '@nestjs/mongoose';
import { Test } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { Connection, Types } from 'mongoose';
import request from 'supertest';
import { App } from 'supertest/types';
import { MoneyModule } from '../money/money.module';
import { StaffModule } from './staff.module';

jest.setTimeout(60_000);

const PASSWORD = 'a-long-password';

describe('staff logins', () => {
  let mongo: MongoMemoryReplSet;
  let app: INestApplication<App>;
  let db: Connection;
  let admin: string;
  let patna: string;
  let gaya: string;

  const http = () => request(app.getHttpServer());
  const login = (username: string, password = PASSWORD) =>
    http().post('/api/v1/auth/login').send({ phone: username, password });
  const as = async (phone: string) =>
    (await login(phone)).body.access_token as string;
  const create = (phone: string, staffRoles: string[], branchIds: string[]) =>
    http().post('/api/v1/admin/staff').auth(admin, { type: 'bearer' }).send({
      phone,
      staffRoles,
      branchIds,
      fullName: 'Ravi',
      password: PASSWORD,
    });
  const booking = async (branchId: string) => {
    const _id = new Types.ObjectId();
    await db
      .collection('bookings')
      .insertOne({ _id, branchId: new Types.ObjectId(branchId) });
    return String(_id);
  };

  beforeAll(async () => {
    mongo = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    const module = await Test.createTestingModule({
      imports: [
        MongooseModule.forRoot(mongo.getUri()),
        StaffModule,
        MoneyModule,
      ],
    }).compile();
    app = module.createNestApplication();
    await app.init();
    db = app.get(getConnectionToken());
    await db.collection('users').insertOne({
      phone: '9000000001',
      role: 'ADMIN',
      passwordHash: await bcrypt.hash(PASSWORD, 4),
    });
    admin = await as('9000000001');
    const branch = async (name: string, code: string) =>
      (
        await http()
          .post('/api/v1/admin/staff/branches')
          .auth(admin, { type: 'bearer' })
          .send({ name, code })
      ).body._id as string;
    patna = await branch('Patna', 'PAT');
    gaya = await branch('Gaya', 'GAY');
  });
  afterAll(async () => {
    await app.close();
    await mongo.stop();
  });

  it('finance sees money in its own branch only', async () => {
    expect((await create('9000000002', ['FINANCE'], [patna])).status).toBe(201);
    const token = await as('9000000002');
    const receipts = (id: string) =>
      http()
        .get(`/api/v1/admin/bookings/${id}/receipts`)
        .auth(token, { type: 'bearer' });
    expect((await receipts(await booking(patna))).status).toBe(200);
    expect((await receipts(await booking(gaya))).status).toBe(404);
    expect(
      (
        await http()
          .post(`/api/v1/admin/bookings/${await booking(gaya)}/refunds`)
          .auth(token, { type: 'bearer' })
          .send({
            amount: 1,
            method: 'CASH',
            reason: 'x',
            idempotencyKey: 'k',
          })
      ).status,
    ).toBe(404);
  });

  it('anti case: other roles cannot move money or create logins', async () => {
    await create('9000000003', ['SUPPORT', 'BRANCH_OWNER'], [patna]);
    const token = await as('9000000003');
    const call = (method: 'get' | 'post', path: string) =>
      http()[method](`/api/v1/admin/${path}`).auth(token, { type: 'bearer' });
    expect((await call('get', 'cash-handovers')).status).toBe(200);
    expect((await call('post', 'cash-handovers')).status).toBe(403);
    expect((await call('get', 'bank-lines')).status).toBe(403);
    expect((await call('get', 'staff')).status).toBe(403);
    expect((await call('post', 'staff')).status).toBe(403);
  });

  it('anti case: a token from before the access was given is refused', async () => {
    const phone = '9000000004';
    const old = (await http().post('/api/v1/auth/quick-login').send({ phone }))
      .body.access_token as string;
    // Token times are whole seconds.
    await new Promise((resolve) => setTimeout(resolve, 1100));
    await create(phone, ['FINANCE'], [patna]);
    const me = (token: string) =>
      http().get('/api/v1/auth/me').auth(token, { type: 'bearer' });
    expect((await me(old)).status).toBe(401);
    expect(
      (await http().post('/api/v1/auth/quick-login').send({ phone })).status,
    ).toBe(401);
    expect((await me(await as(phone))).status).toBe(200);
  });

  it('anti case: staff need a branch, a real role and their own password', async () => {
    expect((await create('9000000005', ['FINANCE'], [])).status).toBe(400);
    expect((await create('9000000005', ['OWNER'], [patna])).status).toBe(400);
    expect(
      (await create('9000000005', ['FINANCE'], [String(new Types.ObjectId())]))
        .status,
    ).toBe(400);
    expect((await create('9000000001', ['FINANCE'], [patna])).status).toBe(409);
  });

  it('taking the roles away ends the access at once', async () => {
    const { body } = await create('9000000006', ['FINANCE'], [patna]);
    const token = await as('9000000006');
    await http()
      .put(`/api/v1/admin/staff/${body._id}/access`)
      .auth(admin, { type: 'bearer' })
      .send({ staffRoles: [], branchIds: [] });
    expect(
      (
        await http()
          .get('/api/v1/admin/cash-handovers')
          .auth(token, { type: 'bearer' })
      ).status,
    ).toBe(403);
  });

  it('changes a password only with the current one', async () => {
    await create('9000000007', ['STORES'], [patna]);
    const token = await as('9000000007');
    const change = (currentPassword: string, newPassword: string) =>
      http()
        .post('/api/v1/auth/change-password')
        .auth(token, { type: 'bearer' })
        .send({ currentPassword, newPassword });
    expect((await change('wrong', 'another-password')).status).toBe(400);
    expect((await change(PASSWORD, 'fixxer123')).status).toBe(400);
    expect((await change(PASSWORD, 'another-password')).status).toBe(201);
    expect((await login('9000000007')).status).toBe(401);
    expect((await login('9000000007', 'another-password')).status).toBe(201);
  });
});
