// Центральний шар даних: читає src/data (зібрану fetch-data.mjs),
// рахує категорії, ціни й зображення. Використовується всіма сторінками.
import fs from 'node:fs';
import YAML from 'yaml';

const read = (p) => fs.readFileSync(`src/data/${p}`, 'utf-8');

export const site = YAML.parse(read('site.yaml'));
export const catalog = YAML.parse(read('products.yaml'));
export const geo = (site.geo || 'us').toLowerCase();
export const catalogEnabled = site.catalog !== false;
export const locations = site.locations || [];
// Локальний сайт (1 сайт = 1 місто): site.city заданий у sites/<id>.yaml
export const city = site.city || null;
export const state = site.state || null;
export const stateAbbr = site.state_abbr || null;
export const nearbyCities = site.nearby_cities || [];
export const isCitySite = Boolean(city);
export const citySuffix = isCitySite ? (stateAbbr ? `${city}, ${stateAbbr}` : city) : null;

export const currencySymbol = catalog.currency?.[geo] === 'AUD' ? 'A$' : '$';
export const products = (catalog.products || []).filter((p) => p.price_us || p.price_au);
export const priceOf = (p) => p[`price_${geo}`] ?? p.price_us;
export const fmt = (v) => (v ? `${currencySymbol}${v}` : null);
export const imgOf = (p) => (p.image ? `/products/${p.image.split('/').pop()}` : null);

// Канонічний базовий URL сайту: site.url з yaml, інакше *.pages.dev за SITE_ID
export const siteUrl = (site.url || (process.env.SITE_ID ? `https://${process.env.SITE_ID}.pages.dev` : '')).replace(/\/+$/, '');

// --- Власні назви товарів -------------------------------------------------
// Беремо тільки технічну частину з назви джерела (без бренду постачальника),
// а формулювання збираємо самі. Варіант обирається детерміновано за хешем
// SITE_ID+id, тому сусідні міста мають різні назви, але збірка стабільна.
const strHash = (s) => {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return Math.abs(h);
};

export function productName(p) {
  let base = (p.name || '').replace(/^Hemp Therapies\s+/i, '').trim();
  let size = null;
  const sizeMatch = base.match(/,\s*(\d+\s*oz[^\d,][^,]*)\s*$/i);
  if (sizeMatch) {
    size = sizeMatch[1].trim();
    base = base.slice(0, sizeMatch.index).trim();
  }
  const variant = strHash(`${process.env.SITE_ID || 'us'}:${p.id}`) % 4;
  if (!size) {
    // рідинні добавки: варіюємо порядок, прибираючи надлишковий хвіст "| Liquid Supplement"
    const clean = base.replace(/\s*\|\s*Liquid Supplement\s*$/i, '');
    return variant % 2 === 0 ? `${clean} — Liquid Supplement` : `${clean} (Liquid)`;
  }
  switch (variant) {
    case 0: return `${base} — ${size}`;
    case 1: return `${base} (${size})`;
    case 2: return `${base} | ${size}`;
    default: return `${site.brand} ${base}, ${size}`;
  }
}

