import type { Metadata } from 'next';

import '../legal.css';
import { LegalPage, type Clause } from '@/components/legal/LegalPage';
import { EMAIL_LABEL, LEGAL } from '@/lib/legal';
import { feeLabel } from '@/lib/site';
import { GUARANTEE_FOOTNOTE, GUARANTEES, PROGRAMME_TITLE, START_TITLE } from '@/lib/offer';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: `The ${feeLabel} strategy call booking fee and The Last Restart™ Double Guarantee.`,
  robots: { index: false, follow: false },
};

const SupportEmail = () =>
  LEGAL.email ? <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> : <>{EMAIL_LABEL}</>;

/* Section 1 is the booking-fee clause of Sandesh's earlier refund policy
   (tgo-sandesh, 4 Sep 2026) with this offer's names. Sections 2 to 4 are the
   copy's guarantee block and its two guarantee FAQ answers, verbatim. */
const CLAUSES: Clause[] = [
  {
    id: 'booking-fee',
    heading: `1. The ${feeLabel} Booking Fee`,
    nav: `The ${feeLabel} booking fee`,
    body: (
      <>
        <p>
          The {feeLabel} paid on this website is a one-time booking fee for your initial{' '}
          {START_TITLE} with Sandesh.
        </p>
        <p>Because this fee secures and pays for the consultation, it is non-refundable.</p>
        <p>
          The {feeLabel} booking fee is separate from {PROGRAMME_TITLE}, which you may choose to
          enrol into after the call and which carries its own guarantees as set out below.
        </p>
      </>
    ),
  },
  {
    id: 'double-guarantee',
    heading: '2. The Last Restart™ Double Guarantee',
    nav: 'The Double Guarantee',
    body: (
      <>
        <p>
          <b>WE DON&rsquo;T JUST GUARANTEE YOUR TRANSFORMATION. WE PROTECT IT.</b>
        </p>
        {GUARANTEES.map((g) => (
          <p key={g.name}>
            <b>{g.name}</b>
            <br />
            <b>{g.line}</b>
            <br />
            {g.body}
          </p>
        ))}
        <p>{GUARANTEE_FOOTNOTE}</p>
      </>
    ),
  },
  {
    id: 'results-guarantee',
    heading: '3. What if I follow everything and still don’t see results?',
    nav: 'The Results Guarantee',
    body: (
      <p>
        If you consistently follow your personalised nutrition and training plan, attend your
        scheduled calls, submit your weekly check-ins and still don&rsquo;t see a visible
        transformation within 90 days, Sandesh will continue coaching you at no additional cost
        until you do, subject to the guarantee terms and conditions.
      </p>
    ),
  },
  {
    id: 'protection-guarantee',
    heading: '4. What if I start losing my progress after completing the programme?',
    nav: 'The 6-Month Protection',
    body: (
      <p>
        You&rsquo;re covered by our 6-Month Results Protection Guarantee. If your progress starts
        slipping within six months of completing the programme, despite following the recommended
        maintenance guidelines, Sandesh will personally help you get back on track at no
        additional cost, subject to the guarantee terms and conditions.
      </p>
    ),
  },
  {
    id: 'requests',
    heading: '5. How To Raise A Request',
    nav: 'Raising a request',
    body: (
      <>
        <p>
          Write to us with the name and email address you paid with, and your payment ID if you
          have it:
        </p>
        <p>
          <SupportEmail />
        </p>
      </>
    ),
  },
];

export default function RefundPage() {
  return (
    <LegalPage
      eyebrow="Refund Policy"
      title={
        <>
          Refund <em>Policy</em>
        </>
      }
      lede={
        <p>
          What the {feeLabel} pays for, and what The Last Restart™ Double Guarantee covers once you
          join.
        </p>
      }
      clauses={CLAUSES}
      close={{
        heading: (
          <>
            Questions about the <em>guarantee</em>?
          </>
        ),
        body: 'Write to us at the email address below.',
      }}
    />
  );
}
