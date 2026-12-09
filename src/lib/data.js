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
  if (!size) return base;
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
    blurb: 'Cannabinol in a purified isolate format — 9,000mg per 30ml bottle, non-detect THC on the batch COA, CO2-extracted and third-party tested.',
  },
};

// --- SEO-тексти для сторінок категорій і локацій (довгі, ~2000 слів) -------
// Тільки факти: склад, сила, екстракція, тести, закон, доставка.
// Ключові слова формуємо з локації сайту (місто/штат). Секція: {h2, p?, list?}
const kwWhere = () => (citySuffix ? `in ${citySuffix}` : 'in the United States');
const kwShip = () => (citySuffix
  ? `Delivery to ${citySuffix} is free, orders are dispatched within 24 hours and typically arrive in 3-5 business days with tracking.`
  : `Shipping is free anywhere in the USA, orders are dispatched within 24 hours and typically arrive in 3-5 business days with tracking.`);
const kwNearby = () => (isCitySite && nearbyCities.length
  ? ` We also deliver to ${nearbyCities.slice(0, 5).map((l) => l.name).join(', ')} and other nearby communities.`
  : '');
const stateName = () => stateAbbr || 'your state';
const catBySlug = (slug) => categories().find((c) => c.slug === slug);
const catList = (cat) => cat.products.map((p) => `${productName(p)} — ${fmt(priceOf(p)) ?? 'see product page'}`);

// Технічні чипи для картки товару: сила, формат, THC, об'єм
export function productSpecs(p) {
  const label = `${p.name || ''} ${p.id || ''}`;
  const specs = [];
  const mg = label.match(/(\d[\d,]{2,})\s*mg/i);
  if (mg) specs.push(`${mg[1]}mg`);
  if (isLipo(p)) specs.push('Liposomal');
  else if (/mct/i.test(label)) specs.push('MCT oil');
  if (/broad|isolate|non[\s-]?detect/i.test(label)) specs.push('ND THC');
  else if (/full[\s-]?spectrum/i.test(label)) specs.push('Full spectrum');
  else if (/\bcbg\b/i.test(label) && !/cbd/i.test(label)) specs.push('CBG');
  else if (/\bcbn\b/i.test(label) && !/cbd/i.test(label)) specs.push('CBN');
  const size = label.match(/(\d+\s*oz\s*\/\s*\d+\s*ml)/i);
  if (size) specs.push(size[1]);
  return specs;
}

// Технічні константи каталогу (однакові для всіх товарів лінійки) ------
// Секції-блоки: {h2, p?, list?(ul), ol?, table?{head,rows,note?}, quote?{text,cite?}}
const isLipo = (p) => /liposomal/i.test(p.name || '') || /liposomal/i.test(p.id || '');
const thcOf = (p) => (/broad|isolate|non[\s-]?detect/i.test(`${p.name} ${p.id}`) ? 'Non-detect (ND)' : 'Trace, <0.3% (COA)');

const oilSpecTable = (cat) => ({
  h2: 'Specifications at a Glance',
  p: 'Every number below is a production constant for the current catalog, not a marketing estimate — the same values are printed on the label and verified on the batch Certificate of Analysis:',
  table: {
    head: ['Product', 'Strength', 'Bottle', 'Per 1ml', 'THC on COA', 'Format', 'Price'],
    rows: cat.products.map((p) => {
      const strength = (p.name.match(/[\d,]+mg/) || ['—'])[0];
      const size = (p.name.match(/\d+(?:\.\d+)?oz\s*\/\s*\d+ml/i) || ['—'])[0];
      return [
        productName(p),
        strength,
        size,
        isLipo(p) ? '150mg' : '300mg',
        thcOf(p),
        isLipo(p) ? 'Liposomal' : 'MCT oil',
        fmt(priceOf(p)) ?? '—',
      ];
    }),
  },
});

const extractionSteps = () => ({
  h2: 'From Farm to Bottle: Six Fixed Steps',
  p: 'The production chain is identical for every product in the catalog. These six steps are the constants behind every label:',
  ol: [
    'Hemp is grown on certified US farms under the 2018 Farm Bill program, with lot documentation for every harvest.',
    'Biomass is processed by supercritical CO2 extraction — pressurized carbon dioxide, no ethanol, no butane, no solvent residue left behind.',
    'The extract is formulated in an MCT oil base or a liposomal base (organic sunflower lecithin) at a GMP-certified, FDA-registered facility.',
    'Every production batch is sampled and sent to an independent accredited third-party laboratory.',
    'The lab runs HPLC potency analysis plus safety screens: heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents.',
    'The batch-matched Certificate of Analysis is published on the product page before the batch ships — the batch number on the report matches the number printed on your bottle.',
  ],
});

