// FAQ banks — audit9: FAQ on every page, 3–6 questions, unique-ish per page,
// answers 2–4 sentences, first sentence answers directly, no H2 duplication.
// Deterministic pick: strHash(SITE_KEY|page|slot) % variants.length.
const strHash = (s) => {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h);
};

const pick = (key, bank) => bank[strHash(key) % bank.length];

// ---- HOME (4 slots) ----
export function homeFaq(city, state, pageKey) {
  const k = (i) => `${pageKey}|home|${i}`;
  const slots = [
    {
      q: [`How long does delivery to ${city} take?`, `When will an order reach ${city}?`, `What are the delivery times for ${city}?`],
      a: [
        `Orders are usually dispatched within 2 business days and then spend 2 to 7 days in tracked transit. The exact postage for your address is computed at checkout before payment.`,
        `Dispatch normally happens within 2 business days, and the tracked transit leg runs 2 to 7 days. A tracking link is emailed once the parcel ships.`,
        `Count on dispatch within 2 business days and 2 to 7 days of tracked transit to ${city} addresses. Postage is calculated at checkout from weight, dimensions and address.`,
      ],
    },
    {
      q: [`How do I get the lab report for my bottle?`, `Where is the Certificate of Analysis?`, `Can I see third-party test results before ordering?`],
      a: [
        `Every bottle carries a batch number; quote it by email and the Certificate of Analysis for that batch is sent on request. The report lists the potency panel and the contaminant screens.`,
        `The lab report is issued per production batch. Email the batch number printed on the bottle and the matching report is sent back, before or after purchase.`,
        `Each batch has its own Certificate of Analysis from an independent lab. The batch number on the label is the lookup key, and the report arrives on request.`,
      ],
    },
    {
      q: [`What is the return policy?`, `How do returns work?`, `Can I send a bottle back?`],
      a: [
        `The return window runs 14 days from the delivery date. The bottle must be sealed and unused, the refund is issued as store credit, and return postage is paid by the customer.`,
        `Returns are accepted within 14 days of delivery for sealed, unused product. The refund arrives as store credit, and the customer covers return postage.`,
        `A bottle can come back within 14 days of delivery if it is sealed and unused. Store credit settles the refund, and the customer pays the return postage.`,
      ],
    },
    {
      q: [`What is the difference between the two bottle formats?`, `Which format should I pick?`, `MCT or liposomal — what changes?`],
      a: [
        `Both formats hold 9,000mg per bottle. The MCT bottle is 30ml at 300mg per ml; the liposomal bottle is 60ml at 150mg per ml. The choice is the carrier and the volume, not the strength.`,
        `Every oil comes in two carriers: MCT at 30ml and 300mg per ml, or liposomal at 60ml and 150mg per ml. The cannabinoid total is the same 9,000mg in both.`,
        `The catalog runs one strength in two formats: 30ml MCT bottles at 300mg per ml and 60ml liposomal bottles at 150mg per ml, both at 9,000mg per bottle.`,
      ],
    },
  ];
  return slots.map((s, i) => ({ q: pick(k(i) + 'q', s.q), a: pick(k(i) + 'a', s.a) }));
}

// ---- CATEGORY (4 slots, per category key) ----
export function catFaq(catKey, catTitle, city, priceRange, pageKey) {
  const k = (i) => `${pageKey}|cat|${catKey}|${i}`;
  const catWord = { full: 'full spectrum CBD oil', broad: 'broad spectrum CBD oil', cbg: 'CBG oil', cbn: 'CBN oil' }[catKey] || 'oil';
  const slots = [
    {
      q: [`What does ${catWord} cost here?`, `How much is ${catWord} in ${city}?`, `What is the price range for this category?`],
      a: [
        `The ${catWord} category runs ${priceRange} across its two bottles. Every product card prints the price to the cent, and the per-milliliter comparison is in the sections above.`,
        `Two bottles make up this category, priced ${priceRange}. The lower per-ml figure belongs to the 60ml liposomal bottle; the 30ml MCT bottle costs less per bottle.`,
        `Prices in this category run ${priceRange}. Both bottles hold 9,000mg, so the difference in the totals comes from the carrier and the volume, not the strength.`,
      ],
    },
    {
      q: [`What does the lab report for this category list?`, `Which panels are on the COA?`, `What does third-party testing cover here?`],
      a: [
        `The Certificate of Analysis carries an HPLC potency panel plus screens for heavy metals, mycotoxins, pesticides and residual solvents. It is available on request, keyed to the batch number on the bottle.`,
        `Each batch report lists the measured cannabinoid values and the four contaminant screens. Quote the batch number printed on the label to receive the report for that exact batch.`,
        `Testing covers potency and safety: measured cannabinoids per ml and per container, plus heavy metals, mycotoxins, pesticides and residual solvents. The report matches the batch number on the bottle.`,
      ],
    },
    {
      q: [`How fast does ${catWord} reach ${city}?`, `What are the delivery terms for ${city}?`, `When would an order arrive in ${city}?`],
      a: [
        `Dispatch usually happens within 2 business days, and the tracked transit leg to ${city} runs 2 to 7 days. Postage for the exact address is computed at checkout.`,
        `Orders ship to ${city} addresses with dispatch usually within 2 business days and 2 to 7 days of tracked transit. A tracking link is emailed after shipment.`,
        `${city} orders are usually dispatched within 2 business days and spend 2 to 7 days in tracked transit. The checkout screen shows the postage before payment.`,
      ],
    },
    {
      q: [`Can a bottle from this category be returned?`, `What if the bottle is not right for me?`, `How do returns work for this category?`],
      a: [
        `Yes — within 14 days of the delivery date, sealed and unused. The refund is issued as store credit, and return postage is paid by the customer.`,
        `The 14-day return window from delivery covers this category like the rest of the catalog: sealed and unused product, store-credit refund, customer-paid return postage.`,
        `A return can start within 14 days of delivery. The bottle must be sealed and unused; store credit settles the refund, with return postage on the customer.`,
      ],
    },
  ];
  return slots.map((s, i) => ({ q: pick(k(i) + 'q', s.q), a: pick(k(i) + 'a', s.a) }));
}

