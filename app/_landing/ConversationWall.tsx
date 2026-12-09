import { ClickToPlay } from './ClickToPlay';
import { fillRow, Rail } from './Rail';

/**
 * The copy's four video testimonials, as a rail moving left to right.
 *
 * Only the Instagram links exist: no video file, poster or name. Each card
 * is a labelled 9:16 placeholder until a Vimeo id + poster are filled in
 * below; `post` records which Instagram link the slot stands for.
 */
type VideoTestimonial = { post: string; vimeoId?: string; poster?: string };

const VIDEOS: VideoTestimonial[] = [
  { post: 'https://www.instagram.com/reel/DcTXnxMpQc_/' },
  { post: 'https://www.instagram.com/p/DbvT_4wCfS1/' },
  { post: 'https://www.instagram.com/p/Dah-TD-CYx0/' },
  { post: 'https://www.instagram.com/p/DaNdQEakV5Q/' },
];

const ROW = fillRow(
  VIDEOS.map((v, i) => ({ ...v, n: i + 1 })),
  12
);

export function VideoTestimonials() {
  return (
    <Rail
      dir="ltr"
      seconds={48}
      render={(inert) =>
        ROW.map(({ item, repeat }, i) => (
          <div className="sdp-vt" key={`${item.post}-${i}`} aria-hidden={inert || repeat || undefined}>
            <ClickToPlay
              vimeoId={item.vimeoId}
              poster={item.poster}
              ratio="9 / 16"
              label={`Video testimonial ${item.n}`}
              note="Instagram video · file + poster needed"
              discSize={20}
              inert={inert || repeat}
            />
          </div>
        ))
      }
    />
  );
}
