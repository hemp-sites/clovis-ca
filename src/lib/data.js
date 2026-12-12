// Центральний шар даних: читає src/data (зібрану fetch-data.mjs),
// рахує категорії, ціни й зображення. Використовується всіма сторінками.
import fs from 'node:fs';
import YAML from 'yaml';

const read = (p) => fs.readFileSync(`src/data/${p}`, 'utf-8');

// --- Унікалізація контенту між сайтами мережі -------------------------------
// Кожен сайт має власний голос і акценти; V() обирає варіант тексту за SITE_ID.
// Спільними лишаються фактичні константи каталогу (таблиці специфікацій, закон).
export const SITE_KEY = (process.env.SITE_ID || 'us').split('-')[0]; // fresno | clovis | sacramento | us
const SITE_ANGLE = {
  fresno: 'verification', // акцент: COA, тести, логістика, Farm Bill
  clovis: 'practical',    // акцент: рутини, зберігання, сервісна зона
  sacramento: 'market',   // акцент: ціна за mg, ринкові бенчмарки, порівняння
};
const angle = SITE_ANGLE[SITE_KEY] || 'verification';
// V({default, fresno, clovis, sacramento}) → варіант для поточного сайту
const V = (variants) => variants[SITE_KEY] ?? variants.default;

export const site = YAML.parse(read('site.yaml'));

// Тема дизайну: ім'я з sites/<id>.yaml (theme.name) або дефолт за сайтом.
// Пер-сайтові кольори theme.primary/secondary йдуть окремо inline-стилем (themeVars).
const THEME_BY_KEY = { fresno: 'forest', sacramento: 'indigo', clovis: 'copper' };
export const themeName = (site.theme && site.theme.name) || THEME_BY_KEY[SITE_KEY] || 'forest';

// S19: підключаємо лише шрифти, які реально використовує тема+макет (+ Inter для основного тексту)
const THEME_FONT_CSS = {
  indigo: 'Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700',
  copper: 'Zilla+Slab:wght@500;600;700',
  coastal: 'Lora:wght@500;600;700',
  desert: 'Work+Sans:wght@500;600;700',
  sage: 'Lora:wght@500;600;700',
  modern: 'Sora:wght@600;700',
  forest: 'Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700',
  hemp: 'Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700',
};
export const fontFamilies = () => {
  const lf = LAYOUT_FONTS[layoutName];
  if (lf && layoutName !== 'classic') return lf;  // макет задає і display, і body шрифти
  const parts = ['Inter:wght@400;500;600;700'];
  const tf = THEME_FONT_CSS[themeName];
  if (tf) parts.push(tf);
  return parts.join('&family=');
};

export const themeVars = () => {
  const t = site.theme || {};
  const parts = [];
  if (t.primary) parts.push(`--color-primary: ${t.primary}`);
  if (t.secondary) parts.push(`--color-secondary: ${t.secondary}`);
  if (t.base) parts.push(`--color-base-100: ${t.base}`);
  if (t.content) parts.push(`--color-base-content: ${t.content}`);
  return parts.join('; ');
};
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
export const fmt = (v) => (v === null || v === undefined || v === '' ? null : `${currencySymbol}${Number(v).toFixed(2)}`);
export const imgOf = (p) => (p.image ? `/products/${p.image.split('/').pop()}` : null);

// Канонічний базовий URL сайту: site.url з yaml, інакше *.pages.dev за SITE_ID
export const siteUrl = (site.url || (process.env.SITE_ID ? `https://${process.env.SITE_ID}.pages.dev` : '')).replace(/\/+$/, '');