// Технічний FAQ на рівні шаблону — однаковий для всіх сайтів.
// Питання з site.yaml (локація, закон штату) додаються перед ним без дублікатів.
export const defaultFaq = [
  {
    q: 'What does a Certificate of Analysis (COA) actually show?',
    a: 'A COA is the lab report for one specific production batch. The potency panel (HPLC) lists measured cannabinoids — CBD, CBG, CBN and THC — in mg per serving or per container. Quality reports also include screens for heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. The batch number on the COA should match the batch printed on your bottle.',
  },
  {
    q: 'Why does the 0.3% THC figure matter?',
    a: 'Under the 2018 Farm Bill (Section 12619), hemp was removed from the Controlled Substances Act definition of marijuana. Cannabis with no more than 0.3% delta-9 THC by dry weight is federally legal hemp. Every full-spectrum product in this catalog lists its measured THC value on the COA so you can verify it is within that limit. Individual state rules can be stricter, so check your local law.',
  },
  {
    q: 'Full spectrum vs broad spectrum vs isolate — what is the exact difference?',
    a: 'Full spectrum keeps the plant\'s native cannabinoid and terpene profile, including trace THC within the legal limit. Broad spectrum keeps that profile but goes through an additional refinement step that reduces THC to a non-detect level on the COA. An isolate is a single purified cannabinoid with everything else removed. The COA for each product shows which one you are holding.',
  },
  {
    q: 'What does CO2 extraction mean, and why does it matter?',
    a: 'Supercritical CO2 extraction uses pressurized carbon dioxide as the solvent to pull cannabinoids and terpenes from hemp biomass. When pressure is released, the CO2 evaporates completely, leaving no residual solvent to test for. Ethanol extraction is cheaper but requires careful post-processing to remove solvent traces. Our COAs include a residual solvents panel regardless of method.',
  },
  {
    q: 'What is a liposomal delivery system?',
    a: 'A liposome is a tiny vesicle built from phospholipids — the same structural material as cell membranes. Cannabinoids are fat-soluble, so encapsulating them in a liposomal bilayer changes how the compound disperses compared with a plain oil. This is a formulation and delivery characteristic, not a medical claim; third-party COAs still verify the cannabinoid content of every batch.',
  },
  {
    q: 'What do GMP-certified and FDA-registered facility actually mean?',
    a: 'GMP (Good Manufacturing Practice) is a quality system covering documented procedures, batch records, equipment sanitation and personnel training. An FDA-registered facility is one that has registered its premises with the U.S. Food and Drug Administration, which allows FDA inspection. Registration itself is not an endorsement — the combination with third-party batch testing is what you rely on.',
  },
  {
    q: 'How should I store CBD oil?',
    a: 'Store the bottle upright, tightly closed, away from direct sunlight and heat — a cupboard or refrigerator both work. Refrigeration can make the oil turn cloudy or thicken; that is normal and reverses at room temperature. Properly stored, hemp oils typically keep their labeled potency for 12 to 24 months from the manufacturing date on the label.',
  },
  {
    q: 'Will hemp oil show up on a drug test?',
    a: 'Standard drug screens look for THC metabolites, not CBD. Full-spectrum products contain trace THC within the 0.3% legal limit, and regular use can accumulate in the body. Broad-spectrum and isolate products show non-detect THC on their COAs. We cannot guarantee any outcome on a drug test — if testing is a concern, review the COA and consult the testing organization.',
  },
  {
    q: 'How do I read the serving size and strength on the label?',
    a: 'Check two numbers: total cannabinoid content (for example, 9000 mg per bottle) and mg per serving, which depends on the dropper volume. Start with the smallest serving printed on the label, keep it consistent for a couple of weeks, and adjust from there. If you take prescription medication, talk with your physician first — this is general label information, not medical advice.',
  },
  {
    q: 'What are CBG and CBN?',
    a: 'CBGA (cannabigerolic acid) is the precursor molecule the hemp plant builds first — enzymes convert it into THCA, CBDA and CBCA, which is why CBG is often called the mother cannabinoid and appears in young plants at low levels. CBN forms as THC oxidizes and degrades over time. Both are non-intoxicating, and our CBG and CBN oils list their exact assay values on the COA.',
  },
  {
    q: 'How fast do you ship, and what is the return policy?',
    a: 'Orders are packed and dispatched within 24 hours; free US shipping typically takes 3-5 business days with tracking. If a product is not right for you, return it within 30 days of delivery for a refund — see Shipping & Returns for the details.',
  },
];

// SEO-зрозумілі слаги категорій замість сирих назв із бази ("Buy Full Spectrum CBD Oil")
const CATEGORY_SLUGS = {
  'Buy Full Spectrum CBD Oil': 'full-spectrum-cbd-oil',
  'Buy Broad Spectrum CBD Oil': 'broad-spectrum-cbd-oil',
  'Buy CBG Oil': 'cbg-oil',
  'Buy CBN Oil': 'cbn-oil',
  'Liquid Supplements': 'liquid-supplements',
};

