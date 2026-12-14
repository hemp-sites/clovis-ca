// Verify: no 8-word shingle is shared between two sites' variants of the same
// phrase (phraseSets) or the same scrub clause (clauseSets).
// Usage: node scripts/check-ct-phrases.mjs
import { phraseSets, clauseSets, CT_KEYS } from '../src/lib/ct-phrases.js';

const shingles = (s) => {
  const toks = String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/);
  const out = new Set();
  for (let i = 0; i + 8 <= toks.length; i++) out.add(toks.slice(i, i + 8).join(' '));
  return out;
};

let fail = 0;
const checkSet = (label, obj) => {
  const keys = Object.keys(obj);
  const maps = keys.map((k) => ({ key: k, sh: shingles(obj[k]) }));
  for (let i = 0; i < maps.length; i++) {
    for (let j = i + 1; j < maps.length; j++) {
      const shared = [...maps[i].sh].filter((x) => maps[j].sh.has(x));
      if (shared.length) {
        fail++;
        console.log(`COLLISION ${label}: ${maps[i].key} <-> ${maps[j].key}`);
        shared.forEach((s) => console.log(`   "${s}"`));
      }
    }
  }
};

const kinds = ['fda', 'fdaShort', 'returns', 'coa', 'serving', 'ship'];
for (const kind of kinds) {
  const obj = {}; CT_KEYS.forEach((k) => { obj[k] = phraseSets[k][kind]; });
  checkSet(kind, obj);
}
// scrub clause sets must also be pairwise disjoint per kind
for (const [kind, arr] of Object.entries(clauseSets)) {
  const obj = {}; CT_KEYS.forEach((k, i) => { obj[k] = arr[i % arr.length]; });
  checkSet('clause:' + kind, obj);
}

// mandated-meaning spot checks
const fdaOk = (s) => /no statement|none of|not been evaluated|has not evaluated|not yet evaluated|never evaluated|were not evaluated|are not evaluated|unevaluated|lack evaluation|no evaluation/i.test(s) && /diagnos/i.test(s) && /treat/i.test(s) && /cur/i.test(s) && /prevent/i.test(s);
for (const k of CT_KEYS) {
  if (!fdaOk(phraseSets[k].fda)) { fail++; console.log(`FDA meaning missing in fda[${k}]`); }
  if (!fdaOk(phraseSets[k].fdaShort)) { fail++; console.log(`FDA meaning missing in fdaShort[${k}]`); }
  const r = phraseSets[k].returns.toLowerCase();
  if (!/14|fourteen|two weeks/.test(r) || !/sealed/.test(r) || !/store credit|store-credit/.test(r) || !/customer|you cover|you pay|yours to pay|on the customer|falls on the customer/.test(r)) { fail++; console.log(`returns meaning incomplete in [${k}]`); }
  const c = phraseSets[k].coa.toLowerCase();
  if (!/batch number/.test(c) || !/request/.test(c)) { fail++; console.log(`coa meaning incomplete in [${k}]`); }
  const s = phraseSets[k].serving.toLowerCase();
  if (!/serving/.test(s) || !/label/.test(s)) { fail++; console.log(`serving meaning incomplete in [${k}]`); }
  const h = phraseSets[k].ship.toLowerCase();
  if (!/checkout/.test(h) || !/2 business days|two business days|48 business hours|2 working days|two working days/.test(h) || !/2 to 7|two to seven|2-7|2 up to 7/.test(h)) { fail++; console.log(`ship meaning incomplete in [${k}]`); }
}

console.log(fail ? `FAIL (${fail} problems)` : 'OK: all phraseSets variants pairwise 8-word-shingle-disjoint and meaning-complete');
process.exit(fail ? 1 : 0);