// Зовнішнє посилання на товар постачальника (Hemp Therapies) з UTM-міткою цього сайту
export const sourceUrlOf = (p) => {
  if (!p || !p.source_url) return null;
  try {
    const u = new URL(p.source_url);
    u.searchParams.set('utm_source', siteUrl.replace(/^https?:\/\//, ''));
    u.searchParams.set('utm_medium', 'outbound');
    u.searchParams.set('utm_campaign', 'buy-now');
    return u.toString();
  } catch { return p.source_url; }
};

// E-mail підтримки на домені самого сайту (а не похідному від бренду)
export const supportEmail = () => 'support@' + siteUrl.replace(/^https?:\/\//, '').replace(/\/.*$/, '');

// Штат локації — з суфікса slug (-in/-ia/-ks/-nc тощо), а не штат сайту (S01)
const STATE_NAMES = { AL:'Alabama', AK:'Alaska', AZ:'Arizona', AR:'Arkansas', CA:'California', CO:'Colorado', CT:'Connecticut', DE:'Delaware', FL:'Florida', GA:'Georgia', HI:'Hawaii', ID:'Idaho', IL:'Illinois', IN:'Indiana', IA:'Iowa', KS:'Kansas', KY:'Kentucky', LA:'Louisiana', ME:'Maine', MD:'Maryland', MA:'Massachusetts', MI:'Michigan', MN:'Minnesota', MS:'Mississippi', MO:'Missouri', MT:'Montana', NE:'Nebraska', NV:'Nevada', NH:'New Hampshire', NJ:'New Jersey', NM:'New Mexico', NY:'New York', NC:'North Carolina', ND:'North Dakota', OH:'Ohio', OK:'Oklahoma', OR:'Oregon', PA:'Pennsylvania', RI:'Rhode Island', SC:'South Carolina', SD:'South Dakota', TN:'Tennessee', TX:'Texas', UT:'Utah', VT:'Vermont', VA:'Virginia', WA:'Washington', WV:'West Virginia', WI:'Wisconsin', WY:'Wyoming' };
const ABBR_FROM_SUFFIX = { az:'AZ', nm:'NM', co:'CO', ne:'NE', mo:'MO', ky:'KY', ca:'CA', ok:'OK', nc:'NC', va:'VA', in:'IN', ia:'IA', ks:'KS', tx:'TX', fl:'FL', oh:'OH' };
export const locStateAbbrOf = (loc) => {
  const m = (loc && loc.slug || '').match(/-([a-z]{2})$/);
  return (m && ABBR_FROM_SUFFIX[m[1]]) || stateAbbr || '';
};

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
  if (!size) return base;
  return `${base} — ${size}`;
}

// Технічний FAQ на рівні шаблону — однаковий для всіх сайтів.
// Питання з site.yaml (локація, закон штату) додаються перед ним без дублікатів.
const VA = (variants) => V(variants);

export const defaultFaq = [
  {
    q: 'What does a Certificate of Analysis (COA) actually show?',
    a: VA({
      fresno: 'Think of a COA as the passport for one production batch. The HPLC potency panel lists measured cannabinoids — CBD, CBG, CBN, THC — per serving and per container, and the quality screens cover heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. The one detail we never skip: the batch number on the report has to match the number printed on your bottle.',
      sacramento: 'A COA is the source document every price here is computed from. Its HPLC potency panel gives the measured cannabinoid values — CBD, CBG, CBN, THC per serving and per container — and the quality panels screen for heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. The batch number ties the report to your specific bottle; without that match, the measured value means nothing.',
      clovis: 'A COA is the lab report for one specific batch of oil. It shows what the lab measured — CBD, CBG, CBN and THC amounts per serving and per bottle — plus screens for the things you don\'t want in there: heavy metals like lead and mercury, mycotoxins, pesticides, leftover solvents. The batch number on it should match the one on your bottle, and with us it does.',
      default: 'A COA is the lab report for one specific production batch. The potency panel (HPLC) lists measured cannabinoids — CBD, CBG, CBN and THC — in mg per serving or per container. Quality reports also include screens for heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. The batch number on the COA should match the batch printed on your bottle.',
    }),
  },
  {
    q: 'Why does the 0.3% THC figure matter?',
    a: VA({
      fresno: 'The 0.3% line is where federal law draws the boundary: Section 12619 of the 2018 Farm Bill took cannabis with no more than 0.3% delta-9 THC by dry weight out of the Controlled Substances Act definition of marijuana. Every full-spectrum bottle we list carries its measured THC value on the COA precisely so that boundary can be checked, batch by batch. State rules can be stricter — worth checking yours.',
      sacramento: 'Legally, 0.3% delta-9 THC by dry weight is the line the 2018 Farm Bill (Section 12619) drew between hemp and marijuana — it is what makes every bottle in this catalog shippable. Commercially, it is also a number you should verify rather than trust: the COA on each batch lists the measured THC, and that measured figure — not the label — is the one that matters.',
      clovis: 'Short version: under the 2018 Farm Bill, hemp with no more than 0.3% delta-9 THC by dry weight is federally legal — everything above that is a different legal category. So that number is the one to look for. Every full-spectrum bottle we sell shows its measured THC right on the batch COA, and state law can be tighter than federal, so check your own state\'s rules.',
      default: 'Under the 2018 Farm Bill (Section 12619), hemp was removed from the Controlled Substances Act definition of marijuana. Cannabis with no more than 0.3% delta-9 THC by dry weight is federally legal hemp. Every full-spectrum product in this catalog lists its measured THC value on the COA so you can verify it is within that limit. Individual state rules can be stricter, so check your local law.',
    }),
  },
  {
    q: 'Full spectrum vs broad spectrum vs isolate — what is the exact difference?',
    a: VA({
      fresno: 'The three types differ in what survives extraction, and the COA documents it. Full spectrum keeps the plant\'s native cannabinoid and terpene profile, trace THC included within the legal limit. Broad spectrum keeps that profile but adds a refinement step that drops THC to non-detect on the report. Isolate is a single purified cannabinoid, everything else removed. The batch COA tells you which of the three you are holding.',
      sacramento: 'Practically, this is a price-and-paperwork question. Full spectrum keeps the whole native profile — cannabinoids, terpenes, trace THC within the 0.3% limit. Broad spectrum pays for one extra refinement step to bring THC to non-detect on the COA. Isolate is one purified cannabinoid with the rest stripped out, usually the cheapest per mg. Each product page here prices the exact type its batch COA documents.',
      clovis: 'Full spectrum: the whole plant profile stays in, including a whisper of THC under the legal 0.3%. Broad spectrum: same profile, but an extra step takes the THC down to non-detect on the lab report. Isolate: one cannabinoid alone, nothing else. Simple as that — and the COA on each of our bottles shows you which one you actually got.',
      default: 'Full spectrum keeps the plant\'s native cannabinoid and terpene profile, including trace THC within the legal limit. Broad spectrum keeps that profile but goes through an additional refinement step that reduces THC to a non-detect level on the COA. An isolate is a single purified cannabinoid with everything else removed. The COA for each product shows which one you are holding.',
    }),
  },
  {
    q: 'What does CO2 extraction mean, and why does it matter?',
    a: VA({
      fresno: 'Supercritical CO2 extraction pulls cannabinoids and terpenes out of hemp biomass using pressurized carbon dioxide as the solvent; when the pressure releases, the CO2 simply evaporates, leaving no residue to test for. That is why we treat it as a verification point, not a buzzword — though our COAs still carry a residual solvents panel, because ethanol-extracted product exists in the market and the panel is how you tell.',
      sacramento: 'From a cost standpoint CO2 extraction matters because it explains a price tier: pressurized CO2 dissolves the cannabinoids out of the hemp, then evaporates cleanly when pressure drops — no solvents remain to remove, and no extra post-processing cost. Ethanol extraction is cheaper per kilo but needs careful cleanup. Whichever method a batch used, its COA here includes a residual solvents panel.',
      clovis: 'Here\'s the plain-English version: CO2 under pressure acts like a solvent, the extractor uses it to pull the cannabinoids out of the hemp, and when the pressure lets off, the CO2 just floats away — nothing left behind. It\'s cleaner than the cheaper ethanol method, which needs extra processing to get solvent traces out. Either way, our lab reports include a solvents panel, so you can see for yourself.',
      default: 'Supercritical CO2 extraction uses pressurized carbon dioxide as the solvent to pull cannabinoids and terpenes from hemp biomass. When pressure is released, the CO2 evaporates completely, leaving no residual solvent to test for. Ethanol extraction is cheaper but requires careful post-processing to remove solvent traces. Our COAs include a residual solvents panel regardless of method.',
    }),
  },
  {
    q: 'What is a liposomal delivery system?',
    a: VA({
      fresno: 'A liposome is a phospholipid vesicle — the same structural material cell membranes are built from — with the cannabinoid enclosed inside. Because cannabinoids are fat-soluble, the liposomal bilayer changes how the compound disperses next to a plain oil. On our listings this is a formulation fact, verifiable in the product specification, never a performance promise; the batch COA still states the measured content.',
      sacramento: 'Liposomal formulations price differently, so it helps to know what the premium buys: a liposome is a tiny phospholipid vesicle — the material cell membranes are made of — that encloses the fat-soluble cannabinoid and changes how it disperses versus a plain oil. Whether that premium is worth it is your call; the measured per-mg content on the batch COA is the same either way.',
      clovis: 'Think of a liposome as a tiny bubble made of the same stuff your cell membranes are made of, with the cannabinoid tucked inside. Since cannabinoids don\'t mix with water easily, wrapping them this way changes how they spread compared to a plain oil. That\'s a formulation fact, not a promise of anything — the lab report still tells you exactly how much cannabinoid is in the bottle.',
      default: 'A liposome is a tiny vesicle built from phospholipids — the same structural material as cell membranes. Cannabinoids are fat-soluble, so encapsulating them in a liposomal bilayer changes how the compound disperses compared with a plain oil. This is a formulation and delivery characteristic, not a medical claim; third-party COAs still verify the cannabinoid content of every batch.',
    }),
  },
  {
    q: 'What do GMP-certified and FDA-registered facility actually mean?',
    a: VA({
      fresno: 'These two labels sit at the top of our six documentation checks, so we read them literally. GMP means the manufacturer runs a documented quality system: procedures, batch records, sanitation, training. FDA-registered means the facility itself is on file with the U.S. Food and Drug Administration and open to inspection. Neither is an endorsement — the pair, combined with third-party batch testing, is what passes our list.',
      sacramento: 'For a buyer comparing prices, these two labels are a proxy for consistency cost. GMP certification means documented procedures, batch records and training — overhead that a cut-rate bottler skips. FDA registration puts the facility on the FDA\'s inspection list. Neither label proves content by itself; the third-party batch COA does, and that is the document our pricing keys to.',
      clovis: 'Plain talk: GMP means the factory follows written procedures and keeps batch records — same recipe, same checks, every run. FDA-registered means the facility is on the FDA\'s books and can be inspected. Neither one is a gold star on its own. It\'s the combination — decent manufacturing plus an independent lab report for your actual batch — that earns a spot on our shelf.',
      default: 'GMP (Good Manufacturing Practice) is a quality system covering documented procedures, batch records, equipment sanitation and personnel training. An FDA-registered facility is one that has registered its premises with the U.S. Food and Drug Administration, which allows FDA inspection. Registration itself is not an endorsement — the combination with third-party batch testing is what you rely on.',
    }),
  },
  {
    q: 'How should I store CBD oil?',
    a: VA({
      fresno: 'Storage is a stability question, and the handling is the same for every bottle we list: upright, closed, out of direct sunlight and heat. A cupboard or the refrigerator both qualify. Cold oil may cloud or thicken — that reverses at room temperature and does not affect the batch content. Labeled potency holds for 12–24 months from the manufacture date when stored this way.',
      sacramento: 'Protect the milligrams you paid for: store the bottle upright, sealed, away from light and heat — a cupboard works, a refrigerator works too. Refrigeration can cloud or thicken the oil, which reverses at room temperature and changes nothing in the measured content. Kept properly, the labeled potency holds for 12 to 24 months from the manufacturing date.',
      clovis: 'Keep it like you\'d keep good cooking oil: upright, lid on, out of the sun, away from the stove. A cupboard or the fridge — either is fine. If it goes cloudy in the fridge, don\'t worry, that\'s normal and clears at room temperature. Stored like that, the label potency stays good for a year to two years from the date on the bottle.',
      default: 'Store the bottle upright, tightly closed, away from direct sunlight and heat — a cupboard or refrigerator both work. Refrigeration can make the oil turn cloudy or thicken; that is normal and reverses at room temperature. Properly stored, hemp oils typically keep their labeled potency for 12 to 24 months from the manufacturing date on the label.',
    }),
  },
  {
    q: 'Will hemp oil show up on a drug test?',
    a: VA({
      fresno: 'This is a testing question, so the answer stays with the documents. Standard screens detect THC metabolites, not CBD. Full-spectrum batches contain trace THC within the 0.3% limit and regular use can accumulate; broad-spectrum and isolate batches read non-detect on their COAs. We publish the measured THC per batch precisely so a buyer with a test ahead can read the exact number — the outcome itself we never guarantee.',
      sacramento: 'The documented facts: drug screens target THC metabolites, not CBD; full-spectrum oils carry trace THC within the legal 0.3%, which can accumulate with regular use; broad-spectrum and isolate COAs read non-detect THC. The measured THC value for your specific batch is on its certificate — read it before deciding, because no seller can guarantee a test outcome either way.',
      clovis: 'Straight answer: drug tests look for THC, not CBD. Our full-spectrum oils do have a trace of THC (under the legal 0.3%), and using them regularly can add up in your system. Our broad-spectrum and isolate oils show zero THC on the lab report. We can\'t promise what any test will say — but we can show you the exact THC number for your batch if you ask.',
      default: 'Standard drug screens look for THC metabolites, not CBD. Full-spectrum products contain trace THC within the 0.3% legal limit, and regular use can accumulate in the body. Broad-spectrum and isolate products show non-detect THC on their COAs. We cannot guarantee any outcome on a drug test — if testing is a concern, review the COA and consult the testing organization.',
    }),
  },
  {
    q: 'How do I read the serving size and strength on the label?',
    a: VA({
      fresno: 'Two numbers on the label do all the work: total cannabinoid content per bottle (ours are 9,000mg) and mg per serving, which depends on the dropper volume — 15mg per drop at 300mg/ml, 7.5mg per drop at 150mg/ml. Start at the smallest serving on the label, hold it steady for a couple of weeks, then adjust. On prescription medication, your physician reads labels too — involve them.',
      sacramento: 'Serving math is how you compare prices across bottles: divide bottle price by total mg to get the real per-mg cost, and read the label for mg per serving — ours run 15mg per drop (300mg/ml) or 7.5mg per drop (150mg/ml) on a 9,000mg bottle. Start at the smallest labeled serving and stay consistent for two weeks before adjusting. Medication in the picture? Ask your physician first.',
      clovis: 'Look for two numbers: how many total milligrams are in the bottle (all of ours are 9,000mg) and how many milligrams per serving — that depends on the dropper. Ours give 15mg per drop in the regular oils, 7.5mg per drop in the liposomal ones. Start small, keep it steady for a week or two, then decide if you want more. And if you take prescription meds, run it past your doctor first.',
      default: 'Check two numbers: total cannabinoid content (for example, 9000 mg per bottle) and mg per serving, which depends on the dropper volume. Start with the smallest serving printed on the label, keep it consistent for a couple of weeks, and adjust from there. If you take prescription medication, talk with your physician first — this is general label information, not medical advice.',
    }),
  },
  {
    q: 'What are CBG and CBN?',
    a: VA({
      fresno: 'Chemically, both trace back to the same starting molecule. CBGA — cannabigerolic acid — is the precursor the hemp plant builds first; plant enzymes convert it into THCA, CBDA and CBCA, which is why CBG appears at low levels and earns the "mother cannabinoid" name. CBN forms as THC oxidizes over time. Both are non-intoxicating, and both list exact assay values on their batch COAs.',
      sacramento: 'Market context: CBG and CBN are minor cannabinoids, which is why they price above plain CBD per mg. CBGA is the molecule the plant builds first — enzymes turn it into THCA, CBDA and CBCA — so CBG shows up at low natural levels and costs more to produce. CBN appears as THC oxidizes with age and exposure. Both are non-intoxicating, and their COAs state measured values per batch.',
      clovis: 'Quick botany lesson: the hemp plant makes CBGA first — it\'s the starting block the plant then converts into all the other cannabinoids, which is why there\'s less CBG to go around and it\'s called the "mother cannabinoid." CBN is what THC slowly turns into as it ages. Neither one gets you intoxicated, and both of our oils show their exact lab-measured amounts on the COA.',
      default: 'CBGA (cannabigerolic acid) is the precursor molecule the hemp plant builds first — enzymes convert it into THCA, CBDA and CBCA, which is why CBG is often called the mother cannabinoid and appears in young plants at low levels. CBN forms as THC oxidizes and degrades over time. Both are non-intoxicating, and our CBG and CBN oils list their exact assay values on the COA.',
    }),
  },
  {
    q: 'How fast do you ship, and what is the return policy?',
    a: VA({
      fresno: 'Orders dispatch usually within 2 business days on business days; Shipping calculated at checkout runs 2-7 days in transit with a tracking number emailed as soon as the parcel moves. Returns follow the same documented approach as everything else: 14 days from receipt, refund without interrogation — the terms page lists the details.',
      sacramento: 'The logistics numbers: usually dispatched within 2 business days on business days, 2-7 days in transit, free, tracking emailed at shipment. If the bottle doesn\'t earn its price back for you, 14 days from receipt is the full-refund window — the terms are on the Shipping & Returns page.',
      clovis: 'We pack and hand off your order within 2 business days on business days, and Shipping calculated at checkout usually lands in 2-7 days in transit — tracking number hits your inbox the moment it ships. Not happy with it? You\'ve got 14 days from receipt to send it back for a refund. Details live on the Shipping & Returns page.',
      default: 'Orders are packed and usually dispatched within 2 business days; Shipping calculated at checkout usually takes 2-7 days with tracking. If a product is not right for you, return it within 14 days of receipt for a refund — see Shipping & Returns for the details.',
    }),
  },
  {
    q: 'Do you publish the lab report before I buy, or only after?',
    a: VA({
      fresno: 'Before. The verification standard we run means the batch COA exists and is matched to the label before a product is listed at all. Ask for the specific batch report by email — with the product name and batch number — and it comes back to you before you spend anything.',
      sacramento: 'Before purchase — that is the point of per-mg pricing. A price computed from measured content is only checkable if the measurement is available up front, so every batch COA is available on request before the listing goes live. Email us the product name and batch number and the report comes back to you before you order.',
      clovis: 'Before you buy, always. We don\'t list anything until its batch report is on file, and if you want to see it, just email us the product name and batch number — we\'ll send it over whether you\'ve bought anything yet or not.',
      default: 'Before. The batch Certificate of Analysis is matched to the label claim before a product is listed. Email us the product name and batch number and we will send you the report — before or after purchase.',
    }),
  },
  {
    q: 'Why does your catalog only have 8 products?',
    a: VA({
      fresno: 'Because verification is the product. Eight cannabinoid oils at 9,000mg — full spectrum, broad spectrum, CBG, CBN, plain and liposomal — is the set whose batch documentation we can check and stand behind in full. A catalog of 80 would mean 80 documentation chains to maintain; we chose the number we can defend.',
      sacramento: 'Eight oils at 9,000mg is the full spread of the category — full spectrum, broad spectrum, CBG, CBN, plain and liposomal. A larger catalog would add listings without adding any measured value; what differentiates a bottle is its documented content and its computed per-mg price, and eight is the size at which we keep both honest.',
      clovis: 'Simple: 8 oils at 9,000mg covers the whole range we believe in — full spectrum, broad spectrum, CBG, CBN, regular and liposomal. We\'d rather have 8 bottles we can vouch for than 80 we\'d have to take someone\'s word on.',
      default: 'Eight cannabinoid oils at 9,000mg cover the full range — full spectrum, broad spectrum, CBG, CBN, plain and liposomal. A small catalog is deliberate: every product\'s batch documentation is checked in full, and that is only possible with a shelf we can defend.',
    }),
  },
  {
    q: 'Is CBD legal in my state?',
    a: VA({
      fresno: 'Federally, hemp-derived CBD with no more than 0.3% delta-9 THC by dry weight is legal under the 2018 Farm Bill, and this catalog ships within that definition. State law can be stricter — some states restrict certain cannabinoid products — so the verification-minded answer is to check your own state\'s current rules before ordering.',
      sacramento: 'At the federal level, yes: the 2018 Farm Bill legalized hemp-derived products with up to 0.3% delta-9 THC by dry weight, and everything in this catalog fits that definition. States add their own layers — a few restrict specific cannabinoids — so before you spend, check your state\'s current rules. The THC value your batch actually contains is on its COA.',
      clovis: 'For most folks, yes — the 2018 Farm Bill made hemp-derived CBD with under 0.3% THC federally legal, and that\'s everything we sell. But a handful of states have their own extra rules about certain cannabinoids. Quick check of your own state\'s current law before you order is the smart move, and the lab report shows you exactly what THC is in your bottle.',
      default: 'Hemp-derived CBD with no more than 0.3% delta-9 THC by dry weight is federally legal under the 2018 Farm Bill, and this catalog stays within that definition. State rules can be stricter for certain products, so check your state\'s current law before ordering.',
    }),
  },
];

// Per-site короткі описи товарів (унікалізація між сайтами мережі)
const PRODUCT_SHORTS = {
  '9000mg-full-spectrum-cbd-oil': V({
    fresno: 'Full-spectrum CBD at 300mg per ml, 15mg per drop, MCT base — listed only after its batch COA matched the label through all six documentation checks. 9,000mg per 30ml bottle.',
    sacramento: '9,000mg full-spectrum CBD in a 30ml bottle — the price below is computed from the measured content on the batch certificate, not the label claim.',
    clovis: 'One 30ml bottle, 9,000mg of full-spectrum CBD, 15mg a drop in an MCT base. The batch number on the label matches its lab report available on request — simple as that.',
    default: '9,000mg Full Spectrum CBD Oil: 300mg of CBD per ml, 15mg per drop, in a pure MCT base. CO2-extracted, third-party tested, COA on request.',
  }),
  '9000mg-broad-spectrum-cbd-oil': V({
    fresno: 'Broad-spectrum CBD with THC reduced to non-detect on the batch COA — the refinement step is documented, not implied. 300mg per ml, 15mg per drop, MCT base, 9,000mg per 30ml.',
    sacramento: '9,000mg of broad-spectrum CBD, non-detect THC on the batch certificate — the refinement step priced against the market benchmark, not against a slogan.',
    clovis: 'All the plant profile with the THC taken down to zero — the lab report says non-detect, and the report comes with your batch. 9,000mg in a 30ml bottle, 15mg a drop.',
    default: '9,000mg Broad Spectrum CBD Oil: 300mg per ml, 15mg per drop, THC-free in an MCT base. CO2-extracted, third-party tested, COA on request.',
  }),
  '9000mg-cbg-oil': V({
    fresno: 'Full-spectrum CBG at 300mg per ml — the "mother cannabinoid" at a level its own COA documents per batch. CO2-extracted, MCT base, 9,000mg per 30ml bottle.',
    sacramento: 'CBG is the minor cannabinoid that prices highest per mg to produce — which makes the documented content matter most. 9,000mg full-spectrum CBG at 300mg per ml.',
    clovis: 'CBG — the cannabinoid the hemp plant builds everything else from — at 9,000mg in a 30ml bottle. 300mg per ml, 15mg a drop, MCT base, lab report available on request for your batch.',
    default: '9,000mg Full Spectrum CBG Oil: 300mg per ml, 15mg per drop, in an MCT base. CO2-extracted, third-party lab tested, COA on request.',
  }),
  '9000mg-cbn-oil': V({
    fresno: 'Pure CBN isolate at 300mg per ml with non-detect THC on every batch COA — the assay value and the drug-test caveat both in writing. CO2-extracted, MCT base, 9,000mg per 30ml.',
    sacramento: '9,000mg of CBN isolate, THC-free on the batch certificate — minor-cannabinoid pricing computed from the document, not the brochure.',
    clovis: 'Straight CBN, nothing else in it — the lab report reads non-detect THC, and we mean it: drug-test outcomes can\'t be guaranteed, so read the COA. 9,000mg in a 30ml bottle, 15mg a drop.',
    default: '9,000mg CBN Oil Isolate: 300mg per ml, 15mg per drop, THC-free in an MCT base. CO2-extracted, third-party lab tested, COA on request.',
  }),
  '9000mg-liposomal-cbd-oil': V({
    fresno: 'Full-spectrum CBD in a liposomal phospholipid carrier — a formulation documented in the product specification, with the batch COA stating the measured 150mg per ml. 9,000mg per 60ml bottle, 7.5mg per drop.',
    sacramento: 'The liposomal premium buys a phospholipid carrier instead of a plain oil — half the concentration per ml (150mg), twice the bottle. 9,000mg full-spectrum CBD, per-mg price computed from the batch certificate either way.',
    clovis: 'Same full-spectrum CBD, wrapped in tiny phospholipid bubbles that spread differently than plain oil. 9,000mg in a bigger 60ml bottle — 150mg per ml, 7.5mg a drop — with your batch\'s report available on request.',
    default: 'Our 9,000mg Liposomal Full Spectrum CBD Oil delivers 150mg of CBD per ml — 7.5mg per drop. Whole-plant profile, batch COA on request.',
  }),
  '9000mg-broad-spectrum-liposomal-cbd-oil': V({
    fresno: 'Broad-spectrum CBD, liposomal carrier, THC non-detect on the batch COA — the refinement and the formulation both documented. 150mg per ml, 7.5mg per drop, 9,000mg per 60ml.',
    sacramento: 'Two documented properties, one bottle: THC reduced to non-detect on the certificate, and a liposomal carrier instead of plain oil. 9,000mg broad-spectrum CBD at 150mg per ml — priced per measured mg.',
    clovis: 'The liposomal bottle with the THC gone — non-detect on the lab report full plant profile otherwise. 9,000mg in a 60ml bottle, 150mg per ml, 7.5mg a drop.',
    default: 'Our 9,000mg Liposomal Broad Spectrum CBD Oil delivers 150mg of CBD per ml — 7.5mg per drop. Non-detect THC, batch COA on request.',
  }),
  '9000mg-liposomal-cbg-oil': V({
    fresno: 'Full-spectrum CBG in a liposomal phospholipid carrier at 150mg per ml — the minor cannabinoid\'s assay value documented on every batch COA. 9,000mg per 60ml bottle, 7.5mg per drop.',
    sacramento: 'CBG already prices high per produced mg; the liposomal carrier adds formulation cost — so the batch certificate that states the 150mg per ml is the document the price is computed from. 9,000mg per 60ml bottle.',
    clovis: 'CBG inside a liposomal carrier — the plant\'s starting-block cannabinoid at 150mg per ml, 7.5mg a drop, in a 60ml bottle. The batch report for yours is on file, just ask.',
    default: 'Our 9,000mg Liposomal Full Spectrum CBG Oil delivers 150mg of cannabigerol per ml — 7.5mg per drop. Third-party batch tested.',
  }),
  '9000mg-liposomal-cbn-oil': V({
    fresno: 'Pure CBN isolate in a liposomal carrier — 150mg per ml measured on the batch COA, THC non-detect, drug-test caveat stated plainly. 9,000mg per 60ml bottle, 7.5mg per drop.',
    sacramento: 'The gentlest-concentration bottle in the catalog: 150mg of CBN isolate per ml, non-detect THC on the certificate, liposomal carrier.',
    clovis: 'CBN isolate in a liposomal wrap — 150mg per ml, 7.5mg a drop, in the big 60ml bottle. Zero THC on the lab report (though no oil can promise a drug-test result).',
    default: 'Our 9,000mg Liposomal CBN Isolate delivers 150mg of cannabinol per ml — 7.5mg per drop. Non-detect THC, third-party tested.',
  }),
};

// Сакраменто: ціна за мг завжди рахується з реальної ціни товару (аудит: не хардкодити)
const tierWord = (v) => (v <= 0.01005 ? 'at or below' : 'just above');

export const shortOf = (p) => {
  if (!p) return "";
  const custom = PRODUCT_SHORTS[p.id];
  if (!custom) return p.short || "";
  if (SITE_KEY === 'sacramento') {
    const pm = pricePerMgOf(p);
    if (pm) {
      return `${custom} At ${fmtPerMg(pm)} per measured mg, priced ${tierWord(pm)} the "bargain tier" (~$0.01/mg) of the Leafreport (2022) benchmark.`;
    }
  }
  return custom;
};

// Діапазон ціни за мг по всьому каталогу (для index та інших сторінок)
export const catalogPerMgRange = () => {
  const vals = products.map(pricePerMgOf).filter(Boolean).sort((a, b) => a - b);
  return vals.length ? { min: vals[0], max: vals[vals.length - 1] } : null;
};


// Мета-описи товарів (<=160 символів, аудит: description товарів був задовгий)
const PRODUCT_META = {
  '9000mg-full-spectrum-cbd-oil': V({
    fresno: '9,000mg full-spectrum CBD oil, 300mg per ml in MCT base. Batch COA matched to the label through six documentation checks. Shipping calculated at checkout, 14-day return window.',
    sacramento: '9,000mg full-spectrum CBD, 300mg per ml. Price per mg computed from the batch certificate — benchmarked against the market average (Leafreport 2022).',
    clovis: '9,000mg full-spectrum CBD, 300mg per ml, 15mg a drop in MCT oil. Batch number matches its lab report available on request. Shipping calculated at checkout, 14-day return window.',
    default: '9,000mg full-spectrum CBD oil: 300mg per ml, 15mg per drop, MCT base. CO2-extracted, third-party tested, COA on request.',
  }),
  '9000mg-broad-spectrum-cbd-oil': V({
    fresno: '9,000mg broad-spectrum CBD, 300mg per ml, THC non-detect on every batch COA. CO2-extracted, third-party tested. Shipping calculated at checkout, 14-day return window.',
    sacramento: '9,000mg broad-spectrum CBD, non-detect THC. Per-mg price computed from measured batch content and benchmarked against the market (Leafreport 2022).',
    clovis: '9,000mg broad-spectrum CBD, 300mg per ml, zero THC on the lab report. Shipping calculated at checkout, dispatch within 2 business days, 14-day return window.',
    default: '9,000mg broad-spectrum CBD oil: 300mg per ml, 15mg per drop, THC-free. CO2-extracted, third-party tested, COA on request.',
  }),
  '9000mg-cbg-oil': V({
    fresno: '9,000mg full-spectrum CBG oil at 300mg per ml, MCT base. CO2-extracted, batch COA on request. Shipping calculated at checkout, dispatch within 2 business days, 14-day return window.',
    sacramento: '9,000mg full-spectrum CBG at 300mg per ml. Per-mg price computed from the measured batch content, benchmarked against the market (Leafreport 2022).',
    clovis: '9,000mg full-spectrum CBG, 300mg per ml in MCT base. The plant\'s starting-block cannabinoid, lab report available on request. Shipping calculated at checkout, 14-day return window.',
    default: '9,000mg full-spectrum CBG oil: 300mg per ml, 15mg per drop, MCT base. CO2-extracted, third-party lab tested, COA on request.',
  }),
  '9000mg-cbn-oil': V({
    fresno: '9,000mg CBN isolate, 300mg per ml, THC non-detect on the batch COA. CO2-extracted, third-party tested. Shipping calculated at checkout, 14-day return window.',
    sacramento: '9,000mg CBN isolate, THC-free on the certificate. Per-mg price computed from measured batch content, benchmarked against the market (Leafreport 2022).',
    clovis: '9,000mg CBN isolate, 300mg per ml, non-detect THC on the lab report. Shipping calculated at checkout, dispatch within 2 business days, 14-day return window.',
    default: '9,000mg CBN oil isolate: 300mg per ml, 15mg per drop, THC-free in an MCT base. CO2-extracted, third-party lab tested, COA on request.',
  }),
  '9000mg-liposomal-cbd-oil': V({
    fresno: '9,000mg liposomal full-spectrum CBD, 150mg per ml in a phospholipid carrier. 60ml bottle, batch COA on request. Shipping calculated at checkout, 14-day return window.',
    sacramento: '9,000mg liposomal full-spectrum CBD, 150mg per ml, 60ml. Per-mg price computed from the measured batch content (Leafreport benchmark, 2022).',
    clovis: '9,000mg liposomal full-spectrum CBD, 150mg per ml in a 60ml bottle. Batch number matches its lab report. Shipping calculated at checkout, 14-day return window.',
    default: '9,000mg liposomal full-spectrum CBD oil: 150mg per ml, 7.5mg per drop. Whole-plant profile, batch COA on request.',
  }),
  '9000mg-broad-spectrum-liposomal-cbd-oil': V({
    fresno: '9,000mg liposomal broad-spectrum CBD, 150mg per ml, THC non-detect on the batch COA. 60ml, third-party tested. Shipping calculated at checkout, 14-day return window.',
    sacramento: '9,000mg liposomal broad-spectrum CBD, 150mg per ml, non-detect THC. Per-mg price computed from the measured batch content (Leafreport 2022).',
    clovis: '9,000mg liposomal broad-spectrum CBD, 150mg per ml, zero THC. 60ml bottle, lab report available on request. Shipping calculated at checkout, 14-day return window.',
    default: '9,000mg liposomal broad-spectrum CBD oil: 150mg per ml, 7.5mg per drop. Non-detect THC, batch COA on request.',
  }),
  '9000mg-liposomal-cbg-oil': V({
    fresno: '9,000mg liposomal CBG oil, 150mg per ml in a phospholipid carrier. 60ml bottle, batch COA on request. Shipping calculated at checkout, 14-day return window.',
    sacramento: '9,000mg liposomal CBG, 150mg per ml, 60ml bottle. Per-mg price computed from the measured batch content, benchmarked to the market (Leafreport 2022).',
    clovis: '9,000mg liposomal CBG, 150mg per ml in a 60ml bottle. Lab report available on request for your batch. Shipping calculated at checkout, 14-day return window.',
    default: '9,000mg liposomal full-spectrum CBG oil: 150mg of cannabigerol per ml, 7.5mg per drop. Third-party batch tested.',
  }),
  '9000mg-liposomal-cbn-oil': V({
    fresno: '9,000mg liposomal CBN isolate, 150mg per ml, THC non-detect on the batch COA. 60ml, third-party tested. Shipping calculated at checkout, 14-day return window.',
    sacramento: '9,000mg liposomal CBN isolate, 150mg per ml, 60ml. Per-mg price computed from the measured batch content (Leafreport benchmark, 2022).',
    clovis: '9,000mg liposomal CBN isolate, 150mg per ml, 60ml bottle, non-detect THC. Shipping calculated at checkout, dispatch within 2 business days, 14-day return window.',
    default: '9,000mg liposomal CBN isolate: 150mg of cannabinol per ml, 7.5mg per drop. Non-detect THC, third-party tested.',
  }),
};

export const metaOf = (p) => (p && PRODUCT_META[p.id]) || shortOf(p) || "";

// srcset для товарних зображень (варіанти генерує scripts/gen-image-variants.mjs)
export const srcsetOf = (path) => {
  if (!path) return null;
  const m = path.match(/^(.*)\.(webp|jpe?g|png)$/);
  if (!m) return null;
  return `${m[1]}-400w.webp 400w, ${m[1]}-800w.webp 800w, ${path} 1200w`;
};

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
    blurb: 'Whole-plant hemp extract with the full range of cannabinoids and terpenes — less than 0.3% THC, as the 2018 Farm Bill defines hemp.',
  },
  'broad-spectrum-cbd-oil': {
    title: 'Broad Spectrum CBD Oil',
    blurb: 'The full hemp plant profile with THC removed — every supporting cannabinoid, non-detect THC on the batch COA.',
  },
  'cbg-oil': {
    title: 'CBG Oil',
    blurb: 'Cannabigerol, the "mother cannabinoid" from which other cannabinoids are formed. Sourced from select CBG-rich hemp cultivars.',
  },
  'cbn-oil': {
    title: 'CBN Oil',
    blurb: 'Cannabinol isolate — 9,000mg per 30ml bottle, non-detect THC on the batch COA, CO2-extracted and third-party tested.',
  },
};

