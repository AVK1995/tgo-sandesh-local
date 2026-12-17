'use client';

/**
 * Carries the visitor form's name, email and phone to /checkout, so someone
 * who already gave them does not type them twice. Browser-side on purpose: the
 * checkout page is static and fills its own fields on mount.
 */
import { readCookie } from '@/lib/client-signals';
import { isCountry, nationalDigits } from '@/lib/countries';
import { tidy, type VisitorAnswers } from '@/lib/visitor';

const COOKIE = 'sr_visitor';
const MAX_AGE = 30 * 24 * 60 * 60;

export type SavedVisitor = {
  firstName: string;
  lastName: string;
  email: string;
  /** ISO 3166-1 alpha-2, upper case. */
  countryCode: string;
  /** National digits, no dial code. */
  phone: string;
};

/** Each save overwrites the last. A field left blank keeps its earlier value, so
 *  closing an empty form does not wipe what was given before. Name and phone
 *  each move as a unit: a new first name never keeps the old last name. */
export function saveVisitor(a: VisitorAnswers): void {
  const name = tidy(a.name);
  const email = a.email.trim().toLowerCase();
  const phone = nationalDigits(a.countryCode, a.phone);
  if (!name && !email && !phone) return;

  const before = readVisitor();
  const [firstName, ...rest] = name.split(' ');
  const saved: SavedVisitor = {
    firstName: name ? firstName : (before?.firstName ?? ''),
    lastName: name ? rest.join(' ') : (before?.lastName ?? ''),
    email: email || (before?.email ?? ''),
    countryCode: phone || !before ? a.countryCode : before.countryCode,
    phone: phone || (before?.phone ?? ''),
  };
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(saved))}; path=/; max-age=${MAX_AGE}; SameSite=Lax${secure}`;
}

export function readVisitor(): SavedVisitor | null {
  try {
    const v = JSON.parse(readCookie(COOKIE)) as Partial<Record<keyof SavedVisitor, unknown>>;
    const s = (x: unknown) => (typeof x === 'string' ? x : '');
    const countryCode = s(v.countryCode);
    if (!isCountry(countryCode)) return null;
    return {
      firstName: s(v.firstName),
      lastName: s(v.lastName),
      email: s(v.email),
      countryCode,
      phone: s(v.phone),
    };
  } catch {
    return null; // absent or unreadable
  }
}