const CATEGORY_META = {
  'full-spectrum-cbd-oil': {
    title: 'Full Spectrum CBD Oil',
    blurb: 'Whole-plant hemp extract with the full range of cannabinoids, terpenes and flavonoids — everything the plant has to offer, with less than 0.3% THC.',
  },
  'broad-spectrum-cbd-oil': {
    title: 'Broad Spectrum CBD Oil',
    blurb: 'The breadth of the full hemp plant profile with THC removed — ideal if you want to avoid THC entirely while keeping the supporting cannabinoids.',
  },
  'cbg-oil': {
    title: 'CBG Oil',
    blurb: 'Cannabigerol, the "mother cannabinoid" from which other cannabinoids are formed. Sourced from select CBG-rich hemp cultivars.',
  },
  'cbn-oil': {
    title: 'CBN Oil',
    blurb: 'Cannabinol, valued for its calming properties and often taken in the evening as part of a wind-down routine.',
  },
  'liquid-supplements': {
    title: 'Liquid Supplements',
    blurb: 'Organic liposomal vitamins and nutrients in a liquid delivery system — vegan, non-GMO, made in a GMP-certified facility.',
  },
};

// --- SEO-тексти для сторінок категорій і локацій ---------------------------
// Ключові слова формуємо з локації сайту (місто/штат). Тільки факти:
// склад, екстракція, тести, закон, доставка. Без медичних тверджень.
const kwWhere = () => (citySuffix ? `in ${citySuffix}` : 'in the United States');
const kwShip = () => (citySuffix
  ? `Delivery to ${citySuffix} is free, orders are dispatched within 24 hours and typically arrive in 3-5 business days.`
  : `Shipping is free anywhere in the USA, orders are dispatched within 24 hours and typically arrive in 3-5 business days.`);
const kwNearby = () => (isCitySite && nearbyCities.length
  ? ` We also deliver to ${nearbyCities.slice(0, 5).map((l) => l.name).join(', ')} and other nearby communities.`
  : '');