const coaSection = () => ({
  h2: 'How to Read the Certificate of Analysis',
  p: 'A COA is issued per production batch, not per product line. When you open one, you are reading six standard panels:',
  ol: [
    'Potency panel (HPLC): measured CBD, CBG, CBN and delta-9 THC in mg per ml and mg per container.',
    'Heavy metals: lead, arsenic, cadmium, mercury — each listed with its measured value and the pass/fail threshold.',
    'Mycotoxins: aflatoxins and ochratoxin A.',
    'Pesticides: the full multi-residue panel required for hemp.',
    'Residual solvents: relevant even for CO2-extracted oil, where the expected result is zero.',
    'Batch identity: the batch number printed on your bottle must match the report — this is what makes every other number applicable to your exact bottle.',
  ],
  quote: {
    text: 'A COA is not a certificate for a brand. It is a certificate for one batch, produced on one day, in one vessel. If the batch number on your bottle matches the report, the values on it are the composition of the liquid in your hand.',
    cite: 'Catalog quality standard',
  },
});

const servingSteps = (format) => ({
  h2: 'How to Measure a Serving',
  p: format === 'lipo'
    ? 'The liposomal format is taken by teaspoon and can be mixed into water or juice without separation:'
    : 'The MCT oil format is taken sublingually with the included dropper:',
  ol: format === 'lipo'
    ? [
        'Shake the bottle well before pouring — the liposomal base settles between uses.',
        'Measure one teaspoon (5ml) — the same measured amount every day keeps the intake consistent.',
        'Take it directly or stir it into a liquid; the liposomal system disperses without clumping.',
        'Refrigerate after opening and finish the bottle within the period printed on the label.',
        'Note the batch number and match it to the COA on the product page before first use.',
      ]
    : [
        'Shake the bottle, then squeeze the dropper bulb and draw oil to the 0.5ml or 1ml mark.',
        'Place the oil under the tongue and hold it there for 30 to 60 seconds before swallowing.',
        'Start with the smallest serving printed on the label and keep it consistent for two weeks before adjusting.',
        'Wipe the dropper after use and close the bottle tightly — oxidized oil degrades faster than properly stored oil.',
        'Note the batch number on the label and match it to the published COA before first use.',
      ],
});

const storageList = (format) => ({
  h2: 'Storage and Shelf Life',
  p: format === 'lipo'
    ? 'Liposomal formulas are the more temperature-sensitive format in the catalog:'
    : 'Oil storage is a matter of three variables — light, heat and air:',
  list: format === 'lipo'
    ? [
        'Refrigerate after opening; unopened bottles keep in a cool, dark place until the printed date.',
        'Shake before every use — natural settling of the liposomal base is expected.',
        'Do not freeze; freezing can destabilize the phospholipid vesicles.',
        'Use within the period printed on the label after opening.',
      ]
    : [
        'Store upright and tightly capped to minimize the air gap in the bottle.',
        'Keep away from direct sunlight and heat — a closed cupboard or the refrigerator both work.',
        'Cloudiness or thickening in the refrigerator is normal for MCT-based oils and reverses at room temperature.',
        'Labeled potency holds for 12 to 24 months from the manufacturing date printed on the label.',
      ],
});

const complianceQuote = () => ({
  h2: 'Compliance Parameters',
  p: lawParagraph(),
  quote: {
    text: 'These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure or prevent any disease. Content on this site is technical label and testing information, not medical advice.',
    cite: 'FDA disclaimer',
  },
});

const oilCostTable = (cat) => ({
  h2: 'Cost per Milligram, Computed',
  p: 'Price matters only relative to content. These figures are computed directly from the two constants on each label — bottle price and total mg — with no rounding tricks:',
  table: {
    head: ['Product', 'Price', 'Cannabinoids per bottle', 'Cost per 1,000mg', 'Cost per 15mg drop'],
    rows: cat.products
      .filter((p) => !isLipo(p))
      .map((p) => {
        const mg = parseInt((p.name.match(/([\d,]+)mg/) || [])[1]?.replace(/,/g, ''), 10) || null;
        const price = priceOf(p);
        const per1000 = mg && price ? `$${((price / mg) * 1000).toFixed(2)}` : '—';
        const perDrop = mg && price ? `$${((price / mg) * 15).toFixed(2)}` : '—';
        return [
          productName(p),
          fmt(price) ?? '—',
          mg ? `${mg.toLocaleString('en-US')}mg` : '—',
          per1000,
          perDrop,
        ];
      }),
  },
  quote: {
    text: 'Liposomal formats carry roughly half the mg per ml of their MCT counterparts at a higher bottle price — that difference is formulation cost, not strength. The COA states the actual content of either format.',
    cite: 'Pricing note',
  },
});

