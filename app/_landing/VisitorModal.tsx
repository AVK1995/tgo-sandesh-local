'use client';

/**
 * Four questions about the visitor on one screen, shown once they have been on
 * the landing page for a few seconds. No heading, by the client's choice. It is
 * not a step in the funnel, but the name, email and phone are saved so that
 * /checkout opens with them filled in.
 *
 * It opens on EVERY page load, submitted before or not (client, 17 Dec 2026).
 * Closing it without submitting still saves what was typed for /checkout, but
 * only Submit sends anything to the webhook.
 */
import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import Link from 'next/link';

import './visitor-modal.css';
import { PhoneField, ProfessionField } from './VisitorFields';
import { ArrowRightIcon, CheckIcon } from '@/components/shared/icons';
import { collectSignals } from '@/lib/client-signals';
import { DEFAULT_COUNTRY } from '@/lib/countries';
import {
  OTHER,
  validateVisitor,
  type VisitorAnswers,
  type VisitorErrors,
  type VisitorField,
} from '@/lib/visitor';
import { saveVisitor } from '@/lib/visitor-cookie';

const DELAY_MS = 4500;
/** The thank-you closes itself: nothing to press (client, 17 Dec 2026). */
const THANKS_MS = 2000;

const EMPTY: VisitorAnswers = {
  name: '',
  email: '',
  countryCode: DEFAULT_COUNTRY,
  phone: '',
  profession: '',
  professionOther: '',
};
const FIELDS: VisitorField[] = ['name', 'email', 'phone', 'profession', 'professionOther'];