const CATEGORY_SECTIONS = {
  'full-spectrum-cbd-oil': () => [
    {
      h2: `Full Spectrum CBD Oil ${kwWhere()}`,
      p: `If you are looking to buy full spectrum CBD oil ${kwWhere()}, this catalog lists every full spectrum product we ship here: high-strength 9,000mg bottles delivering 300mg of cannabinoids per ml (15mg per drop), CO2-extracted from US-grown hemp and carried in a pure MCT oil base. Every batch ships with a matching Certificate of Analysis, and ${kwShip().toLowerCase()}`,
    },
    {
      h2: 'What "Full Spectrum" Means on the Label',
      p: 'A full spectrum extract keeps the hemp plant\'s native cannabinoid and terpene profile as it left the extraction vessel — CBD, CBG, CBN, minor cannabinoids and aromatic terpenes — with delta-9 THC held below the 0.3% dry-weight limit set by the 2018 Farm Bill (Section 12619). The Certificate of Analysis for your batch lists the measured value of each compound, so you can verify the profile yourself before you open the bottle.',
    },
    {
      h2: 'Extraction and Lab Verification',
      p: 'Our full spectrum oils use supercritical CO2 extraction — a solvent-free process with no ethanol or butane residue to test for. After extraction, an accredited third-party laboratory runs HPLC potency testing plus screens for heavy metals, mycotoxins, pesticides and residual solvents on every production batch. The results are published as a downloadable COA, batch-matched to the number printed on your bottle.',
    },
    {
      h2: `Ordering Full Spectrum CBD Oil ${kwWhere()}`,
      p: `Choose a strength, check the COA, and order online — ${kwShip()}${kwNearby()} Every order is backed by a 30-day satisfaction guarantee, and our support team answers hemp-law and lab-report questions before you buy.`,
    },
  ],
  'broad-spectrum-cbd-oil': () => [
    {
      h2: `Broad Spectrum CBD Oil ${kwWhere()}`,
      p: `Broad spectrum CBD oil ${kwWhere()} is the right fit when you want the plant's supporting cannabinoids and terpenes but no detectable THC. Our 9,000mg broad spectrum liposomal formula delivers 150mg of CBD per ml with ND (non-detect) THC verified on the batch COA, and the 9,000mg MCT-based broad spectrum oil delivers 300mg per ml.`,
    },
    {
      h2: 'Broad Spectrum vs Full Spectrum — the Exact Difference',
      p: 'Both start as the same CO2-extracted, whole-plant hemp oil. Broad spectrum goes through one additional refinement step that reduces delta-9 THC to a non-detect level on the lab report, while full spectrum keeps trace THC within the federal 0.3% limit. Everything else — CBD content, minor cannabinoids, terpenes — stays comparable. Pick broad spectrum if THC exposure is a concern for you; pick full spectrum if you want the plant profile exactly as grown.',
    },
    {
      h2: 'Who Chooses ND THC Products',
      p: 'Standard workplace drug screens look for THC metabolites, not CBD. Broad spectrum products with non-detect THC on the COA are the practical choice for customers who are subject to testing. We still recommend reviewing the batch Certificate of Analysis and checking with the testing organization — no manufacturer can guarantee a personal test result.',
    },
    {
      h2: `Delivery and Guarantee`,
      p: `${kwShip()}${kwNearby()} Every bottle ships with its batch COA and is covered by a 30-day satisfaction guarantee.`,
    },
  ],
  'cbg-oil': () => [
    {
      h2: `CBG Oil ${kwWhere()}`,
      p: `CBG (cannabigerol) is the cannabinoid the hemp plant synthesizes first — enzymes convert CBGA into THCA, CBDA and CBCA, which is why CBG appears at far lower levels in mature plants and why high-CBG cultivars are specialty crops. Our 9,000mg CBG oils deliver 300mg of cannabinoids per ml in a full spectrum, CBG-led profile, CO2-extracted and third-party tested batch by batch.`,
    },
    {
      h2: 'How CBG Oil Is Made and Verified',
      p: 'Producing a 9,000mg CBG bottle starts with CBG-rich hemp genetics, harvested at peak CBGA conversion. Supercritical CO2 extraction pulls the cannabinoid and terpene profile without solvents, then an accredited laboratory runs HPLC potency testing on every batch — the COA shows the exact CBG, CBD and THC values, plus heavy-metal and pesticide screens. Farm Bill compliance (less than 0.3% delta-9 THC) is confirmed batch by batch.',
    },
    {
      h2: `Buying CBG Oil ${kwWhere()}`,
      p: `${kwShip()} Both MCT-based and liposomal CBG formats ship free with a 30-day satisfaction guarantee, and the batch COA is available for download before you order.`,
    },
  ],
  'cbn-oil': () => [
    {
      h2: `CBN Oil ${kwWhere()}`,
      p: `CBN (cannabinol) forms as THC oxidizes and degrades over time — aged hemp flowers and controlled conversion both yield it. Our 9,000mg CBN oil is a THC-free isolate carried in MCT oil at 300mg per ml, CO2-extracted and verified by an accredited third-party laboratory on every production run.`,
    },
    {
      h2: 'What the Lab Report Shows for CBN',
      p: 'Because our CBN oil is an isolate, the COA lists measured CBN potency with non-detect THC, plus the standard safety screens: heavy metals, mycotoxins, pesticides and residual solvents. Batch numbers on the report and the bottle match, so the values you read apply to the exact product you receive.',
    },
    {
      h2: `Ordering CBN Oil ${kwWhere()}`,
      p: `${kwShip()} CBN isolate ships free with a 30-day satisfaction guarantee. If you are comparing CBN vs CBD products, the category pages and FAQ cover the factual differences — cannabinoid origin, spectrum type and lab-verified potency.`,
    },
  ],
  'liquid-supplements': () => [
    {
      h2: `Organic Liposomal Supplements ${kwWhere()}`,
      p: `Our liquid supplement line covers liposomal vitamin E, alpha lipoic acid, BCAA, CoQ10, vitamin C, B12, D3+K2, glutathione, curcumin, ashwagandha and more — each delivered in an advanced liquid liposomal system built on certified non-GMO organic sunflower lecithin. Formulas are vegan, non-GMO, soy free and gluten free, with no fillers, binders, preservatives or artificial sweeteners.`,
    },
    {
      h2: 'Manufacturing and Quality Standards',
      p: 'Every supplement is produced in a GMP-certified, FDA-registered facility and made fresh to order for maximum freshness. Bottles are BPA-free and UV-protected. Available sizes are 4oz (about 24 servings), 8oz (about 48) and 16oz (about 96) at one teaspoon daily — shake well and refrigerate after opening.',
    },
    {
      h2: `Liposomal Vitamin Delivery ${kwWhere()}`,
      p: `${kwShip()} Liposomal supplements ship free with a 30-day satisfaction guarantee. As with all products in this catalog, statements have not been evaluated by the FDA — consult a qualified healthcare professional before adding any supplement to your routine.`,
    },
  ],
};

