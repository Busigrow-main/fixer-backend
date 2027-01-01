process.env.JWT_SECRET ||= 'test-jwt-secret-must-be-32-chars!!';
process.env.GOOGLE_CLIENT_ID ||= 'test-client';
import { INestApplication } from '@nestjs/common';
import { getConnectionToken, MongooseModule } from '@nestjs/mongoose';
import { Test } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { Connection } from 'mongoose';
import request from 'supertest';
import { App } from 'supertest/types';
import { HiringModule } from './hiring.module';

jest.setTimeout(60_000);

const PASSWORD = 'a-long-password';
const STEPS = {
  about: {
    fullName: 'Ravi Kumar',
    phone: '9876543210',
    whatsapp: true,
    email: 'ravi@fixxer.test',
  },
  address: {
    house: '12 Station Road',
    area: 'Kankarbagh',
    pincode: '800020',
    city: 'Patna',
    state: 'Bihar',
    travel: 'Up to 10 km',
    twoWheeler: true,
  },
  skills: {
    appliances: ['AC', 'Refrigerator', 'Deep freezer'],
    work: ['Gas charging'],
    brands: ['LG', 'Voltas'],
  },
  experience: { years: '3 to 5 years', education: 'ITI', summary: 'Split AC' },
  work: {
    has: ['Smartphone', 'Aadhaar card'],
  },
};
type StepName = keyof typeof STEPS;
const NAMES = Object.keys(STEPS) as StepName[];

