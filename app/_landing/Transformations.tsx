import { asset } from './asset-version';
import { VideoTestimonials } from './ConversationWall';
import { MediaPlaceholder } from './MediaPlaceholder';
import { fillRow, Rail } from './Rail';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEATS 3 / 4 · proof (§6 counter-rotating rails, LIGHT-ALT). The copy's
 * nine before/afters move right to left, its four video testimonials left
 * to right, one rail each.
 *
 * Each before/after file is a finished card with BEFORE and AFTER set into
 * it, so the page adds no labels and never crops: fixed height, the file's
 * own width. Files are matched to the copy's Instagram links in order;
 * that pairing is assumed, not confirmed. `src: ''` renders a placeholder.
 */
type BeforeAfter = { src: string; post: string };

const BEFORE_AFTERS: BeforeAfter[] = [
  { src: '/before-after/ba-01.webp', post: 'https://www.instagram.com/p/Dbkw-Tzkf6T/' },
  { src: '/before-after/ba-02.webp', post: 'https://www.instagram.com/p/DScLlkFkbTV/' },
  { src: '/before-after/ba-03.webp', post: 'https://www.instagram.com/p/DO3pEjQETTr/' },
  { src: '/before-after/ba-04.webp', post: 'https://www.instagram.com/p/DL7hPTcxCso/' },
  { src: '/before-after/ba-05.webp', post: 'https://www.instagram.com/p/DPJl-BnkayQ/' },
  { src: '/before-after/ba-06.webp', post: 'https://www.instagram.com/p/C-2Vp5OPmDw/' },
  { src: '/before-after/ba-07.webp', post: 'https://www.instagram.com/p/DO0eeGUEetU/' },
  { src: '/before-after/ba-08.webp', post: 'https://www.instagram.com/p/C9Ymsy6S3_h/' },
  { src: '/before-after/ba-09.webp', post: 'https://www.instagram.com/p/DPgfu37EYhL/' },
];

/* Pre-load box only: the image keeps its own ratio once it arrives. */
const BA_W = 860;
const BA_H = 900;

const BA_ROW = fillRow(
  BEFORE_AFTERS.map((b, i) => ({ ...b, n: i + 1 })),
  9
);

export function Transformations() {
  return (
    <section id="results" className="sdp-proof sdp-light-alt">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              This Isn&apos;t Just Another <br className="sdp-br-desk" />
              Physique Transformation Programme. <br className="sdp-br-desk" />
              <em>It&apos;s Designed To Be Your Last.</em>
            </>
          }
          delay=".06s"
        />
      </div>

      <div className="sdp-proof-rails" data-sdp-reveal>
        <Rail
          dir="rtl"
          seconds={70}
          render={(inert) =>
            BA_ROW.map(({ item, repeat }, i) => {
              const hidden = inert || repeat;
              return (
                <div className="sdp-ba-card" key={`${item.post}-${i}`}>
                  {item.src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={asset(item.src)}
                      alt={hidden ? '' : `Success story ${item.n}: client before and after`}
                      width={BA_W}
                      height={BA_H}
                      loading="eager"
                      fetchPriority="low"
                      decoding="async"
                    />
                  ) : (
                    <MediaPlaceholder ratio={`${BA_W} / ${BA_H}`} label={`Before / after ${item.n}`} note="Instagram post" />
                  )}
                </div>
              );
            })
          }
        />

        <VideoTestimonials />
      </div>
    </section>
  );
}
