// Per-district long-form sections (audit9: ~640 words own text per district page).
// Export shape: dist = { "<location-slug>": [ { h2, p } x 8 ] } - each p 75-85 words.
// Rules: verified local facts only (county, ZIP, roads), place name max 2 times per paragraph,
// unique H2 per district, US spelling, NO health/dosing/legal/drug-test claims, no metaphors.
// Use double quotes for strings containing apostrophes.

export const dist = {
  "rio-rancho-nm": [
    {
      h2: "Rio Rancho, across the river from Albuquerque",
      p: "Rio Rancho sits in Sandoval County on the northwest edge of the Albuquerque metro area, with ZIP codes 87124 and 87144 covering its neighborhoods. The Rio Grande forms part of the city's northeastern border, and downtown Albuquerque lies roughly 10 to 15 miles to the southeast. New Mexico State Road 528 and US 550 both serve the city, carrying daily traffic between its residential districts and the crossings that lead into town. Parcels shipped here follow the standard catalog terms.",
    },
    {
      h2: "Routes into the city from the northwest",
      p: "Drivers heading from Rio Rancho toward Albuquerque cross the Rio Grande and pick up the city grid on the other side, with US 550 and NM 528 feeding the way. The postal system works in the opposite direction for online orders: a bottle leaves the warehouse, joins a carrier network, and travels to a street address in 87124 or 87144. Distance changes the transit time slightly, never the published terms of sale. The checkout sees only the address, and the carrier does the rest.",
    },
    {
      h2: "Postage and tracking for a Rio Rancho order",
      p: "An order bound for Rio Rancho starts at checkout, where the postage is calculated from the weight of the parcel, its dimensions and the delivery address. The quoted figure appears before payment, so nothing is added later. Dispatch usually occurs within 2 business days, and the tracked leg of the journey runs 2 to 7 days. A tracking link follows by email once the carrier has the parcel in its network. The quoted figure never changes after payment, and no surcharge appears later.",
    },
    {
      h2: "The eight oils on the catalog shelf",
      p: "Every order from the city draws on the same shelf of eight cannabinoid oils, and each bottle carries 9,000mg of total content. The range divides into four categories: full spectrum CBD, broad spectrum CBD, CBG and CBN, with two bottles in each. Printed prices run from $79.95 to $145.90, shown to the cent on every product card. A shopper in Sandoval County sees the same cards and the same figures as any other customer. Each card lists its carrier and volume too.",
    },
    {
      h2: "MCT or liposomal in Rio Rancho",
      p: "Inside every category sits one MCT bottle and one liposomal bottle, and the difference is carrier and volume. The MCT format holds 30ml at 300mg per ml, concentrating the 9,000mg total in a smaller bottle. The liposomal format spreads the same 9,000mg across 60ml at 150mg per ml. Choosing between them is a question of concentration versus volume, not of content, because the total milligrams printed on both labels match exactly. Reading the two labels side by side settles the question quickly.",
    },
    {
      h2: "When the parcel lands: storage basics",
      p: "Once the box reaches a doorstep in Rio Rancho, the storage guidance is short. Keep the bottle sealed until first use, hold it at room temperature, and store it away from direct sunlight. A kitchen cupboard or a closed pantry shelf meets all three conditions without any special equipment. The bottle does not need refrigeration, and the label stays legible if the bottle stands upright with the cap tight. A shelf away from a window covers both temperature and light.",
    },
    {
      h2: "The batch number and its Certificate of Analysis",
      p: "A batch number is printed on the label of every bottle shipped to Rio Rancho, and that number ties the bottle to one specific production run. Each run has its own third-party Certificate of Analysis, listing measured cannabinoid values alongside screens for heavy metals, mycotoxins, pesticides and residual solvents. The report is available on request: quote the product name and batch number to support, and the document arrives by email, before or after purchase. The report is not posted as a public link anywhere.",
    },
    {
      h2: "A 14-day window for returns",
      p: "Returns run on a 14-day clock that starts on the delivery date, not the order date. The bottle must come back sealed and unused, the refund is issued as store credit rather than to a payment card, and the customer covers the return postage. Those four conditions apply to every order delivered in Rio Rancho on the same basis as the rest of the delivery area, with no separate local procedure to follow. Nothing in the policy depends on which bottle comes back.",
    },
  ],
  "los-lunas-nm": [
    {
      h2: "Los Lunas on the southern I-25 corridor",
      p: "Los Lunas sits in the north-central section of Valencia County, which lies directly south of Bernalillo County, and its addresses fall under ZIP code 87031. Interstate 25 runs north-south through the county with direct access to Albuquerque, and NM 6 passes through the village as Main Street. The village sits roughly 22 to 25 miles south of the city. Orders delivered here use the same checkout and the same catalog as the metro area. The route south from Albuquerque passes Los Lunas before reaching Belen.",
    },
    {
      h2: "Driving north from Los Lunas",
      p: "The route north from Los Lunas follows I-25 through Valencia County and into the Albuquerque metro, a corridor that carries commuter traffic in both directions every weekday. Freight follows the same corridor, so a parcel bound for 87031 rides an established north-south lane rather than a rural detour. For online orders the geography matters at one point only: the checkout, where the delivery address helps set the postage figure shown before payment. The same road network links the village with Belen further south.",
    },
    {
      h2: "Delivery to ZIP 87031",
      p: "Delivery to a Los Lunas address starts with the postage calculation at checkout, built from the parcel weight, its dimensions and the delivery address. Payment follows the quoted figure, and dispatch usually happens within 2 business days. The carrier then carries the parcel for 2 to 7 days under tracking, with a link emailed after shipment so the final leg is visible. Nothing in the sequence differs from the handling of an order inside the city.",
    },
    {
      h2: "What the catalog lists for Los Lunas customers",
      p: "Customers in Valencia County can order from the full shelf of eight oils, and every bottle holds 9,000mg. The categories are full spectrum CBD, broad spectrum CBD, CBG and CBN, two bottles each. Product cards print exact prices inside the catalog range of $79.95 to $145.90, with no fee added for a Los Lunas address at checkout. Any combination of bottles can share one cart and travel as one parcel. Bottles from different categories can share the same cart freely.",
    },
    {
      h2: "Two carriers, one 9,000mg total",
      p: "Each category on the shelf offers the same pair of formats. The MCT bottle packs the 9,000mg total into 30ml, which works out to 300mg per ml; the liposomal bottle holds the same total in 60ml at 150mg per ml. A shopper comparing the two labels is comparing concentration and volume only, since the printed milligram totals match. Both formats carry the same batch documentation on request. The printed price on the card is the price at checkout.",
    },
    {
      h2: "Unboxing and storing the oil",
      p: "When the parcel arrives in Los Lunas, the handling advice is simple and short. Leave the seal intact until first use, hold the bottle at room temperature, and keep it away from direct sunnlight. A cupboard, a drawer or a pantry shelf meets all three requirements. The oil needs no refrigeration, and a bottle kept upright with the cap tight stores cleanly until the label is needed for a batch question.",
    },
    {
      h2: "Requesting the lab report for a batch",
      p: "The label of every bottle carries a batch number, and that number identifies the specific production run the liquid came from. Each run holds a third-party Certificate of Analysis with a potency panel and screens for heavy metals, mycotoxins, pesticides and residual solvents. A Los Lunas customer can request the report before ordering or after delivery by quoting the batch number to support, and the document arrives by email. Any bottle from the same batch carries the same report.",
    },
    {
      h2: "Store credit and the return rules",
      p: "The return window lasts 14 days from the delivery date. A bottle that needs to go back must be sealed and unused, and store credit, rather than the original payment method, is how the refund arrives. The customer pays the return postage. Those rules hold for every address in the delivery area, a Los Lunas doorstep included, and the credit from a completed return can be spent on any of the eight oils. Any of the four categories can be the replacement choice.",
    },
  ],
  "belen-nm": [
    {
      h2: "Belen, the southern hub of Valencia County",
      p: "Belen lies in Valencia County under ZIP code 87002, about 11 miles south of Los Lunas by road. An I-25 bypass serves the city, and the US 60 corridor runs through the area, while the NM 309 bridge crosses the Rio Grande and connects Belen with Rio Communities on the west bank. The city anchors the southern end of the county's delivery zone, and orders placed from it follow the same published terms as the metro area.",
    },
    {
      h2: "The road from Albuquerque to Belen",
      p: "Albuquerque sits to the north, and the connection runs through Los Lunas and down the I-25 corridor to the Belen bypass. A parcel heading south covers more miles than a metro delivery, and the tracked transit window of 2 to 7 days already accounts for that distance. At checkout the delivery address helps set the postage figure, so the southern location enters the order as a number, not as a separate procedure. Freight lanes down the corridor run daily in both directions.",
    },
    {
      h2: "How a parcel reaches Belen",
      p: "Every Belen order passes through the same sequence. The checkout calculates the postage from the weight, the dimensions and the delivery address, and displays the figure before payment. Dispatch usually follows within 2 business days. The carrier then takes the parcel for 2 to 7 days of tracked transit, and the tracking link emailed after shipment shows the progress down the corridor to a 87002 street address. The link updates at each carrier scan until the parcel lands.",
    },
    {
      h2: "Ordering CBD, CBG or CBN oil",
      p: "The orderable catalog holds eight oils at 9,000mg per bottle: two full spectrum CBD, two broad spectrum CBD, two CBG and two CBN. Prices print to the cent on each card, running from $79.95 to $145.90 across the shelf. A Belen shopper can put several bottles in one cart, and the combination ships as a single parcel with one calculated postage figure and one tracking number covering every bottle inside. Each card shows the carrier, the volume and the printed total.",
    },
    {
      h2: "The 30ml and 60ml bottle formats",
      p: "Format is the one real choice inside each category. The MCT bottle holds 30ml at 300mg per ml, keeping the 9,000mg total in a compact volume; the liposomal bottle holds 60ml at 150mg per ml, spreading the identical total across twice the liquid. The strength per milliliter halves as the volume doubles, and the printed totals on the two labels agree. Prices for both sit inside the catalog range. Both formats appear in all four categories without exception.",
    },
    {
      h2: "Where to keep the bottle at home",
      p: "Once a delivery reaches a house in Belen, storage takes one sentence: keep the bottle sealed until first use, hold it at room temperature, and keep it away from direct sunlight. A cupboard or pantry shelf does the job without any special handling. The oil does not require refrigeration, and keeping the bottle upright with the cap screwed tight protects the label, which carries the batch number needed for lab paperwork. A drawer works as well as a cupboard for storage.",
    },
    {
      h2: "Certificates of Analysis, on request",
      p: "Every production batch is third-party tested, and the resulting Certificate of Analysis is keyed to the batch number printed on the bottle label. The report lists the measured cannabinoid values and includes screens for heavy metals, mycotoxins, pesticides and residual solvents. It is available on request rather than posted publicly: a Belen customer emails support with the product name and batch number, and the matching document comes back by email. The same document serves every bottle from the named run.",
    },
    {
      h2: "Sending a bottle back within 14 days",
      p: "The return window opens on the delivery date and runs 14 days. Within it, a bottle can go back if it is still sealed and unused, and the refund arrives as store credit for any of the eight oils. Those conditions are the whole policy, and they apply to a Belen address exactly as they apply to Albuquerque, Los Lunas or any other point in the delivery area. The buyer covers the return postage. The policy text is the same at every checkout.",
    },
  ],
  "bernalillo-nm": [
    {
      h2: "Bernalillo at the junction of US 550",
      p: "Bernalillo is a town in Sandoval County served by ZIP code 87004, sitting on the Rio Grande north of Albuquerque. US 550 begins in Bernalillo and heads north from there, while NM 313, Camino del Pueblo, connects the town to Albuquerque and continues north through Santa Ana Pueblo. The town sits on the corridor between Albuquerque and Santa Fe, and orders from it run on the standard catalog terms. Santa Ana Pueblo lies further north along NM 313.",
    },
    {
      h2: "North on NM 313 to Albuquerque",
      p: "NM 313 carries traffic south from Bernalillo into Albuquerque, and the interstate parallels the corridor a short distance east. For an online order the direction reverses: the parcel leaves the warehouse and travels north to a 87004 address, usually within the same tracked window of 2 to 7 days that covers the whole delivery area. The distance is short enough that the delivery experience matches a metro address in nearly all respects. Carrier scans update the link until the parcel is delivered.",
    },
    {
      h2: "Delivery to addresses in ZIP 87004",
      p: "An order bound for Bernalillo is priced for postage at checkout from the weight, the dimensions and the delivery address, with the figure shown before payment. Dispatch typically follows the order within 2 business days. The tracked transit leg then runs 2 to 7 days, and the emailed tracking link lets the customer watch the parcel move. The sequence never varies by neighborhood; one street address reads the same as another. Postage depends on the parcel, never on the product inside.",
    },
    {
      h2: "Eight oils, four categories",
      p: "The shelf offered to Bernalillo customers lists eight cannabinoid oils, all with 9,000mg of total content. Four categories organize the list: full spectrum CBD, broad spectrum CBD, CBG and CBN, with two bottles in each. Exact prices print on every card inside the range from $79.95 to $145.90. Any bottle or combination can be ordered, and a mixed cart checks out as one parcel with one postage calculation. Each category page lists its two bottles with printed prices.",
    },
    {
      h2: "Carrier choice: MCT concentration or liposomal volume",
      p: "Each category pairs the two carriers, and the choice comes down to how the 9,000mg is packaged. The MCT bottle carries 30ml at 300mg per ml, while the liposomal bottle carries 60ml at 150mg per ml. Half the shelf comes in each format, so every category page lists one of each, and the labels print the same total milligrams on both. A Bernalillo shopper compares concentration against volume and nothing else. The strength figures print on both front labels for comparison.",
    },
    {
      h2: "Keeping oil fresh after delivery",
      p: "After the parcel arrives in Bernalillo, the storage rules keep the bottle in good condition: sealed until first use, held at room temperature, and kept away from direct sunlight. An ordinary cupboard satisfies all three. No refrigeration is needed, and the bottle stores best upright with the cap tight. The label stays readable, which matters because it carries the batch number used to request the matching lab report. A shelf inside a closed cabinet works in any season.",
    },
    {
      h2: "A batch number on every Bernalillo bottle",
      p: "Traceability rests on the batch number printed on each label. The number names the production run, and each run has a third-party Certificate of Analysis with measured cannabinoid values and screens for heavy metals, mycotoxins, pesticides and residual solvents. Support sends the report on request, before or after an order, when quoted the number. A bottle delivered to 87004 and a bottle delivered anywhere else from the same batch share the same report. The request process is identical for every category on the shelf.",
    },
    {
      h2: "The conditions for a refund",
      p: "Four conditions govern every return. The request falls within 14 days of the delivery date. The bottle comes back sealed and unused. The refund lands as store credit instead of reversing the original payment. Return postage rests with the buyer. Bernalillo orders follow these four lines exactly as Albuquerque orders do, and the credit can be applied to any bottle on the shelf. The credit lands in an account usable at the same checkout.",
    },
  ],
  "corrales-nm": [
    {
      h2: "Corrales along the river road",
      p: "Corrales is a village in Sandoval County served by ZIP code 87048, just north of Albuquerque on the west bank of the Rio Grande. Corrales Road, numbered NM 448, runs through the village along the river and carries a Scenic and Historic Byway designation. The corridor preserves a rural character inside the metro area, and orders placed from a village address ship on the same standard terms as the rest of the delivery zone. The byway designation covers the road through the village itself.",
    },
    {
      h2: "From the village to the city",
      p: "Corrales Road carries traffic south out of the village into Albuquerque's north side, and NM 448 also connects the community with Rio Rancho to the northwest. An online order runs the same corridor in reverse, from the warehouse to a 87048 address. The distance is small, and the tracked transit window of 2 to 7 days covers it with room to spare. Geography touches the order once, at the postage calculation. The corridor to Rio Rancho heads northwest from the same road.",
    },
    {
      h2: "Shipping to Corrales addresses",
      p: "Postage for a Corrales order is calculated at checkout from the weight of the parcel, its dimensions and the delivery address, and the figure is shown before payment. Orders usually leave the warehouse within 2 business days. The tracked leg runs 2 to 7 days, and the emailed tracking link covers the route. A village address and a metro address move through the same process from payment to doorstep. Payment confirms the order and the warehouse takes it from there.",
    },
    {
      h2: "The catalog behind the checkout",
      p: "Eight oils stand behind the checkout, each holding 9,000mg of total content. The list spans full spectrum CBD, broad spectrum CBD, CBG and CBN, two bottles per category. Prices print to the cent on every product card and run from $79.95 to $145.90 across the shelf. Corrales shoppers can order any bottle or a mix of several, and one cart ships as one parcel under one tracking number. Category pages list both bottles with prices printed to the cent.",
    },
    {
      h2: "Reading the two carrier labels",
      p: "The two formats in each category differ by carrier and volume, and the labels state the difference plainly. The MCT bottle carries 30ml at 300mg per ml, and the liposomal bottle carries 60ml at 150mg per ml. Both print 9,000mg of total content, so the comparison stays on concentration and bottle size. Whichever format a Corrales order selects, the batch documentation behind it follows the same request process. Dividing price by volume gives a per-milliliter figure either way.",
    },
    {
      h2: "Cupboard storage after the box opens",
      p: "When the delivery reaches Corrales, the storage guidance has three parts. Keep the bottle sealed until first use. Hold it at room temperature. Keep it away from direct sunlight. A pantry shelf or kitchen cupboard meets all three with nothing else required, and the oil needs no refrigeration. Storing the bottle upright with the cap tight keeps the label legible, and the label carries the batch number used for lab reports. The seal matters during the return window, so keep it.",
    },
    {
      h2: "Lab paperwork for any batch",
      p: "Every bottle label prints a batch number, and every batch has a third-party Certificate of Analysis waiting behind it. The report lists the measured cannabinoid values for the run and carries screens for heavy metals, mycotoxins, pesticides and residual solvents. It is available on request: a Corrales customer emails support with the product name and the batch number, and the document for that exact run arrives by email. Support matches the number to the run and replies by email.",
    },
    {
      h2: "Returns handled in store credit",
      p: "A return from Corrales follows the catalog policy without local variation. The window is 14 days from the delivery date, the bottle must be sealed and unused, store credit is the refund form, and the customer pays to ship it back. Credit from a completed return can go toward any of the eight oils, and the four conditions apply identically to every other community in the delivery area. The credit can fund any later order from the same shelf.",
    },
  ],
  "edgewood-nm": [
    {
      h2: "Edgewood on the I-40 corridor east",
      p: "Edgewood lies primarily in Santa Fe County under ZIP code 87015, roughly 28 to 33 miles east of Albuquerque along Interstate 40. The town reaches I-40 at exit 187, and Historic Route 66 runs alongside the same corridor. NM 344 also appears in the road network around the community. Orders placed from an Edgewood address use the same catalog and the same delivery terms as the rest of the covered area. NM 344 also reaches the community from the surrounding road grid.",
    },
    {
      h2: "The drive west into Albuquerque",
      p: "I-40 carries traffic west from Edgewood down into Albuquerque, the route most residents drive when they head into the city. Freight follows the same interstate in reverse, which puts an Edgewood delivery on a main lane rather than a side road. The checkout treats the distance as one input among several: the delivery address helps set the postage figure quoted before payment, and the tracked window of 2 to 7 days absorbs the mileage. The interstate carries traffic between the two points daily.",
    },
    {
      h2: "Parcels bound for ZIP 87015",
      p: "An Edgewood order is handled in sequence. Checkout calculates the postage from the parcel weight, its dimensions and the delivery address, and shows the total before payment. Dispatch usually occurs within 2 business days. The carrier then moves the parcel through 2 to 7 days of tracked transit, with a link emailed at shipment so the customer can follow the trip up the corridor to 87015. The address also decides the final delivery leg after transit.",
    },
    {
      h2: "Nine thousand milligrams, eight ways",
      p: "The catalog offers eight oils, every one of them with 9,000mg of total content. Full spectrum CBD, broad spectrum CBD, CBG and CBN organize the shelf into four categories of two bottles each. Prices print exactly, from $79.95 to $145.90 across the range, with no adjustment for an Edgewood address. Shoppers there can order one bottle or several categories at once, all under the same checkout. Any pair of bottles from two categories shares one parcel.",
    },
    {
      h2: "Deciding between the two formats",
      p: "Every category gives Edgewood shoppers the same format decision. The MCT bottle concentrates the total at 300mg per ml in 30ml; the liposomal bottle spreads the same 9,000mg across 60ml at 150mg per ml. Milligram totals match, so the labels differ only in strength per milliliter and bottle size. Both formats carry the same printed price range and the same batch report process on request. Both labels print their numbers where a buyer can check them.",
    },
    {
      h2: "Storage notes for a dry climate",
      p: "Storage advice after an Edgewood delivery is three lines long. Keep the bottle sealed until first use, keep it at room temperature, and keep it out of direct sunlight. A closed cupboard meets all three, and no refrigeration is required. Standing the bottle upright with the cap tight protects the label, and the label matters later because its batch number is the reference support needs to send the matching lab report. The cupboard stays the recommended spot through every season.",
    },
    {
      h2: "The report behind the batch number",
      p: "Each label prints a batch number that names one production run, and each run carries a third-party Certificate of Analysis. The report lists measured cannabinoid values and screens for heavy metals, mycotoxins, pesticides and residual solvents. It is not posted as a public link; it goes out on request by email when a customer quotes the product name and batch number, whether the request comes before an order or months after delivery. The report header repeats the batch number for confirmation.",
    },
    {
      h2: "What happens if an order comes back",
      p: "Returns from Edgewood run on the catalog rules. The window is 14 days from the delivery date, the bottle must arrive sealed and unused, the refund comes through as store credit, with the customer covering return postage. The credit applies to any of the eight oils. The distance east does not change the policy; the same four conditions cover every address from this town to downtown Albuquerque. Store credit from a return covers any future bottle choice.",
    },
  ],
  "south-valley-nm": [
    {
      h2: "The South Valley, unincorporated Bernalillo County",
      p: "The South Valley is an unincorporated stretch of Bernalillo County south of Albuquerque, covered by ZIP code 87105. The Postal Service uses Albuquerque for addresses in the 87105 area, so the mailing address reads one way while the jurisdiction reads another. The area sits inside the same delivery zone as the city itself, and an order placed from a South Valley address moves through the standard checkout on the standard terms. The distinction shows up on paperwork more than on parcels.",
    },
    {
      h2: "South of the city center",
      p: "The South Valley begins just past the southern edge of the city, close enough that the commute into central Albuquerque is short. For shipping purposes the location behaves like an in-city address: the delivery route is a metro route, and the tracked transit window of 2 to 7 days matches the city standard. The checkout sees only the street address in 87105, which helps set the postage figure quoted before payment. An order placed there is a metro order in every respect.",
    },
    {
      h2: "How 87105 addresses receive orders",
      p: "Orders to the 87105 ZIP code follow the same sequence as any other. The postage is calculated at checkout from the parcel weight, the dimensions and the delivery address, and the figure appears before payment. Dispatch usually follows within 2 business days, and the tracked transit leg runs 2 to 7 days. The tracking link emailed after shipment covers the last miles to the door like every other delivery. Every step from payment to doorstep runs on the same schedule.",
    },
    {
      h2: "The full catalog, category by category",
      p: "South Valley shoppers can order from the complete shelf. Eight oils, all at 9,000mg per bottle, divide into full spectrum CBD, broad spectrum CBD, CBG and CBN, with two bottles per category. Prices print to the cent, ranging from $79.95 to $145.90. Every category page lists an MCT bottle and a liposomal bottle, and any mix of bottles from the four categories can travel together in one parcel. A single cart can carry one bottle or all eight.",
    },
    {
      h2: "MCT versus liposomal, in numbers",
      p: "The carrier comparison is arithmetic. An MCT bottle holds 30ml at 300mg per ml; a liposomal bottle holds 60ml at 150mg per ml. Dividing the printed price by 30 or by 60 gives a per-milliliter figure for either format, and multiplying the strength by the volume returns the same 9,000mg total both times. The choice is concentration against volume, and the labels print everything needed to make it. Price divided by milligrams gives a second way to compare.",
    },
    {
      h2: "Sealed, room temperature, out of the sun",
      p: "Storage after delivery is six words long: sealed, room temperature, out of sunlight. The bottle keeps until first use with the seal intact, and a cupboard or pantry shelf holds it at a steady temperature away from the windows. No refrigeration is required. Keeping the bottle upright with the cap tight protects the label, which carries the batch number a customer needs for the matching lab report. A bottle kept this way stays as shipped until first use.",
    },
    {
      h2: "Every batch report available by email",
      p: "The batch number printed on each label connects a bottle to a specific production run, and each run has a third-party Certificate of Analysis. The report carries a potency panel with measured cannabinoid values plus screens for heavy metals, mycotoxins, pesticides and residual solvents. It goes out on request: a South Valley customer emails support with the product name and batch number, and the report for that run arrives by email. The report covers the named run and nothing else beside it.",
    },
    {
      h2: "Fourteen days from the delivery date",
      p: "The return policy gives every order 14 days from the delivery date. Within that window a bottle can be returned sealed and unused, with the refund issued as store credit and the return postage paid by the customer. The credit can be spent on any of the eight oils on the shelf. An unincorporated address in Bernalillo County follows the same four conditions as an address inside the city limits. Every line of the policy prints the same for the area.",
    },
  ],
  "north-valley-nm": [
    {
      h2: "The North Valley beside the Rio Grande",
      p: "The North Valley is the stretch of Bernalillo County just north of downtown Albuquerque, with ZIP codes 87107 and 87114 covering its addresses. The area runs along the Rio Grande, and its tree-lined roads and older properties give it a character distinct from the grid on the east side of the river. Orders from a North Valley address ship through the standard checkout on the same terms as the rest of the zone. Both ZIP codes appear across the addresses from downtown northward.",
    },
    {
      h2: "Between downtown and the river villages",
      p: "The North Valley sits between central Albuquerque and the village communities further north along the river, which keeps delivery routes short. A parcel bound for 87107 or 87114 usually spends its tracked days inside the metro area. The delivery address enters the order at one point, the postage calculation at checkout, and from there the sequence is the standard one: dispatch, tracking, doorstep. The short run from the warehouse keeps the parcel inside one carrier network the whole way.",
    },
    {
      h2: "Checkout and transit for 87107 and 87114",
      p: "Checkout works out the postage for a North Valley order from the weight of the parcel, its dimensions and the delivery address, and shows the figure before payment. Parcels usually leave the warehouse within 2 business days. The tracked transit leg runs 2 to 7 days, and the emailed tracking link follows the parcel to the door. Both ZIP codes move through the same process without distinction. The same figure rules both ZIP codes without any adjustment.",
    },
    {
      h2: "What an order can contain",
      p: "An order from the North Valley can hold any of the eight oils in the catalog, each with 9,000mg of total content. The shelf covers full spectrum CBD, broad spectrum CBD, CBG and CBN, two bottles per category, with prices from $79.95 to $145.90 printed to the cent. One bottle travels alone; several bottles from different categories travel together in a single parcel under one tracking number. Prices on the cards apply at checkout with no local change.",
    },
    {
      h2: "Per-milliliter strength across two bottles",
      p: "The two carriers present the same total at different strengths. The MCT bottle holds 30ml at 300mg per ml, and the liposomal bottle holds 60ml at 150mg per ml, so the milligrams per milliliter halve as the volume doubles. Both labels print the 9,000mg total, which is the constant across every category on the shelf. The choice between bottles is volume and concentration, with content held equal. Every category page repeats the pair with its own prices.",
    },
    {
      h2: "Putting the bottle away properly",
      p: "Once a delivery lands in the North Valley, the bottle goes into storage on three conditions: sealed until first use, room temperature, and away from direct sunlight. A kitchen cupboard or a shelf in a closed pantry satisfies all of them, and no refrigeration is needed. An upright bottle with a tight cap keeps its label readable, and the label holds the batch number used to request lab paperwork. The label also prints the total content for reference.",
    },
    {
      h2: "Checking a batch before or after ordering",
      p: "Every production batch is tested by a third-party laboratory, and the resulting Certificate of Analysis is keyed to the batch number on the label. The report prints measured cannabinoid values plus screens for heavy metals, mycotoxins, pesticides and residual solvents. A North Valley shopper can ask for the document before paying or after the parcel arrives; either way, the batch number is the only reference support needs. Support answers each request with the matching document by email.",
    },
    {
      h2: "The sealed-and-unused return standard",
      p: "Returns hold to one standard across the delivery area. The window runs 14 days from delivery, the bottle must come back sealed and unused, the refund settles as store credit, and return postage is the customer's to cover. A North Valley order follows those conditions like any other, and the store credit from a completed return can be applied to any bottle in the catalog, from CBD to CBN. Store credit applies at the same checkout on the next order.",
    },
  ],
  "los-ranchos-nm": [
    {
      h2: "Los Ranchos, a village inside the metro",
      p: "Los Ranchos de Albuquerque is an incorporated village in Bernalillo County, sitting in the North Valley along the Rio Grande, and it was incorporated in 1958. Its addresses fall under ZIP codes 87107 and 87114. Albuquerque surrounds the village on three sides, which makes it one of the most central locations in the delivery area. Orders from a Los Ranchos address run through the standard checkout on standard terms. The river runs along the village edge in the valley.",
    },
    {
      h2: "Surrounded by Albuquerque on three sides",
      p: "The village sits inside the city's outline on three of four sides, so a parcel bound for Los Ranchos travels a metro route from the warehouse to the door. The delivery address in 87107 or 87114 helps set the postage figure at checkout, and the tracked window of 2 to 7 days covers the short distance easily. The village status changes nothing about how an order is packed, priced or delivered. The village address gets metro handling from dispatch through delivery.",
    },
    {
      h2: "Delivering to the 87107 and 87114 belt",
      p: "Los Ranchos shares its ZIP codes with the surrounding North Valley, and delivery works the same way across the belt. Postage is calculated at checkout from the parcel weight, its dimensions and the address, with the figure shown before payment. Dispatch usually happens within 2 business days, and the tracked leg takes 2 to 7 days. The emailed tracking link covers the parcel until it reaches the village. Both codes behave the same way at checkout and in transit.",
    },
    {
      h2: "Choosing from the eight-bottle catalog",
      p: "The catalog holds eight oils, each bottle carrying 9,000mg of total content, organized as full spectrum CBD, broad spectrum CBD, CBG and CBN with two bottles apiece. Product cards print exact prices from $79.95 to $145.90. A Los Ranchos shopper can compare the four categories, add any bottles to a cart, and check out once; the shipment travels under a single tracking number whatever the mix. Printed totals on the labels read 9,000mg on every bottle.",
    },
    {
      h2: "Carrier and volume, compared side by side",
      p: "Both carriers appear once in each category. The MCT bottle holds 30ml at 300mg per ml, and the liposomal bottle holds 60ml at 150mg per ml, so the same 9,000mg total sits in a small concentrated bottle or a larger one at half the strength per milliliter. Printed labels state the numbers directly, and the batch report process behind either format runs through the same request by batch number. The per-milliliter figures print beside the volumes on the labels.",
    },
    {
      h2: "After the delivery: the kitchen cupboard",
      p: "Storage in Los Ranchos needs no special arrangement. Keep the bottle sealed until first use, hold it at room temperature, and keep it out of direct sunlight. A cupboard, a drawer or a pantry shelf meets all three conditions, and refrigeration is unnecessary. Standing the bottle upright with the cap tight protects the label, which carries the batch number that connects the bottle to its lab report. The sealed bottle keeps until opened without any special arrangements.",
    },
    {
      h2: "Batch numbers and their matching reports",
      p: "A batch number printed on a label names one production run, and one report belongs to each run. The third-party Certificate of Analysis carries a potency panel with measured cannabinoid values and screens for heavy metals, mycotoxins, pesticides and residual solvents. Los Ranchos customers request it by email with the product name and batch number, before purchase or after delivery, and the document comes back the same way. Any bottle can be checked this way before the first order.",
    },
    {
      h2: "Return postage and the 14-day clock",
      p: "The return clock starts on the day the parcel is delivered and runs 14 days. Inside that window the bottle can be returned sealed and unused, store credit is the refund form, and the customer pays to ship it back. Village boundaries make no difference to the policy; an order delivered to Los Ranchos follows the same four conditions as one delivered anywhere else in the delivery area. Fourteen days give room for a decision after the parcel lands.",
    },
  ],
  "tijeras-nm": [
    {
      h2: "Tijeras in its canyon",
      p: "Tijeras is a village in Bernalillo County served by ZIP code 87059, lying in Tijeras Canyon where the Sandia and Manzano ranges meet. Interstate 40 reaches the village at exit 175, and Historic Route 66 runs along the same corridor, roughly 15 to 20 miles east of Albuquerque. The canyon setting puts the village at the mountain end of the delivery zone, and orders from it follow the standard catalog terms. The village sits right where the two mountain ranges meet.",
    },
    {
      h2: "West through the canyon to the city",
      p: "I-40 threads Tijeras Canyon westward out of the mountains and down into Albuquerque, a route the village shares with cross-state freight. A parcel bound for 87059 rides the same corridor in the uphill direction. At checkout the delivery address helps set the postage figure, and the tracked transit window of 2 to 7 days covers the canyon miles. The mountain location changes the scenery, not the terms. Cross-state freight shares the interstate with local traffic every day.",
    },
    {
      h2: "Delivery across the 87059 ZIP code",
      p: "An order addressed to Tijeras is calculated for postage at checkout from the parcel weight, its dimensions and the delivery address. The figure shows before payment. Dispatch usually occurs within 2 business days, and the tracked leg runs 2 to 7 days from the warehouse to the canyon. A tracking link emailed at shipment lets the customer follow the parcel through the final miles to the village. The emailed link shows every scan between dispatch and delivery.",
    },
    {
      h2: "The cannabinoid oils available to order",
      p: "The shelf behind the checkout lists eight oils, all carrying 9,000mg per bottle. Full spectrum CBD, broad spectrum CBD, CBG and CBN make up the four categories, with two bottles in each, and prices print from $79.95 to $145.90 to the cent. Tijeras shoppers can order a single bottle or a selection across categories; either way the parcel ships under one calculated postage figure and one tracking number. All four categories list their two bottles with exact prices.",
    },
    {
      h2: "Concentrated MCT or spread-out liposomal",
      p: "The two formats in each category split the shelf evenly. An MCT bottle holds the 9,000mg total in 30ml, giving 300mg per ml; a liposomal bottle holds the same total in 60ml, giving 150mg per ml. The printed totals match across both, so a Tijeras order chooses between a smaller concentrated bottle and a larger one at half the strength per milliliter, with the batch documentation identical either way. Both bottles in a pair answer to the same category name.",
    },
    {
      h2: "Storing the parcel contents",
      p: "Once a delivery reaches Tijeras, the storage rules are short. The bottle stays sealed until first use, holds at room temperature, and sits away from direct sunlight. A cupboard or pantry shelf covers all three without equipment, and refrigeration is not required. Keeping the bottle upright with the cap tight preserves the label, and the label carries the batch number that support needs for lab paperwork. A shelf inside a cabinet keeps light and heat away together.",
    },
    {
      h2: "Documentation keyed to each batch",
      p: "Third-party testing produces a Certificate of Analysis for each production batch, and the report is keyed to the batch number printed on the bottle label. The document lists the measured cannabinoid values and screens for heavy metals, mycotoxins, pesticides and residual solvents. A Tijeras customer can request it by email with the product name and batch number, before ordering or after the parcel arrives, and receive the exact run report. The request works the same before an order and after one.",
    },
    {
      h2: "If a Tijeras order needs a return",
      p: "Returns follow the catalog policy from canyon to river valley alike. Returns run 14 days from the delivery date on bottles that stay sealed and unused, with store credit as the refund credit, and the customer pays the return postage. The credit can be put toward any of the eight oils. No address in the delivery area, Tijeras included, carries a different or additional procedure. The same four conditions cover the canyon villages and the valley.",
    },
  ],
  "placitas-nm": [
    {
      h2: "Placitas on the northern Sandia slopes",
      p: "Placitas sits in Sandoval County under ZIP code 87043, on the northern slopes of the Sandia Mountains just north of Bernalillo, between Albuquerque and Santa Fe. NM 165 provides access through the community. The location puts it at the northern edge of the metro delivery area, and an order placed from a Placitas address moves through the same checkout and the same published terms as every other address. The slopes give the community a setting apart from the valley floor.",
    },
    {
      h2: "South to Bernalillo and beyond",
      p: "From Placitas the road runs south to Bernalillo, and from there NM 313 and the interstate corridors lead into Albuquerque. A parcel bound for 87043 rides the network in the opposite direction, north out of the metro and up to the slopes. The delivery address enters the order at the postage calculation, and the tracked window of 2 to 7 days covers the distance the same way it covers a cross-town shipment. NM 313 runs from Bernalillo straight into the city grid.",
    },
    {
      h2: "Shipping to ZIP 87043",
      p: "Postage for a Placitas order is worked out at checkout from the weight of the parcel, its dimensions and the delivery address, and the figure appears before payment is taken. Dispatch usually happens within 2 business days. The carrier then carries the parcel through 2 to 7 days of tracked transit, with an emailed link showing each scan until the parcel reaches the door along the slope roads. Payment seals the order and starts the dispatch clock from there.",
    },
    {
      h2: "Eight oils and their four categories",
      p: "The orderable shelf lists eight oils, every bottle at 9,000mg of total content. Full spectrum CBD, broad spectrum CBD, CBG and CBN form the four categories, two bottles each, and prices print exactly, from $79.95 to $145.90. Placitas shoppers can compare the categories, order one bottle or several, and check out in one pass; the shipment leaves as a single parcel under a single tracking number. Every price on the cards is the checkout price as well.",
    },
    {
      h2: "The carrier question at checkout",
      p: "Each category asks the same carrier question. In MCT form the total sits in 30ml at 300mg per ml; in liposomal form it fills 60ml at 150mg per ml. The printed 9,000mg total is identical in both, so the decision rests on strength per milliliter against volume in the bottle. Prices for both formats sit inside the catalog range, and either choice carries the same batch documentation on request. The two formats print the same exact total across all categories.",
    },
    {
      h2: "Room-temperature storage, away from sunlight",
      p: "The storage instructions after a Placitas delivery are brief. Keep the bottle sealed until first use, keep it at room temperature, and keep it away from direct sunlight. A cupboard or a closed shelf meets the three conditions, and no refrigeration is needed. An upright bottle with a tight cap keeps the label readable, and that label holds the batch number used to request the matching lab report. The batch number stays readable as long as the label does.",
    },
    {
      h2: "A COA for the exact batch",
      p: "A Certificate of Analysis exists for each production batch, matched to the batch number printed on the bottle. The report opens with measured cannabinoid values and continues through screens for heavy metals, mycotoxins, pesticides and residual solvents. It is available on request rather than posted publicly: a Placitas customer emails the product name and batch number to support, before or after ordering, and the document arrives by email. Support replies by email with the report for the named run.",
    },
    {
      h2: "Returns: the short version",
      p: "The short version of the return policy has four parts. Fourteen days from the delivery date. Sealed and unused. Store credit rather than a card refund. Return postage paid by the customer. Placitas orders follow the four parts exactly as orders from Albuquerque or Bernalillo do, and the credit from a completed return can be spent on any bottle in the eight-oil catalog. The window, the seal and the credit apply identically at every address.",
    },
  ],
  "bosque-farms-nm": [
    {
      h2: "Bosque Farms on NM 47",
      p: "Bosque Farms is a village in Valencia County served by ZIP code 87068, lying in the Rio Grande Valley about 20 miles south of Albuquerque and 5 to 6 miles north of Los Lunas. NM 47 runs through the village, connecting it with Albuquerque to the north and Los Lunas to the south. Orders from the village ship on the standard catalog terms used across the delivery area. The connecting road keeps the village tied to both neighbors.",
    },
    {
      h2: "Between Albuquerque and Los Lunas",
      p: "The village sits on the river-valley road between the city and the Los Lunas side of the county, with NM 47 tying all three together. For an online order the position works in favor of delivery: the route is established, and the tracked transit window of 2 to 7 days covers the miles with the margin the policy already allows. The checkout turns the address into a postage figure and nothing more. The position makes the village a natural stop between the two.",
    },
    {
      h2: "Getting a parcel to 87068",
      p: "A Bosque Farms order is calculated for postage at checkout from the parcel weight, its dimensions and the delivery address, with the figure displayed before payment. Dispatch usually takes place within 2 business days. The carrier takes the parcel for 2 to 7 days of tracked transit, and the tracking link emailed at shipment follows it along the river road to a 87068 address. Each scan from dispatch to delivery shows up in the online tracking record.",
    },
    {
      h2: "The shelf: CBD, CBG and CBN",
      p: "The shelf available to Bosque Farms shoppers holds eight oils at 9,000mg per bottle. Four categories organize it: full spectrum CBD, broad spectrum CBD, CBG and CBN, two bottles each, with prices printing to the cent from $79.95 to $145.90. Any combination can go into one cart and ship as one parcel, with a single calculated postage figure and a single tracking number for the shipment. The eight cards print everything a comparison needs before checkout.",
    },
    {
      h2: "Two bottle sizes, same total content",
      p: "The format pair repeats through every category. The MCT bottle holds the total in 30ml at 300mg per ml; the liposomal bottle holds it in 60ml at 150mg per ml. Both labels print 9,000mg, so the difference shows up in the strength per milliliter and the volume on the shelf, not in content. A Bosque Farms order gets the same pair of choices in CBD, CBG and CBN alike. The pair appears once on every category page in the catalog.",
    },
    {
      h2: "Receiving the order and storing it",
      p: "When the parcel reaches Bosque Farms, storage keeps to three rules: the bottle stays sealed until first use, it holds at room temperature, and it stays away from direct sunlight. A pantry shelf or cupboard covers all three, and refrigeration is unnecessary. The bottle stores best upright with the cap tight, keeping the label legible for the batch number that lab paperwork depends on. A bottle held upright and sealed keeps until the day it opens.",
    },
    {
      h2: "Batch numbers open the lab report",
      p: "The batch number on each label is the key to the batch paperwork. Every production run carries a third-party Certificate of Analysis listing measured cannabinoid values alongside screens for heavy metals, mycotoxins, pesticides and residual solvents. A Bosque Farms customer requests the report by emailing the product name and batch number to support, before ordering or after delivery, and the document for that exact run returns by email. The report belongs to the run, so any bottle from it matches.",
    },
    {
      h2: "The return policy in four rules",
      p: "Four rules govern a return from Bosque Farms, the same four that govern every address in the area. The request comes within 14 days of the delivery date. The bottle is sealed and unused. The refund is issued as store credit. Postage for the return is a customer cost. Credit from a completed return can be spent on any of the eight oils in the catalog. The four rules print the same for every address on the map.",
    },
  ],
  "cedar-crest-nm": [
    {
      h2: "Cedar Crest in the Sandia foothills",
      p: "Cedar Crest lies in the eastern part of Bernalillo County under ZIP code 87008, east of Albuquerque along the base of the Sandia Mountains. The Turquoise Trail, NM 14, reaches the community from the south, the scenic route that connects the area toward Santa Fe. The foothill location puts Cedar Crest at the mountain end of the delivery zone, on the same catalog and the same terms as the valley addresses. The byway continues north from the community toward Santa Fe.",
    },
    {
      h2: "Down the mountain to Albuquerque",
      p: "The roads out of Cedar Crest run west down out of the foothills toward Albuquerque, connecting the community to the city in a single climb and descent. A parcel bound for 87008 rides the network the same way, uphill at the end of its journey. The checkout handles the location as a delivery address that helps set the postage figure; from dispatch onward the standard tracked window applies. The route is the same one residents drive for work.",
    },
    {
      h2: "Transit and tracking for ZIP 87008",
      p: "An order addressed to Cedar Crest is priced for postage at checkout from the weight, the dimensions and the delivery address, and the figure shows before payment. Dispatch usually comes within 2 business days of the order being placed. The tracked transit leg takes 2 to 7 days, and the emailed tracking link marks each scan as the parcel climbs toward a 87008 address in the foothills. Nothing about the foothill address changes the postage rules or window.",
    },
    {
      h2: "What goes into a Cedar Crest cart",
      p: "Eight oils are on the shelf, each at 9,000mg per bottle, arranged as full spectrum CBD, broad spectrum CBD, CBG and CBN with two bottles apiece. Prices print to the cent, from $79.95 to $145.90 across the catalog. A Cedar Crest cart can hold one bottle or a mix from several categories, and everything checks out together as one parcel with one tracking number. The mix can include both carriers and several categories together in one parcel.",
    },
    {
      h2: "300mg per ml or 150mg per ml",
      p: "The strength per milliliter is the clearest difference between the two carriers. The MCT bottle holds 30ml at 300mg per ml, and the liposomal bottle holds 60ml at 150mg per ml, with the same 9,000mg printed on both labels. One format concentrates the total; the other spreads it across twice the volume. Each category lists one of each, so the comparison repeats on every category page. The printed volumes, 30ml and 60ml, sit beside the strength figures.",
    },
    {
      h2: "Storage guidance for the bottle",
      p: "After a delivery reaches Cedar Crest, the bottle goes into storage under three conditions: sealed until first use, room temperature, and away from direct sunlight. A cupboard or a closed shelf in any foothill house meets them without equipment. Refrigeration is not part of the guidance. An upright bottle with a tight cap keeps the label readable, and the label carries the batch number for lab paperwork. The label stays the reference point for any batch question later.",
    },
    {
      h2: "From batch number to lab report",
      p: "Each production batch receives third-party testing, and the resulting Certificate of Analysis is keyed to the batch number printed on the bottle label. The report lists the measured cannabinoid values and carries screens for heavy metals, mycotoxins, pesticides and residual solvents. A Cedar Crest customer can request the exact document by emailing support the product name and batch number, whether before an order or after delivery. The report describes that run and every bottle drawn from it.",
    },
    {
      h2: "Fourteen days, sealed and unused",
      p: "The return terms for Cedar Crest match the terms everywhere else in the delivery area. The window is 14 days from the delivery date. The bottle must come back sealed and unused. The refund comes through as store credit, with the customer covering return postage. Store credit from a completed return applies to any of the eight oils, from the CBD categories to CBG and CBN. The credit then applies across the whole catalog afterward.",
    },
  ],
  "sandia-park-nm": [
    {
      h2: "Sandia Park along the Turquoise Trail",
      p: "Sandia Park lies in the eastern part of Bernalillo County under ZIP code 87047, east of Albuquerque along the base of the Sandia Mountains, further north on NM 14, the Turquoise Trail that connects the city with Santa Fe. The community sits next to Cedar Crest, and the two share the mountain-end position in the delivery zone. Orders from Sandia Park follow the standard catalog terms, start to finish. The byway connects the community down toward the city as well.",
    },
    {
      h2: "The route from the heights into town",
      p: "NM 14 carries traffic down from the Sandia Park area toward the Albuquerque side, a route residents use for work and errands in the city. A parcel bound for 87047 runs the same corridor at the end of its trip. The delivery address helps set the postage figure at checkout, and from dispatch onward the tracked window of 2 to 7 days applies like it does across the entire area. The corridor serves commuters and delivery vehicles heading in both directions.",
    },
    {
      h2: "Orders addressed to 87047",
      p: "A Sandia Park order is handled in the standard sequence. Checkout calculates the postage from the parcel weight, its dimensions and the delivery address, and displays the figure before payment is taken. Dispatch usually goes out within 2 business days. The carrier then moves the parcel through 2 to 7 days of tracked transit, and the emailed tracking link follows it to the door in the 87047 area. The link marks the parcel from dispatch to the final stop.",
    },
    {
      h2: "Catalog options for Sandia Park buyers",
      p: "Sandia Park buyers can order from all eight oils, every bottle carrying 9,000mg of total content. The shelf divides into full spectrum CBD, broad spectrum CBD, CBG and CBN, two bottles per category, with prices printing exactly from $79.95 to $145.90. A cart can hold a single bottle or a combination across the categories, and the checkout treats the contents as one parcel with one tracking number. Category pages pair the two bottles with their printed prices.",
    },
    {
      h2: "How the two carriers differ",
      p: "The carrier difference is volume and strength. The MCT bottle holds 30ml at 300mg per ml, and the liposomal bottle holds 60ml at 150mg per ml, with the printed 9,000mg total identical on both labels. Halving the strength per milliliter doubles the volume, and that is the whole of the difference; the extraction, the category and the batch paperwork stay the same whichever format a Sandia Park order selects. The strength halves, the volume doubles, and the total holds steady.",
    },
    {
      h2: "Keeping a bottle in good condition",
      p: "Storage keeps a bottle in good condition with three instructions. Keep it sealed until first use. Keep it at room temperature. Store it away from direct sunlight. A cupboard, a pantry shelf or a drawer satisfies all three, and no refrigeration is part of the guidance. An upright bottle with the cap tight protects the label, which prints the batch number that connects the bottle to its lab report. A bottle stored this way keeps until the first opening.",
    },
    {
      h2: "Certificate of Analysis on request",
      p: "The Certificate of Analysis for a batch is available on request, and the batch number printed on the label is the reference support needs to send the right document. The report lists the measured cannabinoid values for the run and screens for heavy metals, mycotoxins, pesticides and residual solvents. A Sandia Park customer can request it before ordering or after the parcel arrives, and it comes back by email. The potency panel and the safety screens arrive in one document.",
    },
    {
      h2: "The terms of a store-credit refund",
      p: "A return from Sandia Park is refunded in store credit under the catalog terms. The request must fall within 14 days of the delivery date, the bottle must be sealed and unused, and the customer covers the return postage. The credit can be applied to any of the eight oils on the shelf. The mountain location changes none of the conditions; the policy reads the same for every address. Any request inside the window gets the same handling as any other.",
    },
  ],
};
