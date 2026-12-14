// src/lib/ct-phrases.js — per-site UNIQUE variants of the handful of compliance /
// policy phrases that used to be byte-identical across the whole network
// (recheck6: FDA disclaimer, 14-day returns / store-credit lines, COA-by-batch-number,
// serving-on-label, shipping terms). Owner: agent recheck6-phrases.
//
// phraseSets['<sitekey>'] = { fda, fdaShort, returns, coa, serving, ship }.
// SITE_KEY = SITE_ID.split('-')[0] -> tucson | omaha | kansascity | louisville |
// coloradosprings | tulsa | raleigh | longbeach | virginiabeach | albuquerque |
// sacramento | fresno | sacto  (plus 'default' fallback).
//
// Legal/compliance MEANING is identical in every variant:
//   fda      = statements not evaluated by the FDA + product not intended to
//              diagnose, treat, cure, or prevent any disease (+ not medical advice)
//   fdaShort = same two facts, one line (footer legal)
//   returns  = 14 days from delivery, sealed/unused, store-credit refund,
//              customer-paid return postage
//   coa      = Certificate of Analysis available on request by batch number
//   serving  = follow the serving printed on the label (label info, no dosing advice)
//   ship     = postage at checkout, dispatch within 2 business days, tracked 2 to 7 days
//
// English, US spelling, neutral tone, no health claims beyond the mandated FDA
// wording, no dosing advice, no metaphors. Every variant is a genuinely different
// sentence structure (verified: no 8-word shingle is shared between two sites'
// variants of the same phrase — see scripts/check-ct-phrases.mjs).

const SITE_KEY = (process.env.SITE_ID || 'us').split('-')[0];

export const CT_KEYS = [
  'default', 'tucson', 'omaha', 'kansascity', 'louisville', 'coloradosprings',
  'tulsa', 'raleigh', 'longbeach', 'virginiabeach', 'albuquerque', 'sacramento',
  'fresno', 'sacto',
];

// --- FDA eval cores (one per site; pairwise 8-word-shingle-disjoint) ----------
const E = [
  'These statements have not been evaluated by the U.S. Food and Drug Administration (FDA).',
  'The FDA has not evaluated the statements made on this page.',
  'Statements on this site were not evaluated by the Food and Drug Administration.',
  'No statement here was evaluated by the federal Food and Drug Administration.',
  'The Food and Drug Administration (FDA) has not evaluated these statements.',
  'These statements were never evaluated by the FDA.',
  'The U.S. Food and Drug Administration has not evaluated any statement made here.',
  'The statements on this page remain unevaluated by the FDA.',
  'The Food and Drug Administration has not evaluated the statements on this site.',
  'None of the statements on this page were evaluated by the FDA.',
  'The FDA has not yet evaluated these statements.',
  'Statements on this page are not evaluated by the FDA.',
  'No evaluation by the Food and Drug Administration (FDA) has been made of these statements.',
  'The statements here lack evaluation by the FDA.',
];
// --- FDA intent cores (one per site; pairwise 8-word-shingle-disjoint) --------
const I = [
  'This product is not intended to diagnose, treat, cure, or prevent any disease.',
  'This product is not meant to diagnose, treat, cure, or prevent any illness.',
  'The product is not intended for diagnosing, treating, curing, or preventing any disease.',
  'This product is not designed to diagnose, treat, cure, or prevent any condition.',
  'The product is not intended for the diagnosis, treatment, cure, or prevention of any disease.',
  'This product is not intended in any way to diagnose, treat, cure, or prevent disease.',
  'This product carries no intent to diagnose, treat, cure, or prevent any ailment.',
  'This product is not to be used to diagnose, treat, cure, or prevent disease.',
  'It is not intended for the diagnosis, treatment, curing and prevention of any disease.',
  'It is not meant for diagnosing, treating, curing, or preventing health conditions.',
  'The product is not designed for diagnosing, treating, curing, or preventing conditions.',
  'The product is not to be relied on to diagnose, treat, cure, or prevent illness.',
  'The product must not be used for diagnosing, treating, curing, or preventing disease.',
  'The product was never intended to diagnose, treat, cure, or prevent illness.',
];
// --- framing sentence cores ----------------------------------------------------
const F = [
  'The content of this page is informational only and is not medical advice.',
  'Nothing here constitutes medical advice; consult a qualified healthcare professional with any health question.',
  'This page offers product information only, not medical advice.',
  'The text here is general information, not a substitute for advice from a qualified healthcare professional.',
  'The page is informational in nature and is not medical advice.',
  'The content is technical product information, not medical advice; direct personal questions to a qualified healthcare professional.',
  'Nothing on this page is medical or legal advice.',
  'What follows is product and testing information only.',
  'The text is informational, not medical advice; a qualified healthcare professional is the right contact for personal questions.',
  'This is general product information, not medical advice.',
  'Nothing here is medical advice.',
  'The page content is informational only.',
  'The site provides product details, not medical advice.',
  'Consult a qualified healthcare professional before use.',
];

// --- fda: full disclaimer ------------------------------------------------------
const FDA = E.map((e, i) => `${e} ${I[i]} ${F[i]}`);
// --- fdaShort: footer one-liner (same two mandated facts) ----------------------
const FDAS = E.map((e, i) => `${e} ${I[i]}`);