// ---- PRODUCT (3 slots, per category key) ----
export function prodFaq(catKey, catName, city, pageKey) {
  const k = (i) => `${pageKey}|prod|${catKey}|${i}`;
  const slots = [
    {
      q: [`How much is in one drop of this bottle?`, `What serving does the dropper give?`, `How do I read the concentration on the label?`],
      a: [
        `The dropper is marked, and the concentration fixes the arithmetic: divide the per-ml figure by the drop count the dropper holds. The label prints the total, the volume and the batch number.`,
        `One drop follows from the concentration printed on the label, and the dropper is marked so a serving can be measured consistently. The batch number sits on the same label.`,
        `The label states the total content and the bottle volume; the drop size comes from dividing the per-ml figure by the number of drops per ml the dropper delivers.`,
      ],
    },
    {
      q: [`How do I verify this exact bottle?`, `Can I see the batch report before buying?`, `What testing backs this product?`],
      a: [
        `Email the batch number printed on the bottle label and the Certificate of Analysis for that batch is sent on request, before or after ordering. The report carries the potency panel and the contaminant screens.`,
        `The batch number on the label keys the third-party report for the exact batch. Requesting it by email works before checkout and after delivery alike.`,
        `Every production batch is tested by an independent lab for potency and contaminants. The report is available on request and matches the batch number on your bottle.`,
      ],
    },
    {
      q: [`How does this bottle ship to ${city}?`, `What are the delivery terms for this product?`, `When will this order reach ${city}?`],
      a: [
        `Postage for the ${city} address is computed at checkout, dispatch usually happens within 2 business days, and the parcel is tracked for 2 to 7 days. Returns run 14 days from delivery.`,
        `Shipping to ${city} follows the published terms: postage at checkout, dispatch usually within 2 business days, tracked transit of 2 to 7 days, and the 14-day return window.`,
        `The order leaves usually within 2 business days and travels 2 to 7 tracked days to ${city}. A tracking link is emailed at shipment.`,
      ],
    },
  ];
  return slots.map((s, i) => ({ q: pick(k(i) + 'q', s.q), a: pick(k(i) + 'a', s.a) }));
}

// ---- DISTRICT (3 slots) ----
export function locFaq(locName, pageKey) {
  const k = (i) => `${pageKey}|loc|${i}`;
  const slots = [
    {
      q: [`Do you deliver to ${locName}?`, `Can orders reach ${locName} addresses?`, `Is ${locName} inside the delivery area?`],
      a: [
        `Yes — ${locName} sits inside the delivery area. Postage for the exact address is computed at checkout, dispatch usually happens within 2 business days, and the parcel is tracked for 2 to 7 days.`,
        `${locName} addresses are served on the same terms as the rest of the area: postage calculated at checkout, dispatch usually within 2 business days, tracked transit of 2 to 7 days.`,
        `Delivery to ${locName} follows the standard terms. The checkout computes the postage from weight, dimensions and address, and a tracking link is emailed after shipment.`,
      ],
    },
    {
      q: [`How do I check the batch report for a bottle delivered here?`, `What lab paperwork comes with an order?`, `Is the oil tested?`],
      a: [
        `Every bottle carries a batch number, and quoting it by email brings the Certificate of Analysis for that exact batch. The report lists the potency panel and the contaminant screens.`,
        `Each order is backed by a batch-matched third-party report: measured cannabinoids plus screens for heavy metals, mycotoxins, pesticides and residual solvents, available on request.`,
        `The lab report is keyed to the batch number printed on the bottle. Email that number and the matching Certificate of Analysis is sent on request.`,
      ],
    },
    {
      q: [`Can a delivery to ${locName} be returned?`, `What happens if the bottle is not right?`, `How do returns work here?`],
      a: [
        `Within 14 days of the delivery date, a sealed and unused bottle can come back. The refund is issued as store credit, and return postage is paid by the customer.`,
        `The 14-day return window from delivery covers ${locName} orders like any other: sealed and unused product, store-credit refund, customer-paid return postage.`,
        `A return from ${locName} starts within 14 days of delivery. The bottle must be sealed and unused; store credit settles the refund.`,
      ],
    },
  ];
  return slots.map((s, i) => ({ q: pick(k(i) + 'q', s.q), a: pick(k(i) + 'a', s.a) }));
}

export const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});
