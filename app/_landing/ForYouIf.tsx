import type { CSSProperties } from 'react';
import { CtaLockup } from './CtaLockup';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 2 · this is for you if (§2 one-sided self-recognition list, LIGHT).
 * The copy disqualifies nobody, so no ✗ column. Its own "01." to "05."
 * are the row markers. Titles and bodies verbatim.
 */
const ITEMS = [
  {
    title: 'YOUR FITNESS ONLY WORKS WHEN LIFE GOES TO PLAN',
    body: 'A productive week at work often means a compromised week of fitness. Late meetings replace workouts. Office meals replace planned meals. Your fitness routine has never accounted for the demands of your career.',
  },
  {
    title: "YOUR CAREER HAS PROGRESSED. YOUR PHYSIQUE HASN'T.",
    body: "You've become more successful professionally, but less satisfied physically. Despite having greater financial resources and access to better coaching, your physique remains an area you've struggled to get right.",
  },
  {
    title: "YOU'VE LOST WEIGHT, BUT NEVER BUILT THE PHYSIQUE YOU WANTED",
    body: 'Previous diets helped you lose kilos, but did little for your body composition. You want a smaller waist, a well-developed upper body and visible muscle definition, not simply a lighter version of yourself.',
  },
  {
    title: 'YOUR RESULTS ONLY LAST AS LONG AS YOUR COACHING DOES',
    body: "You've been given meal plans and workout schedules, but never taught the principles behind them. Without that understanding, maintaining your physique becomes difficult once the structured coaching ends.",
  },
  {
    title: "YOU'RE TIRED OF REPEATING THE SAME TRANSFORMATION",
    body: "Every fitness attempt demands another investment of time, money and effort. At this stage of your life, you want a permanent solution to your fitness struggles, not another transformation you'll have to repeat.",
  },
] as const;

export function ForYouIf() {
  return (
    <section id="for-you" className="sdp-who sdp-light">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              For Working Men Who Want To <br className="sdp-br-desk" />
              Get In Shape <em>Once</em> &amp; Stay In Shape <em>For Life</em>
            </>
          }
          delay=".06s"
        />

        <p className="sdp-list-label" data-sdp-reveal>
          This Is For You if:
        </p>

        <ol className="sdp-who-list">
          {ITEMS.map((it, i) => (
            <li key={it.title} data-sdp-reveal style={{ '--d': `${0.04 + i * 0.05}s` } as CSSProperties}>
              <span className="sdp-who-num" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="sdp-who-text">
                <h3 className="sdp-who-title">{it.title}</h3>
                <p>{it.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="sdp-who-cta" data-sdp-reveal>
          <CtaLockup />
        </div>
      </div>
    </section>
  );
}