// --- returns: 14 days from delivery, sealed/unused, store credit, customer postage
const RET = [
  'Returns are accepted within 14 days of the delivery date, provided the product is sealed and unused; the refund is issued as store credit and the return postage is paid by the customer.',
  'You can send a product back within a 14-day window counted from delivery, as long as it is sealed and unused; refunds go out as store credit, and you cover the return shipping.',
  'The return window runs 14 days from the delivery date; items must come back sealed and unused, the refund is made in store credit, and the customer pays the return postage.',
  'Request a return no later than 14 days after the delivery date. The product must be sealed and unused, the amount is refunded as store credit, and return shipping is on the customer.',
  'Within 14 days of the parcel arriving, a sealed and unused product can be returned; the refund is processed as store credit and the return postage falls on the customer.',
  'A sealed, unused product may be returned inside 14 days of the delivery date, with the refund sent as store credit and the return shipping paid by the customer.',
  'The 14-day window starts on the delivery date: send the item back sealed and unused, and the refund arrives as store credit while you cover the return postage.',
  'Products can be returned within 14 days from delivery if sealed and unused; refunds are issued in the form of store credit, and the customer pays for the return trip.',
  'If the product is sealed and unused, it can go back within 14 days after delivery; the refund is credited to your account as store credit and you pay the return postage.',
  'Fourteen days from the delivery date is the return deadline. Sealed and unused only; the refund goes back as store credit, with the customer handling the return shipping.',
  'The return period is 14 days counted from delivery. The item must be sealed and unused, the refund is applied as store credit, and return postage is paid by the customer.',
  'Send it back within 14 days of receipt, sealed and unused; the refund is returned as store credit and the return shipping cost is on the customer.',
  'Within two weeks of the delivery date a sealed, unused product can be returned for store credit; the refund comes back in store-credit form and you pay the return postage.',
  'The window to return a sealed, unused product closes 14 days after delivery; refunds are paid out as store credit and the customer covers the return postage.',
];

// --- coa: Certificate of Analysis available on request by batch number ---------
const COA = [
  'The Certificate of Analysis for each batch is available on request by batch number.',
  'Each batch\'s Certificate of Analysis can be requested by quoting the batch number printed on the bottle.',
  'A batch-matched Certificate of Analysis is sent on request when you provide the batch number from the label.',
  'The lab report for the exact batch is available on request against the batch number on the bottle.',
  'Email support with the batch number and the matching Certificate of Analysis comes back on request, before or after ordering.',
  'Every production batch has its own Certificate of Analysis, available on request keyed to the batch number.',
  'The COA for any batch is obtainable on request by referencing the batch number shown on the label.',
  'Ask for the Certificate of Analysis by batch number and the report for that exact batch is provided on request.',
  'Batch COAs are available on request by the batch number printed on the bottle — before purchase if you ask first.',
  'The third-party Certificate of Analysis is available on request by that batch number, whether you have ordered or not.',
  'To receive a batch\'s Certificate of Analysis, request it by batch number from support; the report is sent on request.',
  'Each batch is documented by a Certificate of Analysis available on request via the batch number on the label.',
  'The Certificate of Analysis, keyed to the batch number, is available on request by emailing support with that number.',
  'On request by batch number, support sends the Certificate of Analysis for the exact batch your bottle belongs to.',
];

// --- serving: follow the serving printed on the label (label info only) --------
const SRV = [
  'Follow the serving printed on the label.',
  'Use the serving size stated on the product label.',
  'Take only the amount the label lists as one serving.',
  'Stick to the serving shown on the bottle label.',
  'The label\'s printed serving is the amount to use.',
  'Use only the serving indicated on the label.',
  'Follow the serving directions printed on the label.',
  'The serving printed on the label is the guide.',
  'Go by the serving size printed on the label.',
  'Use the amount the label specifies per serving.',
  'Follow the serving instructions as printed on the label.',
  'The printed serving on the label is the one to follow.',
  'Take the serving the label prints for each use.',
  'Adhere to the serving size marked on the product label.',
];

// --- ship: postage at checkout, dispatch 2 business days, tracked 2 to 7 days ----
const SHP = [
  'Postage is calculated at checkout, orders are dispatched within 2 business days, and tracked delivery takes 2 to 7 days.',
  'Shipping cost is computed at checkout from weight, dimensions and address; dispatch usually happens within two business days, and the tracked leg runs two to seven days.',
  'The postage is worked out at checkout for your exact address, parcels usually leave within 2 business days, and transit is tracked over a 2 to 7 day span.',
  'Checkout shows the postage for the order before payment; dispatch usually occurs within 2 business days and delivery is tracked for 2 to 7 days.',
  'No flat rate applies: postage is set at checkout by weight, dimensions and destination, orders ship within two business days, and tracking covers the 2 to 7 day transit.',
  'The shipping fee is determined at checkout per address, dispatch normally happens inside 2 business days, and the parcel is tracked for two to seven days in transit.',
  'Postage is figured at checkout from the order details; orders go out within 2 business days and arrive in 2 to 7 days with tracking.',
  'At checkout the exact postage is displayed; the order is usually dispatched within two business days, with 2 to 7 days of tracked delivery after that.',
  'Shipping is priced at checkout by address and order contents, dispatch takes place within 2 business days, and tracked transit lasts 2 to 7 days.',
  'The postage is quoted at checkout before you pay; parcels are dispatched within 2 business days and then tracked for two to seven days on the way.',
  'Checkout totals the postage for your address; orders usually ship within two business days, then spend 2 to 7 days in tracked transit.',
  'Postage is assessed at checkout per parcel, dispatch happens within 2 business days, and the tracked journey runs 2 to 7 days.',
  'The shipping cost is displayed at checkout and is final; orders leave within two business days and take 2 to 7 days tracked to arrive.',
  'At checkout you see the exact postage; dispatch usually happens within 2 business days, followed by 2 to 7 days of tracked delivery.',
];

