// Per-district long-form sections (audit9: ~640 words own text per district page).
// Export shape: dist = { "<location-slug>": [ { h2, p } x 8 ] } - each p 75-85 words.
// Rules: verified local facts only (county, ZIP, roads), place name max 2 times per paragraph,
// unique H2 per district, US spelling, NO health/dosing/legal/drug-test claims, no metaphors.
// Use double quotes for strings containing apostrophes.

export const dist = {
  "cary-nc": [
    {
      h2: "Cary in western Wake County",
      p: "Cary is a town in Wake County, North Carolina, with a small share of its land reaching into Chatham and Durham counties. Addresses around the town center use ZIP code 27511, and neighborhoods farther northwest use 27513. US Highway 1 runs through the area, and the NC-540 Triangle Expressway, a toll road, serves drivers with interchanges around town. Cary sits adjacent to Raleigh, about 13 miles west-southwest of downtown, inside the same delivery area as the capital itself.",
    },
    {
      h2: "Routes between Cary and the capital",
      p: "Drivers and delivery trucks move between the two towns along US 1, the highway that carries traffic through the area toward the capital. The Triangle Expressway offers a toll alternative on the western side of the region, with interchanges that connect to the US 1 corridor. Because the towns sit directly beside each other, the trip stays short, and a parcel covers the same ground by mail. Tracked transit for a shipped order runs 2 to 7 days.",
    },
    {
      h2: "How an order reaches a Cary address",
      p: "Every order travels by mail to the street address entered at checkout. Postage is worked out at checkout from the weight of the parcel, its dimensions and the destination address, and the figure appears before payment. The parcel usually goes out within 2 business days of the order being placed. The carrier then handles a tracked transit leg of 2 to 7 days, and a tracking number follows the parcel from the warehouse to a Cary doorstep.",
    },
    {
      h2: "Eight oils on the order form",
      p: "The catalog holds eight oils, and each bottle carries 9,000mg of cannabinoids. Four categories sort the range: full spectrum CBD, broad spectrum CBD, CBG and CBN. A shopper in Cary can put one bottle or several in the cart at a time, mixing categories freely. Prices across the shelf run from $79.95 for the lowest card to $145.90 at the top, printed to the cent on every product card, and the printed figures are the figures charged at checkout.",
    },
    {
      h2: "MCT in thirty milliliters or liposomal in sixty",
      p: "Both formats carry one total. The MCT format concentrates its content into a 30ml bottle at 300mg per ml. The liposomal format spreads the same total across a 60ml bottle at 150mg per ml. Doubling the volume halves the strength per milliliter and leaves the total unchanged, so the choice comes down to carrier and bottle size rather than cannabinoid content. Each category in the catalog contains one bottle of each format. The price on each card states which format it covers.",
    },
    {
      h2: "When the courier hands the parcel over",
      p: "Ordinary indoor conditions cover everything a fresh bottle needs. Keep the seal unbroken until first use, keep the storage spot at room temperature, and keep it away from direct sunlight. A cupboard shelf or a drawer meets those three requirements without any special equipment. The seal does double duty, because the return terms ask for an unused bottle, so a sealed one keeps its options open. The label should stay readable for later reference. Both carrier formats store the same way.",
    },
    {
      h2: "The batch number printed on the bottle",
      p: "Printed near the label edge, the batch number identifies the production run behind the liquid in a bottle. Send that number by email and the matching Certificate of Analysis is sent on request, before ordering or after delivery. The report opens with an HPLC potency panel and continues through screens for heavy metals, mycotoxins, pesticides and residual solvents. Two bottles of the same oil, filled from different batches, reference two different reports, each tied to its own run.",
    },
    {
      h2: "Fourteen days, four conditions",
      p: "Returns open with a request filed within 14 days of the delivery date. The bottle goes back with its seal intact and its contents untouched. Instead of a refund to the original payment card, the amount is issued as store credit. Return postage is the customer's responsibility. Those conditions govern all eight oils and every address in the delivery area, so a Cary return matches the process anywhere else, and the credit applies to the next order.",
    },
  ],
  "durham-nc": [
    {
      h2: "A city that gives its county a name",
      p: "Durham is a city in Durham County, North Carolina, and it gives the county its name. Downtown addresses use ZIP code 27701, and the wider city fills a list of ZIPs running from 27703 through 27713. Interstate 85 crosses the county heading north and passes over Falls Lake, while US 15-501 links the city with Chapel Hill. The Eno River rounds out the local geography. Raleigh lies roughly 29 road miles away, and Research Triangle Park also sits inside the county.",
    },
    {
      h2: "Twenty-nine miles by road from Raleigh",
      p: "A distance of roughly 29 road miles separates Durham from Raleigh, close enough that the two anchor opposite ends of the Triangle. US 15-501 carries traffic out of the city toward Chapel Hill, and Interstate 85 heads north from the county toward Virginia. Parcels ordered online cover the same regional distance by mail. Dispatch usually follows within 2 business days, and the tracked transit leg then runs 2 to 7 days. A tracking number follows each shipment.",
    },
    {
      h2: "Postage worked out before payment",
      p: "Checkout works out the postage for a Durham order before payment, using the weight of the parcel, its dimensions and the delivery address. The total appears on screen, and no separate quote is needed. After payment, orders are usually dispatched within 2 business days. The parcel then spends 2 to 7 days in tracked transit, and the tracking link reports its position during the whole trip until the carrier delivers it to the street address entered at checkout.",
    },
    {
      h2: "Choosing among four categories",
      p: "Buyers here can order from eight oils, each holding 9,000mg per bottle. The range splits into full spectrum CBD, broad spectrum CBD, CBG and CBN, which gives each order a clear set of labels to read. Prices start at $79.95 and reach $145.90 at the top of the catalog, stated to the cent on the product cards. A Durham order can include one bottle or several, with the postage computed on the whole parcel as a single shipment.",
    },
    {
      h2: "Concentration versus bottle size",
      p: "The two carriers present one trade-off: concentration against volume. The MCT format puts 300mg into every milliliter of a 30ml bottle, which reaches the 9,000mg total in the smaller container. The liposomal format measures 150mg per ml across a 60ml bottle and reaches the same total. Durham shoppers comparing the two cards are weighing bottle size and carrier, since the cannabinoid content per bottle is fixed and identical between formats. Both formats appear in every category on the list.",
    },
    {
      h2: "Sealed, upright and out of the light",
      p: "Once the parcel arrives, the bottle keeps best under a few simple conditions. Keep it sealed until first use, hold it upright with the cap tightened, and store it at room temperature away from direct sunlight. A cupboard in a Durham kitchen or hallway meets all three requirements without any special equipment. Keeping the seal intact also preserves the return option, since a bottle that has been opened does not qualify. The label stays readable so the batch number stays quotable.",
    },
    {
      h2: "One number, one report",
      p: "The batch number printed on a bottle refers to a single production run, and the Certificate of Analysis for that run is the report support sends on request. An email with the product name and the batch number is all it takes. The report lists measured cannabinoids on an HPLC potency panel, followed by screens for heavy metals, mycotoxins, pesticides and residual solvents. The same number on the label and the report is the match that ties them together.",
    },
    {
      h2: "Store credit instead of a refund",
      p: "Returns run on store credit. A request made within 14 days of delivery qualifies, provided the bottle is sealed and unused, and the refund lands as credit against a future order rather than back to the payment card. The postage for the return leg falls to the buyer. The terms hold for every one of the eight oils and for delivery addresses across the region, so a Durham return follows the same steps as any other. That credit then works toward anything in the catalog.",
    },
  ],
  "apex-nc": [
    {
      h2: "Apex at the crossroads of US 1 and US 64",
      p: "Apex is a town in Wake County, North Carolina, standing about 12 to 15 miles southwest of Raleigh. It sits near the crossing of US 1 and US 64, with NC 55 also close by, and ZIP code 27502 covers its addresses. The NC-540 Triangle Expressway, a toll road, connects the town with Raleigh and with the Research Triangle Park. Cary borders the town on the north and northeast, and Holly Springs lies to the south.",
    },
    {
      h2: "Twelve to fifteen miles southwest",
      p: "The short southwest run from the capital to the town follows US 1 or US 64, and the Triangle Expressway gives drivers a faster toll option into Raleigh and the Research Triangle Park. Twelve to fifteen miles is the distance quoted for the trip. Parcels make the same journey through the regional mail network, usually leaving the warehouse within 2 business days and then spending 2 to 7 days in tracked transit. A tracking number is issued when each parcel ships.",
    },
    {
      h2: "Checkout, dispatch and tracking for Apex",
      p: "An order placed from Apex gets its postage calculated at checkout from the parcel weight, the dimensions and the street address, with the amount shown before payment. Once the order is in, dispatch usually happens within 2 business days. The carrier then carries the parcel for 2 to 7 days in tracked transit, and a tracking number is issued when the shipment leaves. The street address on the order is where the courier delivers. The steps are identical for every product in the catalog.",
    },
    {
      h2: "What fills the catalog",
      p: "Eight bottles make up the catalog, and every one of them lists 9,000mg of cannabinoids. The lineup runs across four categories: full spectrum CBD, broad spectrum CBD, CBG and CBN. Prices sit between $79.95 and $145.90, printed to the cent. An Apex shopper can order any single bottle or a combination in one checkout, and the postage applies to the parcel as a whole rather than per bottle. Each card also states its carrier format and bottle size.",
    },
    {
      h2: "The carrier question answered",
      p: "Two carriers define the format choices, and both reach the same 9,000mg total. MCT carries 300mg per ml in a 30ml bottle, and liposomal carries 150mg per ml in a 60ml bottle. The smaller container holds the stronger liquid per milliliter, and the larger container spreads the same content across twice the volume. Every category offers both, so the carrier choice stays open no matter which cannabinoid an order centers on. The product cards print both formats with their prices.",
    },
    {
      h2: "Shelf spots that suit the oils",
      p: "After the courier delivers, storage comes down to three habits: keep the bottle sealed until first use, keep it at room temperature, and keep it away from direct sunlight. A kitchen cupboard, a linen closet or a dresser drawer in an Apex home satisfies all three. The sealed cap also protects the return option, because a return requires a bottle that is unused, and an opened bottle loses that standing. The label stays legible for its batch number.",
    },
    {
      h2: "Lab paperwork for an Apex batch",
      p: "Each bottle carries a batch number near the label edge, and quoting that number by email pulls up the Certificate of Analysis for the exact production run. The report opens with an HPLC potency panel listing measured cannabinoids, then covers screens for heavy metals, mycotoxins, pesticides and residual solvents. The service works before an order or long after delivery. Number on the bottle, number on the report: one match. Each batch has its own document on file.",
    },
    {
      h2: "If the bottle needs to go back",
      p: "A bottle that is not the right fit can go back within 14 days of the delivery date. It must still be sealed and unused. The refund arrives as store credit, and the customer pays the return postage. Those terms apply to all eight oils equally, whether an order shipped to Apex or to any other town in the delivery area, and the credit applies to the next purchase. The request itself starts with an email to support.",
    },
  ],
  "wake-forest-nc": [
    {
      h2: "Wake Forest along Capital Boulevard",
      p: "Wake Forest is a town in Wake County, North Carolina, northeast of Raleigh along US 1, the highway also known locally as Capital Boulevard. ZIP code 27587 covers its addresses, with the main post office for the code inside the town. The US 1 corridor ties the community to the capital and carries the commuter traffic between them. Orders placed online reach local addresses by mail through the regional carrier network. The town sits inside the same delivery area as the capital.",
    },
    {
      h2: "Northeast of Raleigh on US 1",
      p: "The drive southwest into the capital follows US 1, the direct route that links the town with Raleigh, and the same road carries the mail trucks and delivery vans. Wake Forest sits northeast of the city, so a parcel bound for a Wake Forest address moves outbound from the warehouse along that corridor. Dispatch usually happens within 2 business days, and tracked transit takes 2 to 7 days to the doorstep. The tracking number issued at shipment reports the trip.",
    },
    {
      h2: "From checkout to a Wake Forest doorstep",
      p: "Delivery works by mail to residential and business street addresses. The postage for a 27587 order is calculated at checkout from the weight, the dimensions and the address, so the figure is known before payment. After payment, the order is usually dispatched within 2 business days, and a tracking number is provided when the parcel ships. The tracked transit leg runs 2 to 7 days, ending at the address on the order. The whole sequence runs on the standard shipping terms.",
    },
    {
      h2: "CBD, CBG and CBN side by side",
      p: "The order form lists eight oils: two full spectrum CBD, two broad spectrum CBD, two CBG and two CBN. Every bottle carries 9,000mg, and every price is printed to the cent, running from $79.95 to $145.90 across the range. A Wake Forest buyer can compare the four categories on their cards, add one bottle or several to a cart, and complete a single checkout for the whole order. The postage is figured once for the parcel.",
    },
    {
      h2: "Three hundred per milliliter or one hundred fifty",
      p: "The strength per milliliter is the number that separates the two formats. The MCT bottle packs 300mg into each of its 30 milliliters, while the liposomal bottle carries 150mg in each of its 60. Multiply either way and the total comes to 9,000mg, so the difference shows up in bottle size and carrier, not content. Both formats appear in all four categories in the catalog. Each category lists one bottle of each format, with prices printed to the cent.",
    },
    {
      h2: "Indoor storage after arrival",
      p: "A delivered bottle needs nothing more than an ordinary indoor spot. Keep the seal unbroken until first use, store at room temperature, and keep the bottle out of direct sunlight, whether it is the 30ml MCT format or the 60ml liposomal format. A cupboard or drawer works. Keeping the label readable also matters, because the batch number printed there is the reference for any later lab report request. The cap goes back on tightly after any use.",
    },
    {
      h2: "Asking for the certificate by email",
      p: "Support sends the Certificate of Analysis on request, and the batch number printed on the bottle is the reference to quote. One email with the product name and the batch number is enough, before ordering or months after delivery. The report carries the HPLC potency panel with measured cannabinoids, plus the screens for heavy metals, mycotoxins, pesticides and residual solvents. Each batch has its own document. The number on the label and the number on the report always match.",
    },
    {
      h2: "The return window, counted from delivery",
      p: "Fourteen days from the delivery date is the window for requesting a return, and the clock starts at delivery rather than at the order date. The bottle goes back sealed and unused, the refund comes through as store credit, and the return postage is covered by the customer. The policy covers every product and every address in the delivery area, including orders that shipped to Wake Forest. The credit then applies to a later purchase from the catalog. Requests run by email.",
    },
  ],
  "garner-nc": [
    {
      h2: "Garner south of the capital",
      p: "Garner is a town in Wake County, North Carolina, with some addresses near the Johnston County line. ZIP code 27529 covers the town, and Interstate 40 passes along its north and east sides, with US 70 also serving the area. The town lies south of Raleigh, close enough that the interstate wraps around the two communities. Parcels ordered online reach local street addresses by mail. The town shares its county with the capital and most of the delivery list.",
    },
    {
      h2: "Interstate 40 past the north and east sides",
      p: "I-40 skirts the north and east sides of town and connects the area to the wider Triangle road network, while US 70 carries local traffic toward the capital. The short distance south of Raleigh keeps couriers in the region for the final leg of a delivery. Orders are usually dispatched within 2 business days, and the tracked transit window of 2 to 7 days covers the whole trip. A tracking number follows the parcel from the warehouse onward.",
    },
    {
      h2: "A parcel bound for Garner",
      p: "A Garner order is priced for postage at checkout using three inputs: the weight of the parcel, its dimensions and the delivery address. The total appears before payment, so nothing is added later. Once paid, the order usually leaves the warehouse within 2 business days, and the carrier handles the tracked transit leg of 2 to 7 days. The tracking number issued at shipment follows the parcel to the door. Delivery lands at the street address on the order.",
    },
    {
      h2: "Building a cart of oils",
      p: "The order form holds eight oils in four categories: full spectrum CBD, broad spectrum CBD, CBG and CBN, with every bottle listing 9,000mg. Prices run from $79.95 to $145.90 and are printed to the cent on the product cards. A cart can hold a single bottle or a mix of categories, and the checkout applies one postage calculation to the entire parcel rather than to each item. Every card states its carrier format and bottle size too.",
    },
    {
      h2: "Equal totals in two volumes",
      p: "The two carriers reach the same 9,000mg by different paths. The MCT carrier fills a 30ml bottle at 300mg per ml, and the liposomal carrier fills a 60ml bottle at 150mg per ml. Twice the volume at half the strength lands on the same total, which makes the carrier and bottle size the real difference between cards. Garner buyers can read both figures on any product card. Both formats are listed once in each of the four categories.",
    },
    {
      h2: "Room temperature, out of sunlight",
      p: "Between delivery and first use, a bottle keeps well at room temperature with the seal intact and the storage spot away from direct sunlight. A cupboard shelf, a pantry or a drawer meets the conditions. The cap stays tightened, the label stays readable, and the batch number printed on it stays available for a Certificate of Analysis request at any point after delivery. No special storage equipment is part of the arrangement. Both carrier formats store under the same conditions.",
    },
    {
      h2: "Traceability through a batch number",
      p: "The batch number printed on each bottle is the traceability link to one production run. Quote the number in an email and the matching Certificate of Analysis arrives on request. The document opens with the HPLC potency panel, listing measured cannabinoids for the batch, and continues through screens for heavy metals, mycotoxins, pesticides and residual solvents. Two bottles from two different batches reference two different reports. Requests are welcome before an order and after delivery alike.",
    },
    {
      h2: "Sending a sealed bottle back",
      p: "A return request made within 14 days of delivery qualifies for store credit, as long as the bottle comes back sealed and unused. The customer pays the postage for the return trip, and the credit applies to a future order from the catalog. The same four conditions govern all eight oils and every delivery address, so a Garner return matches the procedure anywhere else. Requests start by email, and the credit is issued once the bottle arrives.",
    },
  ],
  "holly-springs-nc": [
    {
      h2: "Holly Springs on NC 55",
      p: "Holly Springs is a town in Wake County, North Carolina, southwest of Raleigh, and NC Highway 55 is the main route through the area. ZIP code 27540 covers its addresses. The town sits inside the same regional delivery area as the capital, and the NC 55 corridor connects it with neighboring communities on the way toward the Research Triangle region. Online orders reach local street addresses by mail. The town shares its county with the capital.",
    },
    {
      h2: "Southwest of the capital on NC 55",
      p: "Travelers heading northeast from town reach the capital area along NC 55, the road that runs through Holly Springs and continues toward the Triangle. The drive southwest of Raleigh is short by regional standards. A parcel ordered online travels by mail through the same corridor of towns. The order normally ships within 2 business days, and the tracked transit leg then runs 2 to 7 days. The tracking number issued at shipment reports each step.",
    },
    {
      h2: "Delivery details for Holly Springs",
      p: "Shipping to a 27540 address follows the standard sequence. Checkout calculates the postage from the parcel weight, the dimensions and the destination, and shows the figure before payment. Orders are then usually dispatched within 2 business days, and a tracking number is issued when the parcel leaves the warehouse. The carrier completes the trip in 2 to 7 days of tracked transit, delivering to the street address on the order. The sequence is identical for every product in the catalog.",
    },
    {
      h2: "The range a shopper sees",
      p: "Eight oils fill the catalog, split evenly across full spectrum CBD, broad spectrum CBD, CBG and CBN. Each bottle states 9,000mg of cannabinoids, and the printed prices run from $79.95 to $145.90 with the amounts shown to the cent. A Holly Springs shopper can order from any category, in either carrier format, and combine bottles freely in one checkout with one postage calculation for the parcel. Each card lists the format and bottle size it carries.",
    },
    {
      h2: "Two carriers, one total",
      p: "The MCT carrier delivers 300mg per ml in a 30ml bottle; the liposomal carrier delivers 150mg per ml in a 60ml bottle. Each bottle adds up to the same 9,000mg. The larger bottle carries half the strength per milliliter and exactly the same content overall, so the comparison between cards is about volume and carrier rather than about what the bottle holds. Both formats are listed in each of the four categories. Prices for both formats print to the cent on the cards.",
    },
    {
      h2: "Keeping the seal intact at home",
      p: "Once the parcel lands, the storage rules are simple: sealed until first use, room temperature, and away from direct sunlight. A hallway cupboard or kitchen shelf in a Holly Springs home satisfies all three without extra equipment. The unbroken seal does double duty, because the return terms ask for unused bottles, so a sealed bottle remains eligible for store credit under the 14-day window. The cap gets tightened again after each use. The label and its batch number stay readable throughout.",
    },
    {
      h2: "Batch reports available on request",
      p: "The Certificate of Analysis for any batch is available on request, and the batch number printed near the label edge is the reference to quote. Support sends the report by email, before an order or after delivery. Each report covers one production run, with an HPLC potency panel for measured cannabinoids and screens for heavy metals, mycotoxins, pesticides and residual solvents on the same document. The number on the report and the number on the bottle are the same. That match is the whole check.",
    },
    {
      h2: "Returns paid as store credit",
      p: "A request filed within 14 days of the delivery date starts a return. The bottle has to be sealed and unused for the trip back. The refund is issued as store credit for a later order, and the customer pays the postage for that trip. Those terms apply across the catalog and the whole delivery area, so a return from Holly Springs follows the same path as one from Raleigh. The credit then goes toward any of the eight oils.",
    },
  ],
  "knightdale-nc": [
    {
      h2: "Knightdale on the east side of the Triangle",
      p: "Knightdale is a town in Wake County, North Carolina, east of Raleigh. ZIP code 27545 covers its addresses. Interstate 540 runs through the north side of town and meets I-87, US 64 and US 264 at its eastern terminus nearby, while US 64 itself serves the area. The town sits inside the same delivery area as the capital, and orders reach local addresses by mail. The town shares its county with the capital and with its neighbors to the west.",
    },
    {
      h2: "I-540 and the road into Raleigh",
      p: "The interstate through the north side of town gives Knightdale a direct link toward Raleigh, ending its run near the junction with I-87, US 64 and US 264. US 64 also carries traffic between the town and the city. Couriers use the same network of roads for the last miles of a delivery. Orders usually dispatch within 2 business days and then travel 2 to 7 days in tracked transit. The tracking number issued at shipment follows the parcel the whole way.",
    },
    {
      h2: "Orders handled from Knightdale",
      p: "A Knightdale order is handled entirely by mail. Checkout works out the postage from the weight, the dimensions and the street address, and the amount appears before payment is taken. Dispatch usually follows within 2 business days, and the tracking number arrives when the parcel ships. The tracked transit leg lasts 2 to 7 days, and the delivery lands at the address entered on the order. Every product in the catalog ships under those same steps.",
    },
    {
      h2: "What the eight bottles share",
      p: "All eight oils in the catalog share one number: 9,000mg per bottle. The range divides into full spectrum CBD, broad spectrum CBD, CBG and CBN, two bottles each. Prices span $79.95 to $145.90, stated to the cent on the cards. The differences between bottles come down to category and carrier format, since the total content is fixed, and a Knightdale checkout can hold any mix of the eight. One postage calculation covers the whole cart, whatever the mix.",
    },
    {
      h2: "The MCT pair and the liposomal pair",
      p: "Each category contains one MCT bottle and one liposomal bottle. The MCT format measures 30ml at 300mg per ml, and the liposomal format measures 60ml at 150mg per ml, with both reaching 9,000mg. A shopper weighing the two is weighing a smaller, stronger-per-milliliter container against a larger one at half the concentration. The carrier and bottle size are the whole of the difference between them. Both cards print their prices to the cent for a direct comparison. The pair appears in all four categories.",
    },
    {
      h2: "Storing bottles before first use",
      p: "Before first use, a bottle keeps best sealed and at room temperature, stored away from direct sunlight. A cupboard, a pantry shelf or a drawer meets the standard in any home. The label and its batch number should stay legible for as long as the bottle is kept, because the Certificate of Analysis is requested against that number. An unbroken seal also keeps the return option intact. The same storage guidance applies to both carrier formats.",
    },
    {
      h2: "A report keyed to one production run",
      p: "Every Certificate of Analysis is keyed to a production run rather than to a product line. The batch number on the bottle is the key: send it by email and the matching report comes back on request, before or after an order. Its HPLC potency panel lists the measured cannabinoids, and its screens cover heavy metals, mycotoxins, pesticides and residual solvents. A single batch gets a single report. The number on the paperwork matches the number on the label. That is the arrangement in full.",
    },
    {
      h2: "Fourteen days to request a return",
      p: "Returns get a 14-day window, counted from the delivery date. A qualifying bottle is sealed and unused, the refund comes through as store credit, with the customer covering return postage. Every category and every carrier format follows the same rule, and every delivery address gets the same treatment, so a Knightdale return matches the process for any other town in the area. The credit works toward any of the eight oils later on. Requests open by email.",
    },
  ],
  "rolesville-nc": [
    {
      h2: "Rolesville along US 401",
      p: "Rolesville is a town in Wake County, North Carolina, northeast of Raleigh, with US Highway 401 running through it and connecting the community to the surrounding region. ZIP code 27571 covers its addresses. The US 401 corridor carries local and through traffic alike, and the town sits inside the delivery area served from the capital. Other Wake County towns on the delivery list include Knightdale and Wendell. Online orders reach street addresses here by mail. The same catalog and checkout serve the whole list.",
    },
    {
      h2: "Northeast of Raleigh, a short drive out",
      p: "US 401 links Rolesville with the wider road grid and leads toward the capital area to the southwest. The town sits northeast of Raleigh, and the drive between them is a short leg by Triangle standards. Mail covers the same ground: orders are usually dispatched within 2 business days, then spend 2 to 7 days in tracked transit, and the tracking number issued at shipment reports progress along the way. The parcel arrives at the street address on the order.",
    },
    {
      h2: "Shipping to Rolesville addresses",
      p: "Postage for a 27571 order is calculated at checkout from the weight of the parcel, its dimensions and the delivery address. The figure is final before payment, with nothing added afterward. Once the order is confirmed, dispatch usually happens within 2 business days, and the carrier takes over for a tracked transit leg of 2 to 7 days. The courier delivers to the street address entered at checkout. The tracking number issued at shipment follows the trip.",
    },
    {
      h2: "Four categories, eight bottles",
      p: "Two bottles in each of four categories make the eight-oil catalog: full spectrum CBD, broad spectrum CBD, CBG and CBN. Every bottle carries 9,000mg, and the prices, printed to the cent, run from $79.95 to $145.90. A Rolesville order can hold any combination of the eight, and the postage is calculated once for the parcel. The product cards list format, bottle size and price for each. Checkout prints the total before payment is taken, with nothing adjusted later.",
    },
    {
      h2: "Per-milliliter strength in plain numbers",
      p: "The two formats state their strength per milliliter in plain numbers. MCT lists 300mg per ml in a 30ml bottle. Liposomal lists 150mg per ml in a 60ml bottle. Both multiply out to the same 9,000mg, so the numbers describe concentration and volume rather than different content. Reading the two cards side by side gives the whole comparison: carrier, bottle size, strength per milliliter, price. The pair appears in each of the four categories without exception. Prices print to the cent on both.",
    },
    {
      h2: "Where to put the parcel",
      p: "After delivery, the bottle goes somewhere ordinary: sealed until first use, upright, at room temperature and out of direct sunlight. A Rolesville cupboard or closet shelf answers all four conditions. Keeping the bottle sealed preserves the return option under the 14-day window, and keeping the label readable preserves the batch number that a Certificate of Analysis request needs. Neither of the two formats requires refrigeration or special equipment. The cap stays tightened whenever the bottle is put back.",
    },
    {
      h2: "Batch numbers and their paperwork",
      p: "A batch number printed on a label stands for one production run, and the paperwork behind that run is the Certificate of Analysis. Requesting it is a matter of emailing the number, before or after purchase. The report arrives with the HPLC potency panel and the screens for heavy metals, mycotoxins, pesticides and residual solvents. The number on the paperwork and the number on the bottle match exactly. Requests are welcome from any address in the delivery area.",
    },
    {
      h2: "The store-credit route for returns",
      p: "Store credit is the refund method for returns. A request inside 14 days of the delivery date starts the process, the bottle must return sealed and unused, and the customer pays the return postage. The credit then applies to any later order from the eight-oil catalog. Rolesville orders follow the same terms as orders shipped anywhere else in the delivery area, with no local exceptions. The request itself starts by email. The window is counted from delivery, not from the order date.",
    },
  ],
  "fuquay-varina-nc": [
    {
      h2: "Two names joined in one town",
      p: "Fuquay-Varina is a town in Wake County, North Carolina, formed from two communities whose hyphenated names appear together on the map. ZIP code 27526 covers its addresses. NC Highways 55 and 42 both serve the area, crossing the town as they link it with the rest of the county. The town sits south of Raleigh inside the delivery area, and orders reach local street addresses by mail. The county it shares with the capital covers most of the delivery list.",
    },
    {
      h2: "South of Raleigh by NC 55 and NC 42",
      p: "NC 55 and NC 42 carry traffic north out of town toward the capital area, and the two highways are the main regional links for Fuquay-Varina drivers. A parcel ordered online covers the same ground through the mail network. Dispatch typically follows the order within 2 business days, and the tracked transit leg runs 2 to 7 days, with the tracking number issued when the shipment leaves the warehouse. The delivery lands at the street address on the order.",
    },
    {
      h2: "Fuquay-Varina checkout to doorstep",
      p: "The delivery sequence starts at checkout, where the postage is computed from the weight, the dimensions and the destination address in 27526. Payment follows the shown figure, with nothing calculated later. Orders are usually dispatched within 2 business days, the carrier then handles 2 to 7 days of tracked transit, and the parcel lands at the street address on the order. The same steps apply whether the order holds one bottle or several, with one postage figure for the parcel.",
    },
    {
      h2: "Nine thousand milligrams, every bottle",
      p: "The catalog lists eight oils, and the number 9,000mg appears on every card. Full spectrum CBD, broad spectrum CBD, CBG and CBN organize the range, with two bottles apiece. Prices stretch from $79.95 to $145.90, printed to the cent. A Fuquay-Varina shopper can compare the cards by category and by carrier, add bottles to a cart in any combination, and finish in one checkout with one postage figure for the whole parcel. The cards state bottle size and carrier format as well.",
    },
    {
      h2: "Deciding between the two formats",
      p: "The format decision comes down to the carrier and the bottle. MCT holds 300mg per ml in 30 milliliters; liposomal holds 150mg per ml in 60. The totals match at 9,000mg, so the larger bottle is not the stronger one. Each of the four categories lists both formats, which keeps the choice open across the whole catalog, whatever the cannabinoid at the center of the order. The product cards state bottle size, carrier and price together.",
    },
    {
      h2: "Sunlight, heat and the sealed cap",
      p: "Three storage conditions cover a delivered bottle: the seal stays unbroken until first use, the temperature stays at room level, and the spot stays out of direct sunlight. A cupboard in a Fuquay-Varina home meets all three. The cap goes back on tightly, the label stays readable, and the batch number on it stays ready for any Certificate of Analysis request made later. The guidance applies equally to the 30ml and 60ml formats. No extra equipment is part of the routine.",
    },
    {
      h2: "The certificate behind the batch",
      p: "Behind every batch number sits a Certificate of Analysis, and support sends it on request. The email needs the product name and the batch number from the label. What comes back is a report for one production run: an HPLC potency panel with measured cannabinoids, plus screens for heavy metals, mycotoxins, pesticides and residual solvents. Requests are welcome before ordering and after delivery alike. The service runs by email, one report per batch. Report and bottle carry the same number, which closes the loop.",
    },
    {
      h2: "A fourteen-day window from delivery",
      p: "Fourteen days from delivery is the window for a return, and the clock starts on the delivery date rather than the order date. The bottle qualifies by being sealed and unused. The refund comes through as store credit, and the customer covers the cost of the return trip. Fuquay-Varina orders and orders shipped anywhere else in the area run under the same four conditions across all eight oils. The credit applies to the next order from the catalog.",
    },
  ],
  "morrisville-nc": [
    {
      h2: "Morrisville beside the airport",
      p: "Morrisville is a town in Wake County, North Carolina, with a small portion of its area reaching into Durham County. ZIP code 27560 covers its addresses. Interstate 40 and NC Highway 54 both run through the area, and Raleigh-Durham International Airport sits adjacent to the town. The location puts Morrisville west of Raleigh, inside the delivery area, with orders arriving by mail at street addresses. The airport and the interstates shape daily traffic around the town.",
    },
    {
      h2: "West of Raleigh at I-40 and NC 54",
      p: "I-40 carries drivers east from the interchange area toward Raleigh, and NC 54 runs alongside as the other main road through town. The trip east from Morrisville to the capital covers a short stretch of the Triangle. Orders placed online travel by mail rather than by car: dispatch normally lands within 2 business days, and the tracked leg covers 2 to 7 days to the door. A tracking number is issued when each parcel ships.",
    },
    {
      h2: "Deliveries to Morrisville homes",
      p: "An order for a 27560 address gets its postage calculated at checkout from the parcel weight, its dimensions and the destination. The amount shows up before payment. After payment, the order is usually dispatched within 2 business days, and a tracking number follows once the parcel is with the carrier. Tracked transit then runs 2 to 7 days, ending at the street address listed on the order. Every product in the catalog ships on those same terms.",
    },
    {
      h2: "What can go in the cart",
      p: "Eight oils are available to order: two in each of the full spectrum CBD, broad spectrum CBD, CBG and CBN categories. All eight carry 9,000mg per bottle, and all eight print their prices to the cent, from $79.95 at the bottom of the range to $145.90 at the top. A Morrisville cart can mix categories and formats, with one postage calculation at checkout for the parcel. The cards state the carrier and bottle size for each oil.",
    },
    {
      h2: "Half the strength, twice the volume",
      p: "The liposomal format reads as half the strength and twice the volume: 150mg per ml across 60ml, against 300mg per ml across 30ml for MCT. Both work out to 9,000mg per bottle. Reading the two cards is therefore a comparison of carriers and bottle sizes with the content fixed. Every category in the catalog offers the pair, so the arithmetic stays the same throughout. Morrisville shoppers can check the figures on any product card. Prices for both print to the cent.",
    },
    {
      h2: "Storage in an ordinary cupboard",
      p: "Once the parcel is inside, storage stays ordinary. Keep the bottle sealed until you first open it, hold it at room temperature, and set it somewhere away from direct sunlight. A cupboard, a drawer or a closet shelf answers all three conditions in a Morrisville home. The unbroken seal also preserves eligibility for a return, since the 14-day terms require a bottle that is still sealed and unused. The label stays readable so the batch number remains quotable.",
    },
    {
      h2: "Email a batch number, receive a report",
      p: "The route to a lab report runs through the batch number. Email it, along with the product name, and the Certificate of Analysis for that production batch comes back on request. The report covers potency in an HPLC panel and safety in screens for heavy metals, mycotoxins, pesticides and residual solvents. The number on the bottle and the number on the report match, which is the point of the exercise. Requests work before an order and long after delivery.",
    },
    {
      h2: "Return terms for Morrisville orders",
      p: "Returns open for 14 days from the delivery date. The four conditions hold for the full catalog and the full delivery area, so a Morrisville return runs on the same terms as one from Raleigh or from any neighboring town. The bottle has to be sealed and unused, the refund comes through as store credit, and return postage is the buyer's cost. The credit applies to a future order. Requests begin by contacting support. The window starts on the delivery date itself.",
    },
  ],
  "wendell-nc": [
    {
      h2: "Wendell east of Raleigh on US 64",
      p: "Wendell is a town in Wake County, North Carolina, east of Raleigh, with US Highway 64 running through the area. ZIP code 27591 covers its addresses. The US 64 corridor ties the town to the capital and to the other communities along the eastern side of the county. Orders placed online reach Wendell street addresses by mail, with the same catalog and the same checkout as the rest of the area. The town shares its county with the capital and most of the delivery list.",
    },
    {
      h2: "The US 64 corridor connection",
      p: "US 64 carries traffic between Wendell and Raleigh, westbound toward the capital and through the eastern Wake County towns along the way. The road also links the town eastward toward Zebulon. Delivery vans and mail trucks use the same corridor for the final miles of a shipped order. Dispatch usually happens within 2 business days of checkout, and the tracked transit leg runs 2 to 7 days, with a tracking number issued when the parcel ships.",
    },
    {
      h2: "Courier service to Wendell",
      p: "A Wendell order is shipped by courier to the address entered at checkout. The postage is calculated at checkout from three inputs: the weight of the parcel, its dimensions and the delivery address. The figure appears before payment and does not change afterward. Orders are usually dispatched within 2 business days, then spend 2 to 7 days in tracked transit, with the tracking number reporting the trip to the doorstep. Delivery lands at the street address on the order form.",
    },
    {
      h2: "Eight oils, four categories",
      p: "The catalog runs to eight oils across four categories: full spectrum CBD, broad spectrum CBD, CBG and CBN. Every bottle carries 9,000mg, and the price range spans $79.95 to $145.90, printed to the cent. Each category holds one 30ml MCT bottle and one 60ml liposomal bottle. Wendell buyers can order a single bottle or a combination, with the postage figured on the parcel as a whole. The product cards list every format and price before checkout.",
    },
    {
      h2: "Carrier formats compared",
      p: "Compare the formats by their numbers. MCT reads 30ml at 300mg per ml. Liposomal reads 60ml at 150mg per ml. Multiply either pair and the answer is 9,000mg, which is why the catalog describes the difference as carrier and bottle size rather than content. A Wendell shopper reading both cards for the same category sees equal totals, different volumes, and two prices printed to the cent. The choice between them stays with the buyer, and both formats ship alike.",
    },
    {
      h2: "After the parcel arrives",
      p: "Once the courier has come and gone, the bottle settles into storage. Keep it sealed until first use, keep it at room temperature, and keep it out of direct sunlight. A cupboard or drawer in Wendell meets the standard. The seal matters beyond freshness, because a return under the 14-day terms needs a bottle that is still sealed and unused, and the label needs to stay legible for batch references. Both carrier formats store under the same conditions.",
    },
    {
      h2: "Batch-level lab reports",
      p: "The lab report is issued at the batch level, not the product level. The batch number printed on a Wendell bottle identifies one production run, and the Certificate of Analysis for that run arrives on request by email. The report lists measured cannabinoids in its HPLC potency panel and covers heavy metals, mycotoxins, pesticides and residual solvents in its screens. One batch, one number, one matching document. Requests are welcome before an order and after delivery alike.",
    },
    {
      h2: "The rules for returns",
      p: "Four rules govern returns. A request has to arrive within 14 days of the delivery date. The bottle goes back sealed and untouched. Store credit is how the refund is issued. The buyer pays the return postage. Those rules cover every oil in the catalog and every address in the delivery area, from Wendell west to the capital and beyond, with no product-specific exceptions anywhere on the list. The credit can be applied to any later purchase. The request opens by email to support.",
    },
  ],
  "clayton-nc": [
    {
      h2: "Clayton in western Johnston County",
      p: "Clayton is a town in Johnston County, North Carolina, its main addresses covered by ZIP code 27520, with small portions of the area reaching into Wake County. Interstate 40 and US 70 both serve the town, and the US 70 Clayton Bypass carries through traffic around it. The town sits in the western part of Johnston County and is counted as a suburb of Raleigh. Orders placed online reach street addresses here by mail. The catalog and checkout serve this address range like any other.",
    },
    {
      h2: "A Raleigh suburb across the county line",
      p: "The run west from Clayton to Raleigh follows I-40 or US 70, two highways that connect the town with the capital across the Wake County line. The bypass keeps local streets free of through traffic while the interstate carries the long leg. Orders travel by mail over the same geography: usually dispatched within 2 business days, then 2 to 7 days in tracked transit, tracked from the warehouse to the door. The tracking number issued at shipment covers the whole route.",
    },
    {
      h2: "Parcels addressed to Clayton",
      p: "Checkout calculates postage for a Clayton order from the weight, the dimensions and the street address, and the amount is shown before payment. After the order is confirmed, the parcel usually heads out within 2 business days. The carrier then carries the parcel for 2 to 7 days of tracked transit, and a tracking number is issued when the shipment leaves. Delivery lands at the address entered on the order. The postage figure shown is the figure charged.",
    },
    {
      h2: "Shopping the full catalog",
      p: "The full catalog is open to Clayton orders: eight oils, four categories, 9,000mg on every bottle. Full spectrum CBD, broad spectrum CBD, CBG and CBN each contribute two products to the list. Prices go from $79.95 to $145.90, printed to the cent. A cart can hold any mix of the eight, and the postage calculation at checkout applies to the parcel as a whole. Every card states its carrier format, bottle size and price. Checkout applies the printed price exactly.",
    },
    {
      h2: "Thirty milliliters or sixty",
      p: "The bottle sizes on the cards are 30ml and 60ml. The 30ml bottle is the MCT carrier at 300mg per ml; the 60ml bottle is the liposomal carrier at 150mg per ml. Both formats land on the same 9,000mg total, so the size difference is not a content difference. Clayton shoppers see both listed in each of the four categories, at the prices printed on the cards. The comparison between them comes down to carrier and volume.",
    },
    {
      h2: "Where bottles keep best",
      p: "A bottle keeps best where most households already have space: sealed until first use, at room temperature, away from direct sunlight. A Clayton kitchen cupboard or closet shelf meets the conditions. Keeping the seal unbroken keeps the return option open under the 14-day terms, and keeping the label clean keeps the batch number readable for any Certificate of Analysis request made later on. No special storage product is required for either format. The cap goes back on tight between uses.",
    },
    {
      h2: "Certificates tied to production runs",
      p: "Each Certificate of Analysis is tied to one production run, and the batch number printed on the bottle is the tie. Email the number, and the report for that run comes back on request, before an order or after delivery. The document carries the HPLC potency panel with measured cannabinoids and the screens for heavy metals, mycotoxins, pesticides and residual solvents. Bottles from different batches carry different reports. The number on the label and the number on the report match.",
    },
    {
      h2: "How a return is handled",
      p: "A return is handled by email, within 14 days of the delivery date. The bottle must come back sealed and unused, and the refund is issued as store credit toward a future order. Return postage is the buyer's responsibility. Clayton orders follow the same procedure as orders anywhere in the delivery area, and the terms are identical across all eight oils in the catalog. The window is counted from delivery, not from the order date.",
    },
  ],
  "zebulon-nc": [
    {
      h2: "Zebulon at the eastern edge of Wake County",
      p: "Zebulon is a town at the eastern edge of Wake County, North Carolina, with portions of its area reaching into Franklin and Johnston counties. ZIP code 27597 covers its addresses, and US Highway 64 runs through the town, connecting it with communities to the west. Zebulon sits east of Raleigh in the Raleigh-Cary metro area, and orders reach its street addresses by mail. US 64 gives drivers a direct route west toward the capital. The town shares its main county with the capital.",
    },
    {
      h2: "East of the capital along US 64",
      p: "The road west from Zebulon toward the capital runs along US 64, passing through the eastern Wake County towns between them. Delivery vans cover the same corridor on the final leg of a shipment. Orders are usually dispatched within 2 business days of checkout, then spend 2 to 7 days in tracked transit, and the tracking number issued at shipment reports the parcel until it reaches the address. The street address on the order is the final stop.",
    },
    {
      h2: "Mailing an order to Zebulon",
      p: "An order bound for a 27597 address is shipped by mail. The postage is calculated at checkout from the weight of the parcel, its dimensions and the delivery address, and the total shows before payment. The parcel usually leaves within 2 business days of the order. The carrier then completes a tracked transit leg of 2 to 7 days, delivering to the street address entered at checkout. A tracking number is issued when the parcel leaves the warehouse.",
    },
    {
      h2: "The full range, listed",
      p: "The full range lists eight oils: full spectrum CBD, broad spectrum CBD, CBG and CBN, with two bottles in each category. Every bottle carries 9,000mg, and the prices span $79.95 to $145.90, printed to the cent on the cards. Zebulon orders can include any of the eight in any combination, and the postage applies to the parcel as one unit rather than bottle by bottle. The cards also list the carrier format and bottle size for each product.",
    },
    {
      h2: "Same total, different concentration",
      p: "The concentration differs between formats even as the total stays fixed. The MCT bottle holds 300mg per ml over 30 milliliters; the liposomal bottle holds 150mg per ml over 60. Both products list 9,000mg, so the label numbers describe how the content is packed rather than how much there is. Reading the two cards in a category gives the buyer the whole comparison before checkout. The pair appears in all four categories across the catalog.",
    },
    {
      h2: "Cupboard conditions for storage",
      p: "Cupboard conditions are all a delivered bottle needs: sealed until first use, stored at room temperature, kept away from direct sunlight. A shelf or drawer in a Zebulon home satisfies the standard. The seal stays intact unless the oil is in use, the cap goes back on tightly, and the label stays readable. The batch number on that label is the reference for any lab report requested later. Both the 30ml and 60ml formats store identically.",
    },
    {
      h2: "Requesting lab paperwork",
      p: "Lab paperwork is available on request for every batch. The request runs by email with the batch number printed on the bottle, and the Certificate of Analysis for that production run comes back as a reply. The report opens with an HPLC potency panel listing measured cannabinoids and continues with screens for heavy metals, mycotoxins, pesticides and residual solvents. Requests are welcome before ordering or after delivery. One email, one batch, one report. The number on the reply matches the number on the bottle.",
    },
    {
      h2: "Sealed returns within two weeks",
      p: "Returns are accepted within two weeks, stated precisely as 14 days from the delivery date. The terms apply across the whole catalog and the whole delivery area, so a Zebulon return follows the same steps as one from the capital or from any neighboring town. The bottle goes back sealed and unused, the refund comes as store credit, and the return postage is the buyer's to pay. The credit works toward any of the eight oils at a later date.",
    },
  ],
  "youngsville-nc": [
    {
      h2: "Youngsville in Franklin County",
      p: "Youngsville is a town in Franklin County, North Carolina, and it sits roughly 22 miles northeast of Raleigh by car, with US Highway 1A running through the town past the town hall and other community buildings. ZIP code 27596 covers its addresses. Franklin County is a different county from Wake, where the capital sits, but the delivery area spans both. Orders placed online reach street addresses here by mail. The catalog and checkout work the same way here as in the capital.",
    },
    {
      h2: "Twenty-two miles northeast of Raleigh",
      p: "The drive southwest from Youngsville toward the capital covers about 22 miles by car, with US 1A serving the town and linking it to the wider road network. Parcels make a comparable trip through the regional mail system. The order normally ships within 2 business days, and the tracked transit leg runs 2 to 7 days, with the tracking number issued as soon as the parcel leaves the warehouse. The delivery lands at the street address on the order.",
    },
    {
      h2: "Delivery to a Youngsville address",
      p: "Postage for a Youngsville order is calculated at checkout from the parcel weight, its dimensions and the destination address, and the amount is final before payment. The warehouse usually sends an order out within 2 business days. The carrier then handles a tracked transit leg of 2 to 7 days, and the tracking link follows the parcel until it reaches the street address on the order. The full sequence, from postage figure to delivery, is visible in the checkout and the tracking updates.",
    },
    {
      h2: "Oils available to order",
      p: "Eight oils are available: the full spectrum CBD pair, the broad spectrum CBD pair, the CBG pair and the CBN pair, with 9,000mg on every bottle. Prices fall between $79.95 and $145.90, printed to the cent. A Youngsville order can combine categories and formats in one cart, and the postage calculation covers the parcel as a whole. The cards list carrier, bottle size and price for each product. The printed price is the price charged at checkout.",
    },
    {
      h2: "Strength per milliliter explained",
      p: "The strength per milliliter is the fastest way to tell the two formats apart. The MCT carrier lists 300mg per ml in its 30ml bottle. The liposomal carrier lists 150mg per ml in its 60ml bottle. Multiply the strength by the volume in either case and the total is 9,000mg, so the explanation of the difference ends with carrier and bottle size. Both formats appear throughout the catalog. Prices for each print to the cent on the product cards.",
    },
    {
      h2: "Keeping a bottle at home",
      p: "Kept at home, a bottle wants three things: the seal unbroken until first use, room temperature, and a spot away from direct sunlight. A Youngsville cupboard or shelf supplies all three. The cap stays tightened between uses, the label stays clean, and the batch number printed there stays available for a lab report request. The seal also protects the return option under the 14-day terms. The same three conditions cover both carrier formats. Nothing about the routine calls for special equipment.",
    },
    {
      h2: "The number that unlocks a report",
      p: "One number unlocks the lab report: the batch printed on the bottle. Send that number by email, with the product name, and the Certificate of Analysis for the batch comes back on request. The report carries an HPLC potency panel with measured cannabinoids and screens for heavy metals, mycotoxins, pesticides and residual solvents. The number on the report matches the number on the bottle, which is the whole arrangement. Requests work before ordering and after delivery alike. The reply covers the exact production run.",
    },
    {
      h2: "Postage and the return trip",
      p: "The return trip, like the outbound trip, works on stated terms. A request within 14 days of the delivery date opens the return, the bottle must be sealed and unused, store credit is the refund form, and the customer pays to ship it back. Youngsville orders follow those four conditions exactly as orders from the capital do, across all eight oils and every carrier format on the catalog. The store credit then applies to a later purchase.",
    },
  ],
  "angier-nc": [
    {
      h2: "Angier on Depot Street",
      p: "Angier is a town in Harnett County, North Carolina, with a small portion of its area reaching into Wake County. ZIP code 27501 covers its addresses. NC Highway 210, known locally as Depot Street, crosses the center of town and meets NC 55 there, and the road leads east to Interstate 40 and southwest to Lillington, the county seat. Angier lies about 21 road miles from Raleigh. The town sits in the northern part of Harnett County.",
    },
    {
      h2: "From Harnett County toward the Triangle",
      p: "NC 210 gives Angier its east-west link: about 10 miles east to Interstate 40, and about 9 miles southwest to Lillington, the Harnett County seat. The town stands about 21 road miles from Raleigh. Orders travel that ground by mail through the regional carrier network, usually dispatched within 2 business days and then spending 2 to 7 days in tracked transit. A tracking number is issued at shipment and reports the trip. The delivery lands at the street address on the order.",
    },
    {
      h2: "Orders reaching Angier by mail",
      p: "Every order to an Angier address is a mailed order. The postage is calculated at checkout from the parcel weight, its dimensions and the delivery address, and the figure appears before payment. Once the order is placed, dispatch usually happens within 2 business days, the carrier takes over for 2 to 7 days of tracked transit, and the parcel lands at the street address on the order form. A tracking number is provided when the parcel leaves the warehouse.",
    },
    {
      h2: "The catalog in one view",
      p: "Seen in one view, the catalog is eight oils at 9,000mg each, arranged as full spectrum CBD, broad spectrum CBD, CBG and CBN. Each category lists a 30ml MCT bottle and a 60ml liposomal bottle. Prices hold between $79.95 and $145.90, printed to the cent. An Angier order can hold any combination of the eight, and the postage is figured once for the parcel. The product cards state every format and price before checkout. The cards print bottle size and carrier as well.",
    },
    {
      h2: "Two bottles, equal content",
      p: "For each category, the two bottles hold equal content in unequal volumes. The 30ml MCT bottle carries 300mg per ml, and the 60ml liposomal bottle carries 150mg per ml, with both reaching 9,000mg. The larger bottle is the weaker one per milliliter and the same one in total, which is the single fact that explains the pairing. Every category offers the same two choices. Prices for both formats are printed to the cent on the cards.",
    },
    {
      h2: "Storage away from windows",
      p: "The storage advice is short: keep the bottle sealed until first use, keep it at room temperature, and keep it away from direct sunlight, which usually means a cupboard rather than a windowsill. A shelf inside an Angier home does the job. The seal also holds the return option open, because a 14-day return requires a sealed and unused bottle, and the label needs to stay readable for its batch number. Both carrier formats store under the same short rule.",
    },
    {
      h2: "COA requests, answered per batch",
      p: "Certificate of Analysis requests are answered per batch. The email carries the product name and the batch number printed on the bottle, and the reply carries the report for that production run. Inside the report: an HPLC potency panel with measured cannabinoids, and screens for heavy metals, mycotoxins, pesticides and residual solvents. The report is available on request, before ordering or after delivery, and always keyed to the batch. The number on the reply matches the number on the label.",
    },
    {
      h2: "Credit back on a return",
      p: "A return brings credit rather than cash. The request goes in within 14 days of the delivery date, the bottle must be sealed and unused, the refund comes through as store credit, with the customer covering return postage. Angier orders share those terms with every other delivery address and every other product in the catalog, and the credit applies to a later purchase from the eight oils. The window is counted from the delivery date itself.",
    },
  ],
};