export function VisitorModal() {
  const [open, setOpen] = useState(false);
  const [answers, setAnswers] = useState(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<VisitorField, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'failed' | 'done'>('idle');
  const panel = useRef<HTMLDivElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  /* For close(), which the Esc listener holds on to across renders. */
  const latest = useRef(answers);
  latest.current = answers;

  useEffect(() => {
    const t = window.setTimeout(() => {
      returnTo.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    }, DELAY_MS);
    return () => window.clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    saveVisitor(latest.current);
    setOpen(false);
    returnTo.current?.focus?.({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!open) return;
    /* The panel, not the first input: nobody asked for this form, so it must
       not throw a phone keyboard up on its own. */
    panel.current?.focus({ preventScroll: true });
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  useEffect(() => {
    if (status !== 'done') return;
    /* The form has unmounted and taken the focused button with it. */
    panel.current?.focus({ preventScroll: true });
    const t = window.setTimeout(close, THANKS_MS);
    return () => window.clearTimeout(t);
  }, [status, close]);

  if (!open) return null;

  const errors = validateVisitor(answers);
  const shown: VisitorErrors = {};
  for (const f of FIELDS) if (touched[f] && errors[f]) shown[f] = errors[f];

  const set = (patch: Partial<VisitorAnswers>) => setAnswers((a) => ({ ...a, ...patch }));
  const touch = (f: VisitorField) => setTouched((t) => ({ ...t, [f]: true }));
  /* Leaving an untouched field is not a mistake yet; submit catches blanks. */
  const leave = (f: VisitorField) => answers[f].trim() && touch(f);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const first = FIELDS.find((f) => errors[f]);
    if (first) {
      setTouched(Object.fromEntries(FIELDS.map((f) => [f, true])));
      panel.current
        ?.querySelector<HTMLElement>(`[data-field="${first}"] :is(input, .vm-select)`)
        ?.focus();
      return;
    }
    /* Before the request: checkout gets filled in even if the webhook is down. */
    saveVisitor(answers);
    setStatus('sending');
    try {
      const res = await fetch('/api/visitor', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...collectSignals(), ...answers }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('done');
    } catch {
      setStatus('failed');
    }
  };

  const trapTab = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || e.defaultPrevented) return;
    const items = [
      ...(panel.current?.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input') ?? []),
    ];
    const first = items[0];
    const last = items[items.length - 1];
    const at = document.activeElement;
    if (e.shiftKey && (at === first || at === panel.current)) {
      e.preventDefault();
      last?.focus();
    } else if (!e.shiftKey && at === last) {
      e.preventDefault();
      first?.focus();
    }
  };

  const error = (f: VisitorField, id: string) =>
    shown[f] && (
      <p className="vm-error" id={`${id}-error`} role="alert">
        {shown[f]}
      </p>
    );
  const input = (f: 'name' | 'email' | 'professionOther', id: string) => ({
    id,
    className: `vm-input${shown[f] ? ' is-invalid' : ''}`,
    value: answers[f],
    onChange: (e: { target: { value: string } }) => set({ [f]: e.target.value }),
    onBlur: () => leave(f),
    'aria-required': true,
    'aria-invalid': Boolean(shown[f]),
    'aria-describedby': shown[f] ? `${id}-error` : undefined,
  });

  return (
    <div className="vm" onKeyDown={trapTab}>
      <div
        className="vm-panel"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="A few questions about you"
        tabIndex={-1}
      >
        {status !== 'done' && (
          <button type="button" className="vm-close" aria-label="Close" onClick={close}>
            ✕
          </button>
        )}

        {status === 'done' ? (
          <div className="vm-done" role="status">
            <span className="vm-done-mark" aria-hidden>
              <CheckIcon size={26} />
            </span>
            <h2 className="vm-title">Thank you.</h2>
            <p className="vm-sub">
              Your answers are with us, and they will help us understand you better.
            </p>
          </div>
        ) : (
          <form className="vm-form" onSubmit={submit} noValidate>
            <div className="vm-body">
              <div className="vm-field" data-field="name">
                <label htmlFor="vm-name">What is your name?</label>
                <input
                  {...input('name', 'vm-name')}
                  type="text"
                  autoComplete="name"
                  autoCapitalize="words"
                  maxLength={80}
                  placeholder="Your full name"
                />
                {error('name', 'vm-name')}
              </div>

              <div className="vm-field" data-field="email">
                <label htmlFor="vm-email">What is your email address?</label>
                <input
                  {...input('email', 'vm-email')}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  maxLength={160}
                  placeholder="you@example.com"
                />
                {error('email', 'vm-email')}
              </div>

              <div className="vm-field" data-field="phone">
                <label htmlFor="vm-phone">What is your WhatsApp number?</label>
                <PhoneField
                  id="vm-phone"
                  country={answers.countryCode}
                  onCountry={(countryCode) => set({ countryCode })}
                  value={answers.phone}
                  onChange={(phone) => set({ phone })}
                  onBlur={() => leave('phone')}
                  error={shown.phone}
                />
                {error('phone', 'vm-phone')}
              </div>

              <div className="vm-field" data-field="profession">
                <span className="vm-label" id="vm-profession-label">
                  Which of the following best describes you?
                </span>
                <ProfessionField
                  labelId="vm-profession-label"
                  errorId="vm-profession-error"
                  value={answers.profession}
                  onChange={(profession) => set({ profession })}
                  onBlur={() => leave('profession')}
                  error={shown.profession}
                />
                {error('profession', 'vm-profession')}
              </div>

              {answers.profession === OTHER && (
                <div className="vm-field" data-field="professionOther">
                  <label htmlFor="vm-other">Please tell us your profession</label>
                  <input
                    {...input('professionOther', 'vm-other')}
                    /* Mounts on choosing Other, so typing can start at once. */
                    autoFocus
                    type="text"
                    autoComplete="organization-title"
                    maxLength={80}
                    placeholder="Your profession"
                  />
                  {error('professionOther', 'vm-other')}
                </div>
              )}
            </div>

            <footer className="vm-foot">
              {status === 'failed' && (
                <p className="vm-error" role="alert">
                  We could not send your answers. Please try again in a moment.
                </p>
              )}
              <button type="submit" className="vm-submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Submit'}
                {status !== 'sending' && <ArrowRightIcon size={20} />}
              </button>
              <p className="vm-privacy">
                Your details stay private. See our{' '}
                <Link href="/privacy" target="_blank">
                  privacy policy
                </Link>
                .
              </p>
            </footer>
          </form>
        )}
      </div>
    </div>
  );
}