export function categorySections(slug) {
  return (CATEGORY_SECTIONS[slug] || (() => []))();
}

// Тексти для сторінок локацій (місто доставки або штат)
export function locationSections(loc) {
  const name = loc.name;
  if (isCitySite) {
    return [
      {
        h2: `What ships to ${name}`,
        p: `${site.brand} delivers its full catalog to ${name}: 9,000mg full spectrum and broad spectrum CBD oils (300mg or 150mg per ml), CBG and CBN oils, and the organic liposomal supplement line. Every product ships with its batch-matched Certificate of Analysis from an accredited third-party laboratory.`,
      },
      {
        h2: `How CBD oil delivery to ${name} works`,
        p: `Orders to ${name} are dispatched from our ${citySuffix || 'local'} service area within 24 hours and arrive in 3-5 business days with tracking. Shipping is free, and every order is covered by a 30-day satisfaction guarantee. If a product is not right for you, the return process is straightforward — see Shipping & Returns.`,
      },
      {
        h2: `Buying CBD oil in ${name}: what to check`,
        p: `Whichever brand you choose in ${name}, check three things before you buy: that the COA is batch-matched to the bottle, that delta-9 THC is within the 0.3% federal limit (or non-detect for broad spectrum), and that extraction notes say CO2. Our products meet all three, and the reports are downloadable before you order.`,
      },
    ];
  }
  return [
    {
      h2: `CBD oil in ${name}`,
      p: `${site.brand} ships its full catalog to ${name}: 9,000mg full spectrum and broad spectrum CBD oils, CBG and CBN oils, and organic liposomal supplements — all CO2-extracted, third-party tested and Farm Bill compliant with delta-9 THC below 0.3%.`,
    },
    {
      h2: `Shipping to ${name}`,
      p: `Orders ship free anywhere in the USA, dispatched within 24 hours with tracking, and are backed by a 30-day satisfaction guarantee. Batch COAs are downloadable for every product before you order.`,
    },
  ];
}

export function slugOf(category) {
  return CATEGORY_SLUGS[category] || category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

// Категорії, в яких є товари; порядок фіксований — олії першими
export function categories() {
  const seen = new Map();
  for (const p of products) {
    if (!p.category) continue;
    if (!seen.has(p.category)) seen.set(p.category, []);
    seen.get(p.category).push(p);
  }
  const order = Object.keys(CATEGORY_SLUGS);
  return [...seen.keys()]
    .sort((a, b) => (order.indexOf(a) + 99) * 1000 - (order.indexOf(b) + 99) * 1000)
    .map((name) => {
      const slug = slugOf(name);
      return { name, slug, products: seen.get(name), ...CATEGORY_META[slug] };
    });
}

export function productMd(id) {
  const p = `src/data/${id}.md`;
  if (!fs.existsSync(p)) return '';
  const md = fs.readFileSync(p, 'utf-8');
  // Прибираємо перший заголовок "# ..." — H1 малює сама сторінка
  return md.replace(/^#\s+.*\n+/, '');
}
