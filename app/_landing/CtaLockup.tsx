import { site } from '@/lib/site';
import { CTA_LINES } from './cta';
import { ArrowRightIcon, FlameIcon, ShieldCheckIcon } from './icons';
import { OfferTimer } from './OfferTimer';

/**
 * The copy's CTA block, identical at every occurrence: button, the two
 * reassurance lines (one per line, as the copy sets them), the 5-hour offer
 * countdown. Labels verbatim; emoji become glyphs.
 */
const BADGES = [
  { label: '100% Results Guarantee + 6-Month Results Protection Guarantee', Icon: ShieldCheckIcon },
  { label: '1000+ Success Stories', Icon: FlameIcon },
] as const;

export function CtaButton() {
  return (
    <a className="sdp-cta" href={site.checkoutUrl} data-cta>
      <span className="cta-label">
        <span className="cta-l">{CTA_LINES[0]}</span> <span className="cta-l">{CTA_LINES[1]}</span>
      </span>
      <span className="arrow" aria-hidden>
        <ArrowRightIcon />
      </span>
    </a>
  );
}

export function CtaLockup() {
  return (
    <div className="sdp-lockup">
      <CtaButton />
      <ul className="sdp-risk-strip">
        {BADGES.map(({ label, Icon }) => (
          <li className="sdp-risk-badge" key={label}>
            <span className="sdp-risk-icon" aria-hidden>
              <Icon />
            </span>
            <span>{label}</span>
          </li>
        ))}
      </ul>
      <OfferTimer />
    </div>
  );
}
