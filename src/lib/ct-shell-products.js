// Hand-written UNIQUE product-page shell blocks per site. Owner: agent fix-uniq-products-shell.
// Format: { '<sitekey>': { disclaimer: "...", coa: ["...", "..."], intro: "..." } }
// 13 sites, each with its own wording and structure. The FDA disclaimer keeps its
// legal meaning (statements not evaluated by the FDA; product not intended to
// diagnose, treat, cure or prevent any disease) with varied phrasing.
// English, neutral business tone, US spelling. No health claims, no dosing, no
// legal advice, no metaphors. Shipping facts only: postage at checkout, dispatch
// within 2 business days, tracked 2 to 7 days, 14-day returns (sealed/unused,
// store credit, customer-paid return postage). COA on request by batch number.
//
// recheck6: the disclaimer of every site is replaced below by the UNIQUE per-site
// variant from ct-phrases.js (phraseFor(sitekey, 'fda')) and coa/intro are scrubbed
// of the canonical shared clauses, so no FDA/COA sentence is shared between sites.

import { phraseFor, scrubText } from './ct-phrases.js';

export const productShell = {
  tucson: {
    disclaimer: 'The statements on this page have not been evaluated by the U.S. Food and Drug Administration (FDA). This product is not intended to diagnose, treat, cure, or prevent any disease. The content here is product and testing information only, not medical advice; consult a qualified healthcare professional with any questions before use.',
    coa: [
      'Each production batch is accompanied by its own Certificate of Analysis, which we provide on request.',
      'To receive it, email support with the batch number printed on the bottle label — before or after purchase.',
    ],
    intro: 'This bottle ships with its batch documentation one email away: the batch number on the label ties your order to the third-party lab report for that exact batch, and the Certificate of Analysis is available on request. Postage is calculated at checkout, orders dispatch within 2 business days, and tracked transit runs 2 to 7 days.',
  },
  omaha: {
    disclaimer: 'These statements have not been evaluated by the Food and Drug Administration (FDA), and this product is not intended to diagnose, treat, cure, or prevent any disease. Nothing on this page is medical or legal advice; if you have questions about a health matter, speak with a qualified healthcare professional.',
    coa: [
      'A Certificate of Analysis is issued for each production batch individually.',
      'Request yours by sending the batch number from the bottle to our support email; the report is sent whether you have ordered or not.',
    ],
    intro: 'Every order leaves the warehouse with a batch number on the bottle and the matching lab documentation one email away. Checkout calculates the postage for your address, dispatch takes place within 2 business days, and delivery is tracked over 2 to 7 days.',
  },
  kansascity: {
    disclaimer: 'As required: the statements made here have not been evaluated by the FDA. This product is not intended to diagnose, treat, cure, or prevent any disease. The page content is informational only and is not a substitute for advice from a qualified healthcare professional.',
    coa: [
      'Lab reports are produced per batch, not per product line, so each bottle has its own Certificate of Analysis.',
      'Email us the batch number printed on the label and we will send the report for that exact batch on request.',
    ],
    intro: 'The bottle you order carries a printed batch number, and that number is the key to its third-party Certificate of Analysis, available on request before or after checkout. Shipping cost is worked out at checkout for your address; dispatch usually occurs within 2 business days and the tracked journey takes 2 to 7 days.',
  },
  louisville: {
    disclaimer: 'FDA notice: these statements have not been evaluated by the U.S. Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. The information on this site is for general information only and is not medical advice; consult a qualified healthcare professional before use.',
    coa: [
      'Every batch receives its own Certificate of Analysis from an independent laboratory.',
      'Quote the batch number on the bottle to support and the matching report is provided on request, prior to or after delivery.',
    ],
    intro: 'What arrives is one sealed bottle with a batch number on the label; that number unlocks the batch Certificate of Analysis on request. The postage is computed at checkout from your address, the order is dispatched within 2 business days, and tracking covers the 2 to 7 day transit.',
  },
  coloradosprings: {
    disclaimer: 'Please note: these statements have not been evaluated by the Food and Drug Administration (FDA), and this product is not intended to diagnose, treat, cure, or prevent any disease. The content of this page is technical product information, not medical advice; a qualified healthcare professional can answer individual questions.',
    coa: [
      'A Certificate of Analysis exists for every production batch and is available on request.',
      'Send support the batch number shown on the bottle and the report for that batch is emailed to you — before you buy if you ask first.',
    ],
    intro: 'Each bottle is labeled with a batch number that corresponds to its third-party lab report; the Certificate of Analysis is available on request by that number. Orders are priced with postage at checkout, dispatched within 2 business days, and tracked for 2 to 7 days in transit.',
  },
  tulsa: {
    disclaimer: 'The statements on this page have not been evaluated by the FDA. This product is not intended to diagnose, treat, cure, or prevent any disease. This is product and testing information only — not medical or legal advice — and questions for a qualified healthcare professional are always appropriate.',
    coa: [
      'Independent labs issue a Certificate of Analysis for each batch we stock.',
      'To get the one matching your bottle, email the batch number from the label; the report is sent on request whether or not an order has been placed.',
    ],
    intro: 'Your order is tied to a specific batch: the number printed on the bottle is the reference for its Certificate of Analysis, which we provide on request. Postage is calculated at checkout, dispatch happens within 2 business days, and tracked delivery takes 2 to 7 days.',
  },
  raleigh: {
    disclaimer: 'For the record: these statements have not been evaluated by the U.S. Food and Drug Administration (FDA), and this product is not intended to diagnose, treat, cure, or prevent any disease. Nothing here is medical advice; please consult a qualified healthcare professional with personal health questions.',
    coa: [
      'Each production run gets its own Certificate of Analysis.',
      'Request the report by emailing the batch number printed on your bottle — we send it on request, before or after ordering.',
    ],
    intro: 'The batch number on the bottle label is the lookup key for the batch Certificate of Analysis, available on request at any time. At checkout the postage for your address is shown before payment; orders dispatch within 2 business days and arrive in 2 to 7 days with tracking.',
  },
  longbeach: {
    disclaimer: 'Note: these statements have not been evaluated by the Food and Drug Administration (FDA). This product is not intended to diagnose, treat, cure, or prevent any disease. The text on this site describes products and testing only and is not medical advice; consult a qualified healthcare professional as needed.',
    coa: [
      'A Certificate of Analysis is prepared for each batch, individually.',
      'Email support with the batch number from the bottle label and the report for that batch is sent on request — you can ask before ordering or after delivery.',
    ],
    intro: 'Every bottle carries its batch number on the label, and that number matches its third-party Certificate of Analysis, available on request. Shipping is priced at checkout by address, dispatch is within 2 business days, and transit is tracked over 2 to 7 days.',
  },
  virginiabeach: {
    disclaimer: 'Standard FDA wording, varied: these statements have not been evaluated by the U.S. Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. The page content is informational, not medical advice; a qualified healthcare professional is the right contact for personal questions.',
    coa: [
      'Each batch is documented by its own Certificate of Analysis from a third-party lab.',
      'Quote the batch number printed on the bottle to support and the report is provided on request, before purchase if you prefer.',
    ],
    intro: 'What you receive is a labeled bottle whose batch number corresponds to its Certificate of Analysis, obtainable on request. The postage is calculated at checkout for the delivery address, dispatch occurs within 2 business days, and the parcel is tracked for 2 to 7 days.',
  },
  albuquerque: {
    disclaimer: 'These statements have not been evaluated by the FDA, and this product is not intended to diagnose, treat, cure, or prevent any disease. This page provides product and lab-testing information only; it is not medical advice, and a qualified healthcare professional should be consulted with individual concerns.',
    coa: [
      'Every batch has a Certificate of Analysis issued for it specifically.',
      'To receive the one for your bottle, send the batch number from the label to support; the report is provided on request before or after ordering.',
    ],
    intro: 'The batch number printed on the bottle links it to its third-party Certificate of Analysis, which is available on request by quoting that number. Postage is computed at checkout, orders are dispatched within 2 business days, and delivery is tracked over 2 to 7 days.',
  },
  sacramento: {
    disclaimer: 'These statements have not been evaluated by the Food and Drug Administration (FDA); this product is not intended to diagnose, treat, cure, or prevent any disease. The content here is technical product information rather than medical advice — direct personal health questions to a qualified healthcare professional.',
    coa: [
      'The Certificate of Analysis is issued per production batch.',
      'Email the batch number from the bottle to receive the matching report on request — before checkout or after the parcel arrives.',
    ],
    intro: 'The price on this page is attached to a documented batch: the batch number on the label is the reference for its Certificate of Analysis, available on request. Checkout shows the postage for your address, dispatch happens within 2 business days, and tracked transit runs 2 to 7 days.',
  },
  fresno: {
    disclaimer: 'These statements have not been evaluated by the U.S. Food and Drug Administration (FDA), and this product is not intended to diagnose, treat, cure, or prevent any disease. This page is product and testing information, not medical advice; consult a qualified healthcare professional before use.',
    coa: [
      'A Certificate of Analysis is issued for each batch individually and is available on request.',
      'Send support the batch number printed on the bottle label and the report for that exact batch is emailed back — before or after purchase.',
    ],
    intro: "This bottle's paperwork is batch-specific: the number on the label is the key to its Certificate of Analysis, provided on request. Postage is worked out at checkout, dispatch usually takes place within 2 business days, and the tracked leg of the journey is 2 to 7 days.",
  },
  sacto: {
    disclaimer: 'Please read: these statements have not been evaluated by the Food and Drug Administration (FDA). This product is not intended to diagnose, treat, cure, or prevent any disease. Nothing on this page is medical advice; consult a qualified healthcare professional with any personal health question.',
    coa: [
      'Each batch receives its own Certificate of Analysis.',
      'Request it by emailing the batch number shown on the bottle; the report is sent on request whether you have ordered yet or not.',
    ],
    intro: "The label's batch number ties the bottle to its third-party Certificate of Analysis, available on request by that number. The postage is calculated at checkout for your exact address, the order dispatches within 2 business days, and tracking covers 2 to 7 days of transit.",
  },
};

// recheck6: per-site UNIQUE disclaimer + scrubbed coa/intro (no shared FDA/COA sentences).
for (const key of Object.keys(productShell)) {
  productShell[key].disclaimer = phraseFor(key, 'fda');
  if (Array.isArray(productShell[key].coa)) productShell[key].coa = productShell[key].coa.map((l) => scrubText(l, key));
  if (productShell[key].intro) productShell[key].intro = scrubText(productShell[key].intro, key);
}
