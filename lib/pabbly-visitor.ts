/**
 * Pabbly Connect, the SECOND workflow: visitors who answered the landing
 * page's "tell us about you" form. Kept apart from lib/pabbly.ts, whose one
 * record is a sale, so a visitor can never land in the buyers' workflow.
 *
 * The same rule applies here: never remove a key once Pabbly steps map it. It
 * does not error, it silently blanks a column downstream.
 */
export const visitorWebhookReady = () => Boolean(process.env.PABBLY_VISITOR_WEBHOOK_URL);

const RECORD_TYPE = 'visitor_profile';

/** Flat, one level deep, and every key on every call: Pabbly builds its field
 *  mapper from the first payload it sees. */
export type VisitorRecord = {
  lead_id: string;
  created_at: string;
  name: string;
  first_name: string;
  last_name: string;
  email: string;
  /** E.164, no spaces: "+919075453949". */
  phone: string;
  dial_code: string;
  country_code: string;
  country: string;
  /** The option they chose, or what they typed if they chose "Other". */
  profession: string;

  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  utm_id: string;

  fbclid: string;
  fbc: string;
  fbp: string;
  campaign_id: string;
  adset_id: string;
  ad_id: string;
  campaign_name: string;
  adset_name: string;
  ad_name: string;
  placement: string;
  site_source_name: string;

  external_id: string;
  client_ip_address: string;
  client_user_agent: string;
  event_source_url: string;
  landing_url: string;
  referrer: string;
  is_test: boolean;
};

const ATTEMPTS = 2;
const TIMEOUT_MS = 8000;

export async function sendPabblyVisitor(record: VisitorRecord): Promise<boolean> {
  const url = process.env.PABBLY_VISITOR_WEBHOOK_URL ?? '';
  if (!url) return false;
  const body = JSON.stringify({ ...record, type: RECORD_TYPE, event: RECORD_TYPE });

  for (let attempt = 1; attempt <= ATTEMPTS; attempt += 1) {
    let status = 0;
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body,
        cache: 'no-store',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (res.ok) return true;
      status = res.status;
    } catch {
      /* network error or timeout: status stays 0 and the next attempt runs */
    }
    console.error(`[pabbly] visitor ${record.lead_id} attempt ${attempt} failed (${status})`);
    /* A 4xx is a deleted or regenerated workflow url; a retry cannot fix it. */
    if (status >= 400 && status < 500) return false;
  }
  return false;
}
