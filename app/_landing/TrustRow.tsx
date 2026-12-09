import { StarIcon } from './icons';

/** BEAT 0b · the hero's stat row. The copy's fourth cell (₹97 To Start) sits above it, under the CTA. */
const CREDS = [
  { num: '1000+', lbl: 'Success Stories' },
  { num: '10+ Years', lbl: 'Coaching Experience' },
  { num: '5.0', star: true, lbl: 'Client Rating' },
] as const;

export function TrustRow() {
  return (
    <div className="sdp-cred-row">
      {CREDS.map((c) => (
        <div className="sdp-cred-card" key={c.lbl}>
          <div className="sdp-cred-num">
            {c.num}
            {'star' in c && (
              <span className="sdp-cred-star" role="img" aria-label="star">
                <StarIcon size={30} />
              </span>
            )}
          </div>
          <div className="sdp-cred-lbl">{c.lbl}</div>
        </div>
      ))}
    </div>
  );
}
