// Переписує внутрішні якорні лінки в dist/*.html на абсолютні (https://host/...).
// Хост — site.url з src/data/site.yaml (фолбек: https://$SITE_ID.pages.dev).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'js-yaml';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');

let siteUrl = '';
try {
  const site = YAML.parse(fs.readFileSync(path.join(root, 'src/data/site.yaml'), 'utf-8'));
  siteUrl = site.url || '';
} catch { /* site.yaml ще не скачано */ }
if (!siteUrl && process.env.SITE_ID) siteUrl = `https://${process.env.SITE_ID}.pages.dev`;
if (!siteUrl) {
  console.log('[absolutize] site.url невідомий — пропускаю');
  process.exit(0);
}
siteUrl = siteUrl.replace(/\/+$/, '');

let files = 0, links = 0;
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) {
      const html = fs.readFileSync(p, 'utf-8');
      const out = html.replace(
        /(<a\s[^>]*?href=)(["'])((?:\/(?!\/))[^"']*)\2/g,
        (m, pre, q, href) => { links++; return pre + q + siteUrl + href + q; }
      );
      if (out !== html) { fs.writeFileSync(p, out); files++; }
    }
  }
};
if (fs.existsSync(distDir)) { walk(distDir); console.log(`[absolutize] ${links} лінків -> ${siteUrl} (у ${files} файлах)`); }
