import { countryByCode, isCountry, isValidPhone } from '@/lib/countries';

/**
 * The landing page's "tell us about you" form: its options and its rules.
 * Read by the modal AND by /api/visitor, so the browser and the server cannot
 * disagree about what is valid.
 */
export const OTHER = 'Other';

export const PROFESSIONS = [
  'Working Professional (Corporate / Salaried Employee)',
  'Business Owner / Entrepreneur',
  'Self-Employed Professional / Freelancer',
  'Competitive / Aspiring Bodybuilder',
  'Fitness Trainer / Coach',
  'Student',
  OTHER,
] as const;

export type VisitorAnswers = {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  profession: string;
  professionOther: string;
};

export type VisitorField = 'name' | 'email' | 'phone' | 'profession' | 'professionOther';
export type VisitorErrors = Partial<Record<VisitorField, string>>;

/* Letters in any script, plus the marks, spaces, dots, hyphens and apostrophes
   real names carry. Digits and symbols are a typo or a bot. */
const NAME = /^\p{L}[\p{L}\p{M}\s.'’-]*$/u;
const EMAIL = /^[a-z0-9](?:[a-z0-9._%+-]*[a-z0-9_+-])?@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,24}$/i;
const PROFESSION = /^\p{L}[\p{L}\p{M}\p{N}\s.,&/()'’-]*$/u;

export const tidy = (v: string) => v.trim().replace(/\s+/g, ' ');

export function validateVisitor(a: VisitorAnswers): VisitorErrors {
  const e: VisitorErrors = {};

  const name = tidy(a.name);
  if (!name) e.name = 'Please enter your name.';
  else if (name.length < 2 || name.length > 80 || !NAME.test(name))
    e.name = 'Please enter a valid name, using letters only.';

  const email = a.email.trim();
  if (!email) e.email = 'Please enter your email address.';
  else if (email.length > 160 || email.includes('..') || !EMAIL.test(email))
    e.email = 'Please enter a valid email address, like you@example.com.';

  if (!a.phone.trim()) e.phone = 'Please enter your WhatsApp number.';
  else if (!isCountry(a.countryCode) || !isValidPhone(a.countryCode, a.phone))
    e.phone =
      a.countryCode === 'IN'
        ? 'Please enter a valid 10-digit mobile number.'
        : `Please enter a valid mobile number for ${countryByCode(a.countryCode).name}.`;

  if (!(PROFESSIONS as readonly string[]).includes(a.profession))
    e.profession = 'Please choose the option that fits you best.';
  else if (a.profession === OTHER) {
    const other = tidy(a.professionOther);
    if (!other) e.professionOther = 'Please tell us your profession.';
    else if (other.length < 2 || other.length > 80 || !PROFESSION.test(other))
      e.professionOther = 'Please enter a valid profession.';
  }
  return e;
}