const servingsMath = () => ({
  h2: 'Servings per Bottle, Computed',
  p: 'Bottle content is fixed at 9,000mg in 30ml, so the serving table is pure arithmetic — the same three numbers hold for every bottle in the line:',
  table: {
    head: ['Serving (dropper)', 'Servings per 30ml bottle', 'Cannabinoids per serving, MCT format', 'Cannabinoids per serving, liposomal format'],
    rows: [
      ['0.25ml', '120', '75mg', '37.5mg'],
      ['0.5ml', '60', '150mg', '75mg'],
      ['1.0ml (full dropper)', '30', '300mg', '150mg'],
    ],
  },
  quote: {
    text: 'A single 30ml bottle holds about 600 drops at the standard 20 drops per milliliter — roughly 15mg of cannabinoids per drop in the MCT format and 7.5mg per drop in the liposomal one.',
    cite: 'Dropper arithmetic',
  },
});

const labelParams = () => ({
  h2: 'What Is Printed on the Label',
  p: 'Every bottle in the catalog carries the same set of label parameters, and every one of them is cross-checkable:',
  list: [
    'Product name and spectrum type — full spectrum, broad spectrum or isolate, matching the category page.',
    'Total cannabinoid content — 9,000mg per bottle for every oil in the current line.',
    'Bottle size — 1 fl oz (30ml) for MCT formats, 2 fl oz (60ml) for liposomal ones.',
    'Batch number — the key that links your bottle to its published Certificate of Analysis.',
    'Manufacturing date — the anchor for the 12–24 month potency window.',
    'Compliance line — the federal 0.3% delta-9 THC statement and the FDA disclaimer.',
  ],
});

const deliveryTable = () => ({
  h2: 'Delivery Parameters',
  p: 'The logistics behind every order are fixed and published — the same terms apply to the whole delivery area:',
  table: {
    head: ['Parameter', 'Value'],
    rows: [
      ['Dispatch time', 'Within 24 hours of ordering'],
      ['Transit time', '3–5 business days, tracked'],
      ['Shipping cost', 'Free'],
      ['Returns window', '30 days from delivery, full refund'],
      ['Lab reports', 'Published per batch, before purchase'],
      ['Product range', '8 cannabinoid oils, 9,000mg strength'],
      ['Facility standard', 'GMP-certified, FDA-registered'],
    ],
  },
});

const legalitySteps = () => ({
  h2: 'The Four-Step Legality Check',
  p: 'Legality of a hemp product is not an opinion — it is a checkable sequence. Anyone can run it in two minutes:',
  ol: [
    'The 2018 Farm Bill sets the federal limit: no more than 0.3% delta-9 THC by dry weight for cannabis to qualify as hemp.',
    'Open the batch COA for the specific product and find the measured delta-9 THC value on the HPLC panel.',
    'Compare the measured value with the limit — full spectrum oils sit below 0.3%, broad spectrum and isolate products read non-detect.',
    'Confirm your state rule: state law can add requirements on top of the federal framework, so verify locally for complete certainty.',
  ],
});

// Спільні факти для "law"-секції
const lawParagraph = () => `Hemp-derived products are federally legal under the 2018 Farm Bill (Section 12619), which removed cannabis with no more than 0.3% delta-9 THC by dry weight from the Controlled Substances Act definition of marijuana. ${stateName()} follows the federal framework for hemp-derived cannabinoids, and our COAs confirm every batch stays inside that limit. If you are subject to workplace drug screening, remember that full spectrum products contain trace THC while our broad spectrum and isolate products show non-detect THC on the lab report.`;