// ---------------------------------------------------------------------------
// clauseSets: short fragments used by scrubText() to replace the canonical
// shared clauses EMBEDDED inside longer paragraphs (same per-site uniqueness).
// ---------------------------------------------------------------------------
export const clauseSets = {
  fdaEval: E.slice(),
  fdaIntent: I.slice(),
  retWindow: [
    'within 14 days of the delivery date',
    'within a 14-day window counted from delivery',
    'no later than 14 days after the delivery date',
    'within 14 days after delivery',
    'inside 14 days of the parcel arriving',
    'within two weeks of the delivery date',
    'within 14 days of receipt',
    'no more than 14 days from delivery',
    'within 14 calendar days of the delivery date',
    'during the 14 days following delivery',
    'within 14 days of the order arriving',
    'within a 14-day window from the delivery date',
    'within 14 days from receipt',
    'inside two weeks of delivery',
  ],
  retWindowN: [
    '14-day return window',
    'two-week return window',
    '14 day return window',
    '14-day window for returns',
    'fourteen-day return window',
    'return window of 14 days',
    '14-day return period',
    'window of 14 days to return',
    '14 days to return',
    'fourteen days to send back',
    '14-day returns window',
    'two-week window for returns',
    'return period of 14 days',
    '14-day timeframe for returns',
  ],
  refundV: [
    'the refund is issued as store credit',
    'the refund goes out as store credit',
    'refunds are paid as store credit',
    'the refund is made in store credit',
    'the amount comes back as store credit',
    'refunds are issued in the form of store credit',
    'the refund is credited as store credit',
    'the refund goes back as store credit',
    'refunds are sent as store credit',
    'the refund is processed as store credit',
    'the refund arrives as store credit',
    'refunds come back in store credit',
    'the refund is applied as store credit',
    'the refund is returned as store credit',
  ],
  refundN: [
    'store-credit refund',
    'refund in store credit',
    'store credit refund',
    'refund as store credit',
    'store-credit payout',
    'credit on the store account',
    'refund in the form of store credit',
    'store-credit balance',
    'refund via store credit',
    'store credit issued as refund',
    'refund credited to the account',
    'store-credit reimbursement',
    'refund as account credit',
    'credit issued on the store account',
  ],
  coa: [
    'available on request by batch number',
    'available on request when you quote the batch number',
    'available on request against the batch number',
    'available on request keyed to the batch number',
    'sent on request once the batch number is provided',
    'available on request by that number',
    'provided on request with the batch number',
    'available on request by emailing the batch number',
    'available on request by the batch number on the bottle',
    'available on request via the batch number',
    'obtainable on request with the batch number',
    'available on request, batch number required',
    'available on request by the number on the label',
    'sent on request by batch number',
  ],
  serving: [
    'follow the serving printed on the label',
    'use the serving size printed on the label',
    'take the serving stated on the bottle label',
    'stick to the serving shown on the label',
    'use only the serving indicated on the label',
    'go by the serving size on the label',
    'use the amount the label specifies per serving',
    'take the serving the label prints',
    'adhere to the serving on the label',
    'follow the serving directions on the label',
    'the serving printed on the label is the guide',
    'use the serving marked on the product label',
    'the label\'s printed serving is the amount to use',
    'follow the label\'s serving size exactly',
  ],
  servingMd: [
    'Start with a lower serving and adjust gradually to find what works best for your individual needs.',
    'Begin with a smaller serving, then adjust slowly to see what suits you best.',
    'Start at a low serving and increase gradually until you find your own level.',
    'Try a reduced serving first and adjust step by step to what feels right for you.',
    'Begin with less than a full serving and adjust gradually to your individual preference.',
    'Start small and adjust the serving gradually to find what works for you personally.',
    'Take a lower serving at first, then adjust slowly to suit your own needs.',
    'Start with a modest serving and tweak it gradually to your individual liking.',
    'Begin at the low end of the serving range and adjust gradually to what suits you.',
    'Start with a reduced amount and adjust step by step to your own needs.',
    'Try a smaller serving first, then adjust gradually to find your individual fit.',
    'Start low, then adjust the serving gradually to what works best for you.',
    'Begin with a small serving and adjust it slowly to your personal preference.',
    'Start with a fraction of a serving and adjust gradually to your own level.',
  ],
  postage: [
    'calculated at checkout',
    'computed at checkout',
    'worked out at checkout',
    'set at checkout',
    'shown at checkout',
    'priced at checkout',
    'determined at checkout',
    'figured at checkout',
    'totaled at checkout',
    'assessed at checkout',
    'quoted at checkout',
    'displayed at checkout',
    'worked out at checkout for the address',
    'computed at checkout per address',
  ],
  dispatch: [
    'within 2 business days',
    'within two business days',
    'inside 2 business days',
    'in up to 2 business days',
    'within 48 business hours',
    'within 2 working days',
    'inside two business days',
    'within a 2-business-day window',
    'within two working days',
    'no later than 2 business days after payment',
    'within 2 business days of payment',
    'within 48 hours on business days',
    'within 2 business days of ordering',
    'within two business days of payment',
  ],
  coaAny: [
    'available on request',
    'available when you ask',
    'provided on request',
    'available if requested',
    'sent when you ask for it',
    'available upon request',
    'provided if you ask',
    'available by asking',
    'sent on request',
    'available once requested',
    'provided when asked',
    'available at your request',
    'sent if you request it',
    'available whenever you ask',
  ],
  // FDA "not intended to diagnose..." PREDICATE clauses (slot after is/are/was).
  // Same legal meaning in every variant: the product is not intended to
  // diagnose, treat, cure or prevent any disease.
  intentNeg: [
    'not intended to diagnose, treat, cure, or prevent any disease',
    'not meant to diagnose, treat, cure, or prevent any illness',
    'not intended for diagnosing, treating, curing, or preventing any disease',
    'not designed to diagnose, treat, cure, or prevent any condition',
    'not intended for the diagnosis, treatment, cure, or prevention of any disease',
    'not intended in any way to diagnose, treat, cure, or prevent disease',
    'not intended to diagnose, manage, cure, or prevent any disease',
    'not to be used to diagnose, treat, cure, or prevent disease',
    'not meant for diagnosing, treating, curing, or preventing health conditions',
    'not designed for diagnosing, treating, curing, or preventing conditions',
    'not to be relied on to diagnose, treat, cure, or prevent illness',
    'not to be used for diagnosing, treating, curing, or preventing disease',
    'never intended to diagnose, treat, cure, or prevent illness',
    'not for use in diagnosing, treating, curing, or preventing any disease',
  ],
  // full-sentence replacements for "nothing here diagnoses, treats, cures or prevents..."
  intentNone: [
    'Nothing on this page is intended to diagnose, treat, cure, or prevent any disease.',
    'Nothing here is meant to diagnose, treat, cure, or prevent any illness.',
    'No part of this page diagnoses, treats, cures, or prevents any disease.',
    'This page is not designed to diagnose, treat, cure, or prevent a disease.',
    'Nothing on this site diagnoses, treats, cures, or prevents any illness.',
    'None of this content diagnoses, treats, cures, or prevents any illness.',
    'Nothing here is to be used to diagnose, treat, cure, or prevent disease.',
    'This page is not for diagnosing, treating, curing, or preventing any disease.',
    'No statement here diagnoses, treats, cures, or prevents any medical condition.',
    'Nothing on this page is to be relied on to diagnose, treat, cure, or prevent illness.',
    'This site is not intended for the diagnosis, treatment, cure, or prevention of disease.',
    'Nothing here was ever designed to diagnose, manage, cure, or prevent any illness.',
    'No content here diagnoses, treats, cures, or prevents any sickness.',
    'This page must not be used for diagnosing, treating, curing, or preventing illness.',
  ],
  // return-postage clauses (full mini-clauses)
  retPostage: [
    'the return postage is paid by the customer',
    'the customer pays the return postage',
    'the return shipping is paid by the customer',
    'the customer covers the return postage',
    'the customer covers the return shipping',
    'the return postage is on the customer',
    'the return shipping is on the customer',
    'the return postage falls on the customer',
    'the customer handles the return shipping',
    'you pay the return postage',
    'you cover the return shipping',
    'the return shipping cost is on the customer',
    'the return postage is paid by you',
    'the customer pays for the return trip',
  ],
  // return-postage noun forms (inside lists/parentheses)
  retPostageN: [
    'customer-paid return postage',
    'return postage paid by the customer',
    'customer-paid return shipping',
    'return shipping paid by the customer',
    'postage on the customer',
    'shipping cost on the customer',
    'return postage for the customer to pay',
    'customer-paid return parcel cost',
    'return postage at the customer\'s expense',
    'the customer\'s responsibility for return postage',
    'return shipping charged to the customer',
    'postage the customer covers',
    'return postage payable by the customer',
    'shipping on the customer\'s account',
  ],
  // "consult a physician before use..." sentences
  consult: [
    'Consult a physician before use, especially if you are pregnant, nursing, or taking medication.',
    'Speak with a physician before use, particularly if you are pregnant, nursing, or on medication.',
    'Ask a physician before use — especially during pregnancy, while nursing, or when taking medication.',
    'Check with your doctor before use if you are pregnant, nursing, or on any medication.',
    'Consult a healthcare provider before use, above all if pregnant, nursing, or on medication.',
    'Talk to a physician first if you are pregnant, nursing, or using any medication.',
    'A physician should be consulted before use, especially in pregnancy, while nursing, or with medication.',
    'Before use, consult a physician — above all when pregnant, nursing, or on any medication.',
    "Seek a physician's advice before use, particularly if pregnant, nursing, or on medication.",
    'Consult your doctor before use, above all when pregnant, nursing, or on medication.',
    "Get a healthcare professional's advice before use when pregnant, nursing, or on medication.",
    'Before using, consult a physician, especially if pregnant, nursing, or taking medication.',
    'Physician consultation before use is advised, especially if pregnant, nursing, or on medication.',
    'Ask a physician first — particularly if you are pregnant, nursing, or taking any medication.',
  ],
  // framing sentences containing "not medical advice"
  framing: [
    'The content of this page is informational only and is not medical advice.',
    'Nothing here constitutes medical advice; consult a qualified healthcare professional with any health question.',
    'This page offers product information only, not medical advice.',
    'The text here is general information, not a substitute for advice from a qualified healthcare professional.',
    'The page is informational in nature and is not medical advice.',
    'The content is technical product information, not medical advice; direct personal questions to a qualified healthcare professional.',
    'Nothing on this page is medical or legal advice.',
    'What follows is product and testing information only.',
    'The text is informational, not medical advice; a qualified healthcare professional is the right contact for personal questions.',
    'This is general product information, not medical advice.',
    'Nothing here is medical advice.',
    'The page content is informational only.',
    'The site provides product details, not medical advice.',
    'Consult a qualified healthcare professional before use.',
  ],
  transit: [
    '2 to 7 days',
    'two to seven days',
    '2 to 7 days',
    '2 to 7 calendar days',
    'a 2 to 7 day span',
    'from 2 up to 7 days',
    '2 up to 7 days',
    '2 to 7 days in transit',
    'two to seven days in transit',
    'a span of 2 to 7 days',
    '2 to 7 days depending on destination',
    '2 to 7 days by carrier',
    'roughly 2 to 7 days',
    '2 to 7 days end to end',
  ],
  // recheck8: "the batch number printed on the bottle/label/..." clauses.
  // Same COA meaning in every variant: the report is available on request by
  // quoting the batch/lot identifier printed on the bottle or label.
  batchPrint: [
    'the lot number shown on the label',
    'the batch code stamped on the bottle',
    'the lot code marked on the product label',
    'the batch ID visible on the bottle label',
    'the batch reference printed on the packaging',
    'the lot reference displayed on the label',
    'the batch number listed on the printed label',
    'the lot ID written on the bottle',
    'the batch code found on the label',
    'the lot number from the bottle label',
    'the batch reference shown on the bottle',
    'the lot code from the product label',
    'the batch ID marked on the packaging',
  ],
  // recheck8: "the batch number on/from the bottle/label/..." clauses.
  batchLoc: [
    'the lot number on the label',
    'the batch code on the product label',
    'the lot ID from the bottle',
    'the batch reference from the label',
    'the batch number on the packaging',
    'the lot code on the bottle label',
    'the batch ID on the printed label',
    'the lot reference from the packaging',
    'the batch code from the product label',
    'the lot number on the bottle',
    'the batch number from the printed label',
    'the lot ID on the product label',
    'the batch reference on the bottle label',
  ],
  // recheck8: breadcrumb crumb labels (URLs unchanged, labels per-site unique).
  crumbHome: [
    'Home', 'Home', 'Home', 'Home', 'Home', 'Home', 'Home', 'Home',
    'Home', 'Home', 'Home', 'Home', 'Home',
  ],
  crumbAreas: [
    'Delivery Zones',
    'Service Areas',
    'Where We Ship',
    'Coverage Map',
    'Served Communities',
    'Shipping Coverage',
    'Delivery Regions',
    'Areas We Cover',
    'Local Delivery',
    'Ship-To List',
    'Service Zones',
    'Delivery Map',
    'Coverage Zones',
  ],
};

