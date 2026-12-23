import { isValidCalendarDate } from '../common/calendar-date';
import { plainText } from '../common/sanitize';

/** The technician application form: its steps, its questions and its rules. */
export const STEPS = [
  'about',
  'address',
  'skills',
  'experience',
  'work',
] as const;
export type Step = (typeof STEPS)[number];
export type Answers = Record<string, string | boolean | string[]>;
export type Application = Partial<Record<Step, Answers>>;

/** Fixed lists. The web form shows these, so they live only here. */
export const CHOICES = {
  languages: ['Hindi', 'English', 'Bhojpuri', 'Maithili', 'Magahi', 'Urdu'],
  state: ['Bihar', 'Jharkhand', 'Uttar Pradesh', 'West Bengal', 'Other'],
  travel: [
    'Up to 5 km',
    'Up to 10 km',
    'Up to 20 km',
    'Anywhere in Patna',
    'Outside Patna too',
  ],
  work: [
    'Gas charging',
    'AC fitting and removal',
    'Electrical wiring',
    'Circuit board repair',
    'Compressor change',
    'Copper pipe brazing',
    'Inverter models',
    'Motor and drum work',
  ],
  years: [
    'No experience yet',
    'Less than 1 year',
    '1 to 3 years',
    '3 to 5 years',
    '5 to 10 years',
    'More than 10 years',
  ],
  education: [
    'Below Class 8',
    'Class 8 pass',
    'Class 10 pass',
    'Class 12 pass',
    'ITI',
    'Diploma',
    'Degree',
  ],
  certificates: [
    'ITI: refrigeration and AC',
    'ITI: electrician',
    'Government skill certificate',
    'Brand training certificate',
  ],
  joinAs: [
    'Full-time with Fixxer',
    'As an independent partner',
    'Either is fine',
  ],
  startWhen: ['Right away', 'Within 15 days', 'Within 1 month', 'Later'],
  tools: [
    'Multimeter',
    'Clamp meter',
    'Gas gauge set',
    'Vacuum pump',
    'Brazing torch',
    'Drill machine',
  ],
  // Ticks only. The form never asks for ID or bank numbers.
  has: ['Smartphone', 'Aadhaar card', 'PAN card', 'Bank account'],
  heardFrom: [
    'Friend or relative',
    'Fixxer technician',
    'WhatsApp',
    'Facebook or Instagram',
    'Google',
    'Other',
  ],
};

export const LEVELS = ['REQUIRED', 'OPTIONAL', 'HIDDEN'] as const;
export type Level = (typeof LEVELS)[number];
/** Questions the admin can turn on, off or (when true) make required. */
export const QUESTIONS = {
  email: true,
  languages: true,
  work: false,
  brands: false,
  lastWorkplace: true,
  certificates: false,
  summary: true,
  reference: true,
  expectedPay: true,
  tools: false,
  heardFrom: true,
} as const;
export type Question = keyof typeof QUESTIONS;

export interface FormSettings {
  open: boolean;
  questions: Partial<Record<Question, Level>>;
  appliances: string[];
  brands: string[];
}
export const DEFAULT_SETTINGS: FormSettings = {
  open: true,
  questions: {},
  appliances: [
    'AC',
    'Refrigerator',
    'Washing machine',
    'Microwave',
    'Deep freezer',
    'Water purifier',
    'Geyser',
    'TV',
    'Chimney',
    'Other',
  ],
  brands: [
    'LG',
    'Samsung',
    'Whirlpool',
    'Godrej',
    'Voltas',
    'Daikin',
    'Blue Star',
    'Hitachi',
    'Haier',
    'IFB',
    'Panasonic',
    'Lloyd',
    'Bosch',
    'Carrier',
  ],
};
export const levelOf = (settings: FormSettings, question: Question): Level =>
  settings.questions[question] ?? 'OPTIONAL';

type List = keyof typeof CHOICES | 'appliances' | 'brands';
type Field = {
  /** text up to this many letters, one or many of a list, or a tick. */
  text?: number;
  one?: List;
  many?: List;
  tick?: true;
  always?: true;
  question?: Question;
  /** Belongs to a question but is never needed to answer it. */
  extra?: true;
  valid?: (value: string) => boolean;
};
const PHONE = /^[6-9]\d{9}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELDS: Record<Step, Record<string, Field>> = {
  about: {
    fullName: { text: 80, always: true },
    phone: { text: 20, always: true, valid: (v) => PHONE.test(v) },
    whatsapp: { tick: true },
    dob: { text: 10, always: true, valid: isValidCalendarDate },
    email: { text: 120, question: 'email', valid: (v) => EMAIL.test(v) },
    languages: { many: 'languages', question: 'languages' },
  },
  address: {
    house: { text: 120, always: true },
    area: { text: 120, always: true },
    pincode: { text: 10, always: true, valid: (v) => /^[1-9]\d{5}$/.test(v) },
    city: { text: 80, always: true },
    state: { one: 'state', always: true },
    travel: { one: 'travel', always: true },
    twoWheeler: { tick: true },
    licence: { tick: true },
  },
  skills: {
    appliances: { many: 'appliances', always: true },
    work: { many: 'work', question: 'work' },
    brands: { many: 'brands', question: 'brands' },
    otherBrand: { text: 80, question: 'brands', extra: true },
  },
  experience: {
    years: { one: 'years', always: true },
    lastWorkplace: { text: 120, question: 'lastWorkplace' },
    lastRole: { text: 80, question: 'lastWorkplace', extra: true },
    serviceCentre: { tick: true },
    education: { one: 'education', always: true },
    certificates: { many: 'certificates', question: 'certificates' },
    summary: { text: 500, question: 'summary' },
    referenceName: { text: 80, question: 'reference' },
    referencePhone: {
      text: 20,
      question: 'reference',
      valid: (v) => PHONE.test(v),
    },
  },
  work: {
    joinAs: { one: 'joinAs', always: true },
    startWhen: { one: 'startWhen', always: true },
    expectedPay: {
      text: 12,
      question: 'expectedPay',
      valid: (v) => /^[1-9]\d{2,6}$/.test(v),
    },
    tools: { many: 'tools', question: 'tools' },
    has: { many: 'has' },
    heardFrom: { one: 'heardFrom', question: 'heardFrom' },
    consent: { tick: true, always: true },
  },
};

