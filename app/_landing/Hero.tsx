import type { CSSProperties } from 'react';
import { SpotsLeft } from '@/components/shared/SpotsLeft';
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
          <span className="sdp-h1-pre">
            <IndiaFlag /> India&apos;s 1st All Natural Bodybuilding Federation Pro Coach Reveals His</span>{' '}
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
          <SpotsLeft />
        </div>

        <div data-sdp-reveal style={d('.26s')}>
          <TrustRow />
        </div>
      </div>
    </section>
  );
}

function IndiaFlag() {
  return (
    <svg className="sdp-flag" viewBox="0 0 30 20" aria-hidden>
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="6.67" fill="#FF9933" />
      <rect y="13.33" width="30" height="6.67" fill="#138808" />
      <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.6" />
      <circle cx="15" cy="10" r="0.6" fill="#000080" />
    </svg>
  );
}