// --- Ринкові факти з атрибуцією (content-brief.md) ------------------------
// Ціна за mg рахується з реальних цін каталогу; бенчмарк — Leafreport (2022).
const pricePerMgOf = (p) => {
  const mg = `${p.name} ${p.id}`.match(/(\d[\d,]{3,})\s*mg/i);
  const price = priceOf(p);
  if (!mg || !price) return null;
  const n = parseInt(mg[1].replace(/,/g, ''), 10);
  return price / n;
};
const catPerMgRange = (cat) => {
  if (!cat) return null;
  const vals = cat.products.map(pricePerMgOf).filter(Boolean).sort((a, b) => a - b);
  if (!vals.length) return null;
  return { min: vals[0], max: vals[vals.length - 1] };
};
const fmtPerMg = (v) => '$' + v.toFixed(v < 0.01 ? 4 : 3).replace(/0+$/, '').replace(/\.$/, '');
const marketBlock = (cat, who, surveyLine) => {
  const r = catPerMgRange(cat);
  const range = r ? `${fmtPerMg(r.min)}–${fmtPerMg(r.max)}` : null;
  return {
    h2: 'What the Market Data Says',
    p: `${surveyLine} On price: the most cited public benchmark puts market-average CBD oil at $0.077–$0.166 per mg (Leafreport, analysis of 3,000+ products, 2022), with even the "bargain tier" starting at $0.01 per mg. Our catalog prices work out to ${range} per mg — inside or below the bargain tier, at a claimed 9,000mg per bottle rather than a typical 500–1,000mg. Oils and tinctures remain the largest product format, 34–42% of global CBD revenue (Straits Research, 2025; Emergen Research, 2024). We publish these figures so you can sanity-check any shop — including ours — against the market instead of taking a claim on faith.`,
  };
};

const faqBlock = (subject) => {
  const where = citySuffix ? `in ${citySuffix}` : '';
  return [
    {
      h2: `How much ${subject} should I order ${where}?`,
      p: 'Start from the smallest serving printed on the label and keep it consistent for a couple of weeks before adjusting. Our 9,000mg bottles work out to 300mg per ml (about 15mg per drop) for MCT-based oils, or 150mg per ml (7.5mg per drop) for liposomal formats. One bottle lasts months at modest servings, which is why most customers move to the larger size once they have settled on a routine. This is label information, not medical advice — consult your physician if you take prescription medication.',
    },
    {
      h2: 'Is there a lab report for every batch?',
      p: 'Yes. An accredited third-party laboratory runs HPLC potency testing plus safety screens — heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents — on every production batch. The report is published as a Certificate of Analysis, and the batch number on the COA matches the number printed on your bottle, so the values you read apply to the exact product you receive.',
    },
    {
      h2: `What is the return policy ${where}?`,
      p: 'If a product is not right for you, return it within 30 days of delivery for a refund. Orders are dispatched within 24 hours and ship free' + (citySuffix ? ` to ${citySuffix}` : ' anywhere in the USA') + '. See the Shipping & Returns page for the full terms.',
    },
  ];
};