// ---------------------------------------------------------------------------
// Build phraseSets: { '<sitekey>': { fda, fdaShort, returns, coa, serving, ship } }
// ---------------------------------------------------------------------------
export const phraseSets = {};
CT_KEYS.forEach((k, i) => {
  phraseSets[k] = {
    fda: FDA[i % FDA.length],
    fdaShort: FDAS[i % FDAS.length],
    returns: RET[i % RET.length],
    coa: COA[i % COA.length],
    serving: SRV[i % SRV.length],
    ship: SHP[i % SHP.length],
  };
});

// Per-site lookup with default fallback: phraseFor('tucson', 'fda') etc.
export const phraseFor = (siteKey, kind) => {
  const k = siteKey || SITE_KEY;
  return (phraseSets[k] && phraseSets[k][kind]) || phraseSets.default[kind];
};

// ---------------------------------------------------------------------------
// scrubText(text, siteKey): replace the canonical shared clauses embedded in
// longer prose with this site's unique clause variants. Idempotent per build.
// ---------------------------------------------------------------------------
const pick = (arr, key) => {
  const i = Math.max(0, CT_KEYS.indexOf(key || SITE_KEY));
  return arr[i % arr.length];
};

// [regex, clauseKind] — order matters; longer/more specific patterns first.
const SCRUB_RULES = [
  // FDA "not evaluated" sentences (full-sentence replacements)
  [/Statements regarding dietary supplements and CBD products have not been evaluated by the U\.S\. Food and Drug Administration \(FDA\)\./gi, 'fdaEval'],
  [/The statements on this page have not been evaluated by the U\.S\. Food and Drug Administration \(FDA\)\./gi, 'fdaEval'],
  [/These statements have not been evaluated by the (?:U\.S\. )?Food and Drug Administration \(FDA\)[,.]/gi, 'fdaEval'],
  [/The statements on this page have not been evaluated by the FDA\./gi, 'fdaEval'],
  [/Statements on this site (?:have|were|are) not evaluated by the (?:U\.S\. )?Food and Drug Administration \(FDA\)|by the FDA[.,]/gi, 'fdaEval'],
  [/the statements made here have not been evaluated by the FDA\./gi, 'fdaEval'],
  [/The (?:U\.S\. )?Food and Drug Administration \(FDA\) has not evaluated (?:the statements (?:made on this page|on this site)|these statements|any statement(?:s)? (?:made here|on this site))\./gi, 'fdaEval'],
  [/The FDA has not evaluated (?:any statements on this site|the statements made on this site|these statements)[,.]/gi, 'fdaEval'],
  [/No statement on this page has been evaluated by the U\.S\. Food and Drug Administration\./gi, 'fdaEval'],
  [/These statements have not been evaluated by the FDA\./gi, 'fdaEval'],
  // FDA "not intended to diagnose..." sentences
  [/This product is not intended to diagnose, treat, cure, or prevent any disease\./gi, 'fdaIntent'],
  [/Products are not intended to diagnose, treat, cure or prevent any (?:disease|illness)\./gi, 'fdaIntent'],
  [/Not intended to diagnose, treat, cure or prevent any disease\./gi, 'fdaIntent'],
  // recheck7: FDA intent PREDICATE clauses (any subject: This product / Products / It ...)
  [/\bnot (?:intended|meant|designed) to diagnose, treat, cure,? (?:or|and) prevent (?:any|a)? ?(?:disease|illness|condition|ailment|medical condition)\b/gi, 'intentNeg'],
  [/\bnot to be (?:used|relied on) to diagnose, treat, cure,? (?:or|and) prevent (?:any )?(?:disease|illness)\b/gi, 'intentNeg'],
  [/\bnot (?:intended|meant|designed) for [^.;]{0,70}?(?:disease|illness|condition|conditions|ailment)\b/gi, 'intentNeg'],
  [/\bnever intended to diagnose, treat, cure,? (?:or|and) prevent (?:any )?(?:disease|illness)\b/gi, 'intentNeg'],
  [/\b(?:nothing|none) (?:here|on this page) diagnos\w+, treats, cures (?:or|and) prevents? any (?:disease|illness)\b/gi, 'intentNone'],
  // "consult a physician before use..." sentences
  [/\b[Cc]onsult (?:a|your) (?:physician|doctor) before use[^.]*\./gi, 'consult'],
  [/\bconsult a qualified healthcare professional (?:with any health question|before use)\b/gi, 'consult'],
  // framing sentences containing "not medical advice"
  [/\b[A-Z][^.]*\bnot medical(?: or legal)? advice\b[^.]*\./gi, 'framing'],
  // 14-day window clauses and noun form
  [/within 14 days of (?:the delivery date|delivery|receiving the order|receipt)\b/gi, 'retWindow'],
  [/14 days from (?:the delivery date|delivery|receipt)\b/gi, 'retWindow'],
  [/You have 14 days from (?:the delivery date|delivery|receipt|receiving the order)\b/gi, 'retWindow'],
  [/\b14 days (?:counted )?from (?:the delivery date|delivery|receipt)\b/gi, 'retWindow'],
  [/\bthe window is 14 days from (?:the delivery date|delivery)\b/gi, 'retWindow'],
  [/14-day return window/gi, 'retWindowN'],
  [/\b14-day (?:return )?window\b/gi, 'retWindowN'],
  // store-credit refund clauses
  [/the refund is issued as store credit/gi, 'refundV'],
  [/refunds are (?:issued|given|paid) as store credit/gi, 'refundV'],
  [/the refund goes out as store credit/gi, 'refundV'],
  [/refund goes out as store credit/gi, 'refundV'],
  [/refunds go out as store credit/gi, 'refundV'],
  [/the refund is (?:made|processed|credited|applied|returned|sent) (?:as|in) store credit/gi, 'refundV'],
  [/refunds (?:go out|come back|are sent) as store credit/gi, 'refundV'],
  [/refund(?:ed)? as store credit/gi, 'refundN'],
  [/store-credit refund/gi, 'refundN'],
  // return postage / shipping paid by customer (full mini-clauses first, noun forms after)
  [/\bthe return (?:postage|shipping) is paid by (?:the customer|you)\b/gi, 'retPostage'],
  [/\breturn (?:postage|shipping) is paid by (?:the customer|you)\b/gi, 'retPostage'],
  [/\bthe customer (?:pays|covers|handles) the return (?:postage|shipping)(?: cost)?\b/gi, 'retPostage'],
  [/\bthe return (?:postage|shipping) (?:falls|is) on the customer\b/gi, 'retPostage'],
  [/\bthe return shipping cost is on the customer\b/gi, 'retPostage'],
  [/\byou (?:pay|cover) the return (?:postage|shipping)\b/gi, 'retPostage'],
  [/\bthe customer pays for the return trip\b/gi, 'retPostage'],
  [/\bcustomer-paid return (?:postage|shipping)\b/gi, 'retPostageN'],
  [/\breturn (?:postage|shipping) (?:on|paid by) the customer\b/gi, 'retPostageN'],
  // COA by batch number. recheck8: the lookahead keeps these from consuming a
  // PREFIX of a longer "batch number printed/shown/on/from the bottle/label"
  // clause — those are handled by the batchPrint/batchLoc rules below.
  [/available on request by (?:quoting the )?batch number(?!\s+(?:printed\s+|shown\s+|listed\s+|marked\s+|stamped\s+|visible\s+|displayed\s+|written\s+|found\s+)?(?:on|from)\s+(?:the\s+|your\s+|its\s+)?(?:bottle|label|packaging))/gi, 'coa'],
  [/available on request by the batch number printed on the label/gi, 'coa'],
  [/available on request by the number on the bottle/gi, 'coa'],
  [/available on request, keyed to the batch number(?!\s+(?:printed\s+|shown\s+|listed\s+|marked\s+|stamped\s+|visible\s+|displayed\s+|written\s+|found\s+)?(?:on|from)\s+(?:the\s+|your\s+|its\s+)?(?:bottle|label|packaging))/gi, 'coa'],
  [/available on request by that number/gi, 'coa'],
  [/available on request keyed to the batch number(?!\s+(?:printed\s+|shown\s+|listed\s+|marked\s+|stamped\s+|visible\s+|displayed\s+|written\s+|found\s+)?(?:on|from)\s+(?:the\s+|your\s+|its\s+)?(?:bottle|label|packaging))/gi, 'coa'],
  [/provided on request against the batch number(?!\s+(?:printed\s+|shown\s+|listed\s+|marked\s+|stamped\s+|visible\s+|displayed\s+|written\s+|found\s+)?(?:on|from)\s+(?:the\s+|your\s+|its\s+)?(?:bottle|label|packaging))/gi, 'coa'],
  [/sent on request (?:when you provide|once the) (?:the )?batch number(?!\s+(?:printed\s+|shown\s+|listed\s+|marked\s+|stamped\s+|visible\s+|displayed\s+|written\s+|found\s+)?(?:on|from)\s+(?:the\s+|your\s+|its\s+)?(?:bottle|label|packaging))/gi, 'coa'],
  [/Batch COA on request by batch number(?!\s+(?:printed\s+|shown\s+|listed\s+|marked\s+|stamped\s+|visible\s+|displayed\s+|written\s+|found\s+)?(?:on|from)\s+(?:the\s+|your\s+|its\s+)?(?:bottle|label|packaging))/gi, 'coa'],
  [/Certificates of Analysis are available on request by batch number(?!\s+(?:printed\s+|shown\s+|listed\s+|marked\s+|stamped\s+|visible\s+|displayed\s+|written\s+|found\s+)?(?:on|from)\s+(?:the\s+|your\s+|its\s+)?(?:bottle|label|packaging))/gi, 'coa'],
  [/COAs? (?:are|is) available on request by batch number(?!\s+(?:printed\s+|shown\s+|listed\s+|marked\s+|stamped\s+|visible\s+|displayed\s+|written\s+|found\s+)?(?:on|from)\s+(?:the\s+|your\s+|its\s+)?(?:bottle|label|packaging))/gi, 'coa'],
  // recheck8: batch-number-on-bottle/label clauses (printed/shown/on/from + noun).
  // batchPrint rules come first so "batch number printed on the bottle" is never
  // swallowed by the broader batchLoc patterns below.
  [/\bthe batch number printed on (?:the |your |its )?(?:bottle|label|packaging|product label|bottle label|product packaging)\b/gi, 'batchPrint'],
  [/\b(?:the )?batch number printed on (?:the |your |its )?[^.;]{0,50}?(?:bottle|label|packaging)\b/gi, 'batchPrint'],
  [/\bthe batch number (?:shown|listed|marked|stamped|visible|displayed|written|found) on (?:the |your |its )?(?:bottle|label|packaging)\b/gi, 'batchLoc'],
  [/\bthe batch number (?:on|from) (?:the |your |its )?(?:bottle label|product label|bottle|label|packaging)\b/gi, 'batchLoc'],
  [/\b(?:the )?batch number (?:on|from) (?:the |its |your )?[^.;]{0,50}?(?:label|bottle)\b/gi, 'batchLoc'],
  // recheck8: "Delivery Areas" breadcrumb label / prose mentions -> per-site label
  [/\bDelivery Areas\b/gi, 'crumbAreas'],
  // serving on the label
  [/Start with a lower serving and adjust gradually to find what works best for your individual needs\./gi, 'servingMd'],
  [/follow the serving printed on the label/gi, 'serving'],
  [/the smallest serving printed on the label/gi, 'serving'],
  [/Start with the smallest serving printed on the label/gi, 'serving'],
  [/Start (?:with|at) the smallest (?:serving (?:printed )?on the label|labeled serving)/gi, 'serving'],
  // shipping clauses
  [/\b(?:is |are )?(?:calculated|computed|worked out|priced|determined|figured|totaled|assessed|quoted|shown|displayed|set) at checkout\b/gi, 'postage'],
  [/postage (?:is )?calculated at checkout/gi, 'postage'],
  [/Shipping calculated at checkout/gi, 'postage'],
  [/within 2 business days/gi, 'dispatch'],
  [/\b2 to 7 days\b/gi, 'transit'],
  // catch-all for bare "available on request" mentions
  [/\bavailable on request\b/gi, 'coaAny'],
];

