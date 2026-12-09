import type { CSSProperties } from 'react';
import { CtaLockup } from './CtaLockup';
import { ShieldCheckIcon } from './icons';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 8 · the double guarantee (seal cards, DARK: risk). Two promises that
 * cover two windows (during the 90 days, then 6 months after), so two seal
 * cards side by side, then the copy's closing pair and its footnote. The
 * copy has no CTA here; the lockup is the copy's own block repeated so the
 * button sits next to the guarantee.
 */
const GUARANTEES = [
  {
    label: 'GUARANTEE 01',
    title: '100% RESULTS GUARANTEE',
    promise: "Get Results Or I'll Coach You For Free.",
    body: "Follow the programme for 90 days. If you don't see a visible transformation, I'll continue coaching you for free until you do.*",
  },
  {
    label: 'GUARANTEE 02',
    title: '6-MONTH RESULTS PROTECTION GUARANTEE',
    promise: 'Your Results Are Protected Even After Your Coaching Ends.',
    body: "If your progress starts slipping within 6 months of completing the programme, I'll personally help you get back on track, without charging you again.*",
  },
] as const;

export function Guarantee() {
  return (
    <section id="guarantee" className="sdp-guar sdp-dark">
      <div className="sdp-wrap">
        <SectionMasthead
          eyebrow="The Last Restart™ Double Guarantee"
          title={
            <>
              We Don&apos;t Just Guarantee Your Transformation. <br className="sdp-br-desk" />
              <em>We Protect It.</em>
            </>
          }
          delay=".06s"
        />

        <div className="sdp-guar-grid">
          {GUARANTEES.map((g, i) => (
            <article
              className="sdp-guarantee-card"
              key={g.label}
              data-sdp-reveal
              style={{ '--d': `${0.06 + i * 0.1}s` } as CSSProperties}
            >
              <div className="sdp-guar-label">{g.label}</div>
              <div className="sdp-guarantee-icon" aria-hidden>
                <ShieldCheckIcon size={34} />
              </div>
              <h3 className="sdp-guarantee-h">{g.title}</h3>
              <p className="sdp-guarantee-promise">{g.promise}</p>
              <p className="sdp-guarantee-body">{g.body}</p>
            </article>
          ))}
        </div>

        <div className="sdp-guar-close" data-sdp-reveal>
          <p className="sdp-guar-close-h">GETTING YOU IN SHAPE IS ONLY HALF THE JOB.</p>
          <p className="sdp-guar-close-em">Helping you stay in shape is what makes this The Last Restart.</p>
        </div>

        <p className="sdp-guar-note">
          *Subject to following the recommended nutrition &amp; training guidelines and meeting the guarantee terms
          &amp; conditions.
        </p>

        <div className="sdp-guar-cta" data-sdp-reveal>
          <CtaLockup />
        </div>
      </div>
    </section>
  );
}