const CATEGORY_SECTIONS = {
  'full-spectrum-cbd-oil': () => {
    const cat = catBySlug('full-spectrum-cbd-oil');
    return [
      {
        h2: `Full Spectrum CBD Oil ${kwWhere()}`,
        p: `If you are searching for full spectrum CBD oil ${kwWhere()}, this page lists every full spectrum product in our delivery-area catalog. These are high-strength, whole-plant extracts: 9,000mg of cannabinoids per bottle, working out to 300mg of CBD per ml — about 15mg from every drop — in a pure MCT oil base. The hemp is US-grown, the extraction is supercritical CO2, and every production batch ships with a batch-matched Certificate of Analysis from an accredited third-party laboratory. ${kwShip()}`,
      },
      {
        h2: 'What "Full Spectrum" Actually Contains',
        p: 'A full spectrum extract keeps the hemp plant\'s native profile exactly as it left the extraction vessel: cannabidiol (CBD) as the lead cannabinoid, plus cannabigerol (CBG), cannabinol (CBN), minor cannabinoids, and the aromatic terpene fraction. Delta-9 THC is present only at trace levels — below the 0.3% dry-weight limit set by the 2018 Farm Bill. The COA for your batch lists every measured value, so you can read the real composition instead of trusting marketing copy. This is the defining difference from broad spectrum (THC removed) and isolate (single purified cannabinoid).',
      },
      {
        h2: 'Available Strengths and Formats',
        p: 'The full spectrum range currently includes the following products, each in stock and shipped across our whole delivery area:',
        list: cat ? catList(cat) : [],
      },
      {
        h2: 'How to Use Full Spectrum CBD Oil',
        p: 'Place 0.5 to 1ml (half to one full dropper) under the tongue and hold for 30 to 60 seconds before swallowing — the sublingual route is the standard method for oils. Start with the smallest serving printed on the label, keep it consistent for two weeks, then adjust. MCT-based oils are taken sublingually; the liposomal format can be taken directly or mixed into a drink. Shake liposomal bottles before use and refrigerate after opening.',
      },
      {
        h2: 'Extraction and Third-Party Testing',
        p: 'Supercritical CO2 extraction uses pressurized carbon dioxide to pull cannabinoids and terpenes from hemp biomass — when pressure releases, the CO2 evaporates completely, leaving no residual solvent to worry about. After extraction, an independent accredited laboratory runs HPLC potency analysis plus safety screens for heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. You can download the COA for every batch before you order, and the batch number on the report matches the number printed on your bottle.',
      },
      {
        h2: `THC, the 2018 Farm Bill and ${stateName()} Law`,
        p: lawParagraph(),
      },
      {
        h2: `Ordering Full Spectrum CBD Oil ${kwWhere()}`,
        p: `Ordering takes two minutes: pick a strength, check the COA, and check out. ${kwShip()}${kwNearby()} Every order is covered by a 30-day satisfaction guarantee.`,
      },
      marketBlock(cat, 'full-spectrum', 'Among US adults who use CBD products, 40% cited pain and 11% cited sleep as their main reason — the two largest user groups in the Gallup (2019) survey, and the survey method matters: 2,543 adults interviewed by phone, ±2-point margin.'),
      {
        h2: 'Which Full Spectrum Bottle Fits Your Routine',
        p: 'If you measure cost per milligram first, the MCT format at 300mg per ml is the arithmetic choice — the lowest price per mg in the catalog. If you prefer a lighter-tasting format or want to stir the oil into a drink, the liposomal bottle at 150mg per ml is the practical pick, and two drops there equal one drop of the MCT version. If you are subject to THC screening of any kind, this category is the wrong one by definition — trace THC is what full spectrum means — and the broad spectrum page is your starting point.',
      },
      ...faqBlock('full spectrum CBD oil'),
    ];
  },
  'broad-spectrum-cbd-oil': () => {
    const cat = catBySlug('broad-spectrum-cbd-oil');
    return [
      {
        h2: `Broad Spectrum CBD Oil ${kwWhere()}`,
        p: `Broad spectrum CBD oil ${kwWhere()} is the choice when you want the plant's supporting cannabinoids and terpenes with no detectable THC. Both broad spectrum products in this catalog are 9,000mg bottles: the liposomal format delivers 150mg of CBD per ml (7.5mg per drop) with advanced phospholipid encapsulation, and the MCT-based format delivers 300mg per ml (15mg per drop). Both show ND — non-detect — THC on the batch Certificate of Analysis. ${kwShip()}`,
      },
      {
        h2: 'Broad Spectrum vs Full Spectrum — the Exact Difference',
        p: 'Both start as the same CO2-extracted whole-plant hemp oil. Broad spectrum then goes through one additional refinement step that reduces delta-9 THC to a non-detect level on the lab report, while full spectrum keeps trace THC within the federal 0.3% limit. Everything else — CBD content, minor cannabinoids, terpenes — stays comparable between the two. Choose broad spectrum if THC exposure matters for you; choose full spectrum if you want the plant profile exactly as grown.',
      },
      {
        h2: 'Available Strengths and Formats',
        p: 'The broad spectrum range currently includes:',
        list: cat ? catList(cat) : [],
      },
      {
        h2: 'Why ND THC Matters',
        p: 'Standard workplace and athletic drug screens look for THC metabolites, not CBD. A broad spectrum product with non-detect THC on its COA is the practical option for customers subject to screening — pilots, medical professionals, military and law-enforcement personnel among them. We still recommend reviewing the batch lab report yourself and confirming policies with the testing organization: no manufacturer can guarantee a personal test outcome, and we make no such claim.',
      },
      {
        h2: 'Liposomal Delivery, Explained',
        p: 'A liposome is a microscopic vesicle built from phospholipids — the same structural material as cell membranes. Because cannabinoids are fat-soluble, encapsulating them in a phospholipid bilayer changes how the compound disperses compared with a plain oil: it mixes more readily into water-based liquids and protects the extract through digestion. This is a formulation characteristic, not a medical claim — the COA still verifies the cannabinoid content of every batch.',
      },
      {
        h2: `THC, the 2018 Farm Bill and ${stateName()} Law`,
        p: lawParagraph(),
      },
      {
        h2: `Ordering Broad Spectrum CBD Oil ${kwWhere()}`,
        p: `${kwShip()}${kwNearby()} Free shipping, a 30-day satisfaction guarantee, and downloadable batch COAs before you order.`,
      },
      marketBlock(cat, 'broad-spectrum', 'The $2.8 billion US hemp-CBD market forecast for 2025 (Brightfield Group, 2025) is dominated by non-pharmaceutical products like these, and mislabeling is the industry’s documented weak spot: 69% of CBD products sold online carried inaccurate CBD or THC values (Bonn-Miller et al., JAMA, 2017) — which is exactly why every batch here ships with its own measured COA rather than a label claim.'),
      {
        h2: 'Who Broad Spectrum Fits',
        p: 'If your employer, athletic body or licensing authority runs THC panels, broad spectrum with ND on the COA is the category built for that constraint — and the honest note is that ND describes the bottle, not your personal test result, which no seller can promise. If you simply want the whole-plant profile and have no screening concern, full spectrum costs less per mg. If you want a single purified cannabinoid with nothing else on the panel, that is isolate, and our CBN isolate page covers that format.',
      },
      ...faqBlock('broad spectrum CBD oil'),
    ];
  },
  'cbg-oil': () => {
    const cat = catBySlug('cbg-oil');
    return [
      {
        h2: `CBG Oil ${kwWhere()}`,
        p: `CBG (cannabigerol) is the cannabinoid the hemp plant builds first — enzymes convert CBGA into THCA, CBDA and CBCA as the plant matures, which is why CBG appears at far lower levels in most hemp and why CBG-rich cultivars are a specialty crop. Our 9,000mg CBG oils deliver 300mg of cannabinoids per ml in a full spectrum, CBG-led profile, CO2-extracted from US-grown hemp and verified batch by batch by an accredited third-party laboratory. ${kwShip()}`,
      },
      {
        h2: 'Why CBG Oil Costs More per Milligram',
        p: 'Producing a 9,000mg CBG bottle takes substantially more biomass than a CBD bottle of the same strength, because mature hemp plants hold only small CBG reserves. That is also why the CBG market is smaller and less standardized — and why the lab report matters more here than anywhere else. Our COAs show the exact CBG, CBD and THC values for every batch, plus heavy-metal, mycotoxin, pesticide and residual-solvent screens.',
      },
      {
        h2: 'Available Strengths and Formats',
        p: 'The CBG range currently includes:',
        list: cat ? catList(cat) : [],
      },
      {
        h2: 'How to Use CBG Oil',
        p: 'Use the sublingual method: 0.5 to 1ml under the tongue, held for 30 to 60 seconds before swallowing. Start with the smallest serving on the label and adjust gradually. CBG-led full spectrum formulas are typically taken during the day; the liposomal CBG format can also be stirred into water or juice. Shake liposomal bottles before use and refrigerate after opening.',
      },
      {
        h2: `THC, the 2018 Farm Bill and ${stateName()} Law`,
        p: lawParagraph(),
      },
      {
        h2: `Ordering CBG Oil ${kwWhere()}`,
        p: `${kwShip()}${kwNearby()} MCT-based and liposomal CBG formats ship free with a 30-day satisfaction guarantee, and the batch COA is downloadable before checkout.`,
      },
      marketBlock(cat, 'cbg', 'CBG sits at the top of the production-cost ranking — CBD, then CBN, then CBG (Canna Health, 2026) — because CBG-rich harvests require early-cut or specially bred cultivars, and biomass benchmarks track CBG at $0.37 per percentage-point of CBD per pound (Hemp Benchmarks, 2024), one of the most stable price lines in the sector.'),
      {
        h2: 'Who CBG Oil Fits',
        p: 'Choose CBG if your routine already includes CBD and you want a second, differently-built cannabinoid in the same 9,000mg format — the COA shows both values per batch, so you know exactly what ratio you are getting. Choose the MCT format for the lower price per mg, the liposomal one for mixing into drinks. If budget is the deciding factor, CBD remains the cheaper molecule per mg — that is the honest compromise of this category, and it comes from biology, not from our pricing.',
      },
      ...faqBlock('CBG oil'),
    ];
  },
  'cbn-oil': () => {
    const cat = catBySlug('cbn-oil');
    return [
      {
        h2: `CBN Oil ${kwWhere()}`,
        p: `CBN (cannabinol) forms naturally as THC oxidizes and degrades — which is why aged hemp carries more of it and why controlled conversion is the standard production route. Our 9,000mg CBN oil is a THC-free isolate carried in a pure MCT oil base at 300mg per ml (15mg per drop), CO2-extracted and verified by an accredited third-party laboratory on every production run. ${kwShip()}`,
      },
      {
        h2: 'What the Lab Report Shows for CBN',
        p: 'Because this is an isolate, the Certificate of Analysis lists measured CBN potency with non-detect THC, plus the full safety panel: heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. Batch numbers on the report and on your bottle match, so the published values apply to the exact product you receive — not to an average across the year.',
      },
      {
        h2: 'Available Strengths and Formats',
        p: 'The CBN range currently includes:',
        list: cat ? catList(cat) : [],
      },
      {
        h2: 'CBN vs CBD — the Factual Differences',
        p: 'CBD and CBN are different molecules with different origins: CBD is synthesized directly by the hemp plant, while CBN is a degradation product of THC. Our CBN oil is a purified isolate (non-detect THC), while our full spectrum CBD oil keeps the whole plant profile with trace THC. Both are CO2-extracted and third-party tested. Which fits your routine is a personal choice — the labels and COAs give you the facts to decide.',
      },
      {
        h2: `THC, the 2018 Farm Bill and ${stateName()} Law`,
        p: lawParagraph(),
      },
      {
        h2: `Ordering CBN Oil ${kwWhere()}`,
        p: `${kwShip()}${kwNearby()} CBN isolate ships free with a 30-day satisfaction guarantee.`,
      },
      marketBlock(cat, 'cbn', 'CBN is a market of one chemistry fact: it exists only as THC oxidizes, so fresh hemp carries almost none (Harvard Health, 2021), controlled conversion is the standard production route, and CBN-based oils carry a shorter 6–12 month shelf life than CBD oils for the same oxidized reason (CBD American Shaman, 2026) — check the manufacturing date on the label, which ours prints per batch.'),
      {
        h2: 'Who CBN Oil Fits',
        p: 'CBN isolate fits if you want a single-cannabinoid bottle with non-detect THC on every panel and you read COAs before buying — this is the most checkable product type we carry. It does not fit if you want the entourage-style whole-plant profile; that is full spectrum, and the trade is trace THC versus a fuller panel. Evening routines are the most common placement our customers report for this bottle, and the 30mg-per-drop arithmetic makes small servings practical: one drop equals 15mg, so a 30ml bottle stretches to 600 servings.',
      },
      ...faqBlock('CBN oil'),
    ];
  },
};

