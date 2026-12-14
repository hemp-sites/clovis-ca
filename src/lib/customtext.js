// Aggregator for hand-written unique content (audit4 item 1 / TZ 1A).
// Each file is owned by exactly one agent to avoid merge conflicts.
import { districtFacts as da } from './ct-district-a.js';
import { districtFacts as db } from './ct-district-b.js';
import { districtFacts as dc } from './ct-district-c.js';
import { districtFacts as dd } from './ct-district-d.js';
import { productFacts } from './ct-products.js';
import { categoryFacts } from './ct-categories.js';

export const customDistricts = { ...da, ...db, ...dc, ...dd };
export const customProducts = productFacts;
export const customCategories = categoryFacts;
export { aboutFacts } from './ct-categories.js';
export { serviceFacts, serviceFor } from './ct-service.js';
export { locShell } from './ct-locshell.js';
export { productShell as customProductShell } from './ct-shell-products.js';
export { phraseSets, clauseSets, phraseFor, scrubText, scrub, scrubSections, crumbLabel } from './ct-phrases.js';
export { homeShell, homeFor } from './ct-home.js';
