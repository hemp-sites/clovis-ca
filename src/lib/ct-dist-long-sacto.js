// Per-district long-form sections (audit9: ~640 words own text per district page).
// Export shape: dist = { "<location-slug>": [ { h2, p } x 8 ] } - each p 75-85 words.
// Rules: verified local facts only (county, ZIP, roads), place name max 2 times per paragraph,
// unique H2 per district, US spelling, NO health/dosing/legal/drug-test claims, no metaphors.
// Use double quotes for strings containing apostrophes.

export const dist = {
  "midtown-sacramento": [
    {
      h2: "Where Midtown sits in Sacramento County",
      p: "Midtown Sacramento lies inside Sacramento County, its blocks covered by ZIP codes 95811 and 95816. The neighborhood begins east of the original downtown grid, running from 16th Street in the west to around 30th Street and Alhambra Boulevard in the east. R Street marks much of its southern edge, and lettered and numbered streets give the area a compact, walkable grid. Lavender Heights, a district known for galleries and small businesses, sits inside those boundaries. The compact grid keeps addresses easy to find.",
    },
    {
      h2: "The hub of the delivery map",
      p: "Orders placed here start from the middle of the Sacramento delivery area, with Downtown immediately west and East Sacramento a few blocks further out. Parcels bound for Land Park head south across Broadway, while shipments to Natomas travel north over the American River. Because the surrounding communities sit within one county, routing is a short regional run rather than a long haul, and one dispatch schedule applies to every address on the list. Every address sits inside the same regional routing zone.",
    },
    {
      h2: "How a Midtown order reaches the door",
      p: "An order is placed online, and the checkout screen works out the postage from the weight, the dimensions and the delivery address before payment. Dispatch usually happens within 2 business days, and the parcel then spends 2 to 7 days in transit under a tracking number. The confirmation email carries the tracking link, so a customer on any block in the neighborhood can follow the parcel from the shelf to the doorstep. Any address on the numbered streets works the same way.",
    },
    {
      h2: "Eight oils on the shelf",
      p: "The catalog holds eight cannabinoid oils, every one of them at 9,000mg per bottle. The range covers full spectrum CBD, broad spectrum CBD, CBG and CBN, with two bottles per category. Prices run from $79.95 to $145.90, printed to the cent on each product card. A customer can order any single bottle or combine several in one parcel, and every order ships under the same regional terms as the rest of the city. Prices apply identically to every ZIP code in the area.",
    },
    {
      h2: "MCT and liposomal side by side",
      p: "Each category comes in two carriers, and both carry the same 9,000mg total. The MCT format runs 30ml at 300mg per ml, and the liposomal format runs 60ml at 150mg per ml. One trades concentration for volume against the other, and the cannabinoid content stays the same either way. The choice between bottles is a choice of carrier liquid and volume, plus the price difference printed on the two cards. Either format ships to the same addresses on the same terms.",
    },
    {
      h2: "When the parcel arrives",
      p: "Keep the bottle sealed until first use, and check the label against the order confirmation when the parcel lands. Storage is simple: room temperature, upright, cap tight, away from direct sunlight and heat. A cupboard shelf meets all of those conditions without any extra equipment. Nothing in the packaging asks for refrigeration, and the bottle can stay in its box until the day it is opened. The seal is the proof of an unused bottle, so it stays intact until the contents are needed.",
    },
    {
      h2: "The batch number on the label",
      p: "Every bottle leaves the shelf with a batch number printed on the label, and that number ties it to one production run and one lab report. Quote the number by email and the matching Certificate of Analysis is sent on request, before ordering or after delivery. The report carries the HPLC potency panel and the screens for heavy metals, mycotoxins, pesticides and residual solvents, keyed to that exact batch. No document is sent without the matching number being quoted first.",
    },
    {
      h2: "Fourteen days to change course",
      p: "A return begins inside 14 days of delivery. The bottle returns sealed and unused, store credit settles the refund, and return postage sits with the customer. Those terms cover every order in the delivery area, from a grid address to the outer communities. The credit can be spent on any of the eight oils at its printed price, whenever the next order goes in. The store credit does not expire with the return request itself.",
    },
  ],
  "downtown-sacramento": [
    {
      h2: "Downtown and the river",
      p: "Downtown Sacramento sits in Sacramento County under ZIP code 95814, the grid that holds the state Capitol, the government offices around it, and Old Sacramento along the waterfront. Interstate 5 runs down the western edge, separating the historic district from the rest of downtown. The Sacramento River flows past the old district on its east bank, between the Tower Bridge and the I Street Bridge, a short walk from the office towers. Both bridges carry traffic over the river a short distance apart.",
    },
    {
      h2: "One grid away from Midtown",
      p: "The distance between the two districts is a matter of blocks rather than miles: the downtown grid ends where Midtown begins at 16th Street. Parcels dispatched from the shelf reach a downtown address on the same regional run as any other part of the city. Because both districts share one county and one ZIP prefix, the postage figure at checkout differs, if at all, only through the address details entered. The neighboring ZIP codes sit side by side on the regional map.",
    },
    {
      h2: "Shipping to an address in the core",
      p: "Orders ship to any address in the district, whether a residence, an office building or a business on the waterfront. The checkout calculates the postage from the weight, the dimensions and the delivery address, so the final figure appears before payment. Dispatch usually lands within 2 business days, transit runs 2 to 7 days with tracking, and the tracking link arrives by email the moment the parcel ships. The same terms cover an address on any floor of the towers.",
    },
    {
      h2: "What the catalog counts",
      p: "Eight oils make up the catalog: full spectrum CBD, broad spectrum CBD, CBG and CBN, each in two bottle formats. Every bottle holds 9,000mg, and the printed prices span $79.95 to $145.90 across the range. The cards list the category, the carrier and the price to the cent. Any combination of bottles can travel in one parcel to a downtown address, under one tracking number and one order. Mixing categories in one parcel changes nothing about the printed prices.",
    },
    {
      h2: "Two carriers, one cannabinoid total",
      p: "The carrier is the main difference between the two bottles in each category. The MCT carrier holds 30ml at 300mg per ml, and the liposomal carrier holds 60ml at 150mg per ml. Both formats deliver the same 9,000mg total per bottle, so the printed volume and concentration, plus the price, are the facts that set the cards apart when an order is being assembled at the desk. Both bottles appear on the card list at their printed prices.",
    },
    {
      h2: "Storing bottles in a workday building",
      p: "A bottle keeps best at room temperature, upright, with the cap tight, away from direct sunlight and heat. A desk drawer, a cupboard or a shelf inside a closed cabinet all meet those conditions. Keep the bottle sealed until first use, and leave it in its packaging if the parcel arrives before it is needed. The label carries the batch number, worth recording in case the report is requested later. The batch number stays the reference for any later paperwork.",
    },
    {
      h2: "Lab reports keyed to production runs",
      p: "Each production batch has one Certificate of Analysis, and the batch number printed on the label retrieves it. The document lists the measured cannabinoids from HPLC testing and the safety screens for heavy metals, mycotoxins, pesticides and residual solvents. Request it by email before ordering or after the parcel arrives; either way the report describes the liquid in the bottle carrying that number, not a general product line. One email, one number, one document: that is the whole request process.",
    },
    {
      h2: "Sealed returns, credited to the account",
      p: "The return window runs 14 days from the delivery date, and the conditions are short: the bottle goes back sealed and unused, the refund arrives as store credit, and return postage is paid by the customer. The credit applies to any of the eight oils at its printed price. The same terms cover orders delivered anywhere in the delivery area, with no separate downtown version of the policy. Store credit lands in the account once the bottle is received back.",
    },
  ],
  "land-park": [
    {
      h2: "A neighborhood around a park",
      p: "Land Park sits just south of downtown Sacramento in Sacramento County, covered by ZIP code 95818. The neighborhood takes its name from William Land Park, a large city park that holds the Sacramento Zoo and Fairytale Town. Interstate 5 runs along its western edge, Freeport Boulevard along the east, with Broadway to the north and Sutterville Road to the south. The streets between them hold older homes on quiet, shaded blocks. The park itself anchors the community around its grounds.",
    },
    {
      h2: "South of the central city",
      p: "The neighborhood lies a short drive south of the Midtown grid, across Broadway and down the numbered streets or Freeport Boulevard. Its position on the regional map makes it one of the closest communities to the center, so parcels arrive on the same short runs that serve the central city. The route north crosses no river and no county line, which keeps the delivery schedule simple in both directions. The bus lines use the same corridors as the parcel vans.",
    },
    {
      h2: "Deliveries on quiet residential streets",
      p: "Orders ship to addresses throughout the neighborhood, from the blocks beside the park to the corridors along Freeport Boulevard. Checkout figures the postage from the weight, the dimensions and the delivery address, and the number shown is the final one. Dispatch usually happens within 2 business days, tracked transit runs 2 to 7 days, and the tracking link arrives by email once the parcel is on its way south. The same window covers every address between Broadway and Sutterville Road.",
    },
    {
      h2: "Three cannabinoids, eight bottles",
      p: "The shelf lists eight oils built on three cannabinoids: CBD in full spectrum and broad spectrum forms, plus CBG and CBN. Every bottle holds 9,000mg, two bottles per category, with prices from $79.95 to $145.90 printed to the cent. A single bottle ships on its own or several travel together in one parcel; the range and the terms stay the same for every order placed from these blocks. Three cannabinoids, two carriers each, eight cards: the arithmetic of the shelf.",
    },
    {
      h2: "Thirty milliliters or sixty",
      p: "Half of the catalog uses an MCT carrier in a 30ml bottle, concentrated at 300mg per ml. The other half uses a liposomal carrier in a 60ml bottle, at 150mg per ml. The cannabinoid total per bottle is 9,000mg in both formats, so the comparison comes down to carrier, volume and the price on the card. Each category offers the pair, which keeps the choice consistent across the range. Both formats fit the same mailbox and the same storage shelf.",
    },
    {
      h2: "From the mailer to the cupboard",
      p: "When the parcel arrives, keep the bottle sealed until first use and store it at room temperature, upright with the cap tight, out of direct sunlight and away from heat. A kitchen cupboard or a hallway shelf meets those conditions. The outer packaging can hold the bottle until it is opened, and the printed batch number on the label stays legible for as long as the bottle is kept in the house. The seal stays on until the contents are actually needed.",
    },
    {
      h2: "Certificates on request",
      p: "The batch number printed on each label opens the paperwork for that production run. Send the number by email and the matching Certificate of Analysis comes back on request, before checkout or after delivery. The report shows the HPLC potency panel with the measured cannabinoids for that batch, along with the screens for heavy metals, mycotoxins, pesticides and residual solvents. The document is keyed to the bottle, not to a product description. The request takes one email either way, number in hand.",
    },
    {
      h2: "The return terms, briefly",
      p: "Fourteen days from the delivery date is the window for a return. The bottle must be sealed and unused when it ships back, the refund is issued as store credit, and return postage is paid by the customer. Those terms match the policy across the whole delivery area, and the credit can go toward any of the eight oils at the printed price on the next order placed. The printed prices stay fixed while the credit waits to be used.",
    },
  ],
  "east-sacramento": [
    {
      h2: "East of the grid, by McKinley Park",
      p: "East Sacramento lies in Sacramento County under ZIP code 95819, continuing the city grid east of Midtown toward the American River. McKinley Park, a central feature of the neighborhood, sits inside the same ZIP code, and the river runs near the northern reaches of the wider area. The blocks hold older homes on tree-lined streets, and the whole neighborhood sits between Midtown and the river, inside the central delivery area. The numbered avenues run straight through from one neighborhood into the next.",
    },
    {
      h2: "A few blocks from the dispatch area",
      p: "The neighborhood sits directly east of Midtown, so an order from these blocks travels one of the shortest distances on the delivery map. The route west through the numbered avenues crosses no river and no county line before reaching the grid. Both neighborhoods share the Sacramento ZIP prefix, and the postage figure at checkout is worked out from the address in the same way for both of them. The trip between the two neighborhoods takes minutes, not hours.",
    },
    {
      h2: "Porch and doorstep deliveries",
      p: "Parcels ship to addresses across the neighborhood, from the blocks by McKinley Park to the streets nearer the river. Postage is calculated at checkout from the weight, the dimensions and the delivery address, and dispatch usually follows within 2 business days. The tracked transit window runs 2 to 7 days, and the email with the tracking link goes out as soon as the parcel leaves the shelf. The confirmation and the tracking link reach the same inbox together.",
    },
    {
      h2: "The range behind the order form",
      p: "Eight oils fill the catalog, split across full spectrum CBD, broad spectrum CBD, CBG and CBN, with two bottle formats in each category. Every bottle carries 9,000mg, and the printed prices run from $79.95 to $145.90. Any bottle can be ordered alone or alongside others in a single parcel. The selection stays the same for every address in the delivery area, with no local editions of the cards. The prices apply to both carriers in each of the four categories.",
    },
    {
      h2: "Concentration against volume",
      p: "The two formats in each category trade concentration for volume. The MCT bottle packs 300mg into each of its 30 milliliters; the liposomal bottle spreads 150mg across each of its 60. The total is 9,000mg either way, so the printed prices and the bottle sizes are the deciding facts. Dividing a price by the volume gives a per-milliliter figure for comparing the two cards before checkout is completed. The arithmetic is the same for the customer and the shop.",
    },
    {
      h2: "Keeping the seal until first use",
      p: "Storage starts the moment the parcel is opened: room temperature, upright, cap tight, away from direct sunlight and heat sources. Keep the seal intact until the day the bottle is first used. A cupboard, a drawer or a shaded shelf works, and the original box can hold the bottle until then. The label stays readable in ordinary conditions, including the batch number that keys the lab report. The conditions need no special equipment, only an ordinary shaded shelf.",
    },
    {
      h2: "One report for one batch",
      p: "Each production batch carries a single third-party report, and the number printed on the bottle label is the key to it. Requesting the document is a matter of quoting that batch number by email; the report then arrives, before or after the order. It lists the measured cannabinoid values from HPLC testing plus the screens for heavy metals, mycotoxins, pesticides and residual solvents, and it describes that batch alone. The request works by email at any point in the order cycle.",
    },
    {
      h2: "If a bottle comes back",
      p: "A return can be requested within 14 days of delivery, and the bottle must be sealed and unused when it goes back. The refund lands as store credit instead of reversing the original payment, and return postage is the customer's cost. The credit spends on any of the eight oils at the printed price. The procedure matches the policy that covers the entire delivery area without exception. The window and the conditions are printed once for everyone covered.",
    },
  ],
  "natomas": [
    {
      h2: "Between the rivers and the runway",
      p: "Natomas sits north of the central city in Sacramento County, covered by ZIP codes 95833 and 95834. Interstate 80 divides the area into its north and south halves, and the American and Sacramento Rivers bound it to the west and south. Sacramento International Airport sits inside the area as Sacramento County defines it. The neighborhood reaches the regional grid through Interstates 5 and 80 and the northern portion of Highway 99. The airport shares those boundaries with the residential blocks.",
    },
    {
      h2: "Across the American River from downtown",
      p: "South Natomas lies directly across the American River from the downtown grid, with the river forming its southern boundary, which makes it the closest part of the area to the center. The drive toward the Midtown grid crosses the river and passes through the central city. The delivery run north follows the same corridors, and the standard schedule holds: dispatch usually within 2 business days, tracked transit of 2 to 7 days. The river crossing is the only real landmark between the two.",
    },
    {
      h2: "North-of-the-river deliveries",
      p: "Orders ship to addresses in both halves of the area, on either side of Interstate 80. The checkout screen works out the postage from the weight, the dimensions and the delivery address, and the figure is final at payment. A tracking link arrives by email once the parcel ships, and the 2 to 7 day transit window covers the route over the river and into the neighborhood streets north of it. The address determines the figure; the product does not.",
    },
    {
      h2: "Ordering from the eight-oil list",
      p: "The catalog offers eight oils: full spectrum CBD, broad spectrum CBD, CBG and CBN, each available in two carriers. Every bottle holds 9,000mg, and prices span $79.95 to $145.90, printed to the cent. A single bottle or a mixed set can ship in one parcel to any address here. The list is the same north of the river as it is everywhere else in the delivery area. Both halves of the area order from the identical list of cards.",
    },
    {
      h2: "The two bottle formats compared",
      p: "Each category pairs a 30ml MCT bottle at 300mg per ml with a 60ml liposomal bottle at 150mg per ml. The totals match at 9,000mg, so the real differences are the carrier liquid, the volume and the printed price. The MCT bottles sit at the lower end of the price range and the liposomal bottles toward the upper end, in every category on the shelf. The printed figures on the two cards settle the comparison before any money is paid.",
    },
    {
      h2: "Care after the courier leaves",
      p: "Once the parcel is in hand, keep the bottle sealed until first use. Room temperature, an upright position, a tight cap and storage away from direct sunlight and heat are the whole of it. A pantry shelf or kitchen cupboard fits the requirements without any special arrangement. The box the bottle ships in can stay in use until the seal is broken, and the label remains the record of the batch. The label carries the number for as long as the bottle lasts.",
    },
    {
      h2: "Testing behind every production run",
      p: "Third-party HPLC testing produces one Certificate of Analysis per batch, and the batch number on the label matches the number on the report. The document covers the measured cannabinoids and the screens for heavy metals, mycotoxins, pesticides and residual solvents. It is available on request by email, before ordering or after delivery, and it describes the liquid in the bottle that carries the printed number, batch by batch. One number, one report, one production batch; nothing general in between.",
    },
    {
      h2: "Counting the return window",
      p: "The clock on a return starts on the delivery date and runs 14 days. Inside that window the bottle can be sent back sealed and unused; the refund is issued as store credit and return postage is paid by the customer. The credit applies to any bottle on the shelf at its printed price. Orders delivered here follow the same steps as orders delivered anywhere else in the covered area. The same four conditions apply from the first day to the last.",
    },
  ],
  "arden-arcade": [
    {
      h2: "A census-designated place east of the city",
      p: "Arden-Arcade is a census-designated place in Sacramento County, sitting east of the city of Sacramento and west of Carmichael. Its ZIP codes include 95821, 95825 and 95864. Watt Avenue runs through the area as a main north-south thoroughfare, and the American River lies along its southern edge. The community grew up along the arterial streets that connect it to the regional highway grid, and it counts as one of the principal localities of the Sacramento metropolitan area.",
    },
    {
      h2: "The roads west toward Midtown",
      p: "The drive west from the Watt Avenue corridor toward the Midtown grid crosses the American River and passes along the arterial streets of the central city. Because the community sits inside the same county, the delivery run stays regional: no long-haul legs, no crossing of a state or county line. Parcels bound for the area leave on the same dispatch schedule as those bound for the city neighborhoods closer in. The whole run stays on surface streets once the river is crossed.",
    },
    {
      h2: "Shipping past the city line",
      p: "Addresses in the community ship under the standard terms even though the area sits outside the Sacramento city limits. Checkout calculates postage from the weight, the dimensions and the delivery address, and the number shown there is what gets paid. Dispatch usually happens within 2 business days, and the tracked transit runs 2 to 7 days, with the tracking link sent by email after the parcel leaves the shelf. The ZIP code entered decides the last leg of the route.",
    },
    {
      h2: "The full shelf for local addresses",
      p: "Every product on the shelf ships here: eight oils at 9,000mg per bottle, covering full spectrum CBD, broad spectrum CBD, CBG and CBN. Two formats appear in each category, and the whole range is priced from $79.95 to $145.90, printed to the cent. A parcel can hold one bottle or a mix of several. The catalog and the checkout terms are the same as for the city addresses nearby. Every card prints the same figures for every covered address.",
    },
    {
      h2: "Carrier and concentration on the cards",
      p: "The printed concentration differs by a factor of two between the formats: 300mg per ml in the 30ml MCT bottles, 150mg per ml in the 60ml liposomal bottles. The cannabinoid total is 9,000mg in every case. The cards state the carrier, the volume, the concentration and the price, and those four facts are enough to compare the two bottles in any category without any further digging. Dividing either printed price by its bottle volume settles the per-milliliter comparison in seconds.",
    },
    {
      h2: "Handling a parcel after arrival",
      p: "Unwrap the parcel, check the bottle against the order confirmation, and keep the seal intact until the first use. Store the bottle at room temperature, upright, with the cap tight, out of direct sunlight and away from heat. A shelf inside a cupboard or closet meets the conditions. The label needs no special care beyond staying readable, since it carries the batch number used to request the lab report. The seal stays on the bottle until the first use, whenever that comes.",
    },
    {
      h2: "Paperwork that travels with the batch",
      p: "A Certificate of Analysis exists for every production batch, and the bottle label prints the number that matches it. Requesting the document is done by email, quoting the batch number, at any point before or after the purchase. The report lists the HPLC potency panel and the screens for heavy metals, mycotoxins, pesticides and residual solvents. It describes the batch on the label, not the product line in general. One email with the batch number brings the whole document back.",
    },
    {
      h2: "Store credit for sealed returns",
      p: "Returns are accepted within 14 days of delivery, provided the bottle is sealed and unused. The refund returns as store credit, with return postage on the customer's side. The credit can be applied to any of the eight oils at its printed price, in either format. The policy is written once for the whole delivery area, so an order delivered here follows the same steps as any other order. The four steps are the same here as everywhere else covered.",
    },
  ],
  "carmichael": [
    {
      h2: "An unincorporated community on the river",
      p: "Carmichael is an unincorporated community in Sacramento County, covered by ZIP code 95608. The American River and the American River Parkway run along its southern side, and Fair Oaks Boulevard is a main local route. Ancil Hoffman Park and Carmichael Park sit inside the community, both near the river corridor. The area lies east of Arden-Arcade, across the river from the central city and its grid. The parkway follows the river for miles through the county.",
    },
    {
      h2: "The route back across the river",
      p: "The drive from the community toward the Midtown grid runs west and south, crossing the American River and passing through Arden-Arcade on the way. The trip stays inside one county from end to end. Parcels run the reverse route on the same regional schedule: dispatch usually within 2 business days, then 2 to 7 days in transit under a tracking number emailed after the parcel ships out. The whole trip runs on ordinary surface roads the entire way.",
    },
    {
      h2: "Deliveries east of the city limits",
      p: "Orders ship to addresses throughout the community, from the blocks near Carmichael Park to the streets along the river. Postage is worked out at checkout from the weight, the dimensions and the delivery address, and the figure is the final one before payment. The tracking link goes out by email once the parcel is dispatched, and the transit window is the standard 2 to 7 days. The confirmation and the tracking link reach the same inbox together.",
    },
    {
      h2: "What can go in the parcel",
      p: "Any of the eight oils can: the full spectrum and broad spectrum CBD bottles, the CBG pair and the CBN pair, each at 9,000mg per bottle. Prices run from $79.95 to $145.90 across the range, printed to the cent on every card. One bottle ships alone or several go together in a single parcel. The order form and the terms are identical for the whole delivery area. The pair of formats in each category keeps the choice simple.",
    },
    {
      h2: "Choosing between the two carriers",
      p: "Each category comes in an MCT bottle of 30ml at 300mg per ml and a liposomal bottle of 60ml at 150mg per ml. The cannabinoid total per bottle is 9,000mg regardless of the carrier. Reading the two cards side by side, the differences that matter are the liquid, the volume, the concentration and the printed price; the cannabinoid count itself does not change between the formats at all. The carrier choice is separate from the cannabinoid choice on the cards.",
    },
    {
      h2: "Room temperature and a tight cap",
      p: "After delivery, the bottle is best kept sealed until first use and stored at room temperature, upright with the cap tight, away from direct sunlight and heat. A cupboard, a pantry shelf or a closet does the job. No part of the storage guidance calls for refrigeration. The label carries the volume, the concentration and the batch number, and all of it stays legible under ordinary household conditions. The label carries the number for the life of the bottle.",
    },
    {
      h2: "Requesting the Certificate of Analysis",
      p: "The batch number printed on the label is the reference for the report. Quote it by email, and the third-party Certificate of Analysis for that production batch is sent on request, whether or not an order has been placed. The report prints the HPLC potency panel with the measured cannabinoids, plus the screens for heavy metals, mycotoxins, pesticides and residual solvents, and the numbers describe the bottle in hand. The number is the only reference the request needs to work.",
    },
    {
      h2: "Fourteen days for a sealed bottle",
      p: "A return can be requested within 14 days of the delivery date, and the bottle must still be sealed and unused. The refund arrives as store credit, return postage is paid by the customer, and the credit spends on any oil on the shelf at its printed price. The four conditions are the same ones that govern returns across the whole delivery area, written once and applied everywhere. Store credit arrives once the returned bottle is checked and accepted.",
    },
  ],
  "fair-oaks": [
    {
      h2: "Above the American River, east of Carmichael",
      p: "Fair Oaks is an unincorporated community in Sacramento County under ZIP code 95628, bordered to the south by the American River and to the west by Carmichael. Sunrise Boulevard runs through the area as a main north-south route, and the Fair Oaks Bridge, a historic pedestrian and bicycle bridge, spans the lower American River and connects the community with the greater Sacramento region. The community sits east of the river crossings that lead back toward the city.",
    },
    {
      h2: "The longest run on the delivery list",
      p: "The community sits at the eastern edge of the delivery area, past Carmichael and Arden-Arcade on the regional map. The route west toward the Midtown grid crosses the American River and threads through the communities in between, all inside one county. The run is longer than a cross-town delivery, but the terms do not change: dispatch usually within 2 business days and 2 to 7 days of tracked transit. The route west follows the river corridor through the neighboring communities.",
    },
    {
      h2: "How an order reaches the area",
      p: "An order placed from the product pages ships to any address in the community, on either side of Sunrise Boulevard. The checkout screen figures the postage from the weight, the dimensions and the delivery address, and the figure shown is the final cost. The tracking link arrives by email after the parcel ships, and the 2 to 7 day transit window covers the route from the shelf to the door. Any address in the community ships under the identical terms.",
    },
    {
      h2: "Three cannabinoids, four categories",
      p: "The catalog covers CBD in two forms, full spectrum and broad spectrum, plus CBG and CBN, with two bottles in each category and 9,000mg in every bottle. Prices span $79.95 to $145.90, printed to the cent on the cards. Any bottle or any combination ships here. The selection, the card prices and the checkout terms match those published to every other community in the covered area. Every card prints its price to the cent, with nothing rounded.",
    },
    {
      h2: "Formats across the range",
      p: "In every category the two bottles differ by carrier and volume: the MCT version holds 30ml at 300mg per ml, and the liposomal version holds 60ml at 150mg per ml. The 9,000mg total is constant across all eight. The same pair of formats repeats in each category, so a customer who settles on a format can order it with any of the cannabinoids on the list, at the printed price. Both formats ship on the same schedule to the same addresses.",
    },
    {
      h2: "From the doorstep into storage",
      p: "Keep the bottle sealed until the first use, then store it at room temperature, upright, cap tight, and out of direct sunlight and heat. The conditions are ordinary household conditions; a cupboard shelf meets them without any special equipment. The shipping box can hold the bottle until opening day, and the label carries everything needed for records: the product name, the volume, the concentration and the batch number. Everything on the label stays readable for the life of the bottle.",
    },
    {
      h2: "The number that opens the lab report",
      p: "Each bottle label prints a batch number, and each batch number matches one third-party Certificate of Analysis. The request goes by email, quoting the number, at any point before or after the purchase. What comes back is the HPLC potency panel for that batch and the screens for heavy metals, mycotoxins, pesticides and residual solvents. The report describes the liquid in the bottle with the number quoted, and no other. One email, one number, and the report is sent in return.",
    },
    {
      h2: "Returns handled the same way",
      p: "A return here follows the standard steps, identical to every other community on the delivery list. The request must start within 14 days of the delivery date, a sealed, unused bottle qualifies, the refund lands as store credit, and the customer covers the postage. The credit applies to any of the eight oils at the printed price. No local variations exist in the policy. The printed policy is the single version applied across the area.",
    },
  ],
};
