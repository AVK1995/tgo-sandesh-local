import { Fragment } from 'react';
import { asset } from './asset-version';
import { ArrowRightIcon } from './icons';
import { MediaPlaceholder } from './MediaPlaceholder';

/**
 * Sandesh's own journey (§1 sequence), the copy's five-frame strip read left
 * to right, rebuilt from the full-size originals so it is not a 485px image
 * stretched. Every photo crops to a shared 3:4 tile.
 */
type Frame = {
  src: string;
  w: number;
  h: number;
  alt: string;
  fit?: 'cover' | 'contain';
  pos?: string;
  note?: string;
};

const FRAMES: Frame[] = [
  { src: '/sandesh/story-1.webp', w: 900, h: 1200, alt: 'Sandesh as a skinny teenager, flexing', pos: '50% 30%' },
  { src: '/sandesh/story-2b.webp', w: 364, h: 750, alt: 'Sandesh standing in a gym in black shorts', pos: '50% 20%' },
  {
    src: '/sandesh/story-3.webp',
    w: 900,
    h: 1254,
    alt: 'Sandesh holding an ICN Champion Posing Award, a first-place medal and a Pro Card',
    pos: '50% 22%',
  },
  { src: '/sandesh/portrait.webp', w: 950, h: 1689, alt: 'Sandesh seated in the gym in a navy tank', pos: '50% 38%' },
  { src: '/sandesh/story-5b.webp', w: 442, h: 750, alt: 'Sandesh in the gym pointing to a client showing his abs', pos: '50% 20%' },
];

/* Phones auto-scroll the strip: the second copy exists only so the -50% loop is seamless. */
export function Journey() {
  return (
    <div className="sdp-journey-rail">
      <div className="sdp-journey-track">
        <JourneyList />
        <JourneyList dup />
      </div>
    </div>
  );
}

function JourneyList({ dup = false }: { dup?: boolean }) {
  return (
    <ol
      className={dup ? 'sdp-journey sdp-journey-dup' : 'sdp-journey'}
      aria-label={dup ? undefined : "Sandesh's journey, left to right"}
      aria-hidden={dup || undefined}
    >
      {FRAMES.map((f, i) => (
        <Fragment key={f.alt}>
          <li className="sdp-journey-step">
            <figure className={`sdp-journey-frame${f.fit === 'contain' ? ' is-whole' : ''}`}>
              {f.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={asset(f.src)}
                  alt={f.alt}
                  width={f.w}
                  height={f.h}
                  loading="lazy"
                  decoding="async"
                  style={f.pos ? { objectPosition: f.pos } : undefined}
                />
              ) : (
                <MediaPlaceholder ratio="3 / 4" label={f.alt} note={f.note} />
              )}
            </figure>
          </li>
          {i < FRAMES.length - 1 && (
            <li className="sdp-journey-arrow" aria-hidden>
              <ArrowRightIcon size={16} />
            </li>
          )}
        </Fragment>
      ))}
    </ol>
  );
}
