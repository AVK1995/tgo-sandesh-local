'use client';

/**
 *   checkout -> PAYMENT -> /book-a-call -> BOOKING -> /thank-you
 *
 * The buyer has paid AND booked, but the call is only CONFIRMED once they
 * message on WhatsApp (14 Dec 2026, modelled on the fitwithrupali thank-you).
 * So the hero's one job is that message: "WAIT!", Sandesh's face, two lines,
 * one WhatsApp button, which is also docked to the foot of the screen on
 * phones from first paint.
 *
 * It FIRES NOTHING: GA4's purchase went from the booking page keyed on the
 * payment id, Meta's Purchase from the webhook, and Schedule from Cal's
 * bookingSuccessful on /book-a-call. There is no CTA to book here; on a page
 * reached only by booking, that is a bug.
 */

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

import { SiteFooter } from '@/components/shared/SiteFooter';
import { EMAIL_LABEL, LEGAL, PHONE_DIGITS } from '@/lib/legal';
import {
  HAVE_READY,
  PROGRAMME_TITLE,
  START_COVERS,
  START_TITLE,
} from '@/lib/offer';
import { WhatsappIcon } from '@/components/shared/icons';

/* The number is LEGAL's, never a literal here, so this button and the
   footer can never disagree. Text and params are the client's link, as is. */
const WA_TEXT = "Hey, I've booked a call. What's the next step to confirm my call?";
const WHATSAPP_URL = `https://api.whatsapp.com/send/?${new URLSearchParams({
  phone: PHONE_DIGITS,
  text: WA_TEXT,
  type: 'phone_number',
  app_absent: '0',
})}`;

function WhatsAppCta() {
  return (
    <a className="ty-wa" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
      <WhatsappIcon size={22} />
      <span>Click Here</span>
    </a>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={null}>
      <ThankYou />
    </Suspense>
  );
}

function ThankYou() {
  /* `booked=1` is not required: a confirmation that accuses a real buyer of
     not having booked is worse than one that simply confirms. */
  useSearchParams();

  return (
    <div className="sm-ty">
      <section className="ty-sec ty-dark ty-hero">
        <div className="ty-wrap">
          <h1 className="ty-h1">
            <em>WAIT!</em> Your Strategy Call Has Not Been Confirmed Yet&hellip;
          </h1>

          <div className="ty-avatar">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sandesh/circle.webp" alt="Sandesh Soans" width={520} height={520} />
          </div>

          <p className="ty-lead">
            You&rsquo;ve just <strong>completed the first step</strong>.
          </p>
          <p className="ty-lead">
            Connect on WhatsApp to{' '}
            <strong>get the next steps to confirm your strategy call</strong>.
          </p>

          <div className="ty-cta">
            <WhatsAppCta />
          </div>
        </div>
      </section>

      <section className="ty-sec ty-light">
        <div className="ty-wrap">
          <span className="ty-eyebrow center">WHAT THIS CALL ACTUALLY IS</span>
          <h2 className="ty-h2">
            <em>{START_TITLE}</em>
          </h2>

          {/* The pre-launch placeholder that stood here was removed on the
              client's call (14 Dec 2026). With START_COVERS empty the section
              is the title and the note; fill it and the cards appear. */}
          {START_COVERS.length > 0 && (
            <ol className="ty-ord-grid">
              {START_COVERS.map((c, i) => (
                <li key={c}>
                  <span className="ty-ord">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{c}</h3>
                </li>
              ))}
            </ol>
          )}

          <p className="ty-note">
            This is not the programme itself. It is where Sandesh understands your starting point
            and you decide whether to join {PROGRAMME_TITLE}. Please join on time: your slot is
            held for you, and a late start shortens the call.
          </p>
        </div>
      </section>

      <section className="ty-sec ty-tint">
        <div className="ty-wrap">
          <span className="ty-eyebrow center">BEFORE THE CALL</span>
          <h2 className="ty-h2">
            What to keep <em>ready.</em>
          </h2>
          <p className="ty-sub">
            Your plan is built around your starting point, so the more of this you have to hand,
            the further the time goes.
          </p>

          <ul className="ty-ready">
            {HAVE_READY.map((w) => (
              <li key={w.title}>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </li>
            ))}
          </ul>

          <p className="ty-note">
            You do not need perfect data. Bring what you have, and anything missing can be
            worked out together.
          </p>
        </div>
      </section>

      <section className="ty-sec ty-dark ty-close">
        <div className="ty-wrap">
          <h2 className="ty-h2">
            See you <em>then.</em>
          </h2>
          <p className="ty-sub">
            Something come up, or the confirmation not arrived? Write to{' '}
            {LEGAL.email ? <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> : EMAIL_LABEL} or call{' '}
            {LEGAL.phoneHref ? <a href={`tel:${LEGAL.phoneHref}`}>{LEGAL.phone}</a> : LEGAL.phone}.
          </p>
        </div>
      </section>

      <SiteFooter />

      {/* Phone-only docked copy of the hero button. Visible from first paint:
          no observer, no timer, no entrance transition. */}
      <div className="ty-dock">
        <WhatsAppCta />
      </div>
    </div>
  );
}
