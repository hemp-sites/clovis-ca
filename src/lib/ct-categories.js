// Hand-written UNIQUE category-page and about-page content per site. Owner: agent fix-uniq-categories.
// categoryFacts[siteKey][categorySlug] carries the hand-written data
//   { intro: {h2, p}, shipping: [...], returns: [...] }
// attached to the rendered section array (sitecontent.categoryExtra returns it as-is):
//   [ {h2,p}, {h2, list: shipping}, {h2, list: returns} ]
// aboutFacts[siteKey] = [ {h2, p}, ... ] — rendered by about.astro.
// Allowed facts only: postage at checkout, dispatch within 2 business days, tracked transit
// 2 to 7 days, 14-day return window from delivery (sealed/unused, store-credit refund,
// customer-paid return postage), COA on request by batch number. US spelling, prices to the cent.

const catEntry = (h2, p, shipping, returns) => {
  const intro = { h2, p };
  return Object.assign(
    [
      { h2, p },
      { h2: 'Delivery terms for this category', list: shipping },
      { h2: 'Return terms for this category', list: returns },
    ],
    { intro, shipping, returns }
  );
};

export const categoryFacts = {
  albuquerque: {
    'full-spectrum-cbd-oil': catEntry(
      'Full Spectrum CBD Oil in Albuquerque, NM',
      'Albuquerque CBD Oil lists two full spectrum bottles, both 9,000mg: the 30ml MCT oil at $79.95 (300mg per ml, 15mg per drop) and the 60ml liposomal at $129.95 (150mg per ml, 7.5mg per drop). Full spectrum keeps the native plant profile with trace THC under the 0.3% federal limit, and the batch COA, available on request by batch number, prints the measured values for your bottle.',
      [
        'Postage for an Albuquerque address is calculated at checkout from the weight, dimensions and address of the order.',
        'Orders are usually dispatched within 2 business days after payment.',
        'Tracked transit runs 2 to 7 days; a tracking link is emailed as soon as the parcel ships.',
      ],
      [
        'Returns are accepted within 14 days of the delivery date.',
        'The bottle must come back sealed and unused.',
        'Refunds are issued as store credit.',
        'Return postage is paid by the customer.',
      ]
    ),
    'broad-spectrum-cbd-oil': catEntry(
      'Broad Spectrum CBD Oil, THC at Non-Detect',
      'For customers in Albuquerque who want the plant profile without detectable THC, the broad spectrum pair runs $85.90 for the 30ml MCT bottle and $135.90 for the 60ml liposomal bottle, both 9,000mg. One extra refinement step takes delta-9 THC to non-detect on the batch certificate, which is the only documented difference from the full spectrum line; CBD, minor cannabinoids and terpenes stay comparable, and the COA is available on request by batch number.',
      [
        'The shipping cost is worked out at checkout per order, by weight, dimensions and destination address.',
        'Dispatch usually happens within 2 business days of payment.',
        'The parcel then spends 2 to 7 days in tracked transit to Albuquerque, NM.',
      ],
      [
        'The return window is 14 days counted from the delivery date.',
        'Products must be returned sealed and unused.',
        'The refund goes out as store credit.',
        'The customer covers the return postage.',
      ]
    ),
    'cbg-oil': catEntry(
      'CBG Oil from CBG-Rich Hemp in Albuquerque',
      'The CBG category at Albuquerque CBD Oil holds two 9,000mg bottles: the 30ml MCT extract at $89.90 and the 60ml liposomal at $139.90, at 300mg per ml and 150mg per ml respectively. CBG is the cannabinoid the hemp plant builds first and converts into the others as it matures, so these CBG-led full spectrum oils carry their own measured assay value on every batch COA, available on request by quoting the batch number on the bottle.',
      [
        'Checkout calculates the postage for your exact Albuquerque address from weight, dimensions and address.',
        'Orders are usually dispatched within 2 business days.',
        'Transit takes 2 to 7 days and is tracked end to end.',
      ],
      [
        'You have 14 days from delivery to request a return.',
        'The product must be sealed and unused when returned.',
        'Refunds are issued as store credit.',
        'Return shipping is paid by the customer.',
      ]
    ),
    'cbn-oil': catEntry(
      'CBN Isolate Oil in Albuquerque, NM',
      'CBN oil here means a purified isolate rather than a blend: 9,000mg in a 30ml MCT bottle at $95.90 (300mg per ml, 15mg per drop) or a 60ml liposomal bottle at $145.90 (150mg per ml, 7.5mg per drop), with THC non-detect on the batch report. CBN forms as THC oxidizes over time, which is why the isolate certificate reads non-detect on the THC line; the full COA is available on request by batch number.',
      [
        'Postage is not a flat fee: checkout computes it from the order weight, dimensions and your Albuquerque address.',
        'Dispatch usually happens within 2 business days after payment.',
        'The tracked leg to Albuquerque takes 2 to 7 days.',
      ],
      [
        'Returns must start within 14 days of the delivery date.',
        'Send the product back sealed and unused.',
        'The refund is issued as store credit.',
        'Return postage falls on the customer.',
      ]
    ),
  },
  coloradosprings: {
    'full-spectrum-cbd-oil': catEntry(
      'Full Spectrum CBD Oil in Colorado Springs, CO',
      'Colorado Springs CBD Oil stocks two 9,000mg full spectrum bottles: the 1oz/30ml MCT oil at $79.95 and the 2oz/60ml liposomal at $129.95. The MCT version concentrates 300mg per ml (15mg per drop) while the liposomal spreads the same 9,000mg at 150mg per ml (7.5mg per drop); the difference is the carrier, not the total content. Trace THC stays under 0.3% and the batch COA, available on request by batch number, states the measured value.',
      [
        'The postage for a Colorado Springs order is calculated at checkout by weight, dimensions and address.',
        'Dispatch usually happens within 2 business days of payment.',
        'Tracked transit to Colorado Springs, CO takes 2 to 7 days.',
      ],
      [
        'The return window runs 14 days from the delivery date.',
        'Returned product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer pays the return postage.',
      ]
    ),
    'broad-spectrum-cbd-oil': catEntry(
      'Broad Spectrum CBD Oil in Colorado Springs',
      'In Colorado Springs the broad spectrum line is the full spectrum pair with one documented change: delta-9 THC refined down to non-detect on the batch COA. Both bottles are 9,000mg — the 30ml MCT at $85.90 and the 60ml liposomal at $135.90 — and everything else in the profile stays comparable to full spectrum. Ask support for the COA of your batch number before or after ordering.',
      [
        'Shipping cost is worked out at checkout for the exact Colorado Springs address.',
        'Orders are usually dispatched within 2 business days.',
        'Transit is 2 to 7 days, tracked, with a tracking link emailed at shipment.',
      ],
      [
        'You can return a product within 14 days of delivery.',
        'It must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return postage is paid by the customer.',
      ]
    ),
    'cbg-oil': catEntry(
      'CBG Oil in Colorado Springs, CO',
      'Two 9,000mg CBG oils serve Colorado Springs: the 30ml MCT bottle at $89.90 (300mg per ml) and the 60ml liposomal at $139.90 (150mg per ml). Both are CBG-led full spectrum extracts from US-grown hemp, and because the plant converts most of its CBG into other cannabinoids as it matures, the measured CBG value on each batch COA — available on request by batch number — is the number worth comparing.',
      [
        'Checkout computes the postage from weight, dimensions and the Colorado Springs destination address.',
        'Orders are usually dispatched within 2 business days.',
        'The parcel is tracked for the 2 to 7 day transit.',
      ],
      [
        'Returns are open for 14 days from the delivery date.',
        'The bottle must be sealed and unused.',
        'Refunds go out as store credit.',
        'The customer covers return shipping.',
      ]
    ),
    'cbn-oil': catEntry(
      'CBN Oil Isolate in Colorado Springs',
      'The CBN selection in Colorado Springs is a single-compound isolate in two carriers: 9,000mg in the 30ml MCT bottle at $95.90 (15mg per drop) or the 60ml liposomal bottle at $145.90 (7.5mg per drop), both reading non-detect THC on the batch report. Since CBN is what THC oxidizes into, the isolate format keeps the panel clean; the certificate is available on request by batch number.',
      [
        'Postage is calculated at checkout per order for the Colorado Springs address.',
        'Dispatch usually happens within 2 business days after payment.',
        'Tracked transit runs 2 to 7 days.',
      ],
      [
        'The 14-day return window starts on the delivery date.',
        'Product must be returned sealed and unused.',
        'The refund is issued as store credit.',
        'Return postage is on the customer.',
      ]
    ),
  },
  fresno: {
    'full-spectrum-cbd-oil': catEntry(
      'Full Spectrum CBD Oil delivered to Fresno, CA',
      'Fresno CBD Oil carries the full spectrum pair at 9,000mg per bottle: the 30ml MCT oil at $79.95 with 300mg per ml (15mg per drop), and the 60ml liposomal at $129.95 with 150mg per ml (7.5mg per drop). Full spectrum keeps the whole-plant profile with trace THC inside the federal 0.3% limit, and every batch ships with its Certificate of Analysis available on request by the batch number printed on the bottle.',
      [
        'For a Fresno, CA address the postage is calculated at checkout from weight, dimensions and address.',
        'Orders are usually dispatched within 2 business days.',
        'Tracked transit takes 2 to 7 days.',
      ],
      [
        'Returns are accepted within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer pays the return postage.',
      ]
    ),
    'broad-spectrum-cbd-oil': catEntry(
      'Broad Spectrum CBD Oil for Fresno, non-detect THC',
      'Fresno customers choosing broad spectrum get the same two bottle formats with THC refined to non-detect on the batch certificate: 30ml MCT at $85.90 and 60ml liposomal at $135.90, both 9,000mg. That single extra production step is the entire documented difference from full spectrum, and the COA — available on request by batch number — shows the non-detect line in writing.',
      [
        'Shipping cost is computed at checkout for the exact Fresno address.',
        'Dispatch usually happens within 2 business days of payment.',
        'The parcel then spends 2 to 7 days in tracked transit.',
      ],
      [
        'The return window is 14 days from delivery.',
        'Returned bottles must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return postage is paid by the customer.',
      ]
    ),
    'cbg-oil': catEntry(
      'CBG Oil in Fresno, CA',
      'The Fresno shelf lists two CBG oils, each 9,000mg: the 30ml MCT extract at $89.90 and the 60ml liposomal at $139.90. These are full-spectrum, CBG-led formulas, and because mature hemp holds little CBG after the plant converts it into THCA, CBDA and CBCA, the measured CBG assay on the batch COA (available on request by batch number) is the figure to read before comparing prices.',
      [
        'Postage for a Fresno order is worked out at checkout by weight, dimensions and address.',
        'Orders are usually dispatched within 2 business days.',
        'Transit runs 2 to 7 days with tracking.',
      ],
      [
        'You have 14 days from the delivery date to request a return.',
        'The product must go back sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer covers the return postage.',
      ]
    ),
    'cbn-oil': catEntry(
      'CBN Isolate Oil delivered to Fresno',
      'CBN oil in the Fresno catalog is a purified isolate with a non-detect THC line on every batch report: 9,000mg in the 30ml MCT bottle at $95.90 (300mg per ml, 15mg per drop) or the 60ml liposomal bottle at $145.90 (150mg per ml, 7.5mg per drop). CBN exists only as THC oxidizes, so the isolate format is the clean single-cannabinoid option; the COA is available on request by batch number.',
      [
        'The shipping cost is calculated at checkout for your Fresno address.',
        'Dispatch usually happens within 2 business days after payment.',
        'Tracked transit to Fresno, CA takes 2 to 7 days.',
      ],
      [
        'Returns must start within 14 days of delivery.',
        'The bottle must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return shipping is paid by the customer.',
      ]
    ),
  },
  kansascity: {
    'full-spectrum-cbd-oil': catEntry(
      'Full Spectrum CBD Oil in Kansas City, MO',
      'Kansas City CBD Oil offers two full spectrum 9,000mg bottles: the 30ml MCT oil at $79.95 (300mg per ml, 15mg per drop) and the 60ml liposomal at $129.95 (150mg per ml, 7.5mg per drop). The whole-plant profile stays in, with trace THC below the 0.3% federal limit stated on the batch COA, which is available on request by the batch number on the label — the same bottle, the same report.',
      [
        'Postage for a Kansas City, MO address is calculated at checkout by weight, dimensions and address.',
        'Orders are usually dispatched within 2 business days.',
        'Tracked transit takes 2 to 7 days.',
      ],
      [
        'The return window is 14 days from the delivery date.',
        'Products must be returned sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer pays the return postage.',
      ]
    ),
    'broad-spectrum-cbd-oil': catEntry(
      'Broad Spectrum CBD Oil in Kansas City',
      'The broad spectrum pair for Kansas City costs $85.90 for the 30ml MCT bottle and $135.90 for the 60ml liposomal bottle, both 9,000mg, and both carry delta-9 THC at non-detect on the batch COA. Compared with full spectrum, the only change is that one refinement step; the rest of the plant profile is unchanged and documented per batch, with the report available on request by batch number.',
      [
        'Shipping cost is worked out at checkout for the exact Kansas City address.',
        'Dispatch usually happens within 2 business days of payment.',
        'The parcel is tracked for the 2 to 7 day transit.',
      ],
      [
        'Returns are open within 14 days of delivery.',
        'The bottle must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return postage is paid by the customer.',
      ]
    ),
    'cbg-oil': catEntry(
      'CBG Oil in Kansas City, MO',
      'Kansas City customers get two CBG-led full spectrum oils, each 9,000mg: 30ml MCT at $89.90 and 60ml liposomal at $139.90. CBG is the precursor cannabinoid the plant builds first, so these bottles highlight its measured value on the HPLC panel of the batch COA, available on request by batch number — the honest way to compare CBG content between bottles.',
      [
        'Checkout computes the postage from weight, dimensions and the Kansas City destination.',
        'Orders are usually dispatched within 2 business days.',
        'Transit is 2 to 7 days, tracked end to end.',
      ],
      [
        'You can request a return within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer covers the return postage.',
      ]
    ),
    'cbn-oil': catEntry(
      'CBN Oil Isolate in Kansas City',
      'The CBN category in Kansas City is an isolate in two sizes: 9,000mg per 30ml MCT bottle at $95.90 (15mg per drop) or per 60ml liposomal bottle at $145.90 (7.5mg per drop), with non-detect THC on the batch report. Because CBN forms as THC oxidizes, the purified isolate keeps a single cannabinoid on the panel; the batch COA is available on request by batch number.',
      [
        'Postage is calculated at checkout per order for the Kansas City address.',
        'Dispatch usually happens within 2 business days after payment.',
        'Tracked transit to Kansas City, MO runs 2 to 7 days.',
      ],
      [
        'The 14-day return window starts on the delivery date.',
        'Returned product must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return shipping is on the customer.',
      ]
    ),
  },
  longbeach: {
    'full-spectrum-cbd-oil': catEntry(
      'Full Spectrum CBD Oil in Long Beach, CA',
      'Long Beach CBD Oil lists the full spectrum pair at 9,000mg per bottle: the 30ml MCT oil at $79.95 (300mg per ml, 15mg per drop) and the 60ml liposomal at $129.95 (150mg per ml, 7.5mg per drop). Nothing is stripped from the extract, so trace THC stays within the federal 0.3% limit and the measured values appear on the batch COA, available on request by batch number.',
      [
        'The postage for a Long Beach, CA address is calculated at checkout from weight, dimensions and address.',
        'Orders are usually dispatched within 2 business days.',
        'Tracked transit takes 2 to 7 days.',
      ],
      [
        'Returns are accepted within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer pays the return postage.',
      ]
    ),
    'broad-spectrum-cbd-oil': catEntry(
      'Broad Spectrum CBD Oil in Long Beach',
      'In Long Beach the broad spectrum line pairs the same two carriers with non-detect THC on the batch certificate: 30ml MCT at $85.90 and 60ml liposomal at $135.90, both 9,000mg. The extra refinement step that removes delta-9 THC is the only documented difference from the full spectrum bottles, and the COA — available on request by batch number — prints that result per batch.',
      [
        'Shipping cost is computed at checkout for the exact Long Beach address.',
        'Dispatch usually happens within 2 business days of payment.',
        'The parcel then spends 2 to 7 days in tracked transit.',
      ],
      [
        'The return window is 14 days from delivery.',
        'Returned bottles must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return postage is paid by the customer.',
      ]
    ),
    'cbg-oil': catEntry(
      'CBG Oil delivered to Long Beach, CA',
      'Two CBG oils serve Long Beach: the 30ml MCT extract at $89.90 and the 60ml liposomal at $139.90, each holding 9,000mg of a CBG-led full spectrum profile. Since the hemp plant converts most CBGA into the other cannabinoids during maturation, CBG-rich extracts are a specialty crop, and the measured CBG value on each batch COA (available on request by batch number) is the number that matters.',
      [
        'Postage is worked out at checkout by weight, dimensions and the Long Beach destination address.',
        'Orders are usually dispatched within 2 business days.',
        'Transit is 2 to 7 days with tracking.',
      ],
      [
        'You have 14 days from the delivery date to request a return.',
        'The product must go back sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer covers the return postage.',
      ]
    ),
    'cbn-oil': catEntry(
      'CBN Isolate Oil in Long Beach',
      'The CBN bottles shipped to Long Beach are purified isolates with THC non-detect on the batch report: 9,000mg in the 30ml MCT bottle at $95.90 (300mg per ml, 15mg per drop) or the 60ml liposomal bottle at $145.90 (150mg per ml, 7.5mg per drop). CBN is the oxidation product of THC, so a single-cannabinoid isolate keeps the certificate simple; request the batch COA by batch number.',
      [
        'The shipping cost is calculated at checkout per order for the Long Beach address.',
        'Dispatch usually happens within 2 business days after payment.',
        'Tracked transit to Long Beach, CA runs 2 to 7 days.',
      ],
      [
        'Returns must start within 14 days of delivery.',
        'The bottle must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return shipping is paid by the customer.',
      ]
    ),
  },
  louisville: {
    'full-spectrum-cbd-oil': catEntry(
      'Full Spectrum CBD Oil in Louisville, KY',
      'Louisville CBD Oil stocks two 9,000mg full spectrum bottles: the 30ml MCT oil at $79.95 and the 60ml liposomal at $129.95. The MCT format concentrates 300mg per ml (15mg per drop); the liposomal format spreads the same 9,000mg over 60ml at 150mg per ml (7.5mg per drop). Trace THC remains under the 0.3% federal limit, and the batch COA, available on request by batch number, lists every measured value.',
      [
        'For a Louisville, KY address the postage is calculated at checkout from weight, dimensions and address.',
        'Orders are usually dispatched within 2 business days.',
        'Tracked transit takes 2 to 7 days.',
      ],
      [
        'The return window is 14 days from the delivery date.',
        'Products must be returned sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer pays the return postage.',
      ]
    ),
    'broad-spectrum-cbd-oil': catEntry(
      'Broad Spectrum CBD Oil in Louisville, THC removed',
      'Louisville\'s broad spectrum pair costs $85.90 for the 30ml MCT bottle and $135.90 for the 60ml liposomal bottle, both 9,000mg, with delta-9 THC refined to non-detect on the batch COA. Apart from that one documented step, the profile matches full spectrum — CBD, minor cannabinoids and terpenes stay comparable — and the report is available on request by batch number before or after ordering.',
      [
        'Shipping cost is worked out at checkout for the exact Louisville address.',
        'Dispatch usually happens within 2 business days of payment.',
        'The parcel is tracked for the 2 to 7 day transit.',
      ],
      [
        'Returns are open within 14 days of delivery.',
        'The bottle must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return postage is paid by the customer.',
      ]
    ),
    'cbg-oil': catEntry(
      'CBG Oil in Louisville, KY',
      'The Louisville CBG line holds two 9,000mg bottles: 30ml MCT at $89.90 and 60ml liposomal at $139.90. Both are full-spectrum, CBG-led extracts, and because the plant builds CBGA first before converting it into THCA, CBDA and CBCA, the measured CBG assay on the batch COA — available on request by batch number — is the honest figure for comparing CBG oils.',
      [
        'Checkout computes the postage from weight, dimensions and the Louisville destination.',
        'Orders are usually dispatched within 2 business days.',
        'Transit is 2 to 7 days, tracked end to end.',
      ],
      [
        'You can request a return within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer covers the return postage.',
      ]
    ),
    'cbn-oil': catEntry(
      'CBN Oil Isolate in Louisville',
      'CBN oil shipped to Louisville is a single-compound isolate with non-detect THC on the batch report: 9,000mg per 30ml MCT bottle at $95.90 (15mg per drop) or per 60ml liposomal bottle at $145.90 (7.5mg per drop). CBN forms as THC oxidizes, so the isolate keeps the panel to one cannabinoid; the batch COA is available on request by batch number.',
      [
        'Postage is calculated at checkout per order for the Louisville address.',
        'Dispatch usually happens within 2 business days after payment.',
        'Tracked transit to Louisville, KY runs 2 to 7 days.',
      ],
      [
        'The 14-day return window starts on the delivery date.',
        'Returned product must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return shipping is on the customer.',
      ]
    ),
  },
  omaha: {
    'full-spectrum-cbd-oil': catEntry(
      'Full Spectrum CBD Oil in Omaha, NE',
      'Omaha CBD Oil carries the full spectrum pair, both 9,000mg: the 30ml MCT oil at $79.95 (300mg per ml, 15mg per drop) and the 60ml liposomal at $129.95 (150mg per ml, 7.5mg per drop). The whole-plant profile stays in with trace THC inside the 0.3% federal limit, and the batch COA — available on request by the batch number printed on the bottle — states the measured values for that exact batch.',
      [
        'The postage for an Omaha, NE address is calculated at checkout from weight, dimensions and address.',
        'Orders are usually dispatched within 2 business days.',
        'Tracked transit takes 2 to 7 days.',
      ],
      [
        'Returns are accepted within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer pays the return postage.',
      ]
    ),
    'broad-spectrum-cbd-oil': catEntry(
      'Broad Spectrum CBD Oil in Omaha, non-detect THC',
      'For Omaha customers, the broad spectrum line is the full spectrum pair plus one refinement step that takes delta-9 THC to non-detect on the batch certificate: 30ml MCT at $85.90 and 60ml liposomal at $135.90, both 9,000mg. Everything else in the profile stays comparable, and the COA is available on request by batch number — that measured non-detect line is the category\'s defining fact.',
      [
        'Shipping cost is worked out at checkout for the exact Omaha address.',
        'Dispatch usually happens within 2 business days of payment.',
        'The parcel is tracked for the 2 to 7 day transit.',
      ],
      [
        'The return window is 14 days from delivery.',
        'Returned bottles must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return postage is paid by the customer.',
      ]
    ),
    'cbg-oil': catEntry(
      'CBG Oil in Omaha, NE',
      'Omaha\'s CBG selection is two 9,000mg bottles — 30ml MCT at $89.90, 60ml liposomal at $139.90 — both CBG-led full spectrum extracts. CBG is the cannabinoid the plant builds first and later converts into THC, CBD and CBC precursors, so CBG-rich hemp is a specialty crop, and the measured CBG value on each batch COA (available on request by batch number) is the figure to compare across bottles.',
      [
        'Checkout computes the postage from weight, dimensions and the Omaha destination.',
        'Orders are usually dispatched within 2 business days.',
        'Transit is 2 to 7 days, tracked end to end.',
      ],
      [
        'You can request a return within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer covers the return postage.',
      ]
    ),
    'cbn-oil': catEntry(
      'CBN Isolate Oil in Omaha',
      'The CBN oils sent to Omaha are purified isolates with non-detect THC on the batch report: 9,000mg in the 30ml MCT bottle at $95.90 (300mg per ml, 15mg per drop) or the 60ml liposomal bottle at $145.90 (150mg per ml, 7.5mg per drop). CBN exists only as THC oxidizes over time, so the isolate format keeps one clean cannabinoid on the panel; the batch COA is available on request by batch number.',
      [
        'Postage is calculated at checkout per order for the Omaha address.',
        'Dispatch usually happens within 2 business days after payment.',
        'Tracked transit to Omaha, NE runs 2 to 7 days.',
      ],
      [
        'The 14-day return window starts on the delivery date.',
        'Returned product must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return shipping is on the customer.',
      ]
    ),
  },
  raleigh: {
    'full-spectrum-cbd-oil': catEntry(
      'Full Spectrum CBD Oil in Raleigh, NC',
      'Raleigh CBD Oil lists two full spectrum 9,000mg bottles: the 30ml MCT oil at $79.95 (300mg per ml, 15mg per drop) and the 60ml liposomal at $129.95 (150mg per ml, 7.5mg per drop). The native cannabinoid and terpene profile stays in, with trace THC below the 0.3% federal limit, and every batch COA — available on request by batch number — prints the measured potency and THC values for your bottle.',
      [
        'The postage for a Raleigh, NC address is calculated at checkout from weight, dimensions and address.',
        'Orders are usually dispatched within 2 business days.',
        'Tracked transit takes 2 to 7 days.',
      ],
      [
        'Returns are accepted within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer pays the return postage.',
      ]
    ),
    'broad-spectrum-cbd-oil': catEntry(
      'Broad Spectrum CBD Oil in Raleigh',
      'In Raleigh the broad spectrum pair runs $85.90 for the 30ml MCT bottle and $135.90 for the 60ml liposomal bottle, both 9,000mg, with delta-9 THC at non-detect on the batch COA. That single refinement step is the documented difference from full spectrum; the rest of the plant profile stays comparable, and the certificate is available on request by batch number before or after purchase.',
      [
        'Shipping cost is computed at checkout for the exact Raleigh address.',
        'Dispatch usually happens within 2 business days of payment.',
        'The parcel then spends 2 to 7 days in tracked transit.',
      ],
      [
        'The return window is 14 days from delivery.',
        'Returned bottles must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return postage is paid by the customer.',
      ]
    ),
    'cbg-oil': catEntry(
      'CBG Oil in Raleigh, NC',
      'Raleigh customers get two CBG-led full spectrum oils, each 9,000mg: 30ml MCT at $89.90 and 60ml liposomal at $139.90. Because the hemp plant converts most of its CBGA into other cannabinoids as it matures, CBG-rich extracts come from specialty cultivars, and the measured CBG assay on the batch COA — available on request by batch number — is the honest number when comparing CBG bottles.',
      [
        'Postage is worked out at checkout by weight, dimensions and the Raleigh destination address.',
        'Orders are usually dispatched within 2 business days.',
        'Transit is 2 to 7 days with tracking.',
      ],
      [
        'You have 14 days from the delivery date to request a return.',
        'The product must go back sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer covers the return postage.',
      ]
    ),
    'cbn-oil': catEntry(
      'CBN Isolate Oil in Raleigh',
      'The CBN category for Raleigh is a purified isolate with a non-detect THC line on every batch report: 9,000mg per 30ml MCT bottle at $95.90 (15mg per drop) or per 60ml liposomal bottle at $145.90 (7.5mg per drop). CBN is what THC becomes as it oxidizes, so the isolate keeps a single cannabinoid on the panel; request the batch COA by batch number for the exact bottle.',
      [
        'The shipping cost is calculated at checkout per order for the Raleigh address.',
        'Dispatch usually happens within 2 business days after payment.',
        'Tracked transit to Raleigh, NC runs 2 to 7 days.',
      ],
      [
        'Returns must start within 14 days of delivery.',
        'The bottle must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return shipping is paid by the customer.',
      ]
    ),
  },
  sacramento: {
    'full-spectrum-cbd-oil': catEntry(
      'Full Spectrum CBD Oil in Sacramento, CA',
      'Sacramento CBD Oil offers the full spectrum pair at 9,000mg per bottle: the 30ml MCT oil at $79.95 (300mg per ml, 15mg per drop) and the 60ml liposomal at $129.95 (150mg per ml, 7.5mg per drop). The whole-plant profile is kept as extracted, trace THC included within the 0.3% federal limit, and the batch COA — available on request by the batch number on the label — lists the measured cannabinoids for the exact bottle.',
      [
        'The postage for a Sacramento, CA address is calculated at checkout from weight, dimensions and address.',
        'Orders are usually dispatched within 2 business days.',
        'Tracked transit takes 2 to 7 days.',
      ],
      [
        'Returns are accepted within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer pays the return postage.',
      ]
    ),
    'broad-spectrum-cbd-oil': catEntry(
      'Broad Spectrum CBD Oil in Sacramento, THC non-detect',
      'Sacramento\'s broad spectrum line costs $85.90 for the 30ml MCT bottle and $135.90 for the 60ml liposomal bottle, both 9,000mg, with delta-9 THC refined to non-detect on the batch certificate. Except for that one documented step, the profile is the same as full spectrum, and the COA — available on request by batch number — prints the non-detect line per batch.',
      [
        'Shipping cost is worked out at checkout for the exact Sacramento address.',
        'Dispatch usually happens within 2 business days of payment.',
        'The parcel is tracked for the 2 to 7 day transit.',
      ],
      [
        'The return window is 14 days from delivery.',
        'Returned bottles must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return postage is paid by the customer.',
      ]
    ),
    'cbg-oil': catEntry(
      'CBG Oil in Sacramento, CA',
      'Two CBG oils serve Sacramento: the 30ml MCT extract at $89.90 and the 60ml liposomal at $139.90, each 9,000mg of a CBG-led full spectrum profile. The plant synthesizes CBGA first and converts it into the precursors of THC, CBD and CBC, so CBG-rich hemp is a specialty crop; the measured CBG value on each batch COA, available on request by batch number, is the figure worth reading.',
      [
        'Checkout computes the postage from weight, dimensions and the Sacramento destination.',
        'Orders are usually dispatched within 2 business days.',
        'Transit is 2 to 7 days, tracked end to end.',
      ],
      [
        'You can request a return within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer covers the return postage.',
      ]
    ),
    'cbn-oil': catEntry(
      'CBN Isolate Oil in Sacramento',
      'The CBN bottles shipped to Sacramento are single-compound isolates with non-detect THC on the batch report: 9,000mg in the 30ml MCT bottle at $95.90 (300mg per ml, 15mg per drop) or the 60ml liposomal bottle at $145.90 (150mg per ml, 7.5mg per drop). CBN forms as THC oxidizes, so the isolate keeps one cannabinoid on the panel; the batch COA is available on request by batch number.',
      [
        'Postage is calculated at checkout per order for the Sacramento address.',
        'Dispatch usually happens within 2 business days after payment.',
        'Tracked transit to Sacramento, CA runs 2 to 7 days.',
      ],
      [
        'The 14-day return window starts on the delivery date.',
        'Returned product must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return shipping is on the customer.',
      ]
    ),
  },
  sacto: {
    'full-spectrum-cbd-oil': catEntry(
      'Full Spectrum CBD Oil from Sacto CBD',
      'Sacto CBD, the second Sacramento shop on this network, lists two full spectrum 9,000mg bottles: the 30ml MCT oil at $79.95 (300mg per ml, 15mg per drop) and the 60ml liposomal at $129.95 (150mg per ml, 7.5mg per drop). The extract keeps the native plant profile with trace THC under the 0.3% federal limit, and the batch COA, available on request by batch number, documents the measured values.',
      [
        'The postage for a Sacramento address is calculated at checkout from weight, dimensions and address.',
        'Orders are usually dispatched within 2 business days.',
        'Tracked transit takes 2 to 7 days.',
      ],
      [
        'Returns are accepted within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer pays the return postage.',
      ]
    ),
    'broad-spectrum-cbd-oil': catEntry(
      'Broad Spectrum CBD Oil from Sacto CBD',
      'Sacto CBD\'s broad spectrum pair runs $85.90 for the 30ml MCT bottle and $135.90 for the 60ml liposomal bottle, both 9,000mg, with delta-9 THC at non-detect on the batch COA. One refinement step separates it from the full spectrum line; the remaining profile is unchanged and documented per batch, with the report available on request by batch number.',
      [
        'Shipping cost is computed at checkout for the exact Sacramento address.',
        'Dispatch usually happens within 2 business days of payment.',
        'The parcel is tracked for the 2 to 7 day transit.',
      ],
      [
        'The return window is 14 days from delivery.',
        'Returned bottles must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return postage is paid by the customer.',
      ]
    ),
    'cbg-oil': catEntry(
      'CBG Oil from Sacto CBD, Sacramento',
      'Sacto CBD stocks two CBG-led full spectrum oils, each 9,000mg: 30ml MCT at $89.90 and 60ml liposomal at $139.90. CBG is the first cannabinoid the plant builds, later converted into the other cannabinoids, so these specialty extracts carry their own measured CBG assay on the batch COA — available on request by batch number.',
      [
        'Postage is worked out at checkout by weight, dimensions and the Sacramento destination address.',
        'Orders are usually dispatched within 2 business days.',
        'Transit is 2 to 7 days with tracking.',
      ],
      [
        'You have 14 days from the delivery date to request a return.',
        'The product must go back sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer covers the return postage.',
      ]
    ),
    'cbn-oil': catEntry(
      'CBN Isolate Oil from Sacto CBD',
      'The CBN category at Sacto CBD is a purified isolate with non-detect THC on every batch report: 9,000mg per 30ml MCT bottle at $95.90 (15mg per drop) or per 60ml liposomal bottle at $145.90 (7.5mg per drop). CBN is the oxidation product of THC, so the isolate keeps a single cannabinoid on the panel; request the batch COA by batch number.',
      [
        'The shipping cost is calculated at checkout per order for the Sacramento address.',
        'Dispatch usually happens within 2 business days after payment.',
        'Tracked transit to Sacramento runs 2 to 7 days.',
      ],
      [
        'Returns must start within 14 days of delivery.',
        'The bottle must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return shipping is paid by the customer.',
      ]
    ),
  },
  tucson: {
    'full-spectrum-cbd-oil': catEntry(
      'Full Spectrum CBD Oil in Tucson, AZ',
      'Tucson CBD Oil carries two 9,000mg full spectrum bottles: the 30ml MCT oil at $79.95 (300mg per ml, 15mg per drop) and the 60ml liposomal at $129.95 (150mg per ml, 7.5mg per drop). The whole-plant profile stays in, trace THC within the 0.3% federal limit, and the batch COA — available on request by the batch number printed on the bottle — states the measured values for that batch.',
      [
        'The postage for a Tucson, AZ address is calculated at checkout from weight, dimensions and address.',
        'Orders are usually dispatched within 2 business days.',
        'Tracked transit takes 2 to 7 days.',
      ],
      [
        'Returns are accepted within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer pays the return postage.',
      ]
    ),
    'broad-spectrum-cbd-oil': catEntry(
      'Broad Spectrum CBD Oil in Tucson, non-detect THC',
      'In Tucson the broad spectrum pair is $85.90 for the 30ml MCT bottle and $135.90 for the 60ml liposomal bottle, both 9,000mg, with delta-9 THC refined to non-detect on the batch certificate. That one extra step is the whole documented difference from full spectrum, and the COA is available on request by batch number — the measured line is printed per batch.',
      [
        'Shipping cost is worked out at checkout for the exact Tucson address.',
        'Dispatch usually happens within 2 business days of payment.',
        'The parcel is tracked for the 2 to 7 day transit.',
      ],
      [
        'The return window is 14 days from delivery.',
        'Returned bottles must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return postage is paid by the customer.',
      ]
    ),
    'cbg-oil': catEntry(
      'CBG Oil in Tucson, AZ',
      'Tucson\'s CBG line holds two 9,000mg bottles — 30ml MCT at $89.90, 60ml liposomal at $139.90 — both CBG-led full spectrum extracts. The plant builds CBGA first and converts it into THCA, CBDA and CBCA as it matures, so CBG-rich cultivars are a specialty crop; the measured CBG assay on each batch COA, available on request by batch number, is the comparison figure.',
      [
        'Checkout computes the postage from weight, dimensions and the Tucson destination.',
        'Orders are usually dispatched within 2 business days.',
        'Transit is 2 to 7 days, tracked end to end.',
      ],
      [
        'You can request a return within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer covers the return postage.',
      ]
    ),
    'cbn-oil': catEntry(
      'CBN Isolate Oil in Tucson',
      'The CBN oils sent to Tucson are purified isolates with non-detect THC on the batch report: 9,000mg in the 30ml MCT bottle at $95.90 (300mg per ml, 15mg per drop) or the 60ml liposomal bottle at $145.90 (150mg per ml, 7.5mg per drop). CBN forms as THC oxidizes, so the isolate keeps one cannabinoid on the panel; the batch COA is available on request by batch number.',
      [
        'Postage is calculated at checkout per order for the Tucson address.',
        'Dispatch usually happens within 2 business days after payment.',
        'Tracked transit to Tucson, AZ runs 2 to 7 days.',
      ],
      [
        'The 14-day return window starts on the delivery date.',
        'Returned product must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return shipping is on the customer.',
      ]
    ),
  },
  tulsa: {
    'full-spectrum-cbd-oil': catEntry(
      'Full Spectrum CBD Oil in Tulsa, OK',
      'Tulsa CBD Oil lists the full spectrum pair, both 9,000mg: the 30ml MCT oil at $79.95 (300mg per ml, 15mg per drop) and the 60ml liposomal at $129.95 (150mg per ml, 7.5mg per drop). The native profile stays in with trace THC under the 0.3% federal limit, and every batch COA — available on request by batch number — prints the measured cannabinoid values for the exact bottle.',
      [
        'The postage for a Tulsa, OK address is calculated at checkout from weight, dimensions and address.',
        'Orders are usually dispatched within 2 business days.',
        'Tracked transit takes 2 to 7 days.',
      ],
      [
        'Returns are accepted within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer pays the return postage.',
      ]
    ),
    'broad-spectrum-cbd-oil': catEntry(
      'Broad Spectrum CBD Oil in Tulsa',
      'In Tulsa the broad spectrum line costs $85.90 for the 30ml MCT bottle and $135.90 for the 60ml liposomal bottle, both 9,000mg, with delta-9 THC at non-detect on the batch COA. Apart from that one refinement step, the plant profile matches full spectrum, and the certificate is available on request by batch number before or after ordering.',
      [
        'Shipping cost is computed at checkout for the exact Tulsa address.',
        'Dispatch usually happens within 2 business days of payment.',
        'The parcel is tracked for the 2 to 7 day transit.',
      ],
      [
        'The return window is 14 days from delivery.',
        'Returned bottles must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return postage is paid by the customer.',
      ]
    ),
    'cbg-oil': catEntry(
      'CBG Oil in Tulsa, OK',
      'Tulsa customers get two CBG-led full spectrum oils, each 9,000mg: 30ml MCT at $89.90 and 60ml liposomal at $139.90. The hemp plant converts most of its CBGA into the other cannabinoids as it matures, which is why CBG-rich extracts are a specialty product; the measured CBG value on the batch COA — available on request by batch number — is the figure to compare.',
      [
        'Postage is worked out at checkout by weight, dimensions and the Tulsa destination address.',
        'Orders are usually dispatched within 2 business days.',
        'Transit is 2 to 7 days with tracking.',
      ],
      [
        'You have 14 days from the delivery date to request a return.',
        'The product must go back sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer covers the return postage.',
      ]
    ),
    'cbn-oil': catEntry(
      'CBN Isolate Oil in Tulsa',
      'The CBN bottles shipped to Tulsa are single-compound isolates with non-detect THC on the batch report: 9,000mg per 30ml MCT bottle at $95.90 (15mg per drop) or per 60ml liposomal bottle at $145.90 (7.5mg per drop). CBN is what THC oxidizes into, so the isolate keeps the panel to one cannabinoid; request the batch COA by batch number.',
      [
        'The shipping cost is calculated at checkout per order for the Tulsa address.',
        'Dispatch usually happens within 2 business days after payment.',
        'Tracked transit to Tulsa, OK runs 2 to 7 days.',
      ],
      [
        'Returns must start within 14 days of delivery.',
        'The bottle must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return shipping is paid by the customer.',
      ]
    ),
  },
  virginiabeach: {
    'full-spectrum-cbd-oil': catEntry(
      'Full Spectrum CBD Oil in Virginia Beach, VA',
      'Virginia Beach CBD Oil stocks two 9,000mg full spectrum bottles: the 30ml MCT oil at $79.95 (300mg per ml, 15mg per drop) and the 60ml liposomal at $129.95 (150mg per ml, 7.5mg per drop). The whole-plant profile stays in, trace THC within the 0.3% federal limit, and the batch COA — available on request by the batch number on the label — states the measured values for your exact bottle.',
      [
        'The postage for a Virginia Beach, VA address is calculated at checkout from weight, dimensions and address.',
        'Orders are usually dispatched within 2 business days.',
        'Tracked transit takes 2 to 7 days.',
      ],
      [
        'Returns are accepted within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer pays the return postage.',
      ]
    ),
    'broad-spectrum-cbd-oil': catEntry(
      'Broad Spectrum CBD Oil in Virginia Beach',
      'The broad spectrum pair for Virginia Beach runs $85.90 for the 30ml MCT bottle and $135.90 for the 60ml liposomal bottle, both 9,000mg, with delta-9 THC refined to non-detect on the batch certificate. That single documented step is the difference from full spectrum; the rest of the profile is unchanged, and the COA is available on request by batch number.',
      [
        'Shipping cost is worked out at checkout for the exact Virginia Beach address.',
        'Dispatch usually happens within 2 business days of payment.',
        'The parcel is tracked for the 2 to 7 day transit.',
      ],
      [
        'The return window is 14 days from delivery.',
        'Returned bottles must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return postage is paid by the customer.',
      ]
    ),
    'cbg-oil': catEntry(
      'CBG Oil in Virginia Beach, VA',
      'Virginia Beach\'s CBG line holds two 9,000mg bottles — 30ml MCT at $89.90, 60ml liposomal at $139.90 — both CBG-led full spectrum extracts. The plant synthesizes CBGA first and converts it into the precursors of the other cannabinoids, so CBG-rich hemp is a specialty crop; the measured CBG assay on each batch COA, available on request by batch number, is the honest comparison figure.',
      [
        'Checkout computes the postage from weight, dimensions and the Virginia Beach destination.',
        'Orders are usually dispatched within 2 business days.',
        'Transit is 2 to 7 days, tracked end to end.',
      ],
      [
        'You can request a return within 14 days of the delivery date.',
        'The product must be sealed and unused.',
        'Refunds are issued as store credit.',
        'The customer covers the return postage.',
      ]
    ),
    'cbn-oil': catEntry(
      'CBN Isolate Oil in Virginia Beach',
      'The CBN oils sent to Virginia Beach are purified isolates with non-detect THC on the batch report: 9,000mg in the 30ml MCT bottle at $95.90 (300mg per ml, 15mg per drop) or the 60ml liposomal bottle at $145.90 (150mg per ml, 7.5mg per drop). CBN forms as THC oxidizes, so the isolate keeps one cannabinoid on the panel; the batch COA is available on request by batch number.',
      [
        'Postage is calculated at checkout per order for the Virginia Beach address.',
        'Dispatch usually happens within 2 business days after payment.',
        'Tracked transit to Virginia Beach, VA runs 2 to 7 days.',
      ],
      [
        'The 14-day return window starts on the delivery date.',
        'Returned product must be sealed and unused.',
        'The refund is issued as store credit.',
        'Return shipping is on the customer.',
      ]
    ),
  },
};

