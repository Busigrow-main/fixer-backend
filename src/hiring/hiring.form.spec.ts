import {
  ageOn,
  BadAnswer,
  cleanStep,
  DEFAULT_SETTINGS,
  type FormSettings,
  problemsIn,
} from './hiring.form';

const settings = (questions: FormSettings['questions'] = {}) => ({
  ...DEFAULT_SETTINGS,
  questions,
});
const about = (answers: object, given = settings()) =>
  problemsIn('about', cleanStep('about', answers, given), given);
const FULL = { fullName: 'Ravi Kumar', phone: '9876543210', dob: '1995-04-02' };

describe('hiring form rules', () => {
  beforeAll(() =>
    // 00:30 on 24 December in India, still 23 December in UTC.
    jest.useFakeTimers({ now: new Date('2026-12-23T19:00:00Z') }),
  );
  afterAll(() => jest.useRealTimers());

  it('lists every required question of an empty step', () => {
    expect(about({})).toEqual({
      fullName: 'REQUIRED',
      phone: 'REQUIRED',
      dob: 'REQUIRED',
    });
    expect(Object.keys(problemsIn('address', {}, settings()))).toEqual([
      'house',
      'area',
      'pincode',
      'city',
      'state',
      'travel',
    ]);
    expect(problemsIn('skills', {}, settings())).toEqual({
      appliances: 'REQUIRED',
    });
    expect(problemsIn('experience', {}, settings())).toEqual({
      years: 'REQUIRED',
      education: 'REQUIRED',
    });
    expect(problemsIn('work', { consent: false }, settings())).toEqual({
      joinAs: 'REQUIRED',
      startWhen: 'REQUIRED',
      consent: 'REQUIRED',
    });
  });

  it('accepts a finished step', () => {
    expect(about(FULL)).toEqual({});
  });

  it.each([
    ['+91 98765 43210', '9876543210'],
    ['098765-43210', '9876543210'],
    ['9198765432', '9198765432'],
  ])('reads the mobile number %s as %s', (typed, saved) => {
    expect(cleanStep('about', { phone: typed }, settings()).phone).toBe(saved);
  });

  it.each([
    ['about', 'fullName', '  RAVI   kumar ', 'RAVI kumar'],
    ['about', 'fullName', ' ravi  kumar', 'Ravi Kumar'],
    ['about', 'fullName', 'MD. ASIF', 'Md. Asif'],
    ['about', 'fullName', 'रवि  कुमार', 'रवि कुमार'],
    ['about', 'email', ' Ravi.K@Gmail.COM ', 'ravi.k@gmail.com'],
    ['about', 'phone', '\u200B९८७६५ ४३२१०', '9876543210'],
    ['address', 'city', 'PATNA', 'Patna'],
    ['address', 'pincode', '800 020', '800020'],
    ['address', 'house', ' 12,\n Station   Road ', '12, Station Road'],
    [
      'experience',
      'summary',
      'Split AC \n\n\n\n gas  leak',
      'Split AC\n\ngas leak',
    ],
    ['work', 'expectedPay', '₹ 18,000', '18000'],
  ] as const)('formats %s %s %j as %j', (step, name, typed, saved) => {
    expect(cleanStep(step, { [name]: typed }, settings())[name]).toBe(saved);
  });

  it('gives the same result when cleaned twice', () => {
    const once = cleanStep(
      'about',
      { fullName: ' ravi  k ', phone: '+919876543210' },
      settings(),
    );
    expect(cleanStep('about', once, settings())).toEqual(once);
  });

  it.each(['98765', '1234567890', '98765432101'])(
    'keeps the wrong mobile number %s but asks to correct it',
    (phone) => {
      expect(cleanStep('about', { phone }, settings()).phone).toBe(phone);
      expect(about({ ...FULL, phone })).toEqual({ phone: 'INVALID' });
    },
  );

  it.each([
    ['2008-12-24', undefined, '18 today in India'],
    ['2008-12-25', 'UNDER_18', '18 tomorrow'],
    ['2026-02-31', 'INVALID', 'not a real day'],
    ['2030-01-01', 'INVALID', 'in the future'],
    ['1900-01-01', 'INVALID', 'over 100'],
  ])('date of birth %s gives %s (%s)', (dob, problem, _why) => {
    expect(about({ ...FULL, dob }).dob).toBe(problem);
  });

  it('counts full years', () => {
    expect(ageOn('2000-06-15', '2026-06-14')).toBe(25);
    expect(ageOn('2000-06-15', '2026-06-15')).toBe(26);
  });

  it.each([
    ['address', { pincode: '012345' }, 'pincode'],
    ['address', { pincode: '80002' }, 'pincode'],
    ['about', { email: 'ravi@' }, 'email'],
    ['work', { expectedPay: '12' }, 'expectedPay'],
    ['experience', { referencePhone: '12' }, 'referencePhone'],
  ] as const)('%s %j is marked wrong', (step, answers, name) => {
    const saved = cleanStep(step, answers, settings());
    expect(problemsIn(step, saved, settings())[name]).toBe('INVALID');
  });

  it('refuses anything that is not an answer to the step', () => {
    const bad = (step: 'about' | 'skills', input: unknown) => () =>
      cleanStep(step, input, settings());
    expect(bad('about', { status: 'SELECTED' })).toThrow(BadAnswer);
    expect(bad('about', { pincode: '800020' })).toThrow(BadAnswer);
    expect(bad('about', { constructor: 'x' })).toThrow(BadAnswer);
    expect(bad('about', { fullName: { $gt: '' } })).toThrow(BadAnswer);
    expect(bad('about', { whatsapp: 'yes' })).toThrow(BadAnswer);
    expect(bad('skills', { appliances: 'AC' })).toThrow(BadAnswer);
    expect(bad('about', ['x'])).toThrow(BadAnswer);
    expect(bad('about', undefined)).toThrow(BadAnswer);
  });

  it('drops choices that are not offered, removes tags, limits length', () => {
    expect(
      cleanStep('skills', { appliances: ['AC', 'Rocket'] }, settings()),
    ).toEqual({ appliances: ['AC'] });
    expect(cleanStep('address', { state: 'Mars' }, settings())).toEqual({});
    const { summary } = cleanStep(
      'experience',
      { summary: `<b>AC</b> ${'x'.repeat(900)}` },
      settings(),
    );
    expect(summary).toMatch(/^AC x/);
    expect(summary).toHaveLength(500);
  });

  it('follows the admin: required is enforced, hidden is not stored', () => {
    const required = settings({ reference: 'REQUIRED', email: 'REQUIRED' });
    expect(about(FULL, required)).toEqual({ email: 'REQUIRED' });
    expect(problemsIn('experience', {}, required)).toMatchObject({
      referenceName: 'REQUIRED',
      referencePhone: 'REQUIRED',
    });
    const hidden = settings({ email: 'HIDDEN' });
    expect(cleanStep('about', { email: 'a@b.co' }, hidden)).toEqual({});
    expect(
      problemsIn('experience', {}, settings({ lastWorkplace: 'REQUIRED' })),
    ).not.toHaveProperty('lastRole');
  });
});