const listOf = (settings: FormSettings, list: List): string[] =>
  list === 'appliances' || list === 'brands' ? settings[list] : CHOICES[list];

/** १२३ typed on a Hindi keyboard is 123. */
const digits = (value: string) =>
  value
    .replace(/[\u0966-\u096F]/g, (d) => String(d.charCodeAt(0) - 0x0966))
    .replace(/\D/g, '');

/** "RAVI KUMAR" and "ravi kumar" become "Ravi Kumar"; "McDonald" stays. */
const properName = (value: string) =>
  value === value.toLowerCase() || value === value.toUpperCase()
    ? value
        .toLowerCase()
        .replace(
          /(^|[\s.'-])(\p{L})/gu,
          (_, before: string, letter: string) =>
            `${before}${letter.toUpperCase()}`,
        )
    : value;

const FORMATS: Record<string, (value: string) => string> = {
  fullName: properName,
  referenceName: properName,
  city: properName,
  email: (value) => value.replace(/\s/g, '').toLowerCase(),
  // "+91 98765 43210" and "098765 43210" are the same number.
  phone: (value) => digits(value).replace(/^(?:91|0)(?=\d{10}$)/, ''),
  referencePhone: (value) => FORMATS.phone(value),
  pincode: digits,
  expectedPay: digits,
};

/**
 * One way of writing each answer, so lists, search and calls work. The web form
 * does the same before sending (app/lib/hiring.ts); a browser can be bypassed,
 * so the server never relies on it.
 */
function tidy(name: string, value: string, max: number): string {
  const text = value
    .normalize('NFC')
    // Invisible characters that come along with copied text.
    .replace(/[\u200B\u2060\uFEFF]/g, '')
    .replace(/[^\S\n]+/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .replace(/\n{3,}/g, '\n\n');
  const clean = plainText(
    name === 'summary' ? text : text.replace(/\n/g, ' '),
    max,
  ).replace(/ {2,}/g, ' ');
  return (FORMATS[name] ?? String)(clean);
}

export class BadAnswer extends Error {}

/**
 * Keeps what this step may hold. Half-typed text is kept, so nobody loses work;
 * `problemsIn` decides whether the step is finished. Choices that are no longer
 * offered are dropped. Anything that is not an answer to this step is refused.
 */
export function cleanStep(
  step: Step,
  input: unknown,
  settings: FormSettings,
): Answers {
  if (!input || typeof input !== 'object' || Array.isArray(input))
    throw new BadAnswer('Send the answers of one step');
  const answers: Answers = {};
  for (const [name, value] of Object.entries(input)) {
    if (!Object.hasOwn(FIELDS[step], name))
      throw new BadAnswer(`"${name.slice(0, 40)}" is not part of this step`);
    const field = FIELDS[step][name];
    if (field.question && levelOf(settings, field.question) === 'HIDDEN')
      continue;
    if (value === null || value === undefined) continue;
    if (field.many) {
      if (!Array.isArray(value)) throw new BadAnswer(`${name} must be a list`);
      answers[name] = listOf(settings, field.many).filter((option) =>
        value.includes(option),
      );
    } else if (field.tick) {
      if (typeof value !== 'boolean')
        throw new BadAnswer(`${name} must be yes or no`);
      answers[name] = value;
    } else {
      if (typeof value !== 'string')
        throw new BadAnswer(`${name} must be text`);
      if (field.one) {
        if (listOf(settings, field.one).includes(value)) answers[name] = value;
      } else {
        answers[name] = tidy(name, value, field.text ?? 200);
      }
    }
  }
  return answers;
}

export type Problem = 'REQUIRED' | 'INVALID' | 'UNDER_18';

/** Today in India, as YYYY-MM-DD. */
const today = () =>
  new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

/** Full years between two YYYY-MM-DD days. */
export function ageOn(dob: string, day = today()): number {
  const years = Number(day.slice(0, 4)) - Number(dob.slice(0, 4));
  return day.slice(5) < dob.slice(5) ? years - 1 : years;
}

/** What still has to be filled in or corrected in one step, by question. */
export function problemsIn(
  step: Step,
  answers: Answers | undefined,
  settings: FormSettings,
): Record<string, Problem> {
  const problems: Record<string, Problem> = {};
  for (const [name, field] of Object.entries(FIELDS[step])) {
    const level = field.question && levelOf(settings, field.question);
    if (level === 'HIDDEN') continue;
    const value = answers?.[name];
    const empty = Array.isArray(value) ? !value.length : !value;
    if (empty) {
      if (field.always || (level === 'REQUIRED' && !field.extra))
        problems[name] = 'REQUIRED';
    } else if (field.valid && !field.valid(value as string)) {
      problems[name] = 'INVALID';
    } else if (name === 'dob') {
      const age = ageOn(value as string);
      if (age > 100 || age < 0) problems[name] = 'INVALID';
      else if (age < 18) problems[name] = 'UNDER_18';
    }
  }
  return problems;
}

export const isStep = (value: string): value is Step =>
  (STEPS as readonly string[]).includes(value);
