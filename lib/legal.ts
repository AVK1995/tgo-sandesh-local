/**
 * Every business fact the footer, the policy pages, the checkout sheet and the
 * booking fallback need, in one place.
 *
 * Carried from Sandesh's earlier funnel (tgo-sandesh/src/app/_legal/legal.ts),
 * supplied by Atul on 4 Sep 2026. Razorpay's merchant review looks for the
 * entity, address, phone and email ON THE SITE, not inside one policy page.
 */
export const LEGAL = {
  /* The registered name on the Razorpay account. It is also the payment
     sheet's `name`, which is what appears on the buyer's card statement. */
  entity: 'TRANSFORMMEBRO PVT LTD.',
  legalName: 'TRANSFORMMEBRO PVT LTD.',
  tradeName: 'TRANSFORMMEBRO PVT LTD.',
  /** As it should read in a sentence, lower case. Empty means the terms page names no structure. */
  structure: 'a private limited company',
  address: '201, SRK Habitat, AECS Layout, Singasandra, Bengaluru 560 068',
  phone: '+91 81051 95782',
  /** Digits with the country code. Empty disables tel: and wa.me links. */
  phoneHref: '+918105195782',
  /** Refund and data requests land here. Empty disables mailto: links. */
  email: 'support@transformmebro.com',
  /** Read as "the courts in …". */
  jurisdiction: 'Bengaluru, Karnataka',
  effectiveDate: '7 December 2026',
  brand: 'Sandesh Soans',
} as const;

export const EMAIL_LABEL = LEGAL.email || '[TODO: support email]';
export const PHONE_DIGITS = LEGAL.phoneHref.replace(/\D/g, '');
export const STRUCTURE_KNOWN = LEGAL.structure.trim().length > 0;
/** Empty when the trading name is the registered name, so no "X trading as X". */
export const TRADING_AS: string = (LEGAL.tradeName as string) !== LEGAL.entity ? LEGAL.tradeName : '';

/* House standard disclaimer (funnel-commerce.md §3): the client supplied none. */
export const LEGAL_DISCLAIMER =
  'All content, coaching and resources on this website are for educational, guidance and general wellbeing purposes only. They are not a substitute for professional medical advice, and do not diagnose, treat or cure any condition. Consult a qualified medical professional before starting any new training or nutrition programme, and never stop or change any prescribed medication without your doctor’s approval. Individual results vary, and no specific result is promised or guaranteed. Testimonials reflect individual experiences and do not guarantee similar results. This website is not affiliated with or endorsed by Meta. FACEBOOK and INSTAGRAM are trademarks of Meta Platforms, Inc.';