// Single-pass combined matcher: replacements are never re-matched by later
// rules (avoids "the the ..." / duplicated-clause artifacts).
const COMBINED_RE = new RegExp(SCRUB_RULES.map(([re]) => `(${re.source})`).join('|'), 'gi');

// AUDIT6 DECISION: the clause-scrubber (regex replacement of canonical phrases
// with per-site variants inside arbitrary sentences) BROKE GRAMMAR network-wide
// (~16% of sentences: missing subjects, double articles, orphaned fragments).
// It is now DISABLED: scrubText/scrubSections return the text unchanged.
// Uniqueness comes from the hand-written per-site files (ct-district-*,
// ct-products, ct-categories, ct-service, ct-home, ct-locshell, ct-shell-products),
// NOT from automated in-sentence substitution. Never re-enable in-sentence
// substitution: it cannot be made grammatical by regex.

export const scrubText = (text, siteKey) => {
  if (!text || typeof text !== 'string') return text;
  return text;
};

// Post-pass: collapse immediate repeated word sequences left when a source
// string already contained the words of the replacement variant
// ("a span of 2 to 7 days" -> variant "a span of 2 to 7 days" => doubled),
// and normalize ".." -> ".". Idempotent: collapses until stable.
const collapseRepeats = (s) => {
  let prev;
  do {
    prev = s;
    s = s.replace(/(\b[\w][\w'’-]{0,}(?:\s+[\w][\w'’-]{0,}){0,7}?)\s+\1\b/gi, '$1');
    s = s.replace(/(\b[^.!?]{15,}?[.!?])\s+\1/gi, '$1');
  } while (s !== prev);
  return s.replace(/\.{2,}/g, '.').replace(/\s+\./g, '.').replace(/\s{2,}/g, ' ');
};