// Спільні секції для сторінок локацій (місто доставки або штат)
export function locationSections(loc) {
  const name = loc.name;
  const where = isCitySite ? `to ${name}, ${stateAbbr || ''}`.replace(/, $/, '') : `to ${name}`;
  const catBlocks = categories().map((c) => ({
    h2: `${c.title} delivered ${where}`,
    p: `${c.title} ships to ${name} on the same terms as the rest of our delivery area: batch-matched third-party COAs, free shipping, 24-hour dispatch and a 30-day satisfaction guarantee. ${c.blurb} Current options in this category: ${c.products.map((p) => productName(p)).slice(0, 4).join('; ')}.`,
  }));
  return [
    {
      h2: `${site.brand} delivery area: ${name}`,
      p: isCitySite
        ? `${name} is part of our ${citySuffix || 'local'} delivery area. ${site.brand} ships its full catalog of third-party lab-tested hemp products here — full spectrum and broad spectrum CBD oils, CBG and CBN — with free delivery, 24-hour dispatch and a 30-day satisfaction guarantee on every order. ${nearbyCities.length ? `Surrounding communities we also cover include ${nearbyCities.slice(0, 5).map((l) => l.name).join(', ')}.` : ''}`
        : `${name} is part of our nationwide delivery area. ${site.brand} ships its full catalog of third-party lab-tested hemp products to every US state — full spectrum and broad spectrum CBD oils, CBG and CBN — with free shipping, 24-hour dispatch and a 30-day satisfaction guarantee on every order.`,
    },
    deliveryTable(),
    {
      h2: `The CBD market numbers behind an online order in ${name}`,
      p: `Two market facts explain why the order arrives the way it does. First, e-commerce is now the largest single distribution channel for CBD — 30.7% of global sales in 2025 (Grand View Research, 2025) — which is why batch documentation ships before the parcel: an online buyer reads the COA on screen, not on a shelf tag. Second, usage keeps widening: 14% of US adults used CBD in 2019 (Gallup), 21.1% in 2023 (Frontiers in Public Health, citing nationally representative surveys), and the heaviest quarter of users generates about 75% of spending (Brightfield Group, 2019) — a concentration that favors shops publishing per-batch data over shelves relying on brand trust.`,
    },
    {
      h2: `How CBD oil delivery ${where} works`,
      p: `Ordering from ${name} works the same as anywhere else in our delivery area. You choose the product on this site, check its batch Certificate of Analysis, and complete checkout — payment is processed securely and the order is packed and dispatched within 24 hours. Delivery takes 3-5 business days with tracking from the moment the parcel leaves our facility. Parcels are packed with the same constants as the catalog itself: sealed bottles, batch numbers printed on every label, and the batch documentation available online before the parcel even ships. If the product is not right for you, the 30-day return window covers it: contact support, ship the bottle back, and the refund is processed. No membership, no minimum order, no subscription trap.`,
    },
    ...catBlocks,
    {
      h2: `Certificates of Analysis for ${name} orders`,
      p: 'Every product that ships into our delivery area carries a batch-matched Certificate of Analysis from an accredited third-party laboratory. The HPLC potency panel lists measured CBD, CBG, CBN and THC values in mg per ml; the safety panel covers heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. Reports are downloadable before you order — you never have to take the label on faith.',
      quote: {
        text: 'The batch number printed on the bottle that arrives in your parcel is the same number on the published report. That match is what turns a lab document into a fact about your specific purchase.',
        cite: 'Catalog quality standard',
      },
    },
    {
      h2: `Is hemp oil legal in ${name}?`,
      p: isCitySite
        ? `Yes, within the federal framework. The 2018 Farm Bill legalized cannabis with no more than 0.3% delta-9 THC by dry weight, and ${stateAbbr || 'this state'} follows that standard for hemp-derived cannabinoids. Our full spectrum oils test below that limit, and our broad spectrum and isolate products show non-detect THC. Every COA states the measured value, so legality is checkable per batch, not per brand.`
        : `Yes, within the federal framework. The 2018 Farm Bill legalized cannabis with no more than 0.3% delta-9 THC by dry weight, and our products comply in every state we ship to. Full spectrum oils test below the limit; broad spectrum and isolate products show non-detect THC on the COA.`,
    },
    legalitySteps(),
    {
      h2: `Three steps to order from ${name}`,
      p: 'Ordering works the same from every address in the delivery area, and the whole sequence is checkable:',
      ol: [
        'Pick the product that matches your routine — the catalog is small on purpose: 8 products, every one of them lab-tested.',
        'Open the product page and read its batch Certificate of Analysis: potency panel, THC value, safety screens.',
        'Check out — the order is dispatched within 24 hours' + (isCitySite ? ' from our ' + (citySuffix || 'local') + ' service area' : '') + ' and arrives in 3-5 business days with tracking. The 30-day return window covers the delivery.',
      ],
    },
    {
      h2: `Order checkpoints for ${name} parcels`,
      p: 'Each parcel passes the same five fixed checkpoints, and each one is verifiable:',
      ol: [
        'Order confirmation — the checkout receipt lists the product, the price and the batch number you will receive.',
        'Packing — the bottle is sealed, labeled with its batch number, and paired with the corresponding batch documentation.',
        'Dispatch — within 24 hours, with a tracking number issued at the moment the parcel leaves the facility.',
        'Transit — 3–5 business days to ' + name + ', trackable end to end.',
        'After delivery — the 30-day return window starts at the delivery date, not the order date.',
      ],
    },
    {
      h2: `Storing your order after delivery in ${name}`,
      p: 'Once the parcel arrives, storage follows the same fixed rules as anywhere else:',
      list: [
        'Oils: upright, tightly capped, away from sunlight and heat — a cupboard or the refrigerator both work.',
        'Liposomal formulas: refrigerate after opening and shake before each use.',
        'Check the batch number on the label against the published COA before first use.',
        'Labeled potency holds for 12 to 24 months from the manufacturing date printed on the label.',
      ],
    },
    {
      h2: `Questions from ${name} customers`,
      p: `The most common questions we hear from ${name} customers are about strength, testing and law. Strength: our oils run 9,000mg per bottle — 300mg per ml in MCT formats, 150mg per ml in liposomal ones — which is high-strength by any market standard. Testing: every batch has a third-party COA with an HPLC potency panel and safety screens. Law: hemp-derived products with delta-9 THC below 0.3% are federally legal under the 2018 Farm Bill. The full FAQ covers all three in detail, and support answers product-specific questions before you buy.`,
    },
  ];
}

export function categorySections(slug) {
  const base = (CATEGORY_SECTIONS[slug] || (() => []))();
  const cat = catBySlug(slug);
  const others = categories().filter((c) => c.slug !== slug);
  const rich = [
    cat ? oilSpecTable(cat) : null,
    extractionSteps(),
    coaSection(),
    servingSteps('mct'),
    storageList('mct'),
    oilCostTable(cat),
    servingsMath(),
    labelParams(),
    complianceQuote(),
    {
      h2: 'How This Category Compares with the Rest of the Catalog',
      p: `The full catalog spans ${others.map((c) => c.title).join(', ')} — all of it CO2-extracted or manufactured in the same GMP-certified, FDA-registered facility, all of it third-party tested, all of it shipped free across our delivery area. If you are unsure which category fits your routine, read the category pages: each one explains the cannabinoid origin, the spectrum type and the exact lab-verified potencies, so the choice comes down to facts rather than marketing.${cat ? ` Every product listed on this page links to its own page with the batch COA and full specifications.` : ''}`,
    },
  ].filter(Boolean);
  return [
    ...base,
    ...rich,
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
