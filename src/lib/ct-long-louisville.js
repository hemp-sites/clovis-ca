// Long-form SEO sections for site key "louisville" — hand-written, unique per site.
// Exported shapes:
//   home: array of { h2, p?, list? } — appended to the homepage after generated sections (~640 words, 8 sections).
//   cat:  { <category-slug>: [ { h2, p?, list? } ] } — appended per category page (~600 words each, 8 sections).
// Rules: US spelling, business tone, NO health/dosing/legal/drug-test claims or metaphors.
// Use double quotes for any string containing an apostrophe.

export const home = [
  {
    h2: "How an order reaches Louisville, Kentucky",
    p: "Every order placed on this site follows the same route to Louisville and the communities around it. The postage is calculated at checkout from the weight, dimensions and destination address, so the figure shown before payment is the final one. The parcel usually ships inside 2 business days and travels 2 to 7 days with a tracking number. A tracking link is emailed once the parcel is on its way. Customers in Jeffersontown, New Albany and St. Matthews order on identical terms.",
  },
  {
    h2: "How the eight-oil shelf is organized",
    p: "The catalog is built as four pairs of bottles rather than a long list. Four categories — full spectrum CBD, broad spectrum CBD, CBG and CBN — each hold two products, one with an MCT carrier and one with a liposomal carrier. Every bottle in the lineup carries 9,000mg of cannabinoids. The MCT bottles come in at 30ml and 300mg per ml, the liposomal bottles at 60ml and 150mg per ml. Printed prices across the shelf run from $79.95 to $145.90.",
  },
  {
    h2: "Reading a batch Certificate of Analysis",
    p: "Every production batch carries its own Certificate of Analysis, and the report is there for the asking. The document opens with an HPLC potency panel listing the measured cannabinoid values for the batch. It continues with screens for heavy metals, mycotoxins, pesticides and residual solvents. Reading it takes a few minutes: match the batch number printed on the bottle to the number on the report, then read each panel against the limits printed beside it. Every category on this shelf uses the same report format.",
  },
  {
    h2: "Batch numbers and traceability",
    p: "Traceability on this site starts with a short string of characters printed on the label. The batch number identifies the production run the bottle came from, and it is the key used to pull the matching Certificate of Analysis. Quote that number in an email and the correct report comes back — not a generic document for the product line. A bottle delivered to Louisville, Shively or Prospect carries the same kind of number and the same matching paperwork.",
  },
  {
    h2: "MCT or liposomal: the carrier choice",
    p: "Both formats in the catalog hold 9,000mg per bottle, so the carrier is the real difference between them. The MCT version packs that content into a 30ml bottle, which works out to 300mg per ml. The liposomal version uses a 60ml bottle at 150mg per ml. Same total, different concentration and volume. Product cards print both formats with exact prices, and the choice between them is a matter of carrier preference, not strength. Either way, the strength figure on the card stays the same.",
  },
  {
    h2: "Price-per-milliliter arithmetic",
    p: "Because every bottle holds 9,000mg, prices are easy to compare directly. The shelf spans $79.95 to $145.90, printed to the cent on every card in this range. Dividing a printed price by the bottle volume gives the cost per milliliter of liquid: the 30ml MCT bottles divide by 30, the 60ml liposomal bottles by 60. Dividing by 9,000 instead gives the cost per milligram of cannabinoids. Either calculation starts from figures printed on the card. No price on this site is rounded to a whole dollar.",
  },
  {
    h2: "Storing a bottle once it arrives",
    p: "The label carries the facts that matter for storage: the bottle size, the concentration and the batch number. Keep the bottle sealed until it is opened for use, and store it at room temperature away from direct sunlight. A cupboard or drawer does the job. The bottle needs no special equipment beyond ordinary care, and the label stays the reference for what is inside. Keep it closed between uses. The batch number stays readable as long as the label stays dry.",
  },
  {
    h2: "How returns and store credit work",
    p: "An order that needs to go back follows one published procedure. The return window is 14 days, counted from the delivery date shown by the carrier. The product must be sealed and unused. The refund lands as store credit instead of returning to the original payment method, and return postage is on the customer. Those four rules apply the same way in Louisville, Fern Creek, Middletown and every other covered community — there is no local variation to check first.",
  },
  {
    h2: "Full spectrum versus broad spectrum",
    p: "Full spectrum and broad spectrum differ at one refining step. A full spectrum extract keeps the hemp profile as it came from the plant, including a trace of THC inside the 0.3% federal limit that defines hemp. A broad spectrum extract puts that same material through a refinement that removes the THC, and the batch report shows the line as non-detect. The difference sits on the potency panel of each Certificate of Analysis, measured per batch and printed for reading.",
  },
  {
    h2: "Where the CBG in the bottles comes from",
    p: "CBG starts in the field rather than the bottle. The hemp plant produces the acidic form of CBG first and converts it into other cannabinoids as it grows, so oils led by CBG come from cultivars bred and harvested for that compound. The catalog's CBG oils are full spectrum extracts of those CBG-rich plants, and the batch report measures the actual CBG content of each run. The cultivar names the source; the lab panel names the content.",
  },
  {
    h2: "CBN in isolate form",
    p: "The CBN listings take a different route: an isolate, meaning a single purified cannabinoid with nothing else riding along. Extraction runs on CO2, and the THC is removed until the batch report prints it as non-detect. Where the CBD categories keep a plant profile, the CBN bottles reduce the content to one measured compound. Both bottles hold 9,000mg, and the potency panel of the report names it line by line. Louisville orders for this pair ship on the standard schedule.",
  },
  {
    h2: "How checkout works out the postage",
    p: "Postage is an arithmetic problem solved at checkout. The weight of the parcel, its packed dimensions and the delivery address go into the figure, which appears before payment and does not change afterward. An order bound for a Louisville address is priced by the same formula as one bound for Shively or Sellersburg, because the destination enters as data rather than as a zone label. Dispatch usually follows within 2 business days. The figure printed there is the figure charged.",
  },
  {
    h2: "What a tracking number tells you",
    p: "A tracking number is a chain of carrier scans, timestamped as the parcel moves. The first scan confirms the box entered the network; the middle scans show it passing through sortation; the last scan records the handover at the address. The link arrives by email when the parcel ships, and every scan after that lands under it. Transit runs 2 to 7 days on tracked service, so the number fills in the wait between order and doorstep.",
  },
  {
    h2: "Why the catalog stays at eight oils",
    p: "The catalog holds eight oils and keeps holding eight, by design rather than neglect. Four categories (full spectrum CBD, broad spectrum CBD, CBG and CBN) times two carriers makes eight cards, and every card prints the same 9,000mg total. A short shelf keeps the comparisons honest: each format pair differs only in carrier and volume, and the prices, $79.95 to $145.90, stay easy to compare at a glance. Louisville shoppers can read the whole shelf in one sitting, which is the point.",
  },
];

