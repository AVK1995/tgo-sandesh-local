import type { CSSProperties, ReactNode } from 'react';

/**
 * One self-scrolling row (§6 rails). The set renders twice and the track
 * slides by exactly -50%, so the loop is seamless; the second copy is hidden
 * from AT and never focusable. Spacing is margin-right on every card, never
 * flex gap, or the second set starts half a gap off and the loop jumps.
 *
 * `ltr` moves left to right, `rtl` right to left, as the copy names them.
 * Each row pauses on hover, while anything in it has focus, and while a
 * film in it is playing.
 */
export function Rail({
  dir,
  render,
  className = '',
  seconds = 60,
}: {
  dir: 'ltr' | 'rtl';
  render: (inert: boolean) => ReactNode;
  className?: string;
  seconds?: number;
}) {
  return (
    <div className={`sdp-wa-row ${dir}${className ? ` ${className}` : ''}`} style={{ '--dur': `${seconds}s` } as CSSProperties}>
      <div className="sdp-wa-track">
        {render(false)}
        <div className="sdp-wa-dup" aria-hidden>
          {render(true)}
        </div>
      </div>
    </div>
  );
}

/**
 * A row loops by sliding half its track, so one set must be wider than the
 * widest screen. Repeats the set until it holds at least `min` cards; the
 * repeats are marked so they stay out of the accessibility tree.
 */
export function fillRow<T>(items: T[], min = 8): { item: T; repeat: boolean }[] {
  if (!items.length) return [];
  const out: { item: T; repeat: boolean }[] = [];
  while (out.length < min) {
    items.forEach((item) => out.push({ item, repeat: out.length >= items.length }));
  }
  return out;
}