describe('technician hiring', () => {
  let mongo: MongoMemoryReplSet;
  let app: INestApplication<App>;
  let db: Connection;
  let admin: string;
  let customer: string;

  type Method = 'get' | 'post' | 'put' | 'delete';
  const call = (token: string, method: Method, path: string, body?: object) => {
    const req = request(app.getHttpServer())[method](`/api/v1/${path}`);
    if (token) void req.auth(token, { type: 'bearer' });
    return req.send(body);
  };
  /** The anonymous draft token a browser would keep. Stable per person here. */
  const idOf = (person: string) => `draft-0000-0000-${person}`;
  const apply = (
    draftId: string,
    method: Method,
    path: string,
    body?: object,
  ) =>
    request(app.getHttpServer())
      [method](`/api/v1/${path}`)
      .set('X-Application-Draft', draftId)
      .send(body);
  const save = (
    person: string,
    step: StepName,
    answers: object = STEPS[step],
  ) => apply(idOf(person), 'put', `hiring/application/steps/${step}`, answers);
  const submit = (person: string, body?: object) =>
    apply(idOf(person), 'post', 'hiring/application/submit', body);
  const mine = (person: string) =>
    apply(idOf(person), 'get', 'hiring/application');
  const discard = (person: string) =>
    apply(idOf(person), 'delete', 'hiring/application');
  const stored = (person: string) =>
    db.collection('technician_applications').findOne({ draftId: idOf(person) });
  /** Someone who has sent a full application. */
  const applied = async (person: string, about: object = {}) => {
    for (const step of NAMES)
      await save(person, step, {
        ...STEPS[step],
        ...(step === 'about' && about),
      }).expect(200);
    await submit(person).expect(200);
    return { person, id: String((await stored(person))!._id) };
  };
  const asAdmin = (method: Method, path: string, body?: object): request.Test =>
    call(admin, method, `admin/hiring${path}`, body);
  const move = (id: string, to: string) =>
    asAdmin('post', `/${id}/move`, { to });
  const settings = (change: object = {}) =>
    asAdmin('put', '/settings', {
      open: true,
      questions: {},
      appliances: ['AC', 'Refrigerator', 'Deep freezer'],
      brands: ['LG', 'Voltas'],
      ...change,
    });

  beforeAll(async () => {
    mongo = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    const module = await Test.createTestingModule({
      imports: [MongooseModule.forRoot(mongo.getUri()), HiringModule],
    }).compile();
    app = module.createNestApplication();
    await app.init();
    db = app.get(getConnectionToken());
    await Promise.all(Object.values(db.models).map((model) => model.init()));
    await db.collection('users').insertMany([
      {
        phone: '9000000001',
        role: 'ADMIN',
        fullName: 'Owner',
        passwordHash: await bcrypt.hash(PASSWORD, 4),
      },
      {
        phone: '9000000002',
        role: 'CUSTOMER',
        fullName: 'Not an admin',
        passwordHash: await bcrypt.hash(PASSWORD, 4),
      },
    ]);
    const login = (phone: string) =>
      call('', 'post', 'auth/login', { phone, password: PASSWORD });
    admin = (await login('9000000001')).body.access_token;
    customer = (await login('9000000002')).body.access_token;
  });
  afterEach(async () => {
    await Promise.all(
      ['technician_applications', 'hiring_settings', 'technicians'].map(
        (name) => db.collection(name).deleteMany({}),
      ),
    );
  });
  afterAll(async () => {
    await app?.close();
    await mongo?.stop();
  });

  describe('the public form', () => {
    it('shows the questions to anyone, without personal data', async () => {
      const { body } = await call('', 'get', 'hiring/form').expect(200);
      expect(body.open).toBe(true);
      expect(body.questions.email).toBe('OPTIONAL');
      expect(body.choices.appliances).toContain('AC');
      expect(body).not.toHaveProperty('lastNumber');
    });

    it('needs a valid draft id to save, read or send', async () => {
      // No X-Application-Draft header at all.
      await call(
        '',
        'put',
        'hiring/application/steps/about',
        STEPS.about,
      ).expect(400);
      await call('', 'get', 'hiring/application').expect(400);
      await call('', 'post', 'hiring/application/submit').expect(400);
      // A malformed token is refused too.
      await apply('short', 'put', 'hiring/application/steps/about', {}).expect(
        400,
      );
    });

    it('starts empty for a fresh draft id, with no sign-in', async () => {
      const { body } = await mine('fresh').expect(200);
      expect(body).toMatchObject({
        sent: false,
        resumeAt: 'about',
        answers: { about: {} },
      });
      expect(await stored('fresh')).toBeNull();
    });
  });

  describe('saving step by step', () => {
    it('writes each step into one object and leaves the others alone', async () => {
      for (const [index, step] of NAMES.entries()) {
        await save('steps', step).expect(200);
        const doc = (await stored('steps'))!;
        expect(NAMES.filter((name) => doc[name])).toEqual(
          NAMES.slice(0, index + 1),
        );
        expect(doc[step]).toEqual(STEPS[step]);
        expect(doc.status).toBe('DRAFT');
      }
      expect(
        await db.collection('technician_applications').countDocuments(),
      ).toBe(1);
    });

    it('brings everything back for the same draft id, at the right step', async () => {
      await save('returns', 'about').expect(200);
      await save('returns', 'address').expect(200);
      const { body } = await mine('returns').expect(200);
      expect(body.resumeAt).toBe('skills');
      expect(body.answers.about).toEqual(STEPS.about);
      expect(body.answers.address).toEqual(STEPS.address);
    });

    it('keeps a half-filled step and says what is missing', async () => {
      const { body } = await save('half', 'about', {
        fullName: 'Ravi',
        phone: '98765',
      }).expect(200);
      expect(body.problems.about).toEqual({
        phone: 'INVALID',
      });
      expect(body.answers.about.phone).toBe('98765');
      expect(body.resumeAt).toBe('about');
    });

    it('changes an earlier step without touching later ones', async () => {
      for (const step of NAMES) await save('edits', step).expect(200);
      await save('edits', 'address', {
        ...STEPS.address,
        area: 'Danapur',
      }).expect(200);
      const doc = (await stored('edits'))!;
      expect(doc.address.area).toBe('Danapur');
      expect(doc.skills).toEqual(STEPS.skills);
    });

    it('makes one object when two steps are first saved together', async () => {
      const results = await Promise.all(
        NAMES.map((step) => save('double', step)),
      );
      expect(results.map((r) => r.status)).toEqual([200, 200, 200, 200, 200]);
      const docs = await db
        .collection('technician_applications')
        .find()
        .toArray();
      expect(docs).toHaveLength(1);
      expect(NAMES.every((step) => docs[0][step])).toBe(true);
    });

    it('refuses unknown steps, whole-form payloads and hidden fields', async () => {
      await apply(
        idOf('bad'),
        'put',
        'hiring/application/steps/status',
        {},
      ).expect(404);
      await save('bad', 'about', STEPS).expect(400);
      await save('bad', 'about', { status: 'SELECTED' }).expect(400);
      expect(await stored('bad')).toBeNull();
    });

    it('never shows one draft the answers of another', async () => {
      await save('one', 'about').expect(200);
      const { body } = await mine('two').expect(200);
      expect(JSON.stringify(body)).not.toContain('Ravi');
    });

    it('lets a person delete unsent answers, but not a sent form', async () => {
      await save('leaves', 'about').expect(200);
      await discard('leaves').expect(200, { deleted: true });
      expect(await stored('leaves')).toBeNull();
      await applied('stays');
      await discard('stays').expect(200, { deleted: false });
      expect(await stored('stays')).not.toBeNull();
    });
  });

  describe('sending', () => {
    it('gives a number, records the time and starts the history', async () => {
      await applied('sender');
      const doc = (await stored('sender'))!;
      expect(doc).toMatchObject({ status: 'NEW', number: 'FT-0001' });
      expect(doc.submittedAt).toBeInstanceOf(Date);
      expect(doc.history).toHaveLength(1);
      await applied('next');
      expect((await stored('next'))!.number).toBe('FT-0002');
      // The applicant sees the number, never the stage, score or notes.
      const { body } = await mine('sender');
      expect(body).toEqual({ sent: true, number: 'FT-0001' });
    });

    it('refuses an unfinished form and names the steps', async () => {
      await submit('early').expect(400);
      await save('early', 'about').expect(200);
      const { body } = await submit('early').expect(400);
      expect(Object.keys(body.problems)).toEqual([
        'address',
        'skills',
        'experience',
      ]);
      expect((await stored('early'))!.status).toBe('DRAFT');
    });

    it('drops a submission whose honeypot is filled', async () => {
      for (const step of NAMES) await save('bot', step);
      await submit('bot', { hp: 'http://spam.example' }).expect(400);
      expect((await stored('bot'))!.status).toBe('DRAFT');
      // The same draft sends fine once the trap field is empty.
      await submit('bot', { hp: '' }).expect(200);
      expect((await stored('bot'))!.status).toBe('NEW');
    });

    it('sends once when the button is pressed twice', async () => {
      for (const step of NAMES) await save('twice', step);
      const [a, b] = await Promise.all([submit('twice'), submit('twice')]);
      expect([a.status, b.status]).toEqual([200, 200]);
      expect(a.body.number).toBe(b.body.number);
      expect((await stored('twice'))!.history).toHaveLength(1);
    });

    it('locks the answers after sending', async () => {
      await applied('locked');
      await save('locked', 'about', { fullName: 'Someone else' }).expect(409);
      expect((await stored('locked'))!.about.fullName).toBe('Ravi Kumar');
    });
  });

  describe('form settings', () => {
    it('closes the form for new saves and sending, and keeps drafts', async () => {
      await save('closed', 'about').expect(200);
      await settings({ open: false }).expect(200);
      const res = await save('closed', 'address').expect(403);
      expect(res.body.code).toBe('FORM_CLOSED');
      await submit('closed').expect(403);
      expect((await stored('closed'))!.about).toEqual(STEPS.about);
      await settings().expect(200);
      await save('closed', 'address').expect(200);
    });

    it('checks saved answers against the questions of today', async () => {
      for (const step of NAMES) await save('changed', step);
      await settings({
        questions: { reference: 'REQUIRED', summary: 'HIDDEN' },
        appliances: ['AC'],
      }).expect(200);
      const { body } = await submit('changed').expect(400);
      expect(body.problems).toEqual({
        experience: { referenceName: 'REQUIRED', referencePhone: 'REQUIRED' },
      });
      await save('changed', 'experience', {
        ...STEPS.experience,
        referenceName: 'Amit',
        referencePhone: '9000000009',
      });
      await submit('changed').expect(200);
      const doc = (await stored('changed'))!;
      expect(doc.skills.appliances).toEqual(['AC']);
      expect(doc.experience).not.toHaveProperty('summary');
    });

    it('refuses settings that would break the form', async () => {
      await settings({ appliances: [] }).expect(400);
      await settings({ appliances: ['AC', ' ac '] }).expect(400);
      await settings({ questions: { tools: 'HIDDEN' } }).expect(400);
      await settings({ questions: { email: 'MAYBE' } }).expect(400);
      await settings({ questions: { certificates: 'REQUIRED' } }).expect(400);
    });

    it('does not restart the numbers when settings are saved', async () => {
      await applied('before');
      await settings().expect(200);
      await applied('after');
      expect((await stored('after'))!.number).toBe('FT-0002');
    });
  });

  describe('hiring team', () => {
    it('is for admins only', async () => {
      const { id } = await applied('outsider');
      for (const who of ['', customer]) {
        const status = who ? 403 : 401;
        await call(who, 'get', 'admin/hiring').expect(status);
        await call(who, 'get', `admin/hiring/${id}`).expect(status);
        await call(who, 'delete', `admin/hiring/${id}`).expect(status);
        await call(who, 'put', 'admin/hiring/settings', {}).expect(status);
      }
    });

    it('lists, counts, searches and filters sent forms', async () => {
      await applied('ravi');
      const asha = await applied('asha', {
        fullName: 'Asha Devi',
        phone: '9123456780',
      });
      await move(asha.id, 'CALLED').expect(201);
      await save('draft', 'about', { fullName: 'Hidden Draft' }).expect(200);

      const list = async (query: string) =>
        (await asAdmin('get', query).expect(200)).body;
      const all = await list('');
      expect(all).toMatchObject({
        total: 2,
        unsent: 1,
        counts: { NEW: 1, CALLED: 1 },
      });
      expect(JSON.stringify(all)).not.toContain('Hidden Draft');
      expect((await list('?stage=CALLED')).data[0].about.fullName).toBe(
        'Asha Devi',
      );
      expect((await list('?q=asha')).total).toBe(1);
      expect((await list('?q=91234')).total).toBe(1);
      expect((await list('?q=kankar')).total).toBe(2);
      expect((await list('?q=.*')).total).toBe(0);
      expect((await list('?appliance=AC')).total).toBe(2);
      expect((await list('?appliance=Chimney')).total).toBe(0);
      expect((await list('?page=2')).data).toHaveLength(0);
      await asAdmin('get', '?stage=DRAFT').expect(400);
      await asAdmin('get', '?q[$ne]=x').expect(400);
    });

    it('does not open an unsent form, or leak its draft token', async () => {
      await save('peek', 'about').expect(200);
      const id = String((await stored('peek'))!._id);
      await asAdmin('get', `/${id}`).expect(404);
      await asAdmin('delete', `/${id}`).expect(404);
      await asAdmin('get', '/not-an-id').expect(404);
    });

    it('takes a person through every stage into Technicians', async () => {
      const { id } = await applied('hired');
      await move(id, 'CALLED').expect(201);
      await move(id, 'SKILL_TEST').expect(201);
      await move(id, 'DOCUMENTS').expect(400);
      await asAdmin('put', `/${id}/checks`, { skillScore: 5 }).expect(200);
      await move(id, 'DOCUMENTS').expect(400);
      await asAdmin('put', `/${id}/checks`, { skillScore: 8 }).expect(200);
      await move(id, 'DOCUMENTS').expect(201);
      await asAdmin('put', `/${id}/checks`, {
        documents: ['ID', 'PAN'],
      }).expect(200);
      await move(id, 'SELECTED').expect(400);
      expect(await db.collection('technicians').countDocuments()).toBe(0);
      await asAdmin('put', `/${id}/checks`, {
        documents: ['ID', 'PAN', 'BANK'],
      }).expect(200);
      const { body } = await move(id, 'SELECTED').expect(201);
      expect(body.status).toBe('SELECTED');
      // The admin view never carries the applicant's draft token.
      expect(body).not.toHaveProperty('draftId');

      const technician = await db.collection('technicians').findOne();
      expect(String(technician!._id)).toBe(body.technicianId);
      expect(technician).toMatchObject({
        name: 'Ravi Kumar',
        phone: '9876543210',
        email: 'ravi@fixxer.test',
        employmentType: 'FIXXER_STAFF',
        skills: ['AC', 'Refrigerator', 'Deep freezer'],
        serviceCategories: ['ac-repair', 'refrigerator'],
        experienceYears: 3,
        isActive: true,
        idVerified: true,
        address: '12 Station Road, Kankarbagh, Patna, Bihar, 800020',
      });
      // A pincode here would hide them from jobs in every other area.
      expect(technician).not.toHaveProperty('pincode');
      expect(body.history.map((h: { text: string }) => h.text)).toEqual([
        'Application received',
        'Moved to Called',
        'Moved to Skill test',
        'Skill test score: 5 out of 10',
        'Skill test score: 8 out of 10',
        'Moved to Documents',
        'Documents seen: 2',
        'Documents seen: 3',
        'Selected and added to Technicians',
      ]);
      expect(body.history[1].by).toBe('Owner');
    });

    const ready = async (person: string, about?: object) => {
      const { id } = await applied(person, about);
      await db.collection('technician_applications').updateOne(
        { draftId: idOf(person) },
        {
          $set: {
            status: 'DOCUMENTS',
            documents: ['ID', 'PAN', 'BANK'],
          },
        },
      );
      return id;
    };

    it('changes nothing when the mobile number is already a technician', async () => {
      await db
        .collection('technicians')
        .insertOne({ name: 'Old', phone: '9876543210' });
      const id = await ready('same');
      await move(id, 'SELECTED').expect(409);
      const doc = (await stored('same'))!;
      expect(doc.status).toBe('DOCUMENTS');
      expect(doc.technicianId).toBeUndefined();
      expect(doc.history).toHaveLength(1);
    });

    it('adds one technician when the button is pressed twice', async () => {
      const id = await ready('fast');
      const results = await Promise.all([
        move(id, 'SELECTED'),
        move(id, 'SELECTED'),
      ]);
      expect(results.map((r) => r.status).sort()).toEqual([201, 409]);
      expect(await db.collection('technicians').countDocuments()).toBe(1);
    });

    it('cannot skip a stage or move twice', async () => {
      const { id } = await applied('skips');
      await move(id, 'SKILL_TEST').expect(409);
      await move(id, 'SELECTED').expect(409);
      await move(id, 'NEW').expect(400);
      await move(id, 'CALLED').expect(201);
      await move(id, 'CALLED').expect(409);
    });

    it('rejects with a reason, and can open it again', async () => {
      const { id } = await applied('rejected');
      await asAdmin('post', `/${id}/reject`, { reason: 'Because' }).expect(400);
      await asAdmin('post', `/${id}/reject`, {
        reason: 'Lives too far away',
      }).expect(201);
      await move(id, 'CALLED').expect(409);
      await asAdmin('put', `/${id}/checks`, { skillScore: 9 }).expect(409);
      const { body } = await asAdmin('post', `/${id}/reopen`).expect(201);
      expect(body.status).toBe('NEW');
      expect(body).not.toHaveProperty('rejectReason');
      expect(body.history).toHaveLength(3);
      await asAdmin('post', `/${id}/reopen`).expect(409);
    });

    it('adds notes to the history without changing old entries', async () => {
      const { id } = await applied('noted');
      await asAdmin('post', `/${id}/notes`, { text: '   ' }).expect(400);
      await asAdmin('post', `/${id}/notes`, { text: ' Speaks well ' }).expect(
        201,
      );
      const { body } = await asAdmin('post', `/${id}/notes`, {
        text: 'Call after 11',
      }).expect(201);
      expect(body.history).toMatchObject([
        { text: 'Application received', by: 'Form' },
        { text: 'Speaks well', by: 'Owner', note: true },
        { text: 'Call after 11', by: 'Owner', note: true },
      ]);
    });

    it('refuses wrong scores and documents', async () => {
      const { id } = await applied('checks');
      const checks = (body: object) => asAdmin('put', `/${id}/checks`, body);
      await checks({}).expect(400);
      await checks({ skillScore: 11 }).expect(400);
      await checks({ skillScore: 7.5 }).expect(400);
      await checks({ documents: ['PASSPORT'] }).expect(400);
      await checks({ status: 'SELECTED' }).expect(400);
    });

    it('deletes a person on request, who may then apply again', async () => {
      const { id } = await applied('forget');
      await asAdmin('delete', `/${id}`).expect(200);
      expect(await stored('forget')).toBeNull();
      await save('forget', 'about').expect(200);
    });
  });
});