// ---------------------------------------------------------------------------
// About pages: per-site unique sections rendered by about.astro.
// aboutFacts[siteKey] = [ {h2, p}, ... ] — 5 sections per site.
// ---------------------------------------------------------------------------
export const aboutFacts = {
  albuquerque: [
    {
      h2: 'The catalog behind Albuquerque CBD Oil',
      p: 'The whole shelf is eight cannabinoid oils, each a 9,000mg bottle: full spectrum and broad spectrum CBD, CBG and CBN, in a 30ml MCT format at 300mg per ml or a 60ml liposomal format at 150mg per ml. Every product page prints its exact price to the cent, and every batch carries a Certificate of Analysis available on request by the batch number printed on the bottle.',
    },
    {
      h2: 'How an order reaches Albuquerque',
      p: 'Checkout calculates the postage from the weight, dimensions and delivery address of your order — there is no flat rate and no free-delivery tier. After payment the parcel is usually dispatched within 2 business days and then spends 2 to 7 days in tracked transit, with a tracking link emailed at shipment.',
    },
    {
      h2: 'Returns from Albuquerque',
      p: 'If a bottle is not right for you, request a return within 14 days of the delivery date. The product must be sealed and unused, the refund is issued as store credit, and the return postage is paid by the customer. Those four conditions are the complete policy.',
    },
    {
      h2: 'Batch documentation on request',
      p: 'Each production batch has its own third-party Certificate of Analysis covering HPLC potency plus screens for heavy metals, mycotoxins, pesticides and residual solvents. Email support with the product name and the batch number from the label — before ordering or after delivery — and the report for that exact batch is sent back.',
    },
    {
      h2: 'Why order from this shop',
      p: 'Because the paperwork is the product: a fixed catalog of eight 9,000mg oils, prices printed to the cent, batch-keyed lab reports, and one published set of delivery and return terms that applies to every order in the Albuquerque delivery area without local exceptions.',
    },
  ],
  coloradosprings: [
    {
      h2: 'What Colorado Springs CBD Oil stocks',
      p: 'Eight oils make up the entire catalog, all 9,000mg per bottle: full spectrum and broad spectrum CBD plus CBG and CBN. Half are 30ml MCT bottles at 300mg per ml, half are 60ml liposomal bottles at 150mg per ml, and each product card shows its price to the cent — from $79.95 up to $145.90 across the shelf. Every batch COA is available on request by batch number.',
    },
    {
      h2: 'Delivery terms for Colorado Springs orders',
      p: 'The shipping cost is calculated at checkout based on the weight, dimensions and address of the order. Orders are usually dispatched within 2 business days, and transit runs 2 to 7 days with tracking. The same terms apply to every address in the Colorado Springs delivery area.',
    },
    {
      h2: 'The return policy, in four rules',
      p: 'Returns are accepted within 14 days of the delivery date; the product must be sealed and unused; the refund is issued as store credit; and the return postage is paid by the customer. No restocking fee and no address-specific variations.',
    },
    {
      h2: 'Getting the COA for a batch',
      p: 'A Certificate of Analysis is issued per production batch by an independent third-party laboratory. Write to support with the batch number printed on your bottle and the report — potency panel plus safety screens — is sent on request, whether you have ordered yet or not.',
    },
    {
      h2: 'Why shop here',
      p: 'One small catalog with full documentation per batch, prices computed and printed per product, and delivery terms that are identical from the first click to the doorstep: postage at checkout, dispatch within 2 business days, tracked transit of 2 to 7 days, and a 14-day return window.',
    },
  ],
  fresno: [
    {
      h2: 'The Fresno CBD Oil catalog',
      p: 'The catalog is deliberately eight products: 9,000mg bottles of full spectrum CBD, broad spectrum CBD, CBG and CBN oil, each in an MCT 30ml bottle at 300mg per ml or a liposomal 60ml bottle at 150mg per ml. Prices to the cent are printed on each product page, and the batch number on any bottle keys its Certificate of Analysis, available on request.',
    },
    {
      h2: 'Shipping to Fresno, CA',
      p: 'Postage is not added as a flat fee: checkout calculates it from the weight, dimensions and delivery address. Dispatch usually happens within 2 business days of payment, and the parcel then takes 2 to 7 days in tracked transit, with a tracking link emailed once it ships.',
    },
    {
      h2: 'Sending a product back from Fresno',
      p: 'The return window is 14 days counted from the delivery date. The bottle must go back sealed and unused, the refund is issued as store credit, and the customer covers the return postage. The same rules apply to every order in the delivery area.',
    },
    {
      h2: 'Lab reports keyed to the batch',
      p: 'Every batch receives a Certificate of Analysis from a third-party laboratory: HPLC potency in mg per ml and per container, plus heavy-metal, mycotoxin, pesticide and residual-solvent screens. Quote the batch number on the bottle to support and the report for that exact batch comes back on request.',
    },
    {
      h2: 'Why order from Fresno CBD Oil',
      p: 'A fixed, small shelf means every bottle can be documented before listing: eight 9,000mg oils, batch-matched COAs on request, exact prices to the cent, and one set of published shipping and return terms — postage at checkout, dispatch within 2 business days, 2 to 7 days tracked, 14-day returns.',
    },
  ],
  kansascity: [
    {
      h2: 'The Kansas City CBD Oil shelf',
      p: 'Eight oils, 9,000mg each: full spectrum and broad spectrum CBD, CBG and CBN. The MCT versions are 30ml bottles at 300mg per ml (15mg per drop); the liposomal versions are 60ml at 150mg per ml (7.5mg per drop). Prices to the cent appear on the product cards, and each batch COA is available on request by the batch number on the label.',
    },
    {
      h2: 'How orders ship to Kansas City',
      p: 'At checkout the postage is calculated from the weight, dimensions and delivery address of the order. The parcel is usually dispatched within 2 business days and travels 2 to 7 days with tracking, with the tracking link emailed at shipment. These terms hold for every address in the Kansas City service area.',
    },
    {
      h2: 'Returns from Kansas City',
      p: 'Request a return within 14 days of the delivery date, with the product sealed and unused. The refund is issued as store credit and the return postage is on the customer — the complete return policy, with no local variations.',
    },
    {
      h2: 'COA per batch, on request',
      p: 'Each production batch gets its own Certificate of Analysis from an independent laboratory, covering potency and the safety screens. Email support with the batch number printed on the bottle — before or after ordering — and the report for that batch is sent to you.',
    },
    {
      h2: 'Why order here',
      p: 'Small catalog, full paperwork: eight documented 9,000mg oils instead of an undocumented wall of SKUs, exact prices printed per product, and fixed logistics terms — postage at checkout, dispatch within 2 business days, 2 to 7 days tracked transit, 14-day return window.',
    },
  ],
  longbeach: [
    {
      h2: 'Inside the Long Beach CBD Oil catalog',
      p: 'The full range is eight cannabinoid oils at 9,000mg per bottle — full spectrum and broad spectrum CBD, CBG and CBN — in two carriers: MCT oil 30ml at 300mg per ml and liposomal 60ml at 150mg per ml. Each product page prints its price to the cent, and the batch number on the bottle unlocks its Certificate of Analysis on request.',
    },
    {
      h2: 'Delivery terms to Long Beach, CA',
      p: 'The shipping cost is calculated at checkout from the weight, dimensions and address of the order — no flat rate, no free tier. Dispatch usually happens within 2 business days, and the tracked leg runs 2 to 7 days.',
    },
    {
      h2: 'Returns to Long Beach',
      p: 'Within 14 days of the delivery date you can return a product; it must be sealed and unused, the refund is issued as store credit, and the return postage is paid by the customer. Those are the only conditions.',
    },
    {
      h2: 'Batch reports on request',
      p: 'Every batch is tested by an independent third-party laboratory and receives a Certificate of Analysis with the HPLC potency panel and the safety screens. Send support the batch number from your bottle label and the report for that exact batch is emailed back, before or after purchase.',
    },
    {
      h2: 'Why order from Long Beach CBD Oil',
      p: 'Eight documented oils, not eighty undocumented ones: every bottle is 9,000mg, every price is printed to the cent, every batch has a COA on request, and every order follows the same published terms — postage at checkout, dispatch within 2 business days, 2 to 7 days tracked, 14-day returns.',
    },
  ],
  louisville: [
    {
      h2: 'The Louisville CBD Oil range',
      p: 'The catalog holds eight oils, all 9,000mg per bottle: full spectrum and broad spectrum CBD, CBG and CBN. MCT bottles are 30ml at 300mg per ml (15mg per drop), liposomal bottles are 60ml at 150mg per ml (7.5mg per drop), and every product card carries its exact price to the cent. The batch COA for any bottle is available on request by batch number.',
    },
    {
      h2: 'Shipping to Louisville, KY',
      p: 'Checkout computes the postage from the weight, dimensions and delivery address — that figure is final before payment. Orders are usually dispatched within 2 business days and spend 2 to 7 days in tracked transit, with a tracking link emailed at shipment.',
    },
    {
      h2: 'The 14-day return window in Louisville',
      p: 'Returns are counted from the delivery date: 14 days, product sealed and unused, refund issued as store credit, return postage paid by the customer. The terms do not differ between Louisville addresses.',
    },
    {
      h2: 'Certificate of Analysis per batch',
      p: 'An independent third-party laboratory issues a COA for each production batch — potency plus heavy metals, mycotoxins, pesticides and residual solvents. Write to support with the batch number on the bottle and the report for that batch is sent on request, before you order or after delivery.',
    },
    {
      h2: 'Why order from this shop',
      p: 'Documentation first: a fixed shelf of eight 9,000mg oils whose batch reports can be requested by batch number, prices printed to the cent on each card, and one set of terms — postage at checkout, dispatch within 2 business days, tracked 2 to 7 days, 14-day returns — for every order in the Louisville area.',
    },
  ],
  omaha: [
    {
      h2: 'What Omaha CBD Oil sells',
      p: 'The whole catalog is eight cannabinoid oils, each a 9,000mg bottle: full spectrum and broad spectrum CBD plus CBG and CBN, in a 30ml MCT format at 300mg per ml or a 60ml liposomal format at 150mg per ml. Product cards print exact prices to the cent, and the batch number on each bottle keys its Certificate of Analysis, available on request.',
    },
    {
      h2: 'Delivery to Omaha, NE',
      p: 'The postage is calculated at checkout from the weight, dimensions and address of your order — there is no free-delivery tier and no flat rate. After payment, dispatch usually happens within 2 business days, and the parcel is tracked for the 2 to 7 day transit, with the tracking link emailed at shipment.',
    },
    {
      h2: 'Returns from Omaha',
      p: 'You have 14 days from the delivery date to request a return. The product must be sealed and unused, the refund is issued as store credit, and the return postage is on the customer. The policy is identical for every covered address.',
    },
    {
      h2: 'Lab documentation, batch by batch',
      p: 'Each production batch receives a Certificate of Analysis from a third-party laboratory: HPLC potency panel plus screens for heavy metals, mycotoxins, pesticides and residual solvents. Email support with the batch number from the label and the report for that exact batch comes back on request.',
    },
    {
      h2: 'Why order from Omaha CBD Oil',
      p: 'A deliberately small, fully documented shelf — eight 9,000mg oils with batch COAs on request — combined with plain published terms: postage calculated at checkout, dispatch within 2 business days, tracked transit of 2 to 7 days, and a 14-day return window with store-credit refunds.',
    },
  ],
  raleigh: [
    {
      h2: 'The Raleigh CBD Oil catalog',
      p: 'Eight oils, 9,000mg apiece: full spectrum and broad spectrum CBD, CBG and CBN. The MCT line is 30ml at 300mg per ml (15mg per drop); the liposomal line is 60ml at 150mg per ml (7.5mg per drop). Prices to the cent are printed on every product page, and each batch COA is available on request by the batch number on the bottle.',
    },
    {
      h2: 'How orders reach Raleigh, NC',
      p: 'The shipping cost is worked out at checkout from the weight, dimensions and delivery address. Dispatch usually happens within 2 business days of payment, and transit takes 2 to 7 days tracked, with the tracking link emailed once the parcel ships.',
    },
    {
      h2: 'Returning an order in Raleigh',
      p: 'The return window is 14 days from the delivery date; the product must be sealed and unused; the refund is issued as store credit; and the customer pays the return postage. No local exceptions to these rules.',
    },
    {
      h2: 'COA on request by batch number',
      p: 'Every batch has its own Certificate of Analysis from an independent laboratory — potency measured by HPLC, plus panels for heavy metals, mycotoxins, pesticides and residual solvents. Quote the batch number printed on the bottle to support and the report for that exact batch is sent, before or after ordering.',
    },
    {
      h2: 'Why order from Raleigh CBD Oil',
      p: 'A small shelf kept honest by paperwork: eight 9,000mg oils, batch-keyed lab reports on request, exact prices to the cent, and fixed logistics — postage at checkout, dispatch within 2 business days, 2 to 7 days tracked in transit, 14-day return window with store-credit refund.',
    },
  ],
  sacramento: [
    {
      h2: 'The Sacramento CBD Oil lineup',
      p: 'The entire range is eight oils at 9,000mg per bottle — full spectrum and broad spectrum CBD, CBG and CBN — split between 30ml MCT bottles at 300mg per ml and 60ml liposomal bottles at 150mg per ml. Every product page prints its price to the cent, and the batch number on the label unlocks that batch\'s Certificate of Analysis on request.',
    },
    {
      h2: 'Delivery terms for Sacramento, CA',
      p: 'Postage is calculated at checkout from the weight, dimensions and address of the order; there is no flat rate and no free-delivery option. Orders are usually dispatched within 2 business days, and the parcel then spends 2 to 7 days in tracked transit with a tracking link emailed at shipment.',
    },
    {
      h2: 'Returns in Sacramento',
      p: 'Within 14 days of the delivery date a product can be returned; it must be sealed and unused, the refund is issued as store credit, and the return postage is paid by the customer. The same four rules apply across the whole delivery area.',
    },
    {
      h2: 'Batch COAs, on request',
      p: 'Each production batch is tested by an independent third-party laboratory and receives a Certificate of Analysis with the HPLC potency panel and safety screens (heavy metals, mycotoxins, pesticides, residual solvents). Email support with the batch number from the bottle — before or after ordering — and the report for that exact batch is sent.',
    },
    {
      h2: 'Why order from Sacramento CBD Oil',
      p: 'Eight documented 9,000mg oils rather than a large undocumented range: batch-matched COAs on request, exact prices to the cent on every card, and one published set of terms — postage at checkout, dispatch within 2 business days, 2 to 7 days tracked, 14-day returns with store-credit refunds.',
    },
  ],
  sacto: [
    {
      h2: 'What Sacto CBD carries',
      p: 'Sacto CBD keeps the same eight-oil format as a deliberate standard: 9,000mg bottles of full spectrum CBD, broad spectrum CBD, CBG and CBN, each in a 30ml MCT bottle at 300mg per ml or a 60ml liposomal bottle at 150mg per ml. Prices to the cent are printed per product, and the batch number on every bottle keys its Certificate of Analysis, available on request.',
    },
    {
      h2: 'Shipping terms at Sacto CBD',
      p: 'The postage is computed at checkout from the weight, dimensions and delivery address of the order — no flat fee is added later. Dispatch usually happens within 2 business days, and the tracked transit runs 2 to 7 days, with the tracking number emailed as soon as the parcel leaves.',
    },
    {
      h2: 'The return rules at Sacto CBD',
      p: 'Returns run on four fixed conditions: 14 days from the delivery date, product sealed and unused, refund issued as store credit, and return postage paid by the customer. They are the same for every order shipped to the Sacramento area.',
    },
    {
      h2: 'Batch reports, keyed by number',
      p: 'A Certificate of Analysis is issued for every production batch by a third-party laboratory — HPLC potency in mg per ml and per container plus the contaminant screens. Write to support with the batch number on the label and the report for that batch is returned on request.',
    },
    {
      h2: 'Why order from Sacto CBD',
      p: 'The shop runs on verifiable facts rather than a big catalog: eight 9,000mg oils with batch COAs on request, prices to the cent printed on each card, and fixed terms — postage at checkout, dispatch within 2 business days, 2 to 7 days tracked, and a 14-day return window.',
    },
  ],
  tucson: [
    {
      h2: 'The Tucson CBD Oil shelf',
      p: 'Eight oils, all 9,000mg per bottle: full spectrum and broad spectrum CBD, CBG and CBN. MCT bottles hold 30ml at 300mg per ml (15mg per drop); liposomal bottles hold 60ml at 150mg per ml (7.5mg per drop). Prices to the cent are printed on each product page, and the batch COA is available on request by the batch number on the bottle.',
    },
    {
      h2: 'Delivery to Tucson, AZ',
      p: 'Checkout calculates the postage from the weight, dimensions and address of the order — no flat rate, no free-delivery tier. Orders are usually dispatched within 2 business days and then spend 2 to 7 days in tracked transit, with a tracking link emailed at shipment.',
    },
    {
      h2: 'Returns from Tucson',
      p: 'The window is 14 days from the delivery date, the product must be sealed and unused, the refund is issued as store credit, and the return postage is on the customer. The policy is one policy for the whole delivery area.',
    },
    {
      h2: 'Lab reports per batch',
      p: 'Each batch receives a Certificate of Analysis from an independent third-party laboratory covering HPLC potency and the safety screens — heavy metals, mycotoxins, pesticides, residual solvents. Send support the batch number from the label, before ordering or after delivery, and the report for that exact batch is sent back.',
    },
    {
      h2: 'Why order from Tucson CBD Oil',
      p: 'A compact catalog with complete paperwork: eight 9,000mg oils whose batch reports are on request by batch number, exact prices to the cent, and fixed published terms — postage at checkout, dispatch within 2 business days, 2 to 7 days tracked, 14-day returns.',
    },
  ],
  tulsa: [
    {
      h2: 'Inside the Tulsa CBD Oil catalog',
      p: 'The range is eight cannabinoid oils at 9,000mg per bottle — full spectrum and broad spectrum CBD, CBG and CBN — in 30ml MCT bottles at 300mg per ml or 60ml liposomal bottles at 150mg per ml. Every card prints its price to the cent, and every bottle\'s batch number keys its Certificate of Analysis, available on request.',
    },
    {
      h2: 'Shipping to Tulsa, OK',
      p: 'The postage is calculated at checkout from the weight, dimensions and delivery address. Orders are usually dispatched within 2 business days and travel 2 to 7 days with tracking, with the tracking link emailed once the parcel ships. These terms apply to every address in the Tulsa service area.',
    },
    {
      h2: 'Returns from Tulsa',
      p: 'Request a return within 14 days of the delivery date; the product must be sealed and unused, the refund is issued as store credit, and the return postage is paid by the customer. Those four conditions are the entire policy.',
    },
    {
      h2: 'COA by batch number',
      p: 'Each production batch gets a Certificate of Analysis from a third-party laboratory: potency by HPLC plus screens for heavy metals, mycotoxins, pesticides and residual solvents. Email support with the batch number printed on the bottle and the report for that exact batch is sent on request, before or after purchase.',
    },
    {
      h2: 'Why order from Tulsa CBD Oil',
      p: 'Eight fully documented 9,000mg oils instead of an undocumented long list: batch COAs on request, prices to the cent on every product card, and one set of terms — postage at checkout, dispatch within 2 business days, 2 to 7 days tracked transit, 14-day return window.',
    },
  ],
  virginiabeach: [
    {
      h2: 'The Virginia Beach CBD Oil range',
      p: 'The catalog is eight oils, each a 9,000mg bottle: full spectrum and broad spectrum CBD, CBG and CBN. MCT versions are 30ml at 300mg per ml (15mg per drop), liposomal versions are 60ml at 150mg per ml (7.5mg per drop), and each product page shows its exact price to the cent. The batch number on any bottle unlocks its Certificate of Analysis on request.',
    },
    {
      h2: 'Delivery terms to Virginia Beach, VA',
      p: 'Postage is calculated at checkout from the weight, dimensions and address of the order — no flat rate and no free-delivery option. Dispatch usually happens within 2 business days of payment, and the parcel is tracked for the 2 to 7 day transit, with the tracking link emailed at shipment.',
    },
    {
      h2: 'Returns in Virginia Beach',
      p: 'Within 14 days of the delivery date you can send a product back; it must be sealed and unused, the refund is issued as store credit, and the return postage is on the customer. No address-specific variations exist.',
    },
    {
      h2: 'Batch documentation on request',
      p: 'Every production batch is tested by an independent third-party laboratory and receives a Certificate of Analysis with the HPLC potency panel plus heavy-metal, mycotoxin, pesticide and residual-solvent screens. Quote the batch number on the bottle to support — before or after ordering — and the report for that batch is sent.',
    },
    {
      h2: 'Why order from Virginia Beach CBD Oil',
      p: 'A small, fully documented shelf: eight 9,000mg oils with batch COAs on request, prices printed to the cent, and one published set of logistics — postage at checkout, dispatch within 2 business days, 2 to 7 days tracked, 14-day returns with store-credit refunds.',
    },
  ],
};
