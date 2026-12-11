import type { CSSProperties } from 'react';
import { DiamondIcon } from './icons';
import { SectionMasthead } from './SectionMasthead';

/**
 * BEAT 6 · the mechanism (§1 numbered cards in a flow, LIGHT-ALT). Four
 * phases on a week clock, so the order is the meaning: one spine runs
 * through them, across on desktop and down on phones. Every string is the
 * copy's.
 */
const PHASES = [
  {
    phase: 'PHASE 01',
    weeks: 'WEEKS 1–2',
    name: 'MAP',
    line: 'Build Around Your Real Life.',
    body: 'We map your work hours, eating habits, training history, travel and current physique. Your transformation is structured around the time you actually have and the food you already eat.',
    outcome: 'PERSONALISED TRANSFORMATION BLUEPRINT',
  },
  {
    phase: 'PHASE 02',
    weeks: 'WEEKS 3–6',
    name: 'BUILD',
    line: 'Change Your Body Composition.',
    body: 'Precision nutrition, progressive strength training and weekly adjustments work together to reduce body fat, develop muscle and visibly change the shape of your physique.',
    outcome: 'VISIBLE PHYSIQUE PROGRESS',
  },
  {
    phase: 'PHASE 03',
    weeks: 'WEEKS 7–10',
    name: 'PROOF',
    line: 'Make Your Progress Survive Real Life.',
    body: "Business trips, late meetings, weddings and weekends become part of the plan. You learn how to adjust your nutrition and training without compromising the progress you've made.",
    outcome: 'LIFESTYLE-PROOF FITNESS ROUTINE',
  },
  {
    phase: 'PHASE 04',
    weeks: 'WEEKS 11–13',
    name: 'LOCK',
    line: 'Make Your Physique Yours For Life.',
    body: 'You receive your personal maintenance playbook and learn exactly how to eat, train and make adjustments independently, long after your coaching ends.',
    outcome: 'LIFELONG PHYSIQUE MANAGEMENT',
  },
] as const;

export function Method() {
  return (
    <section id="method" className="sdp-mech sdp-light-alt">
      <div className="sdp-wrap">
        <SectionMasthead
          eyebrow="The Mechanism - The Last Restart"
          title={
            <>
              4 Phases. 90 Days. <br className="sdp-br-desk" />
              <em>A Physique Built For Life.</em>
            </>
          }
          sub="Every phase eliminates a reason you've had to start over in the past."
          delay=".06s"
        />

        <ol className="sdp-phases">
          {PHASES.map((p, i) => (
            <li
              className="sdp-phase"
              key={p.name}
              data-sdp-reveal
              style={{ '--d': `${0.05 + i * 0.08}s` } as CSSProperties}
            >
              <span className="sdp-phase-node" aria-hidden />
              <article className="sdp-phase-card">
                <div className="sdp-phase-meta">
                  <span>{p.phase}</span>
                  <span className="sdp-phase-pipe" aria-hidden>
                    |
                  </span>
                  <span>{p.weeks}</span>
                </div>
                <h3 className="sdp-phase-name">{p.name}</h3>
                <p className="sdp-phase-line">{p.line}</p>
                <p className="sdp-phase-body">{p.body}</p>
                <div className="sdp-phase-out">
                  <span className="sdp-phase-diamond" aria-hidden>
                    <DiamondIcon />
                  </span>
                  <span>{p.outcome}</span>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