export const cat = {
  "full-spectrum-cbd-oil": [
    {
      h2: "What full spectrum means on this site",
      p: "Full spectrum describes an extract that keeps the hemp plant's whole profile intact: CBD alongside the minor cannabinoids and terpenes, including trace THC within the 0.3% delta-9 limit in the 2018 Farm Bill definition of hemp. Nothing is stripped out at the refining stage. The measured values for the batch are printed on its Certificate of Analysis, so the profile described on the label can be checked against the report line by line.",
    },
    {
      h2: "The two bottles in this category",
      p: "Two products make up the full spectrum category, and both hold 9,000mg per bottle. The MCT version comes in a 30ml bottle at 300mg per ml; the liposomal version comes in a 60ml bottle at 150mg per ml. The carrier and the volume are the only structural differences between them. Each product card prints its price to the cent — $79.95 for the MCT bottle and $129.95 for the liposomal bottle.",
    },
    {
      h2: "The THC line on a full spectrum report",
      p: "On the HPLC potency panel of a full spectrum batch, the delta-9 THC line shows a measured trace value within the federal limit. That line is what separates this category from the THC-free listings elsewhere on the shelf. The number is specific to the batch, which is why the report is keyed to the batch number on the bottle rather than to the product name alone. The value is printed, not promised.",
    },
    {
      h2: "The safety screens on the COA",
      p: "Potency is only the first panel on a batch Certificate of Analysis. The same document reports the screens for heavy metals, mycotoxins, pesticides and residual solvents, run on the same batch. The report is available on request — email the batch number printed on the bottle and the matching document comes back. Reading all of the panels, not just the cannabinoid table, is the point of requesting it. The request can be made before or after ordering.",
    },
    {
      h2: "Prices printed for this category",
      p: "The full spectrum pair spans $79.95 to $129.95, with both prices printed to the cent on the product cards. Because both bottles hold 9,000mg, the higher figure buys the liposomal carrier and the larger 60ml volume, not additional cannabinoids. Dividing each price by nine thousand gives a per-milligram figure for a direct comparison. The card prices are the checkout prices; nothing is added to them later. Both prices are current and applied without regional adjustment.",
    },
    {
      h2: "Ordering full spectrum oil to Louisville",
      p: "Orders for full spectrum bottles ship to Louisville under the same terms as the rest of the catalog. Postage is calculated at checkout from the weight, dimensions and address; dispatch usually happens within 2 business days, and tracked transit runs 2 to 7 days. The same route covers St. Matthews, Jeffersontown and the other communities listed under Delivery Areas. A tracking link is emailed when the parcel ships. The postage figure appears before payment is taken.",
    },
    {
      h2: "Returns for full spectrum orders",
      p: "The return window is 14 days from the delivery date. To be sent back, a bottle must be sealed and unused — the same condition it arrived in. The refund arrives as store credit, and the customer pays the return postage. The procedure is identical whether the delivery address was in Louisville, Prospect or anywhere else in the covered area, and it is printed on the Shipping and Returns page.",
    },
    {
      h2: "The label on a full spectrum bottle",
      p: "The label of a full spectrum bottle states the total content, the volume, the carrier and the batch number. That number is the link between the physical bottle and its paperwork: the Certificate of Analysis for the batch is filed under it. Before ordering, the report can be requested by quoting the number; after delivery, the number on the bottle confirms the report matches the liquid inside. The label also names the carrier, so the format is identifiable at a glance.",
    },
  ],
  "broad-spectrum-cbd-oil": [
    {
      h2: "What broad spectrum means here",
      p: "Broad spectrum starts from the same hemp extract as the full spectrum line and adds a refinement step: the THC is removed, and the batch Certificate of Analysis shows it as non-detect. The rest of the plant profile stays in the bottle. For anyone comparing categories, that measured non-detect line is the single technical difference between the two CBD listings on this site, and it is verifiable per batch on request.",
    },
    {
      h2: "The two broad spectrum bottles",
      p: "This category holds two 9,000mg bottles that differ by carrier. The MCT bottle is 30ml at 300mg per ml; the liposomal bottle is 60ml at 150mg per ml. The total cannabinoid content is identical, so the printed prices reflect the carrier and the format, not the strength. The cards list $85.90 for the MCT version and $135.90 for the liposomal version, each printed to the cent. Both cards also state the bottle volume and the carrier.",
    },
    {
      h2: "What non-detect means on the COA",
      p: "Non-detect is a laboratory statement, not a marketing one: the HPLC panel did not find THC above its detection limit for that batch. The Certificate of Analysis prints the result as measured. Requesting the report is straightforward — send the batch number printed on the bottle and the matching document is returned — and the non-detect line appears on it alongside the potency values. The detection limit itself is stated on the laboratory report.",
    },
    {
      h2: "The screens behind the potency panel",
      p: "A broad spectrum batch report carries more than the cannabinoid table. The same document includes screens for heavy metals, mycotoxins, pesticides and residual solvents, each run on the batch identified by the number on the bottle. Those panels are part of what earns a listing on this shelf. The full report is available on request, keyed to that batch number, before or after purchase. No bottle ships without a completed report on file.",
    },
    {
      h2: "Pricing in this category",
      p: "The broad spectrum pair is priced at $85.90 and $135.90, printed to the cent on the cards. Both bottles contain 9,000mg, so the comparison between them comes down to format: 30ml of MCT carrier versus 60ml of liposomal carrier. Dividing either price by 9,000 yields a per-milligram figure that can be set against the other categories, which use the same arithmetic for the same reason. The two card prices are the only figures used at checkout.",
    },
    {
      h2: "Delivery of broad spectrum orders to Louisville",
      p: "A broad spectrum order addressed to Louisville is processed like any other order on the site. Checkout calculates the postage from the weight, dimensions and address; dispatch usually happens within 2 business days; the tracked transit leg runs 2 to 7 days. Neighboring communities — Shively, Fern Creek, Lyndon and the rest of the Delivery Areas list — receive the same service on the same published terms. Postage for each address is shown before payment.",
    },
    {
      h2: "Sending a broad spectrum bottle back",
      p: "Returns follow the published policy: 14 days from the delivery date, the bottle sealed and unused, the refund issued as store credit, and the return postage paid by the customer. There is no separate procedure for this category and no local exception for a Louisville address. The same four conditions apply to a return from the city itself as from New Albany on the Indiana side of the area. That page is the reference for the whole procedure.",
    },
    {
      h2: "Where this category sits in the catalog",
      p: "The eight-bottle shelf divides into four categories of two, and broad spectrum is the THC-free CBD pair among them. It sits between the full spectrum CBD bottles, which keep trace THC within the federal limit, and the CBG and CBN listings, which cover different cannabinoids. The category pages use the same structure for every pair, so comparisons between them stay on printed figures rather than descriptions. The batch number on each bottle links to its own report.",
    },
  ],
  "cbg-oil": [
    {
      h2: "CBG, the mother cannabinoid",
      p: "CBG is sometimes called the mother cannabinoid because the hemp plant produces its acidic form first and converts it into the other cannabinoids as it grows. Oils led by CBG therefore come from CBG-rich hemp cultivars bred and harvested for that compound. Both bottles in this category hold 9,000mg, and the batch Certificate of Analysis measures the actual CBG content of the run the bottle came from. The two product cards list both carrier formats.",
    },
    {
      h2: "The two CBG products",
      p: "The CBG category lists a 30ml MCT bottle at 300mg per ml and a 60ml liposomal bottle at 150mg per ml. Both carry 9,000mg per bottle, so the carrier is the deciding difference between the cards. Prices are printed to the cent: $89.90 for the MCT version and $139.90 for the liposomal version. The product cards are the authoritative source for both figures. Both products carry the same 9,000mg total content.",
    },
    {
      h2: "Finding CBG on the potency panel",
      p: "On the HPLC potency panel, CBG has its own line, separate from CBD and the other cannabinoids. That line is what defines this category, and it is measured per batch rather than assumed from the cultivar. The Certificate of Analysis keyed to the batch number on the bottle is available on request, and the CBG value on it describes the liquid in that specific bottle. That is the only reliable way to verify the figure.",
    },
    {
      h2: "The full spectrum character of these oils",
      p: "The CBG oils in this category are full spectrum products, which means the extract keeps the whole plant profile, trace THC included within the federal 0.3% limit. The measured THC value appears on the same potency panel as the CBG line. Anyone comparing this category against the isolate CBN bottles can check the difference directly on the two batch reports, both available on request. The federal limit is the same one applied across the catalog.",
    },
    {
      h2: "What the CBG bottles cost",
      p: "Prices for the CBG pair run from $89.90 to $139.90 across the two formats. Both bottles hold 9,000mg, so the price gap tracks the carrier and bottle size rather than the cannabinoid content. Every card prints its price to the cent, and the printed figure is the one charged at checkout for an order from Louisville or from any nearby community on the delivery list. Neither price changes with the delivery address.",
    },
    {
      h2: "Ordering CBG oil to Louisville",
      p: "CBG orders ship to Louisville and the surrounding area on standard terms. Postage is worked out at checkout from the weight, dimensions and address of the parcel. Dispatch usually happens within 2 business days, the tracked transit takes 2 to 7 days, and a tracking link is emailed once the parcel is moving. Jeffersontown and Middletown addresses are served on the same schedule as the city itself. Postage is shown at checkout before payment.",
    },
    {
      h2: "Returning a CBG order",
      p: "If a CBG bottle needs to go back, the window is 14 days counted from the delivery date. The bottle has to come back sealed and unused, store credit closes the refund, and return postage stays with the customer. The policy is one policy for the whole delivery area — an order delivered to Anchorage is returned under the same conditions as one delivered to downtown Louisville. The four conditions are stated once and applied everywhere.",
    },
    {
      h2: "From cultivar to batch report",
      p: "The chain from field to bottle is short and documented. The CBG-rich cultivars supply the extract, the batch is assigned its number, and the Certificate of Analysis records what the lab measured for that batch: the CBG potency line, the other cannabinoids, and the screens for heavy metals, mycotoxins, pesticides and residual solvents. The batch number on the label ties the finished bottle to that report. Requests for the report are answered by batch number.",
    },
  ],
  "cbn-oil": [
    {
      h2: "CBN as a CO2-extracted isolate",
      p: "The CBN products in this category are isolates: a single purified cannabinoid, extracted with CO2, with THC removed to non-detect on the batch Certificate of Analysis. No plant profile rides along, unlike the spectrum categories elsewhere on the shelf. Both bottles hold 9,000mg of CBN, and the measured values for the batch are printed on the report keyed to the bottle. The two product cards list both formats with their exact prices.",
    },
    {
      h2: "The two CBN formats",
      p: "Two bottles make up the CBN category. The MCT version holds 30ml at 300mg per ml; the liposomal version holds 60ml at 150mg per ml. The total content is 9,000mg in both cases, so the printed prices — $95.90 and $145.90 — reflect the carrier and the volume rather than a difference in strength. Both figures are printed to the cent on the product cards. The volume is the only other difference between the cards.",
    },
    {
      h2: "Reading the COA for an isolate",
      p: "An isolate report is the shortest to read: the HPLC potency panel shows the CBN content for the batch, and the delta-9 THC line reads non-detect. The remaining panels carry the screens for heavy metals, mycotoxins, pesticides and residual solvents. The report is available on request by quoting the batch number printed on the bottle, and it describes that bottle, not the product line in general. The request can be made before ordering or after delivery.",
    },
    {
      h2: "Isolate versus the spectrum categories",
      p: "The difference between this category and the rest of the shelf is the content of the extract. Full spectrum bottles keep the whole plant profile; broad spectrum removes the THC; the CBN isolates reduce the liquid to one cannabinoid. Each approach is documented the same way, through a batch Certificate of Analysis available on request, so the difference can be read off the potency panels rather than off the packaging.",
    },
    {
      h2: "Prices for the CBN pair",
      p: "The CBN bottles are priced at $95.90 for the MCT format and $145.90 for the liposomal format — the top of the catalog range, which spans $79.95 to $145.90 across the whole shelf. Both bottles contain 9,000mg, so the per-milligram arithmetic is the same division used for every other category: the printed price over nine thousand. The card prices are final at checkout. Both figures come straight from the product cards.",
    },
    {
      h2: "Getting CBN oil delivered to Louisville",
      p: "CBN orders to Louisville follow the standard delivery sequence. The postage is calculated at checkout from the weight, dimensions and address; dispatch usually happens within 2 business days; and the parcel spends 2 to 7 days in tracked transit. The same terms cover New Albany, Clarksville and the other communities on the Delivery Areas page, with a tracking link emailed when the parcel ships. The postage figure for any address appears before payment.",
    },
    {
      h2: "The return window for CBN orders",
      p: "A CBN bottle can be returned within 14 days of the delivery date, provided it is sealed and unused. Store credit is how the refund arrives, with the customer paying return postage. The conditions do not vary by category or by address: a return from St. Matthews is handled exactly like one from Louisville itself, and the Shipping and Returns page states the procedure in full. No fee is deducted beyond the return postage.",
    },
    {
      h2: "What the label on a CBN bottle states",
      p: "The label of a CBN isolate bottle states the content, the volume, the carrier and the batch number. Because the product is an isolate, the cannabinoid named on the label is the one the potency panel reports, with THC shown as non-detect. The batch number connects the bottle to its Certificate of Analysis, available on request before ordering or after the parcel arrives at a Louisville address. The report matches the batch, not just the product name.",
    },
  ],
};
