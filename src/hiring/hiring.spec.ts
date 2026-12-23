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

/** Google's own check is replaced: the "token" is the person's Google id. */
jest.mock('google-auth-library', () => ({
  OAuth2Client: class {
    verifyIdToken({ idToken }: { idToken: string }) {
      return Promise.resolve({
        getPayload: () => ({
          sub: idToken,
          email: `${idToken}@gmail.com`,
          email_verified: true,
          name: 'Google Name',
        }),
      });
    }
  },
}));
jest.setTimeout(60_000);

const PASSWORD = 'a-long-password';
const STEPS = {
  about: {
    fullName: 'Ravi Kumar',
    phone: '9876543210',
    whatsapp: true,
    dob: '1995-04-02',
    languages: ['Hindi'],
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
    joinAs: 'Full-time with Fixxer',
    startWhen: 'Right away',
    has: ['Smartphone', 'Aadhaar card'],
    consent: true,
  },
};
type StepName = keyof typeof STEPS;
const NAMES = Object.keys(STEPS) as StepName[];

describe('technician hiring', () => {
  let mongo: MongoMemoryReplSet;
  let app: INestApplication<App>;
  let db: Connection;
  let admin: string;

  type Method = 'get' | 'post' | 'put' | 'delete';
  const call = (token: string, method: Method, path: string, body?: object) => {
    const req = request(app.getHttpServer())[method](`/api/v1/${path}`);
    if (token) void req.auth(token, { type: 'bearer' });
    return req.send(body);
  };
  const google = async (person: string) => {
    const res = await call('', 'post', 'auth/google', { idToken: person });
    if (!res.body.access_token) throw new Error(JSON.stringify(res.body));
    return res.body.access_token as string;
  };
  const save = (token: string, step: StepName, answers: object = STEPS[step]) =>
    call(token, 'put', `hiring/application/steps/${step}`, answers);
  const submit = (token: string) =>
    call(token, 'post', 'hiring/application/submit');
  const stored = (person: string) =>
    db
      .collection('technician_applications')
      .findOne({ accountEmail: `${person}@gmail.com` });
  /** Someone who has sent a full application. */
  const applied = async (person: string, about: object = {}) => {
    const token = await google(person);
    for (const step of NAMES)
      await save(token, step, {
        ...STEPS[step],
        ...(step === 'about' && about),
      }).expect(200);
    await submit(token).expect(200);
    return { token, id: String((await stored(person))!._id) };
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
    await db.collection('users').insertOne({
      phone: '9000000001',
      role: 'ADMIN',
      fullName: 'Owner',
      passwordHash: await bcrypt.hash(PASSWORD, 4),
    });
    const res = await call('', 'post', 'auth/login', {
      phone: '9000000001',
      password: PASSWORD,
    });
    admin = res.body.access_token;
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

  describe('signing in', () => {
    it('shows the questions to anyone, without personal data', async () => {
      const { body } = await call('', 'get', 'hiring/form').expect(200);
      expect(body.open).toBe(true);
      expect(body.questions.email).toBe('OPTIONAL');
      expect(body.choices.appliances).toContain('AC');
      expect(body).not.toHaveProperty('lastNumber');
    });

    it('needs a login to save, read or send', async () => {
      await save('', 'about').expect(401);
      await call('', 'get', 'hiring/application').expect(401);
      await submit('').expect(401);
    });

    it('refuses a phone login, even into the same Google account', async () => {
      const token = await google('phoned');
      await save(token, 'about').expect(200);
      await db
        .collection('users')
        .updateOne(
          { email: 'phoned@gmail.com' },
          { $set: { phone: '9111111111' } },
        );
      const quick = await call('', 'post', 'auth/quick-login', {
        phone: '9111111111',
      }).expect(201);
      const res = await call(
        quick.body.access_token,
        'get',
        'hiring/application',
      ).expect(403);
      expect(res.body.code).toBe('GOOGLE_LOGIN_REQUIRED');
      expect(JSON.stringify(res.body)).not.toContain('Ravi');
    });

    it('starts with the name and email of the Google account', async () => {
      const { body } = await call(
        await google('fresh'),
        'get',
        'hiring/application',
      ).expect(200);
      expect(body).toMatchObject({
        sent: false,
        resumeAt: 'about',
        answers: {
          about: { fullName: 'Google Name', email: 'fresh@gmail.com' },
        },
      });
      expect(await stored('fresh')).toBeNull();
    });
  });

  describe('saving step by step', () => {
    it('writes each step into one object and leaves the others alone', async () => {
      const token = await google('steps');
      for (const [index, step] of NAMES.entries()) {
        await save(token, step).expect(200);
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

    it('brings everything back after a new login, at the right step', async () => {
      const first = await google('returns');
      await save(first, 'about').expect(200);
      await save(first, 'address').expect(200);
      const { body } = await call(
        await google('returns'),
        'get',
        'hiring/application',
      ).expect(200);
      expect(body.resumeAt).toBe('skills');
      expect(body.answers.about).toEqual(STEPS.about);
      expect(body.answers.address).toEqual(STEPS.address);
    });

    it('keeps a half-filled step and says what is missing', async () => {
      const token = await google('half');
      const { body } = await save(token, 'about', {
        fullName: 'Ravi',
        phone: '98765',
      }).expect(200);
      expect(body.problems.about).toEqual({
        phone: 'INVALID',
        dob: 'REQUIRED',
      });
      expect(body.answers.about.phone).toBe('98765');
      expect(body.resumeAt).toBe('about');
    });

    it('changes an earlier step without touching later ones', async () => {
      const token = await google('edits');
      for (const step of NAMES) await save(token, step).expect(200);
      await save(token, 'address', {
        ...STEPS.address,
        area: 'Danapur',
      }).expect(200);
      const doc = (await stored('edits'))!;
      expect(doc.address.area).toBe('Danapur');
      expect(doc.skills).toEqual(STEPS.skills);
    });

    it('makes one object when two steps are first saved together', async () => {
      const token = await google('double');
      const results = await Promise.all(NAMES.map((step) => save(token, step)));
      expect(results.map((r) => r.status)).toEqual([200, 200, 200, 200, 200]);
      const docs = await db
        .collection('technician_applications')
        .find()
        .toArray();
      expect(docs).toHaveLength(1);
      expect(NAMES.every((step) => docs[0][step])).toBe(true);
    });

    it('refuses unknown steps, whole-form payloads and hidden fields', async () => {
      const token = await google('bad');
      await call(token, 'put', 'hiring/application/steps/status', {}).expect(
        404,
      );
      await save(token, 'about', STEPS).expect(400);
      await save(token, 'about', { status: 'SELECTED' }).expect(400);
      expect(await stored('bad')).toBeNull();
    });

    it('never shows one person the answers of another', async () => {
      await save(await google('one'), 'about').expect(200);
      const { body } = await call(
        await google('two'),
        'get',
        'hiring/application',
      ).expect(200);
      expect(JSON.stringify(body)).not.toContain('Ravi');
    });

    it('lets a person delete unsent answers, but not a sent form', async () => {
      const token = await google('leaves');
      await save(token, 'about').expect(200);
      await call(token, 'delete', 'hiring/application').expect(200, {
        deleted: true,
      });
      expect(await stored('leaves')).toBeNull();
      const sent = await applied('stays');
      await call(sent.token, 'delete', 'hiring/application').expect(200, {
        deleted: false,
      });
      expect(await stored('stays')).not.toBeNull();
    });
  });

  describe('sending', () => {
    it('gives a number, records the time and starts the history', async () => {
      const { token } = await applied('sender');
      const doc = (await stored('sender'))!;
      expect(doc).toMatchObject({ status: 'NEW', number: 'FT-0001' });
      expect(doc.submittedAt).toBeInstanceOf(Date);
      expect(doc.history).toHaveLength(1);
      await applied('next');
      expect((await stored('next'))!.number).toBe('FT-0002');
      // The applicant sees the number, never the stage, score or notes.
      const { body } = await call(token, 'get', 'hiring/application');
      expect(body).toEqual({ sent: true, number: 'FT-0001' });
    });

    it('refuses an unfinished form and names the steps', async () => {
      const token = await google('early');
      await submit(token).expect(400);
      await save(token, 'about').expect(200);
      const { body } = await submit(token).expect(400);
      expect(Object.keys(body.problems)).toEqual([
        'address',
        'skills',
        'experience',
        'work',
      ]);
      expect((await stored('early'))!.status).toBe('DRAFT');
    });

    it('refuses without consent', async () => {
      const token = await google('noconsent');
      for (const step of NAMES) await save(token, step);
      await save(token, 'work', { ...STEPS.work, consent: false });
      const { body } = await submit(token).expect(400);
      expect(body.problems).toEqual({ work: { consent: 'REQUIRED' } });
    });

    it('sends once when the button is pressed twice', async () => {
      const token = await google('twice');
      for (const step of NAMES) await save(token, step);
      const [a, b] = await Promise.all([submit(token), submit(token)]);
      expect([a.status, b.status]).toEqual([200, 200]);
      expect(a.body.number).toBe(b.body.number);
      expect((await stored('twice'))!.history).toHaveLength(1);
    });

    it('locks the answers after sending', async () => {
      const { token } = await applied('locked');
      await save(token, 'about', { fullName: 'Someone else' }).expect(409);
      expect((await stored('locked'))!.about.fullName).toBe('Ravi Kumar');
    });
  });

  describe('form settings', () => {
    it('closes the form for new saves and sending, and keeps drafts', async () => {
      const token = await google('closed');
      await save(token, 'about').expect(200);
      await settings({ open: false }).expect(200);
      const res = await save(token, 'address').expect(403);
      expect(res.body.code).toBe('FORM_CLOSED');
      await submit(token).expect(403);
      expect((await stored('closed'))!.about).toEqual(STEPS.about);
      await settings().expect(200);
      await save(token, 'address').expect(200);
    });

    it('checks saved answers against the questions of today', async () => {
      const token = await google('changed');
      for (const step of NAMES) await save(token, step);
      await settings({
        questions: { reference: 'REQUIRED', summary: 'HIDDEN' },
        appliances: ['AC'],
      }).expect(200);
      const { body } = await submit(token).expect(400);
      expect(body.problems).toEqual({
        experience: { referenceName: 'REQUIRED', referencePhone: 'REQUIRED' },
      });
      await save(token, 'experience', {
        ...STEPS.experience,
        referenceName: 'Amit',
        referencePhone: '9000000009',
      });
      await submit(token).expect(200);
      const doc = (await stored('changed'))!;
      expect(doc.skills.appliances).toEqual(['AC']);
      expect(doc.experience).not.toHaveProperty('summary');
    });

    it('refuses settings that would break the form', async () => {
      await settings({ appliances: [] }).expect(400);
      await settings({ appliances: ['AC', ' ac '] }).expect(400);
      await settings({ questions: { consent: 'HIDDEN' } }).expect(400);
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
      const { token, id } = await applied('outsider');
      for (const who of ['', token]) {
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
      await save(await google('draft'), 'about', {
        fullName: 'Hidden Draft',
      }).expect(200);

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

    it('does not open an unsent form', async () => {
      await save(await google('peek'), 'about').expect(200);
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

      const technician = await db.collection('technicians').findOne();
      expect(String(technician!._id)).toBe(body.technicianId);
      expect(technician).toMatchObject({
        name: 'Ravi Kumar',
        phone: '9876543210',
        email: 'hired@gmail.com',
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
        { accountEmail: `${person}@gmail.com` },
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
      const { id, token } = await applied('forget');
      await asAdmin('delete', `/${id}`).expect(200);
      expect(await stored('forget')).toBeNull();
      await save(token, 'about').expect(200);
    });
  });
});
