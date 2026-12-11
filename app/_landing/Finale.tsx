import type { CSSProperties } from 'react';
import { SiteFooter } from '@/components/shared/SiteFooter';
import { CtaLockup } from './CtaLockup';

/**
 * BEAT 11 · finale (DARK, the premium peak, closing-stage depth weld).
 * The copy ends at the FAQ with no closing line, so the peak repeats the
 * copy's own opening (offer name, then its promise) rather than inventing
 * one, and closes on the copy's CTA block.
 */
export function Finale() {
  return (
    <section id="finale" className="sdp-finale sdp-dark">
      <div className="sdp-wrap sdp-finale-inner">
        <div className="sdp-eyebrow center" data-sdp-reveal>
          The 1-on-1 Permanent Physique Strategy Call
        </div>
        <p className="sdp-finale-kicker" data-sdp-reveal>
          To help you build a physique that lasts &amp; make this
        </p>
        <h2 className="sdp-h2 sdp-finale-h" data-sdp-reveal style={{ '--d': '.06s' } as CSSProperties}>
          <em>‘The Last Restart You’ll Ever Need.’</em>
        </h2>

        <div data-sdp-reveal style={{ '--d': '.12s' } as CSSProperties}>
          <CtaLockup />
        </div>

        <div className="sdp-colophon">
          <SiteFooter folded />
        </div>
      </div>
    </section>
  );
}
