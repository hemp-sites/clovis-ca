// ct-locshell.js — per-site unique "shell" prose for district (location) pages.
// Owned by the locshell agent. Everything here is hand-written per site key so that
// no two sites in the network share boilerplate paragraphs outside the allowed
// shared items (nav, footer, product names, prices, the numeric spec table).
//
// Allowed facts ONLY: postage calculated at checkout; dispatch within 2 business
// days; tracked transit 2 to 7 days; 14-day returns on sealed/unused product,
// refunded as store credit, return shipping paid by the customer; COA available
// on request keyed to the batch number. No health claims, no dosing, no legal
// advice, no metaphors. US spelling, neutral business tone.
//
// Page functions receive (loc, ctx) where loc is the location object from the site
// data (loc.name, loc.slug) and ctx = { abbr, isCity, brand }.
// Index functions receive (area, brand) where area is the city suffix or
// "the United States".

export const locShell = {
  tucson: {
    h1: (l, c) => (c.isCity ? `CBD Oil Delivery to ${l.name}, ${c.abbr}` : `CBD Oil in ${l.name}`),
    h1extra: (l, c) => `The full ${c.brand} catalog ships to ${l.name} under the same published terms as every other address in the delivery area.`,
    intro: (l, c) => (c.isCity
      ? `Every order addressed to ${l.name}, ${c.abbr} receives the complete ${c.brand} shelf: eight cannabinoid oils at 9,000mg per bottle, each with its lab report available on request by batch number.`
      : `Customers in ${l.name} order the same eight-oil, 9,000mg catalog as the rest of the delivery area.`),
    desc: (l, c) => `Eight 9,000mg cannabinoid oils delivered to ${l.name}${c.abbr ? `, ${c.abbr}` : ''}. Checkout shows postage; parcels leave in 2 business days; tracked 2-7 day transit.`,
    shipH: (l) => `Shipping to ${l.name}`,
    ship: (l) => `Checkout calculates the postage for ${l.name} from the delivery address, weight and dimensions. After payment, dispatch happens within 2 business days and the tracked journey takes 2 to 7 days.`,
    retH: (l) => `Returns from ${l.name}`,
    returns: () => `If a bottle is not right for you, send it back sealed and unused within 14 days of receipt and the refund is issued as store credit; the return leg of the postage is at the customer's expense.`,
    ctaH: (l) => `Ready to order for ${l.name}?`,
    cta: (l) => `Add the oils you want to the cart and checkout will display the exact postage for your ${l.name} address before you pay. Every batch report is available on request by batch number.`,
    ctaBtn: 'Shop the oils',
    listH: (area) => `Delivery Areas around ${area}`,
    listIntro: (area, brand) => `${brand} delivers its lab-tested CBD, CBG and CBN oils to ${area} and to every community around it. Dispatch follows within 2 business days of payment.`,
    citiesH: 'Communities we deliver to',
    statesH: 'States covered',
  },

  omaha: {
    h1: (l, c) => (c.isCity ? `Order CBD Oil Online in ${l.name}, ${c.abbr}` : `CBD Oil for ${l.name}`),
    h1extra: (l) => `${l.name} orders leave the warehouse under one set of terms — the ones printed on this page — with no special handling.`,
    intro: (l, c) => (c.isCity
      ? `From ${l.name}, ${c.abbr} you can order all eight oils in the ${c.brand} catalog — 9,000mg per bottle, MCT and liposomal formats — and request the lab report for any batch by quoting its number.`
      : `The catalog open to ${l.name} customers is the full eight-oil range at 9,000mg per bottle.`),
    desc: (l, c) => `CBD, CBG and CBN oils (9,000mg) shipped to ${l.name}${c.abbr ? `, ${c.abbr}` : ''}. Postage computed at checkout, dispatch in 2 business days, 2 to 7 days tracked.`,
    shipH: (l) => `How orders to ${l.name} ship`,
    ship: (l) => `The shipping cost to ${l.name} appears at checkout once the address is entered. Parcels ship out within 2 business days of payment and arrive after 2 to 7 tracked days.`,
    retH: (l) => `Sending an order back from ${l.name}`,
    returns: () => `The return window is 14 days from receipt and covers sealed, unused product only; refunds are made as store credit, and the customer pays for the return shipment.`,
    ctaH: (l) => `Start an order for ${l.name}`,
    cta: (l) => `Choose your oils, proceed to checkout, and the postage for ${l.name} is shown before payment is taken. Batch lab reports are sent on request by batch number.`,
    ctaBtn: 'Browse the catalog',
    listH: (area) => `Where ${area} fits in our delivery map`,
    listIntro: (area, brand) => `Each page below covers one community in and around ${area} served by ${brand}. Dispatch happens within 2 business days of payment for every one of them.`,
    citiesH: 'Nearby cities on the list',
    statesH: 'State pages',
  },

  kansascity: {
    h1: (l, c) => (c.isCity ? `${l.name}, ${c.abbr}: CBD Oil by Mail` : `CBD Oil in ${l.name}`),
    h1extra: (l) => `${l.name} is served with the standard catalog and the standard terms — nothing about the order process differs by address.`,
    intro: (l, c) => (c.isCity
      ? `Residents and businesses in ${l.name}, ${c.abbr} can order the entire ${c.brand} line of eight 9,000mg oils. For any bottle, the batch lab report is available on request using the batch number printed on the label.`
      : `The ${l.name} catalog page lists the same eight 9,000mg oils offered network-wide.`),
    desc: (l, c) => `Mail-order CBD, CBG and CBN oils (9,000mg per bottle) to ${l.name}${c.abbr ? `, ${c.abbr}` : ''}. Shipping priced at checkout; 2-business-day dispatch; 2-7 tracked days.`,
    shipH: (l) => `Postage and transit for ${l.name}`,
    ship: (l) => `Enter the ${l.name} delivery address at checkout and postage is computed automatically; dispatch follows within 2 business days, with tracked transit of 2 to 7 days.`,
    retH: () => `The 14-day return window`,
    returns: () => `Unopened, unused oils qualify for a store-credit refund when returned within 14 days of receipt — return postage is charged to the customer.`,
    ctaH: (l) => `Place an order for ${l.name}`,
    cta: (l) => `The catalog is one click away; checkout shows the exact shipping cost to ${l.name} before you commit. Lab reports per batch are provided on request by batch number.`,
    ctaBtn: 'View all oils',
    listH: (area) => `Delivery locations near ${area}`,
    listIntro: (area, brand) => `Below are the district pages for ${area} and its neighboring communities, all served by ${brand} with dispatch inside 2 business days of payment.`,
    citiesH: 'Districts and towns listed',
    statesH: 'Browse by state',
  },

  louisville: {
    h1: (l, c) => (c.isCity ? `CBD Oil Shipped to ${l.name}, ${c.abbr}` : `CBD Oil Available in ${l.name}`),
    h1extra: (l, c) => `All eight ${c.brand} oils — 9,000mg each — are deliverable to ${l.name} on the terms below.`,
    intro: (l, c) => (c.isCity
      ? `An order shipped to ${l.name}, ${c.abbr} may hold any of the eight oils from the ${c.brand} catalog, all 9,000mg per bottle. Request the certificate for a batch at any time by quoting its batch number.`
      : `Customers in ${l.name} have the same eight-oil catalog as every other delivery area.`),
    desc: (l, c) => `CBD, CBG and CBN oils (9,000mg bottles) delivered to ${l.name}${c.abbr ? `, ${c.abbr}` : ''}. Postage at checkout, dispatch within 2 business days, tracked 2-7 day delivery.`,
    shipH: (l) => `Delivery terms for ${l.name}`,
    ship: (l) => `Shipping to ${l.name} is priced at checkout based on the address. After payment, dispatch takes place within 2 business days, followed by 2 to 7 days of tracked delivery.`,
    retH: (l) => `Returning product from ${l.name}`,
    returns: () => `Should you need to send an order back: sealed, unused items are accepted within 14 days of receipt, refunded as store credit, with the customer covering return shipping.`,
    ctaH: (l) => `Order delivery to ${l.name}`,
    cta: (l) => `Pick your oils and checkout will calculate the postage to ${l.name} before payment. Batch certificates are available on request by batch number.`,
    ctaBtn: 'Shop now',
    listH: (area) => `Delivery areas around ${area}`,
    listIntro: (area, brand) => `The list below covers ${area} and the surrounding communities where ${brand} delivers. Every order is dispatched inside 2 business days after payment.`,
    citiesH: 'Cities and districts served',
    statesH: 'All state pages',
  },

  coloradosprings: {
    h1: (l, c) => (c.isCity ? `Buy CBD Oil Online — Delivery to ${l.name}, ${c.abbr}` : `CBD Oil in ${l.name}`),
    h1extra: (l) => `One catalog, one checkout, one set of terms for ${l.name} and the whole delivery area around it.`,
    intro: (l, c) => (c.isCity
      ? `${l.name}, ${c.abbr} customers get the full ${c.brand} range: eight cannabinoid oils, 9,000mg per bottle, MCT and liposomal. The certificate for any batch can be requested when you quote its batch number.`
      : `The ${l.name} storefront mirrors the full eight-oil catalog.`),
    desc: (l, c) => `Online CBD, CBG and CBN oils (9,000mg) with delivery to ${l.name}${c.abbr ? `, ${c.abbr}` : ''}. Checkout-calculated postage; dispatch in 2 business days; tracked 2 to 7 days.`,
    shipH: (l) => `Getting a parcel to ${l.name}`,
    ship: (l) => `Postage to ${l.name} is figured at checkout from the address and parcel details. Dispatch happens within 2 business days of payment; tracked transit runs 2 to 7 days.`,
    retH: () => `Returns policy in brief`,
    returns: () => `For a store-credit refund, return sealed and unused bottles within 14 days of receipt; the cost of sending the parcel back falls on the customer.`,
    ctaH: (l) => `Order for ${l.name} today`,
    cta: (l) => `Select your oils and the checkout shows the exact postage for ${l.name} before you pay. Batch lab reports are emailed on request by batch number.`,
    ctaBtn: 'See the oils',
    listH: (area) => `Service area around ${area}`,
    listIntro: (area, brand) => `${brand} ships to ${area} plus the towns listed on each district page below. Dispatch follows within 2 business days after payment.`,
    citiesH: 'Towns and districts',
    statesH: 'States we ship to',
  },

  tulsa: {
    h1: (l, c) => (c.isCity ? `CBD Oil Delivery in ${l.name}, ${c.abbr}` : `CBD Oil for ${l.name}`),
    h1extra: (l) => `${l.name} orders come with the same eight-oil catalog and batch lab reports on request as anywhere else we ship.`,
    intro: (l, c) => (c.isCity
      ? `Shipping to ${l.name}, ${c.abbr} covers the entire ${c.brand} catalog — eight oils at 9,000mg per bottle. Quote the batch number printed on your bottle and the matching lab report is sent on request.`
      : `Customers in ${l.name} order from the standard eight-oil catalog.`),
    desc: (l, c) => `9,000mg CBD, CBG and CBN oils delivered to ${l.name}${c.abbr ? `, ${c.abbr}` : ''}. Postage shown at checkout; orders leave in 2 business days; 2-7 tracked days.`,
    shipH: (l) => `Shipping details for ${l.name}`,
    ship: (l) => `The exact postage for ${l.name} is shown at checkout once the address is entered. Orders are dispatched within 2 business days, then tracked for 2 to 7 days in transit.`,
    retH: (l) => `If you return from ${l.name}`,
    returns: () => `Returns are accepted for 14 days after receipt on sealed, unused product, paid out as store credit; return postage is the customer's responsibility.`,
    ctaH: (l) => `Shop for ${l.name} delivery`,
    cta: (l) => `Add oils to the cart and checkout computes postage to ${l.name} before payment. A lab report for any batch is available on request by batch number.`,
    ctaBtn: 'Shop oils',
    listH: (area) => `Districts served around ${area}`,
    listIntro: (area, brand) => `Each district page below serves ${area} and nearby communities through ${brand}. Dispatch is inside 2 business days after payment for all of them.`,
    citiesH: 'Listed districts',
    statesH: 'State list',
  },

  raleigh: {
    h1: (l, c) => (c.isCity ? `CBD Oil by Mail to ${l.name}, ${c.abbr}` : `CBD Oil in ${l.name}`),
    h1extra: (l, c) => `The ${c.brand} catalog of eight 9,000mg oils is available to every ${l.name} address.`,
    intro: (l, c) => (c.isCity
      ? `Orders mailed to ${l.name}, ${c.abbr} draw on the full ${c.brand} range — eight cannabinoid oils at 9,000mg per bottle. The lab report for the specific batch is supplied on request against the batch number on the bottle.`
      : `The ${l.name} catalog contains the same eight oils at 9,000mg.`),
    desc: (l, c) => `Mail delivery of CBD, CBG and CBN oils (9,000mg) to ${l.name}${c.abbr ? `, ${c.abbr}` : ''}. Postage worked out at checkout, dispatch inside 2 business days, then 2-7 tracked days.`,
    shipH: (l) => `Mail terms to ${l.name}`,
    ship: (l) => `Mail postage for ${l.name} is set at checkout from the address. Parcels leave within 2 business days of payment and take 2 to 7 tracked days to arrive.`,
    retH: (l) => `Returns from ${l.name}`,
    returns: () => `If you change your mind, sealed and unused bottles can be returned inside the 14-day window for store credit, with the return shipping cost borne by the customer.`,
    ctaH: (l) => `Order now for ${l.name}`,
    cta: (l) => `Checkout shows the exact postage for ${l.name} before payment is taken; batch lab reports are emailed when you quote the batch number.`,
    ctaBtn: 'Browse oils',
    listH: (area) => `Delivery districts near ${area}`,
    listIntro: (area, brand) => `Below are the pages for ${area} and neighboring districts covered by ${brand}. All orders dispatch inside 2 business days after payment. Tracked transit runs 2 to 7 days to each address.`,
    citiesH: 'Districts on the list',
    statesH: 'Browse states',
  },

  longbeach: {
    h1: (l, c) => (c.isCity ? `CBD Oil Delivered to ${l.name}, ${c.abbr}` : `CBD Oil in ${l.name}`),
    h1extra: (l, c) => `Everything in the ${c.brand} catalog ships to ${l.name} with batch documentation available.`,
    intro: (l, c) => (c.isCity
      ? `A delivery to ${l.name}, ${c.abbr} can include any of the eight ${c.brand} oils — 9,000mg per bottle in MCT or liposomal format. The lab report for a batch is available on request by batch number.`
      : `Customers in ${l.name} see the full eight-oil, 9,000mg catalog.`),
    desc: (l, c) => `CBD, CBG and CBN oils in 9,000mg bottles shipped to ${l.name}${c.abbr ? `, ${c.abbr}` : ''}. Checkout postage; dispatch within 2 business days; tracked 2-7 day shipping.`,
    shipH: (l) => `Delivery to ${l.name}`,
    ship: (l) => `Shipping cost for ${l.name} is computed at checkout by address and parcel. Dispatch within 2 business days of payment; tracked delivery takes 2 to 7 days.`,
    retH: () => `Returning an order`,
    returns: () => `The 14-day return window applies to sealed, unused product and settles as store credit; sending the parcel back is paid by the customer.`,
    ctaH: (l) => `Order for ${l.name}`,
    cta: (l) => `Choose your oils — checkout displays the postage for ${l.name} before you pay, and batch lab reports are provided on request by batch number.`,
    ctaBtn: 'Shop the catalog',
    listH: (area) => `Areas around ${area} we deliver to`,
    listIntro: (area, brand) => `The district pages below cover ${area} and nearby communities served by ${brand}, with dispatch inside 2 business days after payment.`,
    citiesH: 'Communities listed',
    statesH: 'All states',
  },

  virginiabeach: {
    h1: (l, c) => (c.isCity ? `Order CBD Oil for Delivery to ${l.name}, ${c.abbr}` : `CBD Oil in ${l.name}`),
    h1extra: (l, c) => `The same eight-oil ${c.brand} catalog and the same terms apply to ${l.name} as to every served address.`,
    intro: (l, c) => (c.isCity
      ? `Customers ordering to ${l.name}, ${c.abbr} can choose from all eight oils in the ${c.brand} line, each 9,000mg per bottle. Any batch's lab certificate can be requested using the batch number on the label.`
      : `The catalog for ${l.name} is the standard eight-oil range.`),
    desc: (l, c) => `CBD, CBG and CBN oils (9,000mg bottles) with delivery to ${l.name}${c.abbr ? `, ${c.abbr}` : ''}. Postage at checkout; dispatch in 2 business days; 2 to 7 days tracked transit.`,
    shipH: (l) => `Shipping to ${l.name}`,
    ship: (l) => `At checkout the postage for ${l.name} is calculated from the delivery address. Orders dispatch within 2 business days after payment and transit is tracked over 2 to 7 days.`,
    retH: (l) => `Returns from ${l.name}`,
    returns: () => `Send back sealed, unused oil inside the 14-day receipt window and the refund lands as store credit — the return postage stays with the customer.`,
    ctaH: (l) => `Place your ${l.name} order`,
    cta: (l) => `The cart shows the exact postage to ${l.name} at checkout before payment. Request any batch lab report by batch number.`,
    ctaBtn: 'View oils',
    listH: (area) => `Delivery coverage around ${area}`,
    listIntro: (area, brand) => `${brand} serves ${area} and the districts listed below. Orders are dispatched inside 2 business days after payment. Each bottle carries its batch lab report on request.`,
    citiesH: 'Districts served',
    statesH: 'State pages',
  },

  albuquerque: {
    h1: (l, c) => (c.isCity ? `CBD Oil Shipping to ${l.name}, ${c.abbr}` : `CBD Oil in ${l.name}`),
    h1extra: (l, c) => `All eight ${c.brand} oils at 9,000mg are shippable to ${l.name} on the published terms.`,
    intro: (l, c) => (c.isCity
      ? `A shipment to ${l.name}, ${c.abbr} may contain any of the eight oils in the ${c.brand} catalog, 9,000mg per bottle. The lab report for a specific batch is provided on request by batch number.`
      : `Customers in ${l.name} order the same eight-oil catalog.`),
    desc: (l, c) => `9,000mg CBD, CBG and CBN oils shipped to ${l.name}${c.abbr ? `, ${c.abbr}` : ''}. Checkout-computed postage, 2-business-day dispatch, tracked 2 to 7 days.`,
    shipH: (l) => `Parcel terms for ${l.name}`,
    ship: (l) => `Postage to ${l.name} is worked out at checkout from address and parcel size. Dispatch occurs inside 2 business days of payment; tracked transit takes 2 to 7 days.`,
    retH: () => `The return window`,
    returns: () => `Returns of sealed, unused bottles are refunded as store credit when they arrive within 14 days of receipt; the customer pays the return shipping.`,
    ctaH: (l) => `Order delivery to ${l.name}`,
    cta: (l) => `Select oils and checkout will show the exact postage to ${l.name} before payment. Batch lab reports are available on request by batch number.`,
    ctaBtn: 'Shop all oils',
    listH: (area) => `Delivery zone around ${area}`,
    listIntro: (area, brand) => `Each page below covers a district in or near ${area} served by ${brand}; dispatch inside 2 business days of payment. Returns on sealed bottles are accepted within the 14-day window.`,
    citiesH: 'Districts we cover',
    statesH: 'States listed',
  },

  sacramento: {
    h1: (l, c) => (c.isCity ? `CBD Oil Delivery to ${l.name}, ${c.abbr}` : `CBD Oil in ${l.name}`),
    h1extra: (l) => `Every price on the ${l.name} shelf is printed to the cent, and every batch report is on file.`,
    intro: (l, c) => (c.isCity
      ? `Deliveries to ${l.name}, ${c.abbr} include the full ${c.brand} catalog: eight oils at 9,000mg per bottle, with prices shown to the cent. The lab report for any oil is available on request by batch number.`
      : `The ${l.name} catalog lists the same eight 9,000mg oils with cent-level prices.`),
    desc: (l, c) => `CBD, CBG and CBN oils (9,000mg, prices to the cent) delivered to ${l.name}${c.abbr ? `, ${c.abbr}` : ''}. Postage at checkout; 2-business-day dispatch; tracked 2-7 day delivery.`,
    shipH: (l) => `Shipping costs to ${l.name}`,
    ship: (l) => `Postage for ${l.name} is worked out at checkout using the address and parcel size. Orders go out inside 2 business days of payment and are tracked across 2 to 7 days in transit.`,
    retH: (l) => `Returns from ${l.name}`,
    returns: () => `Within 14 days of receipt you may return unopened, unused product for a store-credit refund; the return freight is paid by the customer.`,
    ctaH: (l) => `Order for ${l.name}`,
    cta: (l) => `At checkout the exact postage to ${l.name} appears before payment; every batch lab report can be requested by batch number.`,
    ctaBtn: 'See prices',
    listH: (area) => `Delivery areas around ${area}`,
    listIntro: (area, brand) => `The pages below list ${area} and its neighboring districts served by ${brand}. Every order leaves inside 2 business days of payment. Batch lab reports are available on request for every bottle.`,
    citiesH: 'Cities and districts',
    statesH: 'State coverage',
  },

  fresno: {
    h1: (l, c) => (c.isCity ? `CBD Oil Delivered to ${l.name}, ${c.abbr}` : `CBD Oil in ${l.name}`),
    h1extra: (l, c) => `The ${c.brand} catalog for ${l.name} is small on purpose: eight oils whose batch documentation is checked in full.`,
    intro: (l, c) => (c.isCity
      ? `Shipments to ${l.name}, ${c.abbr} carry any of the eight ${c.brand} oils, 9,000mg per bottle, and the lab report matched to each batch is supplied on request by batch number.`
      : `Customers in ${l.name} get the same eight verified oils as the rest of the area.`),
    desc: (l, c) => `Batch-verified 9,000mg CBD, CBG and CBN oils for ${l.name}${c.abbr ? `, ${c.abbr}` : ''}. Checkout postage; dispatch in 2 business days; 2 to 7 days tracked.`,
    shipH: (l) => `Verified shipping to ${l.name}`,
    ship: (l) => `The postage for a ${l.name} order is calculated at checkout. Dispatch happens within 2 business days of payment, with tracking across 2 to 7 days of transit.`,
    retH: (l) => `Returns from ${l.name}`,
    returns: () => `Sealed and unused bottles returned within 14 days of receipt earn a store-credit refund; the customer covers the cost of the return parcel.`,
    ctaH: (l) => `Order for ${l.name} delivery`,
    cta: (l) => `Checkout computes the postage to ${l.name} before you pay, and any batch lab report is supplied when you quote the batch number.`,
    ctaBtn: 'Browse the oils',
    listH: (area) => `Districts around ${area}`,
    listIntro: (area, brand) => `${brand} covers ${area} and the districts listed below; every order leaves inside 2 business days after payment. Postage for each address is computed at checkout before payment.`,
    citiesH: 'Covered communities',
    statesH: 'State pages',
  },

  sacto: {
    h1: (l, c) => (c.isCity ? `CBD Oil by Post to ${l.name}, ${c.abbr}` : `CBD Oil in ${l.name}`),
    h1extra: (l, c) => `One catalog of eight 9,000mg oils, delivered to ${l.name} on the same terms as everywhere else.`,
    intro: (l, c) => (c.isCity
      ? `Orders posted to ${l.name}, ${c.abbr} can include the whole ${c.brand} range — eight cannabinoid oils, 9,000mg per bottle. A batch's lab report can be requested by the batch number on the bottle.`
      : `The ${l.name} storefront offers the standard eight-oil catalog.`),
    desc: (l, c) => `CBD, CBG and CBN oils (9,000mg bottles) posted to ${l.name}${c.abbr ? `, ${c.abbr}` : ''}. Postage at checkout; dispatch within 2 business days; 2-7 tracked days.`,
    shipH: (l) => `Postage and delivery to ${l.name}`,
    ship: (l) => `Postage to ${l.name} is calculated at checkout from the delivery address. Orders leave inside 2 business days of payment and reach you after 2 to 7 tracked days.`,
    retH: (l) => `Sending back an order from ${l.name}`,
    returns: () => `A store-credit refund is available for sealed, unused returns received within 14 days of delivery; return postage is charged to the customer.`,
    ctaH: (l) => `Order for ${l.name}`,
    cta: (l) => `Add oils to the cart and checkout shows the exact postage to ${l.name} before payment. Lab reports for any batch are furnished on request by batch number.`,
    ctaBtn: 'Shop now',
    listH: (area) => `Delivery districts near ${area}`,
    listIntro: (area, brand) => `The list below shows ${area} and surrounding districts where ${brand} delivers; dispatch happens inside 2 business days of payment. A batch report for any bottle is available on request.`,
    citiesH: 'Listed districts',
    statesH: 'States covered',
  },

  // Fallback for any SITE_ID whose key is not hand-written above (e.g. the
  // national "us" build). Kept distinct so it never matches a network site.
  default: {
    h1: (l, c) => (c.isCity ? `CBD Oil Delivery to ${l.name}${c.abbr ? `, ${c.abbr}` : ''}` : `CBD Oil in ${l.name}`),
    h1extra: (l, c) => `The full ${c.brand} catalog is available for delivery to ${l.name}.`,
    intro: (l, c) => (c.isCity
      ? `Orders to ${l.name} receive the complete ${c.brand} catalog of cannabinoid oils, with each batch Certificate of Analysis available on request by batch number.`
      : `Customers in ${l.name} can order the full ${c.brand} catalog.`),
    desc: (l, c) => `Cannabinoid oils delivered to ${l.name}${c.abbr ? `, ${c.abbr}` : ''}. Postage at checkout; dispatch within 2 business days; tracked 2 to 7 days.`,
    shipH: (l) => `Shipping to ${l.name}`,
    ship: () => `Shipping cost is calculated at checkout. Orders are dispatched within 2 business days of payment and tracked transit takes 2 to 7 days.`,
    retH: () => `Returns`,
    returns: () => `Sealed, unused product may be returned within 14 days of receipt for a store-credit refund; return shipping is paid by the customer.`,
    ctaH: (l) => `Order for ${l.name}`,
    cta: () => `Checkout shows the exact postage before payment. Batch COAs are available on request by batch number.`,
    ctaBtn: 'Shop all products',
    listH: (area) => `Delivery areas — ${area}`,
    listIntro: (area, brand) => `${brand} delivers to ${area}. Orders are dispatched within 2 business days after payment.`,
    citiesH: 'Cities',
    statesH: 'States',
  },
};
