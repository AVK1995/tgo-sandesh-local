import { SectionMasthead } from './SectionMasthead';
import { PlusIcon } from './icons';

/**
 * BEAT 10 · FAQ (§5 ruled ledger, LIGHT). Native <details>, so it works
 * with no JS. Q1 opens on load. No "Most asked" pill: nobody has measured
 * which question is asked most. Questions and answers verbatim.
 */
const QA: { q: string; a: string }[] = [
  {
    q: 'I have a demanding job and unpredictable working hours. Will this work for me?',
    a: "The programme is specifically designed for working men with demanding schedules. Your training frequency, workout duration and nutrition are planned around the time you realistically have. We also build alternative strategies for late meetings, business trips and particularly busy weeks, so a change in schedule doesn't have to mean a break in progress.",
  },
  {
    q: 'What makes The Last Restart™ different from other fitness programmes?',
    a: "Most fitness programmes focus on getting you in shape within a certain period. The Last Restart™ focuses equally on building your physique and teaching you how to maintain it. Your nutrition and training are structured around your actual work schedule, food preferences and lifestyle, so maintaining your results doesn't require you to put the rest of your life on hold.",
  },
  {
    q: 'Will I be coached personally by Sandesh?',
    a: 'Yes. Throughout the 90-day programme, Sandesh personally oversees your nutrition, training and physique progression. This includes weekly 1-on-1 check-ins, plan adjustments, exercise form reviews and WhatsApp support. He takes on a limited number of clients to ensure every transformation receives his personal attention.',
  },
  {
    q: 'Can I realistically maintain my physique once the programme ends?',
    a: "That's precisely what the final phase of The Last Restart™ is designed for. Before completing the programme, you'll learn how to manage your nutrition, training and body composition independently, including how to make adjustments when your lifestyle or schedule changes. The objective is to leave you with both the physique you've built and the knowledge to maintain it.",
  },
  {
    q: "What if I follow everything and still don't see results?",
    a: "If you consistently follow your personalised nutrition and training plan, attend your scheduled calls, submit your weekly check-ins and still don't see a visible transformation within 90 days, Sandesh will continue coaching you at no additional cost until you do, subject to the guarantee terms and conditions.",
  },
  {
    q: 'What if I start losing my progress after completing the programme?',
    a: "You're covered by our 6-Month Results Protection Guarantee. If your progress starts slipping within six months of completing the programme, despite following the recommended maintenance guidelines, Sandesh will personally help you get back on track at no additional cost, subject to the guarantee terms and conditions.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="sdp-faq sdp-light">
      <div className="sdp-wrap">
        <SectionMasthead
          title={
            <>
              Common Questions From <br className="sdp-br-desk" />
              <em>Men Ready To End The Restart Cycle</em>
            </>
          }
          delay=".06s"
        />

        <div className="sdp-faq-list">
          {QA.map((item, i) => (
            <details className="sdp-q" key={item.q} open={i === 0}>
              <summary className="sdp-q-head">
                <span className="sdp-q-text">
                  <span className="qn">{String(i + 1).padStart(2, '0')}</span>
                  {item.q}
                </span>
                <span className="ic" aria-hidden>
                  <PlusIcon />
                </span>
              </summary>
              <div className="sdp-q-inner">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