// --- SEO-тексти для сторінок категорій і локацій (довгі, ~2000 слів) -------
// Тільки факти: склад, сила, екстракція, тести, закон, доставка.
// Ключові слова формуємо з локації сайту (місто/штат). Секція: {h2, p?, list?}

// S12/S13: унікальний вступ сторінки на основі per-site intro (з yaml сайту)
const uniqueLead = () => {
  const t = (site.intro || '').replace(/\s+/g, ' ').trim();
  return t ? t : '';
};

const kwWhere = () => (citySuffix ? `in ${citySuffix}` : 'in the United States');
const kwShip = () => (citySuffix
  ? `Delivery to ${citySuffix}: shipping cost is calculated at checkout by weight, dimensions and address; orders are usually dispatched within 2 business days and spend 2-7 days in transit with tracking.`
  : `Shipping cost is calculated at checkout by weight, dimensions and address; orders are usually dispatched within 2 business days and spend 2-7 days in transit with tracking.`);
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
  p: 'Every number below is a fixed catalog value for the current catalog, not a marketing estimate — the same values are printed on the label and verified on the batch Certificate of Analysis:',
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
    'The batch-matched Certificate of Analysis is available on request before the batch ships — email us the product name and batch number and we send you the report; the number on it matches the number printed on your bottle.',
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
    text: 'A COA is not a certificate for a brand. It is a certificate for one batch, produced on one day, in one vessel. If the batch number on your bottle matches the report the values on it are the composition of the liquid in your hand.',
    cite: 'Our catalog standard',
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
        'Note the batch number and email us to receive the matching COA before first use.',
      ]
    : [
        'Shake the bottle, then squeeze the dropper bulb and draw oil to the 0.5ml or 1ml mark.',
        'Place the oil under the tongue and hold it there for 30 to 60 seconds before swallowing.',
        'Start with the smallest serving printed on the label and keep it consistent for two weeks before adjusting.',
        'Wipe the dropper after use and close the bottle tightly — oxidized oil degrades faster than properly stored oil.',
        'Note the batch number on the label and match it to the batch COA, available on request before first use.',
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
  h2: 'Compliance',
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
    head: ['Product', 'Price', 'Cannabinoids per bottle', 'Cost per 1,000mg', 'Cost per drop (15mg MCT / 7.5mg liposomal)'],
    rows: cat.products.map((p) => {
        const mg = parseInt((p.name.match(/([\d,]+)mg/) || [])[1]?.replace(/,/g, ''), 10) || null;
        const price = priceOf(p);
        const per1000 = mg && price ? `$${((price / mg) * 1000).toFixed(2)}` : '—';
        const perDrop = mg && price ? `$${((price / mg) * (isLipo(p) ? 7.5 : 15)).toFixed(2)}` : '—';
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
    cite: 'How the price is set',
  },
});

const servingsMath = () => ({
  h2: 'Servings per Bottle, Computed',
  p: 'The two formats differ in bottle volume: MCT bottles hold 9,000mg in 30ml, liposomal bottles hold 9,000mg in 60ml at half the concentration. The same serving volume therefore gives twice as many servings from a liposomal bottle:',
  table: {
    head: ['Serving (dropper)', 'MCT 30ml bottle (mg per serving / servings)', 'Liposomal 60ml bottle (mg per serving / servings)'],
    rows: [
      ['0.25ml', '75mg / 120 servings', '37.5mg / 240 servings'],
      ['0.5ml', '150mg / 60 servings', '75mg / 120 servings'],
      ['1.0ml (full dropper)', '300mg / 30 servings', '150mg / 60 servings'],
    ],
  },
  quote: {
    text: 'A 30ml MCT bottle holds about 600 drops at the standard 20 drops per milliliter — roughly 15mg of cannabinoids per drop; a 60ml liposomal bottle holds about 1,200 drops at 7.5mg per drop.',
    cite: 'How drops are counted',
  },
});

