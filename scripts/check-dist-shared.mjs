// Compare two built dists (tucson vs omaha): extract visible text from all HTML
// pages, compute shared 8-word shingles (masked: site names/brand/urls removed),
// and check the canonical fda/returns/coa/serving sentences are not shared.
// Usage: node scripts/check-dist-shared.mjs /tmp/dist-tucson /tmp/dist-omaha
import fs from 'node:fs';
import path from 'node:path';

const [dirA, dirB] = process.argv.slice(2);

const htmlFiles = (dir) => {
  const out = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith('.html')) out.push(p);
    }
  };
  walk(dir);
  return out;
};

const textOf = (file) => {
  let h = fs.readFileSync(file, 'utf-8');
  h = h.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ');
  h = h.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/gi, ' ');
  return h;
};

// mask site-specific tokens: brand, domain, city names
const MASK = /tucson|omaha|sacto|sacramento|\bAZ\b|\bNE\b|\bCA\b|tucsoncbdoil|omahacbdoil|sactocbdoil|\.pages\.dev|https?:\/\/[^\s"']+/gi;

const toks = (s) => String(s).toLowerCase().replace(MASK, ' ').replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/).filter(Boolean);
const shingles = (s, n = 8) => {
  const t = toks(s);
  const out = new Set();
  for (let i = 0; i + n <= t.length; i++) out.add(t.slice(i, i + n).join(' '));
  return out;
};

const pagesA = htmlFiles(dirA), pagesB = htmlFiles(dirB);
const setA = new Map(), setB = new Map();
for (const f of pagesA) setA.set(path.relative(dirA, f), shingles(textOf(f)));
for (const f of pagesB) setB.set(path.relative(dirB, f), shingles(textOf(f)));

// canonical sentences that must not appear in BOTH builds
const canonical = [
  /have not been evaluated by the u\.s\. food and drug administration/i,
  /this product is not intended to diagnose, treat, cure, or prevent any disease/i,
  /within 14 days of the delivery/i,
  /refund is issued as store credit/i,
  /available on request by batch number/i,
  /follow the serving printed on the label/i,
  /smallest serving printed on the label/i,
  /start with a lower serving and adjust gradually/i,
];
let canonFail = 0;
const allA = pagesA.map(textOf).join('\n'), allB = pagesB.map(textOf).join('\n');
for (const re of canonical) {
  const inA = re.test(allA), inB = re.test(allB);
  if (inA && inB) { canonFail++; console.log(`SHARED canonical in both builds: ${re}`); }
  else console.log(`${inA || inB ? 'ok (one side only/absent)' : 'ok (absent both)'}: ${re}`);
}

// overall masked 8-shingle overlap between the two page sets
let inter = 0, union = 0;
const unionSet = new Set();
for (const [, s] of setA) for (const x of s) unionSet.add(x);
for (const [, s] of setB) for (const x of s) unionSet.add(x);
union = unionSet.size;
const setBAll = new Set();
for (const [, s] of setB) for (const x of s) setBAll.add(x);
for (const [, s] of setA) for (const x of s) if (setBAll.has(x)) inter++;
console.log(`masked 8-shingle overlap tucson<->omaha: ${inter} shared of ${union} union = ${(100 * inter / union).toFixed(2)}%`);

// per-page worst offenders
let worst = [];
for (const [rel, s] of setA) {
  const sb = setB.get(rel);
  if (!sb) continue;
  let c = 0; for (const x of s) if (sb.has(x)) c++;
  if (c > 0) worst.push([c, rel]);
}
worst.sort((a, b) => b[0] - a[0]);
console.log('top shared-shingle pages:', worst.slice(0, 8));

console.log(canonFail ? `FAIL: ${canonFail} canonical sentences shared` : 'OK: no canonical fda/returns/coa/serving sentence shared between builds');
process.exit(canonFail ? 1 : 0);
