import type { CSSProperties } from 'react';
import { feeLabel } from '@/lib/site';
import { CtaButton } from './CtaLockup';
import { HeroCard } from './HeroCard';
import { ShieldCheckIcon } from './icons';
import { TrustRow } from './TrustRow';

/** BEAT 1 · hero, laid out to Atul's mockup (2026-12-08). */

const d = (s: string) => ({ '--d': s }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="sdp-hero">
      <div className="sdp-wrap sdp-hero-inner">
        <p className="sdp-hero-kicker" data-sdp-reveal>
          To help you build a physique that lasts &amp; make this
        </p>
        <p className="sdp-hero-hook" data-sdp-reveal style={d('.03s')}>
          <span className="sdp-slab">The Last Restart You’ll Ever Need.</span>
        </p>

        <div className="sdp-eyebrow-pill" data-sdp-reveal style={d('.06s')}>
          <span className="sdp-pill-icon" aria-hidden>
            <ShieldCheckIcon size={16} />
          </span>
          <span>Backed By 100% Results Guarantee + 6-Month Results Protection Guarantee</span>
        </div>

        <h1 className="sdp-h1" data-sdp-reveal style={d('.1s')}>
          <span className="sdp-h1-pre">4-Time Natural Bodybuilding Pro Reveals His</span>{' '}
          <span className="sdp-h1-main">
            <span className="sdp-slab">Permanent</span> Physique Transformation Method
          </span>{' '}
          <span className="sdp-h1-sub">
            To Help Working Men <span className="sdp-slab">Lose 10–25 Kgs</span> &amp; Build A Physique They Can
            Maintain For Life
          </span>
        </h1>

        <div data-sdp-reveal style={d('.14s')}>
          <HeroCard />
        </div>

        <div className="sdp-hero-cta" data-sdp-reveal style={d('.2s')}>
          <CtaButton />
          <p className="sdp-hero-price">
            <span className="sdp-slab">{feeLabel}</span> To Start
          </p>
        </div>

        <div data-sdp-reveal style={d('.26s')}>
          <TrustRow />
        </div>
      </div>
    </section>
  );
}
