import { ClickToPlay } from './ClickToPlay';
import { fillRow, Rail } from './Rail';

/** The 15 client films from the previous funnel (develop branch), same order. */
type VideoTestimonial = { vimeoId: string; name?: string };

const VIDEOS: VideoTestimonial[] = [
  { vimeoId: '1222607026', name: 'Nithin' },
  { vimeoId: '1222607040', name: 'Aseem' },
  { vimeoId: '1222607044', name: 'Anish' },
  { vimeoId: '1222607033', name: 'Vishwas' },
  { vimeoId: '1224194347' },
  { vimeoId: '1224194260' },
  { vimeoId: '1224193999' },
  { vimeoId: '1224194317' },
  { vimeoId: '1224193992' },
  { vimeoId: '1224194136' },
  { vimeoId: '1224193993' },
  { vimeoId: '1224194307' },
  { vimeoId: '1224194290' },
  { vimeoId: '1224193994' },
  { vimeoId: '1224194023' },
];

const ROW = fillRow(
  VIDEOS.map((v, i) => ({ ...v, n: i + 1 })),
  12
);

export function VideoTestimonials() {
  return (
    <Rail
      dir="ltr"
      seconds={60}
      render={(inert) =>
        ROW.map(({ item, repeat }, i) => (
          <div className="sdp-vt" key={`${item.vimeoId}-${i}`} aria-hidden={inert || repeat || undefined}>
            <ClickToPlay
              vimeoId={item.vimeoId}
              poster={`/testimonials/vt-${item.vimeoId}.webp`}
              ratio="9 / 16"
              label={item.name ? `${item.name}'s video testimonial` : `Client video testimonial ${item.n}`}
              discSize={20}
              inert={inert || repeat}
            />
          </div>
        ))
      }
    />
  );
}