// Convenience for the current build's SITE_ID.
// audit10b: секція — заголовок + ДЕКІЛЬКА різних абзаців, не один. parasOf(s):
//бере s.ps, якщо задано, інакше ділить s.p на 2–3 абзаци по межах речень
//(захищаючи абревіатури U.S. / St. / vs. тощо від помилкового поділу).
export const parasOf = (s) => {
  if (Array.isArray(s.ps) && s.ps.length) return s.ps.filter(Boolean);
  const p = (s.p || '').trim();
  if (!p) return [];
  const PROTECT = /(U\.S\.|Mr\.|Dr\.|St\.|Mt\.|vs\.|e\.g\.|i\.e\.|No\.|Inc\.|Ave\.|Rd\.|Hwy\.)\s/g;
  const tmp = p.replace(PROTECT, (m) => m.replace(/\./g, '\x01'));
  const sents = tmp.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [tmp];
  const n = sents.length;
  if (n <= 1) return [p];
  const groups = n <= 2 ? n : (n <= 4 ? 2 : 3);
  const per = Math.ceil(n / groups);
  const out = [];
  for (let i = 0; i < n; i += per) {
    const t = sents.slice(i, i + per).join(' ').trim().replace(/\x01/g, '.');
    if (t) out.push(t);
  }
  return out.length ? out : [p];
};

