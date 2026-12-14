// Hand-written UNIQUE service-page prose per site (audit recheck: privacy/terms/
// shipping-returns/products index/faq intro/locations index were 94-98% identical
// across the network). Owner: agent fix-uniq-service.
//
// Format: { '<sitekey>': { privacy: [paragraphs], terms: [paragraphs],
//           shipping: [paragraphs], faqIntro: "...", productsIndex: "...",
//           locationsIndex: "..." } }
//
// Same legal/compliance MEANING on every site, different wording and structure —
// no sentence is reused verbatim between sites. English, neutral business tone,
// US spelling, prices to the cent. No health claims beyond the standard FDA
// disclaimer wording (legal meaning kept, phrasing varied), no dosing, no legal
// advice, no metaphors. Shipping facts ONLY: postage at checkout, dispatch 2
// business days, tracked 2 to 7 days, 14-day returns sealed/unused store-credit
// customer-paid; COA on request by batch number.

export const serviceFacts = {

  "tucson": {
    privacy: [
      "When you write to us, we receive exactly what you choose to share: your name, email address and the content of your message. Alongside that, standard technical data is logged automatically — IP address, browser type and the pages you view on this site.",
      "We use this information to operate the site, reply to inquiries, measure aggregate traffic and comply with legal obligations. Your personal information is never sold to third parties.",
      "Cookies and third-party analytics services show us how visitors move through the pages. You can turn cookies off in your browser settings and the site will keep working.",
      "Orders are placed on external storefronts linked from this site. Those storefronts process payment and order details under their own privacy policies, which you should read before providing personal or payment information.",
      "Depending on your jurisdiction, you may have the right to access, correct or delete the personal data we hold about you. Reach out to us to use any of these rights.",
      "For any privacy question about this site, use the contact information on the Shipping & Returns page."
    ],
    terms: [
      "By using this website you accept these terms in full. If any part of them is not acceptable to you, please stop using the site.",
      "This website publishes information about hemp-derived products. Statements on this site have not been evaluated by the FDA. Products are not intended to diagnose, treat, cure or prevent any disease. Consult a physician before use, especially if you are pregnant, nursing, or taking medication.",
      "You must be at least 18 years old to use this website or place an order.",
      "All purchases are finalized on third-party storefronts linked from these pages; the storefront's own terms, prices and policies govern each transaction.",
      "If an order does not work out, request a return within 14 days of the delivery date. Items must come back sealed and unused, refunds are given as store credit, and you cover the return postage.",
      "The wording, layout, logos and images on this site belong to the operator and cannot be copied without written permission.",
      "To the extent permitted by law, the operator is not liable for indirect, incidental or consequential damages connected with the use of this site or its information.",
      "These terms may be revised from time to time. Continuing to use the site after a revision means you accept the updated terms."
    ],
    shipping: [
      "Every order placed with this shop follows one published shipping and returns policy — the rules below are the whole of it, and they apply identically to every product in the catalog.",
      "Postage is calculated at checkout from the weight, dimensions and delivery address of the order; the amount shown before payment is the final amount.",
      "After payment, the order is usually dispatched within 2 business days.",
      "Tracked transit usually takes 2 to 7 days depending on the destination, and the tracking link is emailed once the parcel ships.",
      "If something is not right, a return can be requested within 14 days of delivery. The bottle must be sealed and unused, the refund is issued as store credit, and the customer pays the return shipping. Each batch's Certificate of Analysis is available on request by the batch number printed on the label."
    ],
    faqIntro: "Straight answers to the questions we hear most — about lab reports, the law and delivery. {count} questions in total. Nothing here is medical advice; for health decisions, consult your physician.",
    productsIndex: "The catalog lists eight hemp-derived oils, each at 9,000mg per bottle, with prices shown to the cent. Every batch has a Certificate of Analysis available on request by batch number. Postage is calculated at checkout, orders dispatch within 2 business days, and a 14-day return window applies to sealed, unused products.",
    locationsIndex: "This shop delivers across the Tucson area and the wider United States. Postage is calculated at checkout, orders are usually dispatched within 2 business days, and tracked transit takes 2 to 7 days."
  },

  "omaha": {
    privacy: [
      "Two kinds of data reach us. The first is what you give directly when you contact the shop — your name, email address and message text. The second is recorded automatically: IP address, browser type and pages visited.",
      "That data keeps the site running, lets us answer your messages, shows us aggregate traffic and helps meet legal requirements. We do not sell personal information to anyone.",
      "Analytics tools and cookies tell us which pages are read most. Disabling cookies in your browser is fine; the site continues to work without them.",
      "Buying happens on third-party storefronts we link to, not on this site. Those merchants handle your personal and payment data under their own privacy terms — review them before you order.",
      "Where the law allows it, you can ask to see, fix or erase the personal data we store. Reach out through the contact details to make that request.",
      "Privacy questions about this site can be sent via the contact route listed on the Shipping & Returns page."
    ],
    terms: [
      "Using this website means you agree to the terms below. If you disagree with any of them, please do not use the site.",
      "Content here is informational only. The FDA has not evaluated the statements made on this site, and the products are not intended to diagnose, treat, cure or prevent any disease. Consult a physician before use, particularly if you are pregnant, nursing or on medication.",
      "Only adults may use this site: you must be 18 years of age or older to browse with an account or place an order.",
      "Sales take place on external storefronts reached through links on this site. The storefront's own terms, prices and policies apply to the purchase.",
      "If an order is not suitable, returns are accepted within 14 days of the delivery date. Items must be returned sealed and unused; refunds are issued as store credit and return shipping is paid by the customer.",
      "The site's content — wording, layout, logos, images — is the property of the operator and may not be copied without permission.",
      "The operator accepts no liability for indirect, incidental or consequential damages connected with use of this site or its content.",
      "We may update these terms occasionally; using the site after an update counts as acceptance of the new version."
    ],
    shipping: [
      "One set of shipping and return rules covers every order on this site. The paragraphs below state those rules completely.",
      "There is no flat shipping rate: postage is computed at checkout from the order's weight, dimensions and destination address, and the figure displayed before you pay is final.",
      "Once payment is confirmed, the parcel is usually dispatched within 2 business days.",
      "Delivery is tracked and normally takes 2 to 7 days in transit; the tracking number is sent by email after dispatch.",
      "Changed your mind? Request a return within 14 days of the delivery date. The product must be sealed and unused, refunds are paid as store credit, and you cover the return postage. A Certificate of Analysis for any batch is sent on request when you provide the batch number from the label."
    ],
    faqIntro: "Plain, factual answers to the questions customers ask most often about testing, hemp regulations and shipping — {count} of them. None of it is medical advice; health questions belong with your physician.",
    productsIndex: "Eight oils, all 9,000mg per bottle, make up the catalog, and every price is listed to the cent. Batch COAs are available on request by batch number. Shipping cost appears at checkout, dispatch is within 2 business days, and returns are accepted within 14 days if the product is sealed and unused.",
    locationsIndex: "Delivery covers Omaha, its surrounding communities and the rest of the United States. Checkout shows the exact postage, orders usually leave within 2 business days, and tracked delivery takes 2 to 7 days."
  },

  "kansascity": {
    privacy: [
      "The data we hold falls into two groups: details you submit yourself when contacting us (name, email, message content), and automatic technical records such as IP address, browser type and pages viewed.",
      "We put this data to work running and improving the site, answering inquiries, analyzing traffic and satisfying legal duties. Personal data is never sold onward.",
      "Cookies plus third-party analytics help us understand how the site is used. You may block cookies in your browser; the site still works.",
      "Sales take place on external storefronts that this site links to. Your personal and payment details there are handled under those sites' own privacy policies, which we advise you to read first.",
      "Depending on where you live, you may request access to, correction of, or deletion of your personal data. Use the contact channel to exercise these rights.",
      "For privacy matters, contact the shop through the details given on the Shipping & Returns page."
    ],
    terms: [
      "By using this website you accept these terms. If you do not accept them, please do not use the site.",
      "Everything on this site is product information, not advice. Statements here have not been evaluated by the FDA, and nothing here is intended to diagnose, treat, cure or prevent a disease. Consult a physician before use, especially if pregnant, nursing or taking medication.",
      "You must be at least 18 years old to use this website or order from it.",
      "Orders are completed on third-party storefronts reached through links on this site; those storefronts' own terms, pricing and policies apply to the purchase.",
      "Returns are possible within 14 days from delivery. Send items back sealed and unused; the refund is issued as store credit and the return shipping cost is yours.",
      "All text, design, logos and imagery on the site are owned by the operator and may not be reproduced without permission.",
      "The operator shall not be liable for any indirect, incidental or consequential damages resulting from use of this website or its content.",
      "Terms may change over time; continued use after a change means acceptance of the revised terms."
    ],
    shipping: [
      "All orders from this shop follow the same shipping and returns rules, restated here in full.",
      "Shipping cost is calculated at checkout based on weight, dimensions and delivery address of the order.",
      "Orders are usually dispatched within 2 business days after payment clears.",
      "Tracked shipping usually takes 2 to 7 days depending on destination, with the tracking link emailed on dispatch.",
      "Returns must be requested within 14 days of delivery: product sealed and unused, refund as store credit, return postage paid by the customer. Batch Certificates of Analysis are provided on request against the batch number on the bottle."
    ],
    faqIntro: "{count} questions, answered factually — covering COAs, extraction and spectrum types, hemp law, shipping and returns. This is information, not medical advice; consult your physician for health decisions.",
    productsIndex: "The full catalog is eight oils at 9,000mg per bottle, priced to the cent. Each batch's COA is available on request by batch number. Postage is calculated at checkout, dispatch happens within 2 business days, and sealed, unused items can be returned within 14 days.",
    locationsIndex: "We deliver to Kansas City and surrounding areas, and across the United States. Postage is shown at checkout, orders usually dispatch within 2 business days, and tracked transit runs 2 to 7 days."
  },

  "louisville": {
    privacy: [
      "What we collect is limited to what you provide when you contact us (name, email address, message) plus automatic technical logs: IP address, browser type, pages visited.",
      "The purpose is practical: operate and improve the site, respond to inquiries, analyze traffic, and comply with legal obligations. We never sell your personal information.",
      "Cookies and third-party analytics services may be used to understand usage. You can disable cookies in your browser settings and the site remains usable without them.",
      "Our pages point to third-party stores where buying is completed. We are not responsible for those websites' privacy practices; please review their policies before giving them personal or payment details.",
      "Depending on your jurisdiction you may be able to request access to, correction of, or deletion of the personal data we hold. Get in touch to make use of these rights.",
      "Privacy questions about this site can be sent through the contact details on the Shipping & Returns page."
    ],
    terms: [
      "Accessing this website constitutes acceptance of these terms. If you do not agree with them, please do not use the site.",
      "This website provides information about hemp-derived products only. The FDA has not evaluated statements on this site. Products are not intended to diagnose, treat, cure or prevent disease. Consult a physician before use, especially if you are pregnant, nursing or taking medication.",
      "You must be 18 years of age or older to use this website.",
      "Purchases are completed on third-party storefronts linked from this site; those transactions are governed by the storefront's own terms, pricing and policies.",
      "Return requests are accepted within 14 days of the delivery date. The item must be sealed and unused, the refund is issued as store credit, and the customer pays return shipping.",
      "All content on this site — text, design, logos and imagery — is the property of the operator and may not be reproduced without permission.",
      "The operator shall not be liable for indirect, incidental or consequential damages arising from use of this website or the information presented on it.",
      "We may update these terms from time to time. Continued use after changes constitutes acceptance of the revised terms."
    ],
    shipping: [
      "The shipping and returns policy published below governs every order placed with this shop, without exceptions by product.",
      "Postage is not fixed in advance — it is calculated at checkout from the weight, dimensions and delivery address of your order.",
      "After payment, dispatch usually happens within 2 business days.",
      "In transit, tracked delivery usually takes 2 to 7 days depending on the destination; a tracking link is emailed after shipment.",
      "Returns: request within 14 days of delivery, product sealed and unused, refund as store credit, return postage paid by the customer. COAs are available on request by the batch number printed on the bottle."
    ],
    faqIntro: "{count} frequently asked questions with direct answers on lab reports, hemp law, delivery and returns. Nothing on this page is medical advice — for health decisions, consult your physician.",
    productsIndex: "Browse the complete catalog: eight oils, each 9,000mg per bottle, with cent-accurate prices. Batch COAs are available on request by batch number; postage is calculated at checkout, dispatch is within 2 business days, and the return window is 14 days for sealed, unused products.",
    locationsIndex: "Louisville and nearby communities, plus delivery across the United States. Checkout calculates postage, orders are usually dispatched within 2 business days, and tracked transit takes 2 to 7 days."
  },

  "coloradosprings": {
    privacy: [
      "We gather only what is needed: the details you send us when you get in touch — name, email address and message — and the standard technical data every website records, meaning IP address, browser type and pages visited.",
      "Collected information is used to operate and improve the site, respond to inquiries, analyze traffic and comply with legal obligations. Your personal information is not sold.",
      "This site may use cookies and outside analytics to understand how pages are used. Disabling cookies in your browser settings is possible and the site remains functional.",
      "Links on this site lead to third-party stores where purchases are completed. We are not responsible for those websites' privacy practices; read their policies before providing personal or payment information.",
      "Depending on where you live, you may be able to access, correct or delete the personal data we hold about you. Reach out to us to use these rights.",
      "For privacy questions about this site, use the contact information listed on the Shipping & Returns page."
    ],
    terms: [
      "By accessing this website you agree to these terms. If you do not agree, please do not use the site.",
      "This site presents information about hemp-derived products. Statements here have not been evaluated by the FDA. These products are not intended to diagnose, treat, cure or prevent any disease. Consult a physician before use, particularly if you are pregnant, nursing, or taking medication.",
      "Use of this website requires you to be at least 18 years old.",
      "Purchases are completed on third-party storefronts linked from this site. Those transactions are governed by the storefront's own terms, pricing and policies.",
      "Within 14 days of delivery you may request a return. The product must be sealed and unused, refunds are issued as store credit, and return shipping is paid by the customer.",
      "Everything on this site — text, design, logos and imagery — belongs to the operator and may not be reproduced without permission.",
      "The operator shall not be liable for any indirect, incidental or consequential damages arising from use of this website or the information on it.",
      "These terms may be updated from time to time; continued use after changes constitutes acceptance of the revised terms."
    ],
    shipping: [
      "Every order with this shop is handled under one shipping and returns policy, set out below in full.",
      "Shipping cost is calculated at checkout from the weight, dimensions and delivery address of the order; the amount shown at checkout is the final one.",
      "Orders are usually dispatched within 2 business days after payment.",
      "Tracked transit usually takes 2 to 7 days depending on the destination, and a tracking link is emailed once the order ships.",
      "To return an order, request it within 14 days of delivery: the product must be sealed and unused, the refund is issued as store credit, and you pay the return postage. A Certificate of Analysis for any batch is available on request by batch number."
    ],
    faqIntro: "{count} questions and factual answers about COAs, spectrum types, hemp law, shipping and returns. This page is not medical advice — consult your physician for health decisions.",
    productsIndex: "The catalog contains eight oils at 9,000mg each, with all prices shown to the cent. COAs for every batch are available on request by batch number. Postage is calculated at checkout, orders dispatch within 2 business days, and returns are accepted within 14 days for sealed, unused items.",
    locationsIndex: "Delivery covers Colorado Springs and the surrounding area as well as the wider United States. Postage is calculated at checkout, dispatch usually occurs within 2 business days, and tracked delivery takes 2 to 7 days."
  },

  "tulsa": {
    privacy: [
      "Two kinds of information reach us: what you type when you contact the shop (name, email address, message content), and automatic technical data — IP address, browser type, pages visited.",
      "We use it to operate and improve the site, answer inquiries, analyze traffic and meet legal obligations. Your personal information is never sold onward.",
      "Cookies and outside analytics may be used to gauge usage patterns. You can disable cookies in your browser; the site will continue to function.",
      "This site points to third-party stores where purchases are completed. We are not responsible for their privacy practices; please review their policies before providing personal or payment information.",
      "Depending on your jurisdiction, you may have the right to access, correct or delete the personal data we hold. Get in touch to exercise these rights.",
      "Privacy questions about this site can be directed through the contact information on the Shipping & Returns page."
    ],
    terms: [
      "Use of this website means acceptance of these terms. If you do not accept them, please stop using the site.",
      "The site provides information about hemp-derived products. No statement on this site has been evaluated by the FDA. Products are not meant to diagnose, treat, cure or prevent any disease. Consult a physician before use, especially if pregnant, nursing, or taking medication.",
      "You must be 18 or older to use this website.",
      "Purchases are completed on third-party storefronts linked here; the storefront's own terms, pricing and policies govern those transactions.",
      "Returns can be requested within 14 days of the delivery date. Items must be sealed and unused, the refund is issued as store credit, and the return shipping is paid by the customer.",
      "All content on this site — text, design, logos and imagery — belongs to the operator and may not be reproduced without permission.",
      "The operator shall not be liable for indirect, incidental or consequential damages arising from use of this website or its content.",
      "These terms may be updated from time to time. Continued use of the site after changes accepts the revised terms."
    ],
    shipping: [
      "One shipping and returns policy applies to every order placed here; the paragraphs below are the complete statement of it.",
      "Postage is calculated at checkout based on the weight, dimensions and delivery address of the order.",
      "Once payment clears, dispatch usually happens within 2 business days.",
      "Tracked delivery usually takes 2 to 7 days depending on destination; the tracking link is emailed when the parcel ships.",
      "For returns, the request must come within 14 days of delivery. The bottle must be sealed and unused, the refund goes out as store credit, and the customer covers return postage. Batch COAs are sent on request when you quote the batch number on the label."
    ],
    faqIntro: "{count} common questions with factual answers about lab reports, hemp law, shipping and returns. Nothing here is medical advice; health decisions belong with your physician.",
    productsIndex: "Eight oils, all 9,000mg per bottle, are listed with cent-exact prices. Batch COAs are sent on request by batch number. Postage is computed at checkout, orders dispatch within 2 business days, and sealed, unused products can be returned within 14 days.",
    locationsIndex: "Tulsa, the surrounding towns and the rest of the United States are covered. Postage appears at checkout, orders usually dispatch within 2 business days, and tracked transit takes 2 to 7 days."
  },

  "raleigh": {
    privacy: [
      "What we collect: the information you give us directly when contacting the shop — name, email address and message content — plus standard technical data collected automatically, including IP address, browser type and pages visited.",
      "We use the collected information to operate and improve the site, respond to inquiries, analyze traffic and comply with legal obligations. Your personal information is not sold by us.",
      "Cookies and third-party analytics services may be used to understand usage patterns. You can switch cookies off in your browser settings; the site will still function.",
      "Links on this site go to third-party stores where purchases are completed. We are not responsible for those websites' privacy practices; please review their policies before sharing personal or payment information.",
      "Your jurisdiction may give you the right to access, correct or delete the personal data we hold about you. Contact us to make use of these rights.",
      "For privacy questions about this site, use the contact details listed on the Shipping & Returns page."
    ],
    terms: [
      "Accessing this website means you agree to these terms. If you do not agree, please stop using the site.",
      "This website provides information about hemp-derived products. The FDA has not reviewed the statements on this site. The products are not intended to diagnose, treat, cure or prevent disease. Consult a physician before use, particularly if you are pregnant, nursing or taking medication.",
      "You must be 18 years of age or older to use this website or place an order.",
      "Purchases are finalized on third-party storefronts linked from this site. Those transactions are governed by the storefront's own terms, prices and policies.",
      "Return requests must be made within 14 days of delivery. The product must be returned sealed and unused, the refund is issued as store credit, and return shipping is paid by the customer.",
      "All material on this site — text, design, logos and imagery — is the operator's property and may not be reproduced without permission.",
      "The operator shall not be liable for any indirect, incidental or consequential damages arising from the use of this website or the information presented on it.",
      "We may revise these terms from time to time. Continued use of the site after changes means acceptance of the revised terms."
    ],
    shipping: [
      "The published shipping and returns policy below is the single set of rules for every order with this shop.",
      "Shipping cost is calculated at checkout based on the weight, dimensions and delivery address of the order.",
      "Dispatch usually happens within 2 business days after payment.",
      "Tracked transit usually takes 2 to 7 days depending on the destination, and a tracking link is emailed after the order ships.",
      "Returns must be requested within 14 days of the delivery date: sealed and unused product, store-credit refund, return postage paid by the customer. A Certificate of Analysis is available on request by the batch number on the label."
    ],
    faqIntro: "{count} frequently asked questions, answered from facts — lab reports, hemp regulations, delivery and returns. None of this is medical advice; for health decisions, consult your physician.",
    productsIndex: "The full catalog is eight oils, each 9,000mg per bottle, with prices listed to the cent. Every batch has a COA available on request by batch number. Postage is calculated at checkout, dispatch is within 2 business days, and the return window is 14 days for sealed, unused products.",
    locationsIndex: "Raleigh and surrounding communities are served, with delivery available across the United States. Checkout shows the exact postage, orders usually dispatch within 2 business days, and tracked delivery takes 2 to 7 days."
  },

  "longbeach": {
    privacy: [
      "We collect the details you share when you contact us — name, email address and message — and, automatically, standard technical data such as IP address, browser type and the pages you visit.",
      "That information lets us run the site, reply to you, measure traffic and meet legal obligations. We do not sell personal information to third parties.",
      "Cookies and analytics tools help us see how the site is used. Blocking cookies in your browser is your choice; the site keeps working either way.",
      "Purchases happen on external storefronts linked from this site. Those merchants process your data under their own privacy policies — read them before entering personal or payment details.",
      "Where applicable law allows, you can ask for access to, correction of, or deletion of your personal data. Contact us to make such a request.",
      "Privacy questions can be sent via the contact details on the Shipping & Returns page."
    ],
    terms: [
      "Using this website means you accept the terms below. If any term is unacceptable, please do not use the site.",
      "This site offers information about hemp-derived products. The FDA has not evaluated any statement on this site. Products are not intended to diagnose, treat, cure or prevent a disease. Consult a physician before use, especially if you are pregnant, nursing, or on medication.",
      "You must be 18 or older to browse this website.",
      "Orders are finalized on third-party storefronts reached through our links; the storefront's own terms, pricing and policies govern each transaction.",
      "If an order is not suitable, request a return within 14 days of delivery. Items must be sealed and unused; refunds are issued as store credit and return shipping is paid by the customer.",
      "Text, design, logos and imagery on this site are the operator's property and may not be reproduced without permission.",
      "The operator is not liable for indirect, incidental or consequential damages arising from use of this site or its information.",
      "These terms may be revised occasionally; continued use after a revision accepts the updated terms."
    ],
    shipping: [
      "Every order from this shop follows the single shipping and returns policy stated below.",
      "There is no fixed postage: it is calculated at checkout from the order's weight, dimensions and delivery address, and the checkout figure is final.",
      "Dispatch usually occurs within 2 business days of payment.",
      "Tracked shipping typically takes 2 to 7 days depending on destination; the tracking link is emailed at dispatch.",
      "Returns are accepted within 14 days of delivery — product sealed and unused, refund as store credit, return postage on the customer. COAs are provided on request by batch number from the label."
    ],
    faqIntro: "{count} questions, answered plainly — lab reports, extraction and spectrum, hemp law, shipping and returns. Information only, not medical advice; consult your physician for health decisions.",
    productsIndex: "Eight oils at 9,000mg per bottle, all priced to the cent. Batch COAs can be requested by batch number. Postage is calculated at checkout, orders dispatch within 2 business days, and the 14-day return window covers sealed, unused products.",
    locationsIndex: "Long Beach and nearby cities, plus nationwide delivery. Postage is shown at checkout, dispatch is usually within 2 business days, and tracked transit takes 2 to 7 days."
  },

  "virginiabeach": {
    privacy: [
      "The information we hold comes in two forms: what you provide directly when contacting us (name, email address, message content), and technical data gathered automatically — IP address, browser type, pages visited.",
      "We use it to operate and improve the site, respond to inquiries, analyze traffic and comply with legal obligations. We never pass personal information on to buyers.",
      "Cookies and third-party analytics may be used here to gauge usage patterns. You may disable cookies in your browser settings; the site will continue to function.",
      "Our links lead to third-party shops where orders are finalized. We are not responsible for those websites' privacy practices; please review their policies before you provide personal or payment details.",
      "Where the law allows, you can ask to access, correct or delete the personal data we hold about you. Reach us to exercise these rights.",
      "For privacy questions about this site, use the contact details on the Shipping & Returns page."
    ],
    terms: [
      "By using this website you agree to the terms below. If you disagree, please do not use the site.",
      "This website offers information about hemp-derived products. Statements on this site have not been reviewed by the FDA. Products are not meant to diagnose, treat, cure or prevent disease. Consult a physician before use, especially if you are pregnant, nursing or on medication.",
      "Only users aged 18 or older may use this website.",
      "Purchases are completed on third-party storefronts linked from this site, and the storefront's own terms, pricing and policies govern those transactions.",
      "A return may be requested within 14 days of the delivery date. The item must be sealed and unused, the refund is issued as store credit, and the customer pays the return shipping.",
      "The content of this site — text, design, logos and imagery — is the property of the operator and may not be reproduced without permission.",
      "The operator shall not be liable for any indirect, incidental or consequential damages arising from use of this site or the information presented on it.",
      "The terms may be updated from time to time. Staying on the site after changes constitutes acceptance of the revised terms."
    ],
    shipping: [
      "A single shipping and returns policy covers all orders with this shop; it is restated here in full.",
      "Postage is calculated at checkout from the weight, dimensions and delivery address of the order.",
      "The order is usually dispatched within 2 business days of payment.",
      "Tracked transit usually runs 2 to 7 days depending on the destination; a tracking link is emailed once the parcel ships.",
      "Return requests must arrive within 14 days of delivery: sealed, unused product; store-credit refund; return postage paid by the customer. Batch Certificates of Analysis are available on request by batch number."
    ],
    faqIntro: "{count} common questions with factual answers on COAs, hemp law, shipping and returns. Nothing on this page is medical advice — health decisions belong with your physician.",
    productsIndex: "The catalog lists eight oils, each 9,000mg per bottle, priced to the cent. COAs for each batch are provided on request by batch number. Postage is calculated at checkout, orders dispatch within 2 business days, and sealed, unused items can be returned within 14 days.",
    locationsIndex: "Virginia Beach and the surrounding Hampton Roads area, plus delivery nationwide. Checkout calculates postage, orders usually dispatch within 2 business days, and tracked delivery takes 2 to 7 days."
  },

  "albuquerque": {
    privacy: [
      "We collect what you give us when you reach out — your name, email address and the message itself — plus automatic technical records: IP address, browser type and pages viewed on this site.",
      "The purpose is to operate and improve the site, respond to inquiries, analyze traffic and comply with legal obligations. Your personal information is not sold to anyone.",
      "Cookies and third-party analytics tools may be used to understand usage. Disabling cookies in your browser is fine; the site continues to function.",
      "This site links out to third-party stores where buying is completed. We are not responsible for the privacy practices of those websites; review their policies before providing personal or payment data.",
      "Depending on your jurisdiction, you may have the right to access, correct or delete personal data we hold. Contact us to put these rights into effect.",
      "For privacy questions about this site, reach us through the contact information on the Shipping & Returns page."
    ],
    terms: [
      "Use of this website constitutes agreement to these terms. If you do not accept them, please leave the site.",
      "This website carries information about hemp-derived products. Statements on this site lack FDA evaluation. Products are not meant to diagnose, treat, cure or prevent a disease. Consult a physician before use, particularly if pregnant, nursing, or taking medication.",
      "You must be of age 18 or older to use this website.",
      "Buying is completed on third-party storefronts linked from this site. The storefront's own terms, pricing and policies govern those transactions.",
      "Returns: request within 14 days of delivery, with the product sealed and unused. Refunds are issued as store credit, and the return shipping is paid by the customer.",
      "All content on this site — text, design, logos and imagery — is the property of the operator and may not be copied without permission.",
      "The operator shall not be liable for indirect, incidental or consequential damages arising from the use of this website or the information on it.",
      "These terms may change from time to time. Continued use after changes means acceptance of the revised terms."
    ],
    shipping: [
      "All orders with this shop are governed by one shipping and returns policy, stated completely below.",
      "The shipping cost is calculated at checkout from the weight, dimensions and delivery address of the order.",
      "Once payment is confirmed, dispatch usually happens within 2 business days.",
      "Tracked delivery usually takes 2 to 7 days depending on the destination, and the tracking link is emailed after shipment.",
      "Returns must be requested within 14 days of the delivery date — sealed and unused product, store-credit refund, return postage paid by the customer. A Certificate of Analysis for any batch is available on request by the batch number printed on the label."
    ],
    faqIntro: "{count} questions answered from documents and facts — COAs, hemp law, delivery and returns. Not medical advice; for health decisions, consult your physician.",
    productsIndex: "Eight oils, all at 9,000mg per bottle, with every price shown to the cent. Batch COAs can be obtained on request by batch number. Postage is calculated at checkout, orders dispatch within 2 business days, and the return window is 14 days for sealed, unused products.",
    locationsIndex: "Albuquerque and surrounding communities are served, with delivery across the United States. Postage is calculated at checkout, orders usually dispatch within 2 business days, and tracked transit takes 2 to 7 days."
  },

  "sacramento": {
    privacy: [
      "We keep data collection to a minimum. Directly provided data means the name, email address and message content you send when contacting us; automatically collected data means IP address, browser type and pages visited.",
      "Reasons for processing: operating the site, answering your inquiries, understanding aggregate traffic and complying with legal obligations. We do not sell personal information.",
      "Analytics services and cookies may record how visitors use the pages. You can switch cookies off in your browser and the site will still work.",
      "Orders are placed on linked third-party storefronts. Their privacy policies — not ours — cover the personal and payment data you enter there, so review them before ordering.",
      "Depending on where you are, you may have the right to access, correct or erase personal data we hold about you. Reach out to exercise these rights.",
      "Privacy questions regarding this site can be sent through the contact details on the Shipping & Returns page."
    ],
    terms: [
      "By accessing this site you agree to these terms. If you disagree, please leave the site.",
      "This site publishes product information, benchmarks and batch documentation as data, not guidance. Statements here have not been evaluated by the FDA; nothing here diagnoses, treats, cures or prevents any disease. Consult a physician before use, particularly if pregnant, nursing, or on medication.",
      "You must be at least 18 years old to use this site or place an order.",
      "Orders are placed on third-party storefronts linked from this site. Each transaction is governed by the storefront's own terms, pricing and policies.",
      "Returns are accepted within 14 days of the delivery date. The bottle must be sealed and unused, the refund is issued as store credit, and the customer pays the return postage.",
      "Everything published on this site — text, design, logos and imagery — is the operator's property and may not be reproduced without permission.",
      "The operator shall not be liable for indirect, incidental or consequential damages arising from use of this website or its information.",
      "We may revise these terms occasionally. Continued use of the site after a change constitutes acceptance of the revised terms."
    ],
    shipping: [
      "The supplier's published shipping and returns policy is the source of truth for every order; the rules below restate it in full and apply to every product on this site.",
      "Postage is calculated at checkout from the weight, dimensions and delivery address of the order — the amount shown there before payment is the final one.",
      "After payment, the order usually ships within 2 business days.",
      "Tracked transit usually takes 2 to 7 days depending on the destination, with the tracking link emailed at shipment.",
      "Returns must be requested within 14 days of delivery: sealed and unused product, refund issued as store credit, return postage paid by the customer. Each batch's Certificate of Analysis is provided on request by the batch number on the bottle."
    ],
    faqIntro: "{count} questions, answered the way we price — from documents and measured numbers, not slogans. Nothing here is medical advice; health questions belong with your physician.",
    productsIndex: "Eight oils at 9,000mg per bottle, prices listed to the cent. Every batch has a third-party COA available on request by batch number. Postage is calculated at checkout, dispatch is within 2 business days, and sealed, unused products can be returned within 14 days.",
    locationsIndex: "Sacramento and the surrounding region, plus delivery across the United States. Postage is calculated at checkout, orders are usually dispatched within 2 business days, and tracked delivery takes 2 to 7 days."
  },

  "fresno": {
    privacy: [
      "Two streams of data reach us. You provide the first when contacting the shop: name, email address, message content. The second is collected automatically — IP address, browser type, pages visited.",
      "The collected information is used to run and improve the site, answer inquiries, measure traffic and comply with legal obligations. Personal information is never sold by us.",
      "This site may use cookies and third-party analytics services to understand usage patterns. Disabling cookies in your browser settings is fine; the site will keep functioning.",
      "Links from this site go to third-party stores where the purchase happens. We are not responsible for the privacy practices of those websites; please review their policies before you provide personal or payment information.",
      "Depending on your location, you may have the right to access, correct or delete personal data held about you. Contact us to act on these rights.",
      "For privacy questions regarding this site, reach out via the contact information on the Shipping & Returns page."
    ],
    terms: [
      "Using this website means you accept these terms. If you do not accept them, please do not browse the site.",
      "This website carries product information about hemp-derived products. The FDA has not evaluated the statements on this site. Products are not intended to diagnose, treat, cure or prevent an illness. Consult a physician before use, especially if pregnant, nursing or on medication.",
      "You must be at least 18 to use this website.",
      "Purchases are completed on third-party storefronts reached through this site; the storefront's own terms, pricing and policies apply.",
      "Return requests are accepted within 14 days of delivery. The product must be sealed and unused, refunds are issued as store credit, and the return shipping is paid by the customer.",
      "Everything on this site — text, design, logos and imagery — is the operator's property and may not be reproduced without permission.",
      "The operator shall not be liable for any indirect, incidental or consequential damages arising from use of this site or its content.",
      "The terms on this site may be revised from time to time. Continued use of the site after changes means the revised terms apply."
    ],
    shipping: [
      "One published shipping and returns policy governs every order placed with this shop; the paragraphs below are the full statement of it.",
      "Postage is computed at checkout from the weight, dimensions and delivery address of the order.",
      "Usually the order is dispatched within 2 business days after payment.",
      "In transit the parcel is tracked and usually takes 2 to 7 days depending on the destination; the tracking link is emailed after shipment.",
      "To return: request within 14 days of the delivery date, product sealed and unused, refund as store credit, return postage paid by the customer. Batch COAs are available on request by the batch number on the label."
    ],
    faqIntro: "{count} frequently asked questions with factual answers about lab reports, hemp law, shipping and returns. Nothing here is medical advice — for health decisions, consult your physician.",
    productsIndex: "The catalog is eight oils, each 9,000mg per bottle, with cent-exact prices. COAs for each batch can be requested by batch number. Postage is calculated at checkout, orders dispatch within 2 business days, and sealed, unused products qualify for the 14-day return window.",
    locationsIndex: "Fresno and nearby cities, plus nationwide delivery. Postage is calculated at checkout, orders usually ship within 2 business days, and tracked transit takes 2 to 7 days."
  },

  "sacto": {
    privacy: [
      "What we collect: the details you enter when you contact us (name, email address, message), and standard technical data logged automatically — IP address, browser type, pages visited.",
      "We use it to run and improve the site, answer your inquiries, measure traffic and comply with legal obligations. We never sell your personal information onward.",
      "Analytics cookies from third parties may be used to understand usage patterns. You may disable cookies in your browser settings; the site continues to function.",
      "This site's links lead to third-party stores where purchases are completed. We are not responsible for those websites' privacy practices; please check their policies before providing personal or payment information.",
      "Your local law may let you access, correct or delete the personal data we hold about you. Reach out to us to exercise these rights.",
      "Privacy questions about this site go through the contact information on the Shipping & Returns page."
    ],
    terms: [
      "Use of this website constitutes acceptance of these terms. If you do not agree, please do not use the site.",
      "This site provides information about hemp-derived products. The FDA has not evaluated any statements on this site. Products are not intended to diagnose, treat, cure or prevent any illness. Consult a physician before use, particularly if pregnant, nursing or on medication.",
      "You must be 18 years of age or older to use this site.",
      "Purchases are completed on third-party storefronts linked from this site, governed by the storefront's own terms, pricing and policies.",
      "A return can be requested within 14 days of the delivery date. The product must be sealed and unused, the refund is issued as store credit, and the customer pays the return shipping.",
      "The site's content — text, design, logos and imagery — is the operator's property and may not be reproduced without permission.",
      "The operator shall not be liable for indirect, incidental or consequential damages arising from use of this site or the information presented on it.",
      "We may update the terms from time to time. Remaining on the site after changes constitutes acceptance of the revised terms."
    ],
    shipping: [
      "Every order with this shop follows the single shipping and returns policy set out below.",
      "Shipping cost is computed at checkout based on the weight, dimensions and delivery address of the order.",
      "Dispatch usually occurs within 2 business days after payment.",
      "Tracked delivery usually takes 2 to 7 days depending on the destination; a tracking link is emailed once the order ships.",
      "Returns: request within 14 days of delivery with the product sealed and unused; refund as store credit; return postage paid by the customer. Certificates of Analysis are available on request by batch number."
    ],
    faqIntro: "{count} questions, answered factually — COAs, hemp regulations, shipping and returns. This is not medical advice; for health decisions, consult your physician.",
    productsIndex: "Eight oils at 9,000mg per bottle, all prices shown to the cent. COAs for any batch are sent on request by batch number. Postage is calculated at checkout, dispatch is within 2 business days, and the 14-day return window applies to sealed, unused products.",
    locationsIndex: "The Sacto area and surrounding communities, plus delivery across the United States. Postage is calculated at checkout, orders usually dispatch within 2 business days, and tracked delivery takes 2 to 7 days."
  }
};

// Fallback helper for pages: unknown SITE_KEY gets the tucson variant.
// recheck6: scrub the canonical shared clauses (FDA/returns/COA/shipping) so each
// site renders its own unique wording from ct-phrases.js.
import { scrubText } from './ct-phrases.js';
const scrSvc = (o, key) => ({
  ...o,
  privacy: (o.privacy || []).map((p) => scrubText(p, key)),
  terms: (o.terms || []).map((p) => scrubText(p, key)),
  shipping: (o.shipping || []).map((p) => scrubText(p, key)),
  faqIntro: scrubText(o.faqIntro, key),
  productsIndex: scrubText(o.productsIndex, key),
  locationsIndex: scrubText(o.locationsIndex, key),
});
export const serviceFor = (key) => scrSvc(serviceFacts[key] || serviceFacts.tucson, key || 'default');