const labelParams = () => ({
  h2: 'What Is Printed on the Label',
  p: 'Every bottle in the catalog carries the same set of label parameters, and every one of them is cross-checkable:',
  list: [
    'Product name and spectrum type — full spectrum, broad spectrum or isolate, matching the category page.',
    'Total cannabinoid content — 9,000mg per bottle for every oil in the current line.',
    'Bottle size — 1 fl oz (30ml) for MCT formats, 2 fl oz (60ml) for liposomal ones.',
    'Batch number — the key that links your bottle to its batch Certificate of Analysis, available on request.',
    'Manufacturing date — the anchor for the 12–24 month potency window.',
    'Compliance line — the federal 0.3% delta-9 THC statement and the FDA disclaimer.',
  ],
});

const deliveryTable = () => ({
  h2: 'Delivery terms',
  p: 'The logistics behind every order are fixed and published — the same terms apply to the whole delivery area:',
  table: {
    head: ['Parameter', 'Value'],
    rows: [
      ['Dispatch time', 'usually within 2 business days of payment'],
      ['Transit time', '2-7 days in transit, tracked'],
      ['Shipping cost', 'Calculated at checkout by weight, dimensions and address'],
      ['Returns window', '14 days from receipt, store-credit refund'],
      ['Lab reports', 'Available on request before purchase'],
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
const lawParagraph = () => V({
  fresno: `The legal baseline is checkable in two documents: the 2018 Farm Bill (Section 12619), which removed cannabis with no more than 0.3% delta-9 THC by dry weight from the Controlled Substances Act definition of marijuana, and the batch COA, which states the measured value for the bottle you are actually buying. ${stateName()} follows the federal framework for hemp-derived cannabinoids. Full spectrum bottles carry trace THC inside that limit; broad spectrum and isolate bottles read non-detect — the lab report shows which is which.`,
  sacramento: `Legality is not a matter of opinion but of two numbers: the federal 0.3% delta-9 THC dry-weight limit set by the 2018 Farm Bill (Section 12619), and the measured THC value on your batch’s certificate. ${stateName()} follows the federal framework for hemp-derived cannabinoids. From a purchasing standpoint, that makes THC status a stated product parameter — trace for full spectrum, non-detect for broad spectrum and isolate — priced into the bottle rather than promised in prose.`,
  clovis: `Here is the whole legal picture in plain words: the 2018 Farm Bill (Section 12619) made cannabis with up to 0.3% delta-9 THC by dry weight federally legal hemp, ${stateName()} goes along with that federal rule, and the lab report on your batch shows the measured THC value right on the potency panel. Full spectrum has a trace amount inside the limit; broad spectrum and isolate read non-detect. That is genuinely all there is to it.`,
  default: `Hemp-derived products are federally legal under the 2018 Farm Bill (Section 12619), which removed cannabis with no more than 0.3% delta-9 THC by dry weight from the Controlled Substances Act definition of marijuana. ${stateName()} follows the federal framework for hemp-derived cannabinoids, and our COAs confirm every batch stays inside that limit. If you are subject to workplace drug screening, remember that full spectrum products contain trace THC while our broad spectrum and isolate products show non-detect THC on the lab report.`,
});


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
const fmtPerMg = (v) => '$' + v.toFixed(v < 0.02 ? 4 : 3).replace(/0+$/, '').replace(/\.$/, '');
const marketBlock = (cat, who, surveyLine) => {
  const r = catPerMgRange(cat);
  const range = r ? `${fmtPerMg(r.min)}–${fmtPerMg(r.max)}` : null;
  return {
    h2: 'What the Market Data Says',
    p: `${surveyLine} On price: the most cited public benchmark puts market-average CBD oil at $0.077–$0.166 per mg (Leafreport analysis of 3,000+ products, 2022), with even the "bargain tier" starting at $0.01 per mg. Our catalog prices work out to ${range} per mg — compare that with the $0.01/mg bargain-tier mark, at 9,000mg per bottle rather than a typical 500–1,000mg. Oils and tinctures remain the largest product format, 34–42% of global CBD revenue (Straits Research, 2025; Emergen Research, 2024). We publish these figures so you can sanity-check any shop — including ours — against the market instead of taking a claim on faith.`,
  };
};

const faqBlock = (subject) => {
  const where = citySuffix ? `in ${citySuffix}` : '';
  return V({
    fresno: [
      {
        h2: `How much ${subject} should I order ${where}?`,
        p: 'Start from the smallest serving printed on the label and hold it constant for two weeks — consistent serving sizes are what make batch certificates comparable over time. Our 9,000mg bottles measure 300mg per ml (about 15mg per drop) in MCT formats, 150mg per ml (7.5mg per drop) in liposomal ones. At modest servings one bottle covers months. Label information, not medical advice — consult your physician if you take prescription medication.',
      },
      {
        h2: 'Is there a lab report for every batch?',
        p: 'Yes — and the batch number is the link that makes it useful: the number printed on your bottle equals the number on the Certificate of Analysis, so the measured values apply to your exact liquid. Accredited third-party laboratories run HPLC potency plus safety screens (heavy metals, mycotoxins, pesticides, residual solvents) per production batch. Quote the batch number to support before ordering and the COA comes to you.',
      },
      {
        h2: `What is the return policy ${where}?`,
        p: 'If a product is not right for you, return it within 14 days of receipt for a refund. Orders are usually dispatched within 2 business days and ships with tracking' + (citySuffix ? ` to ${citySuffix}` : ' anywhere in the USA') + '. See the Shipping & Returns page for the full terms.',
      },
    ],
    sacramento: [
      {
        h2: `How much ${subject} should I order ${where}?`,
        p: 'Size the bottle from the serving math: 9,000mg bottles deliver 300mg per ml (15mg per drop) in MCT, 150mg per ml (7.5mg per drop) in liposomal — so at the smallest labeled serving a single bottle runs for months, which is where the low per-mg price compounds. Start small, hold steady two weeks, adjust once. Label information, not medical advice; consult your physician with prescription medication.',
      },
      {
        h2: 'Is there a lab report for every batch?',
        p: 'Every batch has one, and it is the document our prices are computed from: HPLC potency testing plus safety screens (heavy metals, mycotoxins, pesticides, residual solvents) by an accredited third-party laboratory, issued as a Certificate of Analysis whose batch number matches the print on your bottle. Ask support for your batch’s COA before ordering and it is sent over.',
      },
      {
        h2: `What is the return policy ${where}?`,
        p: 'If a product is not right for you, return it within 14 days of receipt for a refund. Orders are usually dispatched within 2 business days and ships with tracking' + (citySuffix ? ` to ${citySuffix}` : ' anywhere in the USA') + '. See the Shipping & Returns page for the full terms.',
      },
    ],
    clovis: [
      {
        h2: `How much ${subject} should I order ${where}?`,
        p: 'Go small at first: the smallest serving printed on the label, kept the same for a couple of weeks, then adjusted if you feel like it. For scale — our 9,000mg bottles hold 300mg per ml in the MCT versions (about 15mg a drop) or 150mg per ml in liposomal (7.5mg a drop), so one bottle goes a long way at modest servings. That is label info, not medical advice — loop in your doctor if you take prescriptions.',
      },
      {
        h2: 'Is there a lab report for every batch?',
        p: 'Yes, every batch, no exceptions: an accredited outside lab runs the potency panel and the safety screens — heavy metals, mycotoxins, pesticides, leftover solvents — and issues the report as a Certificate of Analysis. The batch number on it matches the number printed on your bottle, so what you read applies to the bottle in your hand. Ask support with the batch number and they will send it over.',
      },
      {
        h2: `What is the return policy ${where}?`,
        p: 'If a product is not right for you, return it within 14 days of receipt for a refund. Orders are usually dispatched within 2 business days and ships with tracking' + (citySuffix ? ` to ${citySuffix}` : ' anywhere in the USA') + '. See the Shipping & Returns page for the full terms.',
      },
    ],
    default: [
      {
        h2: `How much ${subject} should I order ${where}?`,
        p: 'Start from the smallest serving printed on the label and keep it consistent for a couple of weeks before adjusting. Our 9,000mg bottles work out to 300mg per ml (about 15mg per drop) for MCT-based oils, or 150mg per ml (7.5mg per drop) for liposomal formats. One bottle lasts months at modest servings, which is why most customers move to the larger size once they have settled on a routine. This is label information, not medical advice — consult your physician if you take prescription medication.',
      },
      {
        h2: 'Is there a lab report for every batch?',
        p: 'Yes. An accredited third-party laboratory runs HPLC potency testing plus safety screens — heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents — on every production batch. The report is issued as a Certificate of Analysis, and the batch number on the COA matches the number printed on your bottle, so the values you read apply to the exact product you receive. Ask support for the COA of your batch before ordering and it will be sent to you.',
      },
      {
        h2: `What is the return policy ${where}?`,
        p: 'If a product is not right for you, return it within 14 days of receipt for a refund. Orders are usually dispatched within 2 business days and ships with tracking' + (citySuffix ? ` to ${citySuffix}` : ' anywhere in the USA') + '. See the Shipping & Returns page for the full terms.',
      },
    ],
  });
};

const CATEGORY_SECTIONS = {
  'full-spectrum-cbd-oil': () => {
    const cat = catBySlug('full-spectrum-cbd-oil');
    const r = catPerMgRange(cat);
    return [
      {
        h2: `Full Spectrum CBD Oil ${kwWhere()}`,
        p: V({
          fresno: `Every full spectrum CBD oil on this page ships with its batch paperwork already verified before it reaches ${kwWhere().replace('in ', '')}: 9,000mg of whole-plant extract per bottle, 300mg of CBD per ml — one drop carries about 15mg — in a pure MCT base. Before a batch is listed, its Certificate of Analysis is matched against the label claim by an accredited third-party laboratory; the hemp is US-grown and the extraction is supercritical CO2. ${kwShip()}`,
          sacramento: `Full spectrum CBD oil ${kwWhere()} works out to some of the lowest prices per milligram on the market: 9,000mg of whole-plant extract per bottle at 300mg of CBD per ml, about 15mg per drop, in an MCT base. The market-average bottle holds 500–1,000mg (Leafreport 2022), so the strength difference alone is worth checking the math on. ${kwShip()}`,
          clovis: `Ordering full spectrum CBD oil ${kwWhere()} is a two-minute job: pick the 9,000mg whole-plant bottle, glance at its batch report and the parcel is usually dispatched within 2 business days. Every bottle carries 300mg of CBD per ml — roughly 15mg per drop — in a plain MCT base, CO2-extracted from US-grown hemp and verified batch by batch. ${kwShip()}`,
          default: `If you are searching for full spectrum CBD oil ${kwWhere()}, this page lists every full spectrum product in our delivery-area catalog. These are high-strength, whole-plant extracts: 9,000mg of cannabinoids per bottle, working out to 300mg of CBD per ml — about 15mg from every drop — in a pure MCT oil base. The hemp is US-grown, the extraction is supercritical CO2, and every production batch ships with a batch-matched Certificate of Analysis from an accredited third-party laboratory. ${kwShip()}`,
        }),
      },
      {
        h2: 'What "Full Spectrum" Actually Contains',
        p: V({
          fresno: 'A full spectrum extract leaves the extraction vessel with the hemp plant\'s native profile intact: CBD leads, CBG and CBN follow at lower levels, and the terpene fraction comes along. Delta-9 THC sits at trace levels only — under the 0.3% dry-weight ceiling the 2018 Farm Bill sets. What makes this checkable rather than marketing: the HPLC panel on your batch COA lists each measured cannabinoid in mg per ml, so the composition can be read line by line. Broad spectrum differs by one step (THC removed); isolate by many (single purified cannabinoid).',
          sacramento: 'The phrase "full spectrum" has a concrete meaning you can price-check: the extract keeps the whole native profile — CBD as the lead cannabinoid, plus CBG, CBN, minor cannabinoids and terpenes — with delta-9 THC only at trace levels below the 0.3% federal limit. That completeness is exactly what you are paying for when you benchmark price per mg against broad spectrum or isolate bottles, and the batch COA lists every measured value so the comparison runs on lab numbers rather than label copy.',
          clovis: 'Full spectrum means the bottle keeps everything the hemp plant put in: CBD up front, CBG and CBN behind it, minor cannabinoids and terpenes, and trace THC below the 0.3% line drawn by the 2018 Farm Bill. Nothing is added, nothing is stripped out. If you ever want to see exactly what your bottle holds, the batch COA lists every measured cannabinoid — worth five minutes with a coffee. Broad spectrum is the same oil with THC taken out; isolate is one cannabinoid, nothing else.',
          default: 'A full spectrum extract keeps the hemp plant\'s native profile exactly as it left the extraction vessel: cannabidiol (CBD) as the lead cannabinoid, plus cannabigerol (CBG), cannabinol (CBN), minor cannabinoids, and the aromatic terpene fraction. Delta-9 THC is present only at trace levels — below the 0.3% dry-weight limit set by the 2018 Farm Bill. The COA for your batch lists every measured value, so you can read the real composition instead of trusting marketing copy. This is the defining difference from broad spectrum (THC removed) and isolate (single purified cannabinoid).',
        }),
      },
      {
        h2: 'Available Strengths and Formats',
        p: 'The full spectrum range currently includes the following products, each in stock and shipped across our whole delivery area:',
        list: cat ? catList(cat) : [],
      },
      {
        h2: 'How to Use Full Spectrum CBD Oil',
        p: V({
          fresno: 'The sublingual route is the documented standard for oils: 0.5 to 1ml under the tongue, held 30 to 60 seconds before swallowing. Start at the smallest serving printed on the label, hold that amount steady for two weeks, then adjust — consistency is what makes serving sizes comparable between bottles and batches. MCT oils are taken sublingually; the liposomal format works directly or stirred into a drink, shaken before use and refrigerated after opening.',
          sacramento: 'Serving mechanics affect cost per mg, so measure properly: 0.5 to 1ml under the tongue, held 30 to 60 seconds. At 300mg per ml, a full 1ml serving delivers 300mg — and starting at the smallest labeled serving is what lets a 9,000mg bottle stretch to months of use, which is where the per-mg price advantage actually lands in your pocket. Liposomal bottles run at 150mg per ml and mix into drinks; refrigerate after opening.',
          clovis: 'Keep it simple: half to one full dropper (0.5–1ml) under the tongue, hold it there for 30 to 60 seconds, swallow. Start with the smallest serving on the label, stay at that amount for two weeks, and only then decide whether to adjust. MCT bottles are dropper-only; the liposomal one goes straight into water or juice — shake it first and keep it in the fridge once opened.',
          default: 'Place 0.5 to 1ml (half to one full dropper) under the tongue and hold for 30 to 60 seconds before swallowing — the sublingual route is the standard method for oils. Start with the smallest serving printed on the label, keep it consistent for two weeks, then adjust. MCT-based oils are taken sublingually; the liposomal format can be taken directly or mixed into a drink. Shake liposomal bottles before use and refrigerate after opening.',
        }),
      },
      {
        h2: 'Extraction and Third-Party Testing',
        p: V({
          fresno: 'Extraction runs on pressurized carbon dioxide — supercritical CO2 pulls cannabinoids and terpenes from the biomass, then evaporates completely as pressure releases, so there is no solvent residue to test for. The testing chain after that is the part we watch closest: an accredited third-party laboratory runs HPLC potency plus screens for heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents on every batch. Quote your batch number to support and the COA comes back to you before you order.',
          sacramento: 'The production method explains part of the price: supercritical CO2 extraction costs more than ethanol but leaves no residual solvent — the CO2 simply evaporates when pressure drops. Every batch then goes through HPLC potency analysis and the full safety panel (heavy metals, mycotoxins, pesticides, residual solvents) at an accredited third-party laboratory, and that documented content is what our price-per-mg figures are computed from. Request the batch COA from support before you order.',
          clovis: 'The oil in these bottles is extracted with pressurized CO2 — ordinary carbon dioxide held under pressure until it dissolves the cannabinoids out of the hemp, then it evaporates away completely and leaves nothing behind. An independent lab tests every batch afterwards: potency plus screens for heavy metals, mycotoxins, pesticides and solvents. Want to see the report for your batch? Ask support with the batch number and it gets sent over.',
          default: 'Supercritical CO2 extraction uses pressurized carbon dioxide to pull cannabinoids and terpenes from hemp biomass — when pressure releases, the CO2 evaporates completely, leaving no residual solvent to worry about. After extraction, an independent accredited laboratory runs HPLC potency analysis plus safety screens for heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. You can request the COA for any batch from support before you order — quote the batch number and the report is sent to you; the batch number on the report matches the number printed on your bottle.',
        }),
      },
      {
        h2: `THC, the 2018 Farm Bill and ${stateName()} Law`,
        p: lawParagraph(),
      },
      {
        h2: `Ordering Full Spectrum CBD Oil ${kwWhere()}`,
        p: V({
          fresno: `Ordering runs through the same verifiable sequence as everything else here: pick the bottle, request or review its batch COA, check out — dispatch usually within 2 business days, tracked transit in 2-7 days in transit. ${kwShip()}${kwNearby()} The 14-day return window covers every order.`,
          sacramento: `Check the per-mg math, then order: catalog prices work out to ${r ? fmtPerMg(r.min) + '–' + fmtPerMg(r.max) : 'under $0.02'} per mg against a market average of $0.077–$0.166 (Leafreport 2022), so the prices are the pitch. ${kwShip()}${kwNearby()} Dispatch is within 2 business days, with a 14-day return window on top.`,
          clovis: `Order today and the parcel is usually dispatched within 2 business days, delivery in 2-7 days in transit with tracking — same terms from the smallest address to the biggest one in the service area. ${kwShip()}${kwNearby()} If the bottle is not right for you, the 14-day return window handles it.`,
          default: `Ordering takes two minutes: pick a strength, check the COA, and check out. ${kwShip()}${kwNearby()} Every order is covered by a 14-day return window.`,
        }),
      },
      marketBlock(cat, 'full-spectrum', V({
          fresno: 'Among US adults who use CBD products, 40% cited pain, 20% anxiety and 11% sleep as their main reason — the Gallup (2019) survey of 2,543 adults conducted by phone, ±2-point margin. Survey data describes the market, not our product; the COA describes the product.',
          sacramento: 'Demand context for the price math: 14% of US adults used CBD in 2019 (Gallup), 21.1% in 2023 (Frontiers in Public Health), and among users 40% cited pain, 20% anxiety and 11% sleep (Gallup, 2019, n=2,543) — a demand base that keeps oils and tinctures the largest format at 34–42% of global revenue (Straits Research, 2025).',
          clovis: 'Who actually buys this stuff? Gallup asked 2,543 US adults in 2019: 14% said they use CBD, and among users the reasons split 40% pain, 20% anxiety, 11% sleep. Oils remain the format most of them pick — 34–42% of global CBD revenue (Straits Research, 2025) — which is why the bottle shelf comes first in most shops, ours included.',
          default: 'Among US adults who use CBD products, 40% cited pain, 20% anxiety and 11% sleep as their main reason — the Gallup (2019) survey of 2,543 adults conducted by phone, ±2-point margin.',
        })),
      {
        h2: 'Which Full Spectrum Bottle Fits Your Routine',
        p: V({
          fresno: 'Three checks decide the bottle. First, the COA policy: full spectrum means trace THC by definition, so if any screening applies to you, switch to the broad spectrum page — that constraint outranks every other consideration. Second, the format: MCT at 300mg per ml is the documented workhorse, liposomal at 150mg per ml trades concentration for mixability. Third, the batch date on the label — a fresher batch has more shelf life ahead of it.',
          sacramento: 'Run the numbers: the MCT bottle at 300mg per ml gives the lowest cost per milligram in the catalog, and its arithmetic is simple — one drop, 15mg. The liposomal bottle at 150mg per ml costs more per mg but doubles the drop count for the same intake, which matters if you mix oils into drinks. And if any THC screening applies to you, no price justifies this category — trace THC is definitional to full spectrum, and the broad spectrum page is where your comparison should start.',
          clovis: 'The honest way to choose: if you take oil straight under the tongue, the MCT bottle is the straightforward pick — 300mg per ml, one drop equals 15mg, lowest price per mg in the shop. If you would rather stir oil into a morning drink, the liposomal bottle mixes clean and runs at 150mg per ml, so two drops there match one of the MCT. And if drug screening is part of your life, skip this category entirely — trace THC is what "full spectrum" means — and start from broad spectrum.',
          default: 'If you measure cost per milligram first, the MCT format at 300mg per ml is the arithmetic choice — the lowest price per mg in the catalog. If you prefer a lighter-tasting format or want to stir the oil into a drink, the liposomal bottle at 150mg per ml is the practical pick, and two drops there equal one drop of the MCT version. If you are subject to THC screening of any kind, this category is the wrong one by definition — trace THC is what full spectrum means — and the broad spectrum page is your starting point.',
        }),
      },
      ...faqBlock('full spectrum CBD oil'),
    ];
  },
  'broad-spectrum-cbd-oil': () => {
    const cat = catBySlug('broad-spectrum-cbd-oil');
    return [
      {
        h2: `Broad Spectrum CBD Oil ${kwWhere()}`,
        p: V({
          fresno: `Broad spectrum CBD oil ${kwWhere()} is defined by one measured line: delta-9 THC at non-detect on the batch Certificate of Analysis — and that line is verified before the bottle is listed, not after it ships. Both catalog products are 9,000mg bottles: 150mg of CBD per ml (7.5mg per drop) in the phospholipid-encapsulated liposomal format, 300mg per ml (15mg per drop) in MCT. ${kwShip()}`,
          sacramento: `Broad spectrum CBD oil ${kwWhere()} prices a refinement step: the whole-plant profile minus delta-9 THC, which reads non-detect on every batch certificate. Two 9,000mg formats carry it — 150mg of CBD per ml (7.5mg per drop) liposomal with phospholipid encapsulation, 300mg per ml (15mg per drop) in MCT — and the per-mg premium over full spectrum is the cost of that extra step. ${kwShip()}`,
          clovis: `Broad spectrum CBD oil ${kwWhere()} is the plant's full toolkit with the THC taken out — nothing else changed, and the batch report shows non-detect where THC would sit. Both bottles here are 9,000mg: the liposomal one delivers 150mg of CBD per ml (7.5mg per drop) and mixes into drinks, the MCT one delivers 300mg per ml (15mg per drop) for dropper use. ${kwShip()}`,
          default: `Broad spectrum CBD oil ${kwWhere()} is the choice when you want the plant's supporting cannabinoids and terpenes with no detectable THC. Both broad spectrum products in this catalog are 9,000mg bottles: the liposomal format delivers 150mg of CBD per ml (7.5mg per drop) with advanced phospholipid encapsulation, and the MCT-based format delivers 300mg per ml (15mg per drop). Both show ND — non-detect — THC on the batch Certificate of Analysis. ${kwShip()}`,
        }),
      },
      {
        h2: 'Broad Spectrum vs Full Spectrum — the Exact Difference',
        p: V({
          fresno: 'Both oils start as the same CO2-extracted whole-plant hemp oil; the categories diverge at one documented step. Broad spectrum passes through an additional refinement that takes delta-9 THC to non-detect on the lab report; full spectrum stops short of that step and keeps trace THC inside the federal 0.3% limit. CBD content, minor cannabinoids and terpenes remain comparable — which is why the COA, not the category name, is the document to read before choosing.',
          sacramento: 'The pricing difference between the two categories traces back to a single step: broad spectrum runs one extra refinement pass that takes delta-9 THC to non-detect, and that pass costs money the full spectrum bottle does not spend. CBD content, minor cannabinoids and terpenes stay comparable between them, so the decision rule is binary — if trace THC is unacceptable to you, the premium is the price of the extra step; if not, full spectrum is the cheaper per-mg route.',
          clovis: 'Picture one production line that splits at the end. Full spectrum bottles are filled straight after extraction — the plant profile exactly as grown, trace THC included within the 0.3% federal line. Broad spectrum bottles take one more trip through refinement first, which removes the THC down to non-detect on the lab report but leaves everything else alone. Same start, one extra step, and that step is the whole difference.',
          default: 'Both start as the same CO2-extracted whole-plant hemp oil. Broad spectrum then goes through one additional refinement step that reduces delta-9 THC to a non-detect level on the lab report while full spectrum keeps trace THC within the federal 0.3% limit. Everything else — CBD content, minor cannabinoids, terpenes — stays comparable between the two. Choose broad spectrum if THC exposure matters for you; choose full spectrum if you want the plant profile exactly as grown.',
        }),
      },
      {
        h2: 'Available Strengths and Formats',
        p: 'The broad spectrum range currently includes:',
        list: cat ? catList(cat) : [],
      },
      {
        h2: 'Why ND THC Matters',
        p: V({
          fresno: 'Drug screens detect THC metabolites, not CBD — so the relevant fact is the measured THC line on the COA, and non-detect is exactly that, a measured line. This is the category for customers whose work runs on screening programs: aviation, healthcare, military, law enforcement. Two documents decide it: the batch lab report you can request from support and the written policy of the testing organization. We state what the report shows and nothing beyond it — no seller can promise a personal test outcome, and we do not.',
          sacramento: 'Screening programs test for THC metabolites, which makes the COA the economically relevant document: non-detect THC is a feature you are paying the refinement premium for, and it is printed per batch, not promised in prose. For customers in screened professions — aviation, healthcare, military, law enforcement — the practical sequence is to read the batch report first and confirm the testing organization\'s policy second. What no manufacturer can sell you is a personal test outcome, and any shop claiming one is overpromising.',
          clovis: 'Here is the plain version: drug screens look for THC, not CBD, so what matters is the THC line on the lab report. Broad spectrum reads non-detect there, batch after batch — which is why people in screened jobs (pilots, nurses, military, police) tend to start on this page. Two honest steps before you order: look at the batch report yourself, and ask the people who run your test what their policy says. Nobody can guarantee a personal result, and we will not pretend otherwise.',
          default: 'Standard workplace and athletic drug screens look for THC metabolites, not CBD. A broad spectrum product with non-detect THC on its COA is the practical option for customers subject to screening — pilots, medical professionals, military and law-enforcement personnel among them. We still recommend reviewing the batch lab report yourself and confirming policies with the testing organization: no manufacturer can guarantee a personal test outcome, and we make no such claim.',
        }),
      },
      {
        h2: 'Liposomal Delivery, Explained',
        p: V({
          fresno: 'Liposomal is a formulation label with a technical meaning: the extract is encapsulated in microscopic phospholipid vesicles — the same structural material cell membranes are built from. For a fat-soluble cannabinoid, that changes dispersion in water-based liquids and protects the compound through digestion; it does not change what the COA measures. Potency is documented per batch either way, which is the number we treat as authoritative.',
          sacramento: 'The liposomal premium buys a formulation change, not more cannabinoids: the extract is packaged in microscopic phospholipid vesicles (the material cell membranes are made of), which disperse into water-based liquids instead of floating on top and protect the compound through digestion. Per milligram it is the more expensive route — 150mg per ml versus 300mg in MCT — so the format choice is about how you take the oil, and the COA remains the content authority either way.',
          clovis: 'A liposome is a tiny bubble made of the same stuff your cell membranes are made of. Wrap the oil extract inside those bubbles and two practical things happen: it stirs into water or juice instead of sitting on top, and it survives the trip through the stomach better. That is a formulation fact, not a promise of any kind — the lab report still tells you exactly how much cannabinoid is in the bottle, batch by batch.',
          default: 'A liposome is a microscopic vesicle built from phospholipids — the same structural material as cell membranes. Because cannabinoids are fat-soluble, encapsulating them in a phospholipid bilayer changes how the compound disperses compared with a plain oil: it mixes more readily into water-based liquids and protects the extract through digestion. This is a formulation characteristic, not a medical claim — the COA still verifies the cannabinoid content of every batch.',
        }),
      },
      {
        h2: `THC, the 2018 Farm Bill and ${stateName()} Law`,
        p: lawParagraph(),
      },
      {
        h2: `Ordering Broad Spectrum CBD Oil ${kwWhere()}`,
        p: `${kwShip()}${kwNearby()} Shipping calculated at checkout, a 14-day return window, and a batch COA on request for every bottle.`,
      },
      marketBlock(cat, 'broad-spectrum', V({
          fresno: 'The industry’s documented weak spot makes this category’s paperwork load make sense: 69% of CBD products sold online carried inaccurate CBD or THC values (Bonn-Miller et al., JAMA, 2017), in a US market forecast at $2.8 billion for 2025 (Brightfield Group). Every batch here ships with its own measured COA because that study is the baseline risk any unchecked label carries.',
          sacramento: 'Market size and market failure rate frame the price: US hemp-CBD retail is forecast at $2.8 billion for 2025 (Brightfield Group), yet 69% of products sold online carried inaccurate CBD or THC values (Bonn-Miller et al., JAMA, 2017). Measured content is the only comparable basis for per-mg pricing — which is why these pages compute price from the COA figures, not the label.',
          clovis: 'Two market facts worth knowing before any CBD purchase: the US market is big — about $2.8 billion forecast for 2025 (Brightfield Group) — and a lot of what is sold online gets the numbers wrong: 69% of products carried inaccurate CBD or THC values (JAMA, 2017). Reading the batch report is not paranoia; it is the sensible habit that study recommends.',
          default: 'The $2.8 billion US hemp-CBD market forecast for 2025 (Brightfield Group, 2025) is dominated by non-pharmaceutical products like these, and mislabeling is the industry’s documented weak spot: 69% of CBD products sold online carried inaccurate CBD or THC values (Bonn-Miller et al., JAMA, 2017) — which is exactly why every batch here ships with its own measured COA rather than a label claim.',
        })),
      {
        h2: 'Who Broad Spectrum Fits',
        p: V({
          fresno: 'The decision tree is short. THC panels in your professional life? Broad spectrum with ND on the batch COA is the category built for that constraint, with the standing caveat that ND describes the bottle, never a personal result. No screening concern and you want the whole-plant profile at the lowest per-mg price? Full spectrum. One purified cannabinoid and nothing else on the report? That is isolate — the CBN isolate page documents that format.',
          sacramento: 'Price the three options honestly: broad spectrum carries a refinement premium for non-detect THC — worth it exactly when THC panels apply to your job, sport or licensing, and worthless otherwise. Full spectrum delivers the same cannabinoid breadth without that step, so it wins on cost per mg whenever trace THC is acceptable. Isolate sits alone at one purified cannabinoid per panel; our CBN isolate page carries its documentation.',
          clovis: 'Simple sorting: work or sport requires a THC-free panel? Take broad spectrum — the report says non-detect, and that line is the whole point. No testing in your life? Full spectrum gives you the same plant story for less money per mg. Want just one cannabinoid and nothing else? That is isolate, and the CBN isolate page explains that bottle. Pick the row that sounds like you and you are done.',
          default: 'If your employer, athletic body or licensing authority runs THC panels, broad spectrum with ND on the COA is the category built for that constraint — and the honest note is that ND describes the bottle, not your personal test result, which no seller can promise. If you simply want the whole-plant profile and have no screening concern, full spectrum costs less per mg. If you want a single purified cannabinoid with nothing else on the panel, that is isolate, and our CBN isolate page covers that format.',
        }),
      },
      ...faqBlock('broad spectrum CBD oil'),
    ];
  },
  'cbg-oil': () => {
    const cat = catBySlug('cbg-oil');
    return [
      {
        h2: `CBG Oil ${kwWhere()}`,
        p: V({
          fresno: `CBG is the first cannabinoid the hemp plant builds: enzymes convert its precursor CBGA into THCA, CBDA and CBCA as the plant matures, which is why mature harvests hold only small CBG reserves and why CBG-rich cultivars are a specialty crop with tighter documentation. Our 9,000mg CBG oils run at 300mg of cannabinoids per ml in a CBG-led full spectrum profile, CO2-extracted from US-grown hemp — and every batch certificate lists the measured CBG value in mg per ml. ${kwShip()}`,
          sacramento: `CBG carries the highest production cost of the three cannabinoids we stock, and the biology explains the price: the plant builds CBGA first, then enzymes convert most of it into THCA, CBDA and CBCA as it matures, leaving little CBG behind. Our 9,000mg bottles hold 300mg per ml of a CBG-led full spectrum profile from US-grown hemp, with the exact CBG-to-CBD ratio measured on every batch certificate — the number to compare if you benchmark CBG oils across shops. ${kwShip()}`,
          clovis: `CBG is the cannabinoid the plant makes first thing in the morning, so to speak — its precursor CBGA gets converted into the other cannabinoids as the plant grows up, and only a little CBG survives in mature hemp. That scarcity is why these bottles are a specialty: 9,000mg at 300mg per ml in a CBG-led full spectrum profile, US-grown hemp, CO2 extraction, and a lab report for every single batch. ${kwShip()}`,
          default: `CBG (cannabigerol) is the cannabinoid the hemp plant builds first — enzymes convert CBGA into THCA, CBDA and CBCA as the plant matures, which is why CBG appears at far lower levels in most hemp and why CBG-rich cultivars are a specialty crop. Our 9,000mg CBG oils deliver 300mg of cannabinoids per ml in a full spectrum, CBG-led profile, CO2-extracted from US-grown hemp and verified batch by batch by an accredited third-party laboratory. ${kwShip()}`,
        }),
      },
      {
        h2: 'Why CBG Oil Costs More per Milligram',
        p: V({
          fresno: 'A 9,000mg CBG bottle consumes substantially more farmed biomass than the same-strength CBD bottle, because CBG reserves in mature plants are small — and a thin, fast-moving market is precisely where label claims drift furthest from measured content. That is why the batch certificate is the core document of this category: ours lists exact CBG, CBD and THC values per batch alongside the heavy-metal, mycotoxin, pesticide and residual-solvent screens.',
          sacramento: 'Cost per mg runs highest in this category for a biological reason: small CBG reserves in mature hemp mean more biomass per bottle, and Hemp Benchmarks (2024) tracks CBG-rich biomass at $0.37 per percentage-point of CBD per pound. Thin markets also standardize late, so measured content varies more between sellers here than anywhere else in the catalog — the batch COA with its exact CBG, CBD and THC values is how you compare apples to apples.',
          clovis: 'Why does CBG cost more? Biology. By the time hemp is harvested, the plant has converted most of its CBG into the other cannabinoids, so producers need more plants — sometimes special early-cut varieties — to fill the same 9,000mg bottle. The upside of a small market is that lab reports do the differentiating for you: every batch certificate here prints the exact CBG, CBD and THC numbers plus the full safety panel.',
          default: 'Producing a 9,000mg CBG bottle takes substantially more biomass than a CBD bottle of the same strength, because mature hemp plants hold only small CBG reserves. That is also why the CBG market is smaller and less standardized — and why the lab report matters more here than anywhere else. Our COAs show the exact CBG, CBD and THC values for every batch, plus heavy-metal, mycotoxin, pesticide and residual-solvent screens.',
        }),
      },
      {
        h2: 'Available Strengths and Formats',
        p: 'The CBG range currently includes:',
        list: cat ? catList(cat) : [],
      },
      {
        h2: 'How to Use CBG Oil',
        p: V({
          fresno: 'Servings follow the same documented method across the catalog: 0.5 to 1ml under the tongue, held 30 to 60 seconds, starting at the smallest labeled amount and adjusting gradually. CBG-led full spectrum formulas are typically placed in daytime routines; the liposomal format disperses into water or juice if you prefer not to take oil directly. Shake the liposomal bottle before use, refrigerate after opening.',
          sacramento: 'The serving math is identical to the CBD line, which keeps cost comparisons clean: 0.5 to 1ml sublingually, 30 to 60 seconds, smallest labeled serving first. At 300mg per ml the per-serving cost tracks the per-mg premium of CBG exactly, so routine cost is predictable. Daytime placement is the common pattern; the liposomal bottle can go into water or juice — shake before use, refrigerate after opening.',
          clovis: 'Same habit as the CBD bottles: half to one dropper under the tongue, hold half a minute, swallow, start small and adjust slowly. Most people slot CBG into the daytime part of the day rather than the evening. If holding oil under your tongue is not your thing, the liposomal bottle stirs into water or juice — shake it, pour it, and put it back in the fridge.',
          default: 'Use the sublingual method: 0.5 to 1ml under the tongue, held for 30 to 60 seconds before swallowing. Start with the smallest serving on the label and adjust gradually. CBG-led full spectrum formulas are typically taken during the day; the liposomal CBG format can also be stirred into water or juice. Shake liposomal bottles before use and refrigerate after opening.',
        }),
      },
      {
        h2: `THC, the 2018 Farm Bill and ${stateName()} Law`,
        p: lawParagraph(),
      },
      {
        h2: `Ordering CBG Oil ${kwWhere()}`,
        p: `${kwShip()}${kwNearby()} MCT-based and liposomal CBG formats ships with tracking with a 14-day return window, and the batch COA is available on request — email us before checkout and we send it.`,
      },
      marketBlock(cat, 'cbg', V({
          fresno: 'Production cost ranking — CBD, then CBN, then CBG (Canna Health, 2026) — explains why this category’s documentation matters most: scarce, early-cut cultivars mean more handling steps, and biomass benchmarks track CBG at $0.37 per percentage-point of CBD per pound (Hemp Benchmarks, 2024). Measured values per batch are the only way to confirm the premium bought the cannabinoid.',
          sacramento: 'Price context you can verify: CBG tops the production-cost ranking — CBD, then CBN, then CBG (Canna Health, 2026) — and biomass benchmarks put CBG-rich material at $0.37 per percentage-point of CBD per pound (Hemp Benchmarks, 2024). When you compare CBG oils across shops, the batch certificate’s measured CBG value is the denominator that makes per-mg prices honest.',
          clovis: 'CBG is the priciest of the three cannabinoids we stock, and the market data backs that up: production-cost ranking runs CBD, then CBN, then CBG (Canna Health, 2026), and CBG-rich biomass trades at $0.37 per percentage-point of CBD per pound (Hemp Benchmarks, 2024). More plant, more cost — that is the whole story of the price tag.',
          default: 'CBG sits at the top of the production-cost ranking — CBD, then CBN, then CBG (Canna Health, 2026) — because CBG-rich harvests require early-cut or specially bred cultivars, and biomass benchmarks track CBG at $0.37 per percentage-point of CBD per pound (Hemp Benchmarks, 2024), one of the most catalog price lines in the sector.',
        })),
      {
        h2: 'Who CBG Oil Fits',
        p: V({
          fresno: 'CBG fits two documented scenarios: a routine that already includes CBD and wants a second, differently-built cannabinoid in the same 9,000mg format — the batch COA prints both values, so the ratio is known, not guessed — and readers who prefer a CBG-led daytime profile. The MCT bottle wins on price per mg; the liposomal one wins if drinks beat droppers. If budget decides, CBD stays the cheaper molecule — biology sets that, not our pricing.',
          sacramento: 'The purchase logic: you are paying the CBG premium for a different molecular profile in the same 9,000mg bottle, with the CBG-to-CBD ratio measured on every batch certificate. Value-per-mg buyers stay with CBD; format-driven buyers pick liposomal for drinkability at 150mg per ml. The honest trade-off is biological, not commercial — CBG costs more per mg because it is scarcer in the plant.',
          clovis: 'Who is this bottle for? Mostly people who already have a CBD bottle and want a second one built differently — same 9,000mg size, daytime slot, and a lab report that shows the CBG and CBD numbers side by side. Take the MCT bottle if price per mg is your metric, the liposomal one if you drink your oil instead of dropping it. And the plain truth: CBD is the cheaper molecule, so if budget leads, start there.',
          default: 'Choose CBG if your routine already includes CBD and you want a second, differently-built cannabinoid in the same 9,000mg format — the COA shows both values per batch, so you know exactly what ratio you are getting. Choose the MCT format for the lower price per mg, the liposomal one for mixing into drinks. If budget is the deciding factor, CBD remains the cheaper molecule per mg — that is the honest compromise of this category, and it comes from biology, not from our pricing.',
        }),
      },
      ...faqBlock('CBG oil'),
    ];
  },
  'cbn-oil': () => {
    const cat = catBySlug('cbn-oil');
    return [
      {
        h2: `CBN Oil ${kwWhere()}`,
        p: V({
          fresno: `CBN is the one cannabinoid that exists only because THC oxidizes — fresh hemp carries almost none, so every CBN product on the market depends on controlled conversion, and the batch certificate is where that process shows up as a measured number. Our 9,000mg CBN oil is a THC-free isolate in pure MCT at 300mg per ml (15mg per drop), CO2-extracted and third-party verified on every production run. ${kwShip()}`,
          sacramento: `CBG outprices CBN and CBD underprices both — CBN sits in the middle, and its cost driver is process, not biology: CBN exists only as THC oxidizes, so producers run controlled conversion rather than waiting for hemp to age. Our 9,000mg bottle is a purified isolate at 300mg per ml, 15mg per drop, in MCT — third-party verified per batch, with the THC line reading non-detect. ${kwShip()}`,
          clovis: `CBN starts as THC and turns into it as hemp ages — oxygen does the chemistry, which is why fresh plants have almost none and why makers convert it deliberately instead of waiting years. What lands in your cupboard: a 9,000mg bottle of pure CBN isolate in MCT oil, 300mg per ml, one drop equals 15mg, THC-free, with an outside lab checking every batch. ${kwShip()}`,
          default: `CBN (cannabinol) forms naturally as THC oxidizes and degrades — which is why aged hemp carries more of it and why controlled conversion is the standard production route. Our 9,000mg CBN oil is a THC-free isolate carried in a pure MCT oil base at 300mg per ml (15mg per drop), CO2-extracted and verified by an accredited third-party laboratory on every production run. ${kwShip()}`,
        }),
      },
      {
        h2: 'What the Lab Report Shows for CBN',
        p: V({
          fresno: 'An isolate certificate is the cleanest document in the industry to read: measured CBN potency, a non-detect THC line, and the full safety panel — heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides, residual solvents. The batch number printed on your bottle matches the report\'s, which is the check that turns a PDF into a fact about the exact liquid you are holding rather than a yearly average.',
          sacramento: 'For price comparisons, the isolate COA is the equalizer: every seller claims 9,000mg, but only the measured CBN line on the certificate says whose claim holds. Ours lists potency, non-detect THC and the full safety panel (heavy metals, mycotoxins, pesticides, residual solvents), matched to the batch number on your bottle — so per-mg comparisons between shops run on measured content, not marketing.',
          clovis: 'The lab report for an isolate is refreshingly short to read: how much CBN is in it, proof that THC is non-detect, and the safety screens — heavy metals, mycotoxins, pesticides, solvents. The batch number on your bottle matches the report so you are reading about your actual bottle, not some bottle from last spring.',
          default: 'Because this is an isolate, the Certificate of Analysis lists measured CBN potency with non-detect THC, plus the full safety panel: heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. Batch numbers on the report and on your bottle match, so the published values apply to the exact product you receive — not to an average across the year.',
        }),
      },
      {
        h2: 'Available Strengths and Formats',
        p: 'The CBN range currently includes:',
        list: cat ? catList(cat) : [],
      },
      {
        h2: 'CBN vs CBD — the Factual Differences',
        p: V({
          fresno: 'The two molecules differ at the level of origin: the plant synthesizes CBD directly, while CBN is what THC becomes after oxidation — and that origin difference propagates through every document. Our CBN is a purified isolate with a non-detect THC line; our full spectrum CBD keeps the whole profile with trace THC inside the federal limit. Both are CO2-extracted and third-party tested, and both batch certificates state the measured values you need to choose.',
          sacramento: 'As a purchasing decision the comparison is structural: CBD is built by the plant, CBN is a conversion product of THC, and the production routes set their prices — direct extraction is cheaper, controlled conversion adds a step. One bottle here is a purified isolate with non-detect THC; the other is whole-plant full spectrum with trace THC. Both are third-party tested, and the per-mg cost of each is printed on the page.',
          clovis: 'Quick version of the difference: CBD is made by the living hemp plant, CBN is what THC slowly turns into afterwards — different starting points, different bottles. Our CBN is purified down to a single cannabinoid with no detectable THC; our full spectrum CBD keeps the whole plant profile, trace THC included. Both come out of CO2 extraction and both get the outside-lab check. Which one suits you is your call — the labels and reports hold the facts.',
          default: 'CBD and CBN are different molecules with different origins: CBD is synthesized directly by the hemp plant, while CBN is a degradation product of THC. Our CBN oil is a purified isolate (non-detect THC), while our full spectrum CBD oil keeps the whole plant profile with trace THC. Both are CO2-extracted and third-party tested. Which fits your routine is a personal choice — the labels and COAs give you the facts to decide.',
        }),
      },
      {
        h2: `THC, the 2018 Farm Bill and ${stateName()} Law`,
        p: lawParagraph(),
      },
      {
        h2: `Ordering CBN Oil ${kwWhere()}`,
        p: `${kwShip()}${kwNearby()} CBN isolate ships with tracking with a 14-day return window.`,
      },
      marketBlock(cat, 'cbn', V({
          fresno: 'One chemistry fact shapes this whole market: CBN exists only as THC oxidizes (Harvard Health, 2021), so fresh hemp carries almost none and controlled conversion is the standard route. The same oxidation that creates CBN ages the oil faster — which is why the manufacturing date printed per batch on our labels is a parameter to check, not fine print.',
          sacramento: 'The CBN market runs on a single chemical reaction — THC oxidizing into CBN (Harvard Health, 2021) — and that reaction prices it: controlled conversion adds a production step between CBD’s direct extraction and CBG’s scarcity premium. Same chemistry shortens shelf life relative to CBD oils, so the manufacturing date on the label (ours prints it per batch) belongs in any cost-per-month calculation.',
          clovis: 'CBN is made by time and oxygen: THC slowly turns into it as hemp ages (Harvard Health, 2021), and producers speed that up in controlled conversion rather than warehousing hemp for years. The flip side of that oxidized chemistry is a shorter shelf life than CBD oils — one more reason the manufacturing date on the label matters, and ours prints it on every batch.',
          default: 'CBN is a market of one chemistry fact: it exists only as THC oxidizes, so fresh hemp carries almost none (Harvard Health, 2021), controlled conversion is the standard production route, and CBN-based oils carry a shorter shelf life than CBD oils for the same oxidized reason — check the manufacturing date on the label, which ours prints per batch.',
        })),
      {
        h2: 'Who CBN Oil Fits',
        p: V({
          fresno: 'Choose the CBN isolate if a single-cannabinoid bottle with a non-detect THC line on every panel is the requirement, and if you are the kind of buyer who reads the certificate before paying — this is the most checkable product we carry. Skip it if you want the whole-plant entourage profile; that trade is full spectrum\'s to offer. The common placement customers report is the evening slot, and the arithmetic is practical: 300mg per ml, one drop 15mg, a 30ml bottle stretched across 600 drops.',
          sacramento: 'Value framing: an isolate is the purest unit of content per dollar you can audit — one cannabinoid, a non-detect THC line, a certificate per batch — and it prices between CBD and CBG because controlled conversion adds a step the plant does not do for free. It is the wrong purchase if the whole-plant profile is what you want; that is full spectrum\'s territory. The common pattern customers report is evening use, with 15mg per drop keeping servings small: 600 drops per 30ml bottle.',
          clovis: 'This bottle suits people who like their labels short: one cannabinoid, no detectable THC, a lab report you can read in a minute. If you are after the whole-plant mix instead, the full spectrum shelf is over there — that is the trade, plainly. Most customers tell us the CBN bottle lives in the evening part of their day. The dosing is easy math too: one drop is 15mg, and a 30ml bottle holds about 600 of them.',
          default: 'CBN isolate fits if you want a single-cannabinoid bottle with non-detect THC on every panel and you read COAs before buying — this is the most checkable product type we carry. It does not fit if you want the entourage-style whole-plant profile; that is full spectrum, and the trade is trace THC versus a fuller panel. Evening routines are the most common placement our customers report for this bottle, and the 300mg-per-ml arithmetic makes small servings practical: one drop equals 15mg, so a 30ml bottle stretches to 600 drops.',
        }),
      },
      ...faqBlock('CBN oil'),
    ];
  },
};

// Факти міст (публічні дані перепису 2020 та географія) — для унікалізації локаційних сторінок
const CITY_FACTS = {
  'Clovis': { county: 'Fresno County', pop: 124000, note: 'a fast-growing city of about 124,000 (2020 census), known for its Old Town district, equestrian roots and one of the longest urban trail systems in the San Joaquin Valley' },
  'Fresno': { county: 'Fresno County', pop: 542000, note: 'the largest city in the San Joaquin Valley at roughly 542,000 residents (2020 census) and the county seat — the agricultural and logistics center of the region' },
  'Sanger': { county: 'Fresno County', pop: 27600, note: 'a city of about 27,600 (2020 census) southeast of Fresno, self-styled the Nation\'s Christmas Tree City for its gateway role to the Sierra sequoia groves' },
  'Reedley': { county: 'Fresno County', pop: 26300, note: 'about 26,300 residents (2020 census) along the Kings River southeast of Fresno — the self-styled World\'s Fruit Basket for its orchard economy' },
  'Selma': { county: 'Fresno County', pop: 24500, note: 'a city of about 24,500 (2020 census) south of Fresno, the self-styled Raisin Capital of the World and a center of the valley raisin industry' },
  'Madera': { county: 'Madera County', pop: 66200, note: 'the county seat of Madera County at about 66,200 residents (2020 census), northwest of Fresno and a common stopping point on the Yosemite corridor' },
  'Hanford': { county: 'Kings County', pop: 58000, note: 'the county seat of Kings County at about 58,000 residents (2020 census), southwest of Fresno with a preserved historic downtown around Superior Street' },
  'Elk Grove': { county: 'Sacramento County', pop: 176000, note: 'one of the fastest-growing cities in California, at roughly 176,000 residents (2020 census) just south of Sacramento' },
  'Roseville': { county: 'Placer County', pop: 147000, note: 'the largest city in Placer County at about 147,000 residents (2020 census), northeast of Sacramento along the historic Central Pacific corridor' },
  'Folsom': { county: 'Sacramento County', pop: 82000, note: 'about 82,000 residents (2020 census) at the base of the Sierra foothills northeast of Sacramento, known for Folsom Lake and its historic district' },
  'Davis': { county: 'Yolo County', pop: 67000, note: 'a university city of about 67,000 residents (2020 census) west of Sacramento, home to UC Davis and one of the highest bicycle-mode shares in the US' },
  'Rancho Cordova': { county: 'Sacramento County', pop: 79000, note: 'a city of about 79,000 residents (2020 census) east of Sacramento along the American River corridor' },
  'Citrus Heights': { county: 'Sacramento County', pop: 84000, note: 'a city of about 84,000 residents (2020 census) northeast of Sacramento at the junction of major retail corridors' },
};
const cityFactParagraph = (name) => {
  const f = CITY_FACTS[name];
  if (!f) return '';
  return V({
    fresno: `${name} sits in ${f.county} — ${f.note}. Our dispatch point in ${'the Central Valley'} puts most ${name} addresses within a 2-7 day transit window, and every bottle on the truck carries the same batch-matched documentation we publish here.`,
    sacramento: `${name} — ${f.note}. For an order placed here, the relevant local numbers are the delivery terms (dispatch within 2 business days, 2-7 days in transit) and the price per mg on the batch certificate; the population growth of ${f.county} towns like this one is part of why e-commerce now carries 30.7% of CBD sales (Grand View Research, 2025).`,
    clovis: `${name} is ${f.note} — the kind of town where neighbors compare notes before they buy. Our answer to that habit is documentation: every order to ${name} arrives with a batch number you can check against the batch report available on request before the seal is broken.`,
    default: `${name} is part of our delivery area in ${f.county} — ${f.note}. Orders are usually dispatched within 2 business days and arrive in 2-7 days in transit with the batch COA available on request before purchase.`,
  });
};

// Спільні секції для сторінок локацій (місто доставки або штат)
export function locationSections(loc) {
  const uLead = uniqueLead();
  const name = loc.name;
  const locAbbr = locStateAbbrOf(loc);
  // S01: на сторінці району згадки штату — за штатом самого району (із суфікса slug)
  const _cs = citySuffix, _sn = stateName(), _sfn = STATE_NAMES[stateAbbr] || stateAbbr;
  const _fix = (v) => typeof v === 'string'
    ? v.replaceAll(_cs || ' ', (city || 'the area')).replaceAll(_sn, locAbbr).replaceAll(_sfn, STATE_NAMES[locAbbr] || locAbbr)
    : Array.isArray(v) ? v.map(_fix) : v;

  const where = isCitySite ? `to ${name}, ${locAbbr || ''}`.replace(/, $/, '') : `to ${name}`;
  const catLead = V({
    fresno: `\${c} ships to ${name} under the same verified terms as the rest of the delivery area: batch-matched third-party COAs, Shipping calculated at checkout, dispatch within 2 business days, 14-day return window.`,
    sacramento: `\${c} reaches ${name} on catalog terms — Shipping calculated at checkout, dispatch within 2 business days, 14-day return window — and the per-mg price printed on each product page is computed from its batch certificate, not the label claim.`,
    clovis: `\${c} ships to ${name} the same way it ships everywhere in our service area: free, usually dispatched within 2 business days, covered by the 14-day return window, with a batch number on the label you can check against the batch report available on request.`,
    default: `\${c} ships to ${name} on the same terms as the rest of our delivery area: batch-matched third-party COAs, Shipping calculated at checkout, dispatch within 2 business days and a 14-day return window.`,
  });
  const catBlocks = categories().map((c) => ({
    h2: `${c.title} delivered ${where}`,
    p: `${catLead.replace('${c}', c.title)} ${c.blurb} Current options in this category: ${c.products.map((p) => productName(p)).slice(0, 4).join('; ')}.`,
  }));
  const intro = V({
    fresno: isCitySite
      ? `${name} is inside our ${citySuffix || 'Central Valley'} delivery area, and the verification standard does not change at the city line: ${site.brand} ships its full catalog of third-party lab-tested hemp oils here — full spectrum, broad spectrum, CBG and CBN — with Tracked delivery, dispatch within 2 business days and a 14-day return window. Before any bottle is listed, its batch Certificate of Analysis is matched to the label claim; that rule travels with the parcel.${nearbyCities.length ? ` Surrounding communities we cover include ${nearbyCities.slice(0, 5).map((l) => l.name).join(', ')}.` : ''}`
      : `${name} is part of our nationwide delivery area, and the rule travels with every parcel: batch documentation matched to the label before the bottle is listed. ${site.brand} ships its full catalog of third-party lab-tested hemp oils to every US state — Shipping calculated at checkout, dispatch within 2 business days, 14-day return window.`,
    sacramento: isCitySite
      ? `${name} is covered by our ${citySuffix || 'regional'} delivery area on published terms: Tracked delivery, dispatch within 2 business days, a 14-day return window, and prices computed per milligram from batch certificates — 9,000mg bottles across full spectrum, broad spectrum, CBG and CBN. In a market where 69% of online CBD products carried inaccurate values (JAMA, 2017), the measured number is the only one worth shipping on.${nearbyCities.length ? ` We also cover ${nearbyCities.slice(0, 5).map((l) => l.name).join(', ')}.` : ''}`
      : `${name} is part of our nationwide delivery area — Shipping calculated at checkout, dispatch within 2 business days, 14-day return window, and prices computed from measured batch content rather than label claims, in full spectrum, broad spectrum, CBG and CBN.`,
    clovis: isCitySite
      ? `Yes — we deliver to ${name}, and the terms are the friendly kind: Tracked delivery, dispatch usually within 2 business days, 2-7 days in transit with tracking, and a 14-day return window. The catalog is the same small, checkable shelf we run everywhere: full spectrum, broad spectrum, CBG and CBN oils at 9,000mg, every batch with its lab report available on request.${nearbyCities.length ? ` Next-door towns on the same route: ${nearbyCities.slice(0, 5).map((l) => l.name).join(', ')}.` : ''}`
      : `${name} is part of our nationwide delivery area — Shipping calculated at checkout, dispatch within 2 business days, 2-7 days in transit with tracking. The catalog stays the same everywhere we ship: 9,000mg oils across full spectrum, broad spectrum, CBG and CBN, each batch with its report available on request.`,
    default: isCitySite
      ? `${name} is part of our ${citySuffix || 'local'} delivery area. ${site.brand} ships its full catalog of third-party lab-tested hemp products here — full spectrum and broad spectrum CBD oils, CBG and CBN — with Tracked delivery, dispatch within 2 business days and a 14-day return window on every order. ${nearbyCities.length ? `Surrounding communities we also cover include ${nearbyCities.slice(0, 5).map((l) => l.name).join(', ')}.` : ''}`
      : `${name} is part of our nationwide delivery area. ${site.brand} ships its full catalog of third-party lab-tested hemp products to every US state — full spectrum and broad spectrum CBD oils, CBG and CBN — with Shipping calculated at checkout, dispatch within 2 business days and a 14-day return window on every order.`,
  });
  const marketNumbers = V({
    fresno: `Two operational facts shape how an order to ${name} arrives. First, e-commerce is now the largest single distribution channel for CBD — 30.7% of global sales in 2025 (Grand View Research, 2025) — which is why batch documentation is published online before the parcel moves: the paperwork and the package follow the same route. Second, usage keeps widening: 14% of US adults used CBD in 2019 (Gallup), 21.1% in 2023 (Frontiers in Public Health), and the heaviest quarter of users generates about 75% of spending (Brightfield Group, 2019) — a concentration that rewards shops publishing per-batch data over shelves relying on brand trust.`,
    sacramento: `The economics behind an order to ${name}: e-commerce carries 30.7% of global CBD sales as of 2025 (Grand View Research, 2025) — the largest single channel, and the reason per-mg prices can be computed and compared online before anyone buys. Demand keeps broadening — 14% of US adults in 2019 (Gallup), 21.1% in 2023 (Frontiers in Public Health) — while spending concentrates: the heaviest quarter of users accounts for about 75% of outlay (Brightfield Group, 2019). For a price-driven buyer, that concentration means the comparison-shopping tools matter more than the storefront.`,
    clovis: `Why ordering online works for ${name}: e-commerce is the biggest channel in CBD now — 30.7% of global sales in 2025 (Grand View Research, 2025) — so the batch paperwork lands on your screen before the parcel lands on your porch. And the customer base keeps growing: 14% of US adults used CBD in 2019 (Gallup), 21.1% in 2023 (Frontiers in Public Health). The heaviest quarter of users drives about 75% of spending (Brightfield Group, 2019) — but our terms are the same whether you order once a year or once a week.`,
    default: `Two market facts explain why the order arrives the way it does. First, e-commerce is now the largest single distribution channel for CBD — 30.7% of global sales in 2025 (Grand View Research, 2025) — which is why batch documentation ships before the parcel: an online buyer reads the COA on screen, not on a shelf tag. Second, usage keeps widening: 14% of US adults used CBD in 2019 (Gallup), 21.1% in 2023 (Frontiers in Public Health, citing nationally representative surveys), and the heaviest quarter of users generates about 75% of spending (Brightfield Group, 2019) — a concentration that favors shops publishing per-batch data over shelves relying on brand trust.`,
  });
  const howWorks = V({
    fresno: `An order from ${name} moves through a fixed, checkable sequence. You choose the product and read its batch Certificate of Analysis; checkout processes the payment; the bottle is sealed, labeled with its batch number, and usually dispatched within 2 business days. Transit runs 2-7 days in transit with tracking issued the moment the parcel leaves the facility. If the batch number on your bottle ever fails to match the batch report available on request, that mismatch is grounds for a store-credit refund under the 14-day return window. No membership, no minimum order, no subscription.`,
    sacramento: `Ordering to ${name} follows the same cost-transparent path as anywhere in the delivery area: pick the product, compare its per-mg price and batch certificate, check out. Dispatch happens within 2 business days, transit takes 2-7 days with end-to-end tracking, and the 14-day return window starts at receipt — contact support ship the bottle back, refund processed. No membership, no minimum order, no subscription trap.`,
    clovis: `Ordering from ${name} could not be much simpler. Pick the bottle on this site, have a look at its batch Certificate of Analysis, and check out — payment is secure and the parcel is usually dispatched within 2 business days. Delivery takes 2-7 days with tracking the whole way. The bottle arrives sealed with its batch number printed on the label, and if anything is not right, the 14-day return window covers it: one message to support ship it back, refund processed as store credit. No memberships, no minimums, no subscription tricks.`,
    default: `Ordering from ${name} works the same as anywhere else in our delivery area. You choose the product on this site, check its batch Certificate of Analysis, and complete checkout — payment is processed securely and the order is packed and usually dispatched within 2 business days. Delivery takes 2-7 days with tracking from the moment the parcel leaves our facility. Parcels are packed with the same constants as the catalog itself: sealed bottles, batch numbers printed on every label, and the batch documentation available on request. If the product is not right for you, the 14-day return window covers it: contact support ship the bottle back, and the refund is processed. No membership, no minimum order, no subscription trap.`,
  });
  const coaSec = V({
    fresno: 'Every product that ships into our delivery area carries a batch-matched Certificate of Analysis from an accredited third-party laboratory. The HPLC potency panel lists measured CBD, CBG, CBN and THC values in mg per ml; the safety panel covers heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. Reports are available on request before you order — you never have to take the label on faith.',
    sacramento: 'Every bottle in the catalog is priced and documented from the same source: a batch-matched Certificate of Analysis from an accredited third-party laboratory. The potency panel lists measured CBD, CBG, CBN and THC in mg per ml; the safety panel runs heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. Request the report before you order — comparing shops on measured content is the whole point of publishing it.',
    clovis: 'Every product that ships to our delivery area comes with a batch-matched Certificate of Analysis from an accredited third-party laboratory. The potency panel shows measured CBD, CBG, CBN and THC in mg per ml; the safety panel covers heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. Want the report for your batch? Ask support — it is sent before you order, no questions.',
    default: 'Every product that ships into our delivery area carries a batch-matched Certificate of Analysis from an accredited third-party laboratory. The HPLC potency panel lists measured CBD, CBG, CBN and THC values in mg per ml; the safety panel covers heavy metals (lead, arsenic, cadmium, mercury), mycotoxins, pesticides and residual solvents. Reports are available on request from support before you order — you never have to take the label on faith.',
  });
  const legality = V({
    fresno: isCitySite
      ? `Yes — within the federal framework, and the check is per batch, not per brand. The 2018 Farm Bill sets the limit at 0.3% delta-9 THC by dry weight, ${locAbbr || 'the state'} follows that standard for hemp-derived cannabinoids, and the COA states the measured value for the exact bottle in your parcel. Full spectrum runs below the limit; broad spectrum and isolate read non-detect.`
      : `Yes — within the federal framework. The 2018 Farm Bill legalized cannabis with no more than 0.3% delta-9 THC by dry weight, and our products comply in every state we ship to. Full spectrum oils test below the limit; broad spectrum and isolate products show non-detect THC on the COA.`,
    sacramento: isCitySite
      ? `Yes. The governing numbers: 0.3% delta-9 THC by dry weight under the 2018 Farm Bill, which ${locAbbr || 'the state'} applies to hemp-derived cannabinoids. Our full spectrum bottles measure below that line and our broad spectrum and isolate bottles read non-detect — each certificate states its own value, so legality is a checkable parameter of the purchase, not a claim to take home.`
      : `Yes, within the federal framework. The 2018 Farm Bill legalized cannabis with no more than 0.3% delta-9 THC by dry weight, and our products comply in every state we ship to. Full spectrum oils test below the limit; broad spectrum and isolate products show non-detect THC on the COA.`,
    clovis: isCitySite
      ? `Yes. Federal law — the 2018 Farm Bill — draws the line at 0.3% delta-9 THC by dry weight, ${locAbbr || 'the state'} sticks to that line for hemp products, and the lab report on your batch shows the measured value in black and white. Our full spectrum oils sit below the line; the broad spectrum and isolate bottles read non-detect.`
      : `Yes, within the federal framework. The 2018 Farm Bill legalized cannabis with no more than 0.3% delta-9 THC by dry weight, and our products comply in every state we ship to. Full spectrum oils test below the limit; broad spectrum and isolate products show non-detect THC on the COA.`,
    default: isCitySite
      ? `Yes, within the federal framework. The 2018 Farm Bill legalized cannabis with no more than 0.3% delta-9 THC by dry weight, and ${locAbbr || 'this state'} follows that standard for hemp-derived cannabinoids. Our full spectrum oils test below that limit, and our broad spectrum and isolate products show non-detect THC. Every COA states the measured value, so legality is checkable per batch, not per brand.`
      : `Yes, within the federal framework. The 2018 Farm Bill legalized cannabis with no more than 0.3% delta-9 THC by dry weight, and our products comply in every state we ship to. Full spectrum oils test below the limit; broad spectrum and isolate products show non-detect THC on the COA.`,
  });
  const threeSteps = V({
    fresno: 'The ordering sequence is short and every step leaves a trace:',
    sacramento: 'Three steps, each one verifiable before the next:',
    clovis: 'Three steps, start to finish:',
    default: 'Ordering works the same from every address in the delivery area, and the whole sequence is checkable:',
  });
  const checkpoints = V({
    fresno: 'Each parcel passes the same five fixed checkpoints, and each one is verifiable:',
    sacramento: 'Five checkpoints from click to doorstep, each one documented:',
    clovis: 'Your parcel passes the same five checkpoints every time:',
    default: 'Each parcel passes the same five fixed checkpoints, and each one is verifiable:',
  });
  const storage = V({
    fresno: 'Storage rules after delivery are fixed and published — the same for every address:',
    sacramento: 'Storage after delivery follows the label parameters — the same rules everywhere:',
    clovis: 'Once the parcel arrives, storing it right is easy:',
    default: 'Once the parcel arrives, storage follows the same fixed rules as anywhere else:',
  });
  const cityQuestions = V({
    fresno: `The questions we hear most from ${name} customers are about strength, testing and law. Strength: 9,000mg per bottle — 300mg per ml in MCT formats, 150mg per ml in liposomal. Testing: every batch carries a third-party COA with an HPLC potency panel and safety screens, and the batch number links bottle to report. Law: hemp-derived products below 0.3% delta-9 THC are federally legal under the 2018 Farm Bill. The full FAQ covers all three, and support answers product-specific questions before you buy.`,
    sacramento: `What ${name} customers ask us most comes down to three numbers: strength (9,000mg per bottle — 300mg per ml MCT, 150mg per ml liposomal), testing (a third-party COA per batch, batch number matching bottle to report), and law (0.3% delta-9 THC federal limit under the 2018 Farm Bill). The full FAQ expands each, and support answers product-specific questions before you order.`,
    clovis: `Folks in ${name} usually ask the same three things. How strong? 9,000mg per bottle — 300mg per ml in MCT, 150mg in liposomal. Is it tested? Every batch has a third-party COA, and the batch number ties your bottle to its report. Is it legal? Yes — hemp products under 0.3% delta-9 THC, per the 2018 Farm Bill. The full FAQ goes deeper, and support is one message away.`,
    default: `The most common questions we hear from ${name} customers are about strength, testing and law. Strength: our oils run 9,000mg per bottle — 300mg per ml in MCT formats, 150mg per ml in liposomal ones — which is high-strength by any market standard. Testing: every batch has a third-party COA with an HPLC potency panel and safety screens. Law: hemp-derived products with delta-9 THC below 0.3% are federally legal under the 2018 Farm Bill. The full FAQ covers all three in detail, and support answers product-specific questions before you buy.`,
  });
  const cityFact = isCitySite ? cityFactParagraph(name) : '';
  return [
    {
      h2: `${site.brand} delivery area: ${name}`,
      p: (uLead ? uLead + ' ' : '') + intro,
    },
    ...(cityFact ? [{ h2: `${name} in brief`, p: cityFact }] : []),
    deliveryTable(),
    {
      h2: `The CBD market numbers behind an online order in ${name}`,
      p: marketNumbers,
    },
    {
      h2: `How CBD oil delivery ${where} works`,
      p: howWorks,
    },
    ...catBlocks,
    {
      h2: `Certificates of Analysis for ${name} orders`,
      p: coaSec,
      quote: {
        text: 'The batch number printed on the bottle that arrives in your parcel is the same number on the batch report available on request. That match is what turns a lab document into a fact about your specific purchase.',
        cite: 'Our catalog standard',
      },
    },
    {
      h2: `Is hemp oil legal in ${name}?`,
      p: legality,
    },
    legalitySteps(),
    {
      h2: `Three steps to order from ${name}`,
      p: threeSteps,
      ol: [
        'Pick the product that matches your routine — the catalog is small on purpose: 8 products, every one of them lab-tested.',
        'Open the product page and read its batch Certificate of Analysis: potency panel, THC value, safety screens.',
        'Check out — the order is usually dispatched within 2 business days' + (isCitySite ? ' from our ' + (citySuffix || 'local') + ' service area' : '') + ' and arrives in 2-7 days in transit with tracking. The 14-day return window covers the delivery.',
      ],
    },
    {
      h2: `Order checkpoints for ${name} parcels`,
      p: checkpoints,
      ol: [
        'Order confirmation — the checkout receipt lists the product, the price and the batch number you will receive.',
        'Packing — the bottle is sealed, labeled with its batch number, and paired with the corresponding batch documentation.',
        'Dispatch — within 2 business days, with a tracking number issued at the moment the parcel leaves the facility.',
        'Transit — 2-7 days in transit to ' + name + ', trackable end to end.',
        'After delivery — the 14-day return window starts at the delivery date, not the order date.',
      ],
    },
    {
      h2: `Storing your order after delivery in ${name}`,
      p: storage,
      list: [
        'Oils: upright, tightly capped, away from sunlight and heat — a cupboard or the refrigerator both work.',
        'Liposomal formulas: refrigerate after opening and shake before each use.',
        'Check the batch number on the label against the batch COA, available on request before first use.',
        'Labeled potency holds for 12 to 24 months from the manufacturing date printed on the label.',
      ],
    },
    {
      h2: `Questions from ${name} customers`,
      p: cityQuestions,
    },
  ].map((sec) => Object.fromEntries(Object.entries(sec).map(([k, v]) => [k, _fix(v)])));
}

export function categorySections(slug) {
  const uLead = uniqueLead();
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
    V({
      fresno: {
        h2: 'How This Category Compares with the Rest of the Catalog',
        p: `The full catalog spans ${others.map((c) => c.title).join(', ')} — one production standard across all of it: CO2 extraction or manufacture in the same GMP-certified, FDA-registered facility, third-party testing per batch, Shipping calculated at checkout across the delivery area. The category pages document the differences that matter for verification: cannabinoid origin, spectrum type, and the measured potencies on each batch COA.${cat ? ` Every product listed here links to its own page with its batch documentation.` : ''}`,
      },
      sacramento: {
        h2: 'How This Category Compares on Price',
        p: `Across the catalog — ${others.map((c) => c.title).join(', ')} — the fixed catalog values hold: CO2 extraction and the same GMP-certified, FDA-registered facility, third-party testing, Shipping calculated at checkout. What varies between categories is the cost structure: extraction route, conversion steps and biomass yield, which is why each category page prints its own price-per-mg range computed from batch certificates. The comparison you run should use those measured numbers.${cat ? ` Every product here links to its own page with specifications and COA details.` : ''}`,
      },
      clovis: {
        h2: 'How the Rest of the Shelf Compares',
        p: `The other shelves carry ${others.map((c) => c.title).join(', ')} — same production standard throughout (CO2 extraction, the same GMP-certified and FDA-registered facility, third-party testing, Shipping calculated at checkout). The differences are the interesting part: which cannabinoid leads, whether THC is present or removed, and the exact potencies printed on each lab report. Each category page explains its own bottle in plain words.${cat ? ` Every product on this page links to its own page with the batch COA and full specifications.` : ''}`,
      },
      default: {
        h2: 'How This Category Compares with the Rest of the Catalog',
        p: `The full catalog spans ${others.map((c) => c.title).join(', ')} — all of it CO2-extracted or manufactured in the same GMP-certified, FDA-registered facility, all of it third-party tested, all of it shipped free across our delivery area. If you are unsure which category fits your routine, read the category pages: each one explains the cannabinoid origin, the spectrum type and the exact lab-verified potencies, so the choice comes down to facts rather than marketing.${cat ? ` Every product listed on this page links to its own page with the batch COA and full specifications.` : ''}`,
      },
    }),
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