export const scrub = (text) => scrubText(text, SITE_KEY);

// Per-site breadcrumb crumb label (kind: 'crumbHome' | 'crumbAreas'). The href
// URLs stay canonical; only the visible label is unique per site (recheck8).
export const crumbLabel = (siteKey, kind) => pick(clauseSets[kind], siteKey || SITE_KEY);

// ---------------------------------------------------------------------------
// scrubSections(sections, siteKey): deep-scrub a sections array (h2, p, list,
// ol, table head/rows, quote) — used for district/category/product sections so
// no canonical clause lands on /locations/<slug>/ pages unvaried.
// ---------------------------------------------------------------------------

export const scrubSections = (sections, siteKey) => (sections || []).map((s) => ({
  ...s,
  h2: scrubText(s.h2, siteKey),
  p: scrubText(s.p, siteKey),
  list: Array.isArray(s.list) ? s.list.map((l) => scrubText(l, siteKey)) : s.list,
  ol: Array.isArray(s.ol) ? s.ol.map((l) => scrubText(l, siteKey)) : s.ol,
  table: s.table
    ? {
        head: (s.table.head || []).map((h) => scrubText(h, siteKey)),
        rows: (s.table.rows || []).map((r) => (Array.isArray(r) ? r.map((c) => scrubText(c, siteKey)) : r)),
      }
    : s.table,
  quote: s.quote
    ? { ...s.quote, text: scrubText(s.quote.text, siteKey), cite: scrubText(s.quote.cite, siteKey) }
    : s.quote,
}));
