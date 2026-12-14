# CBD Site Template

Шаблон CBD/hemp-сайту мережі: **Astro 5 + Tailwind CSS 4 + daisyUI 5**. Один шаблон — багато сайтів: контент, тема й макет приходять із центральної бази `hemp-sites/data` за ідентифікатором `SITE_ID`.

## Що всередині

- Сторінки: головна, каталог (`/products/`, картка товару `/products/[id]/`), категорії (`/[category]/`), зони доставки (`/locations/`, `/locations/[slug]/`), about, FAQ, privacy, terms, shipping-returns, 404, `robots.txt`, `sitemap.xml`.
- 6 тем оформлення (`src/styles/themes.css`): `indigo`, `copper`, `coastal`, `desert`, `sage`, `modern`; пер-сайтові кольори з `theme.primary/secondary` у `site.yaml`.
- 7 макетів головної (`src/components/home/`): `night`, `market`, `reserve`, `automat`, `deco`, `labsheet`, `shelf`; без вибору макета — `classic` (`src/pages/index.astro`).
- Каталог товарів не зашитий у шаблон: він береться з `products.yaml` бази (поточний набір — 8 олій по 9,000mg).
- SEO: canonical, OG/Twitter, JSON-LD (Organization, Store, WebSite, BreadcrumbList, ItemList, Product, FAQPage), `noindex` на 404.

## Налаштування

| Змінна | Що задає |
|---|---|
| `SITE_ID` | yaml сайту в базі: `sites/<SITE_ID>.yaml` (наприклад `sacramento-ca`, національний — `us`). Також задає `SITE_KEY` для унікалізації текстів |
| `GH_TOKEN` | токен з доступом на читання до `hemp-sites/data` (обов'язковий у CI) |
| `FORCE_FETCH` | `1` — завжди перекачати дані, навіть якщо `src/data` вже заповнена |
| `SITE_URL` | канонічний URL сайту для `astro.config.mjs` (необов'язково; без нього canonical будується з `site.url` або `https://<SITE_ID>.pages.dev`) |
| `DATA_REPO`, `DATA_BRANCH` | репозиторій і гілка бази (за замовчуванням `hemp-sites/data`, `main`) |

`scripts/fetch-data.mjs` пропускає завантаження, лише якщо `src/data` уже містить дані того самого сайту (штамп `src/data/.site-id`); дані іншого сайту перетягуються автоматично.

## Як запустити

```powershell
npm install
$env:GH_TOKEN = (gh auth token)
$env:SITE_ID = "sacramento-ca"
npm run dev      # розробка на localhost:4321
npm run build    # фетч бази + збірка в dist/
```

## Скрипти

- `scripts/fetch-data.mjs` — тягне `sites/<SITE_ID>.yaml`, `products.yaml`, описи товарів і зображення з бази в `src/data` та `public/products`.
- `scripts/gen-image-variants.mjs` — генерує 400w/800w WebP-варіанти товарних зображень для `srcset` (потрібен `sharp`).
- `scripts/gen-redirect-middleware.mjs` — middleware для редиректів із `public/_redirects`.
- `scripts/absolutize-links.mjs` — пост-обробка зібраного HTML.
- `scripts/check-ct-phrases.mjs`, `scripts/check-dist-shared.mjs` — перевірки унікальності текстів і зібраного `dist`.

## Як зробити новий сайт з шаблону

1. Скопіюй репозиторій (без історії) під новою назвою і створи сайт у базі `hemp-sites/data`: `sites/<SITE_ID>.yaml`.
2. Задай `SITE_ID` (і за потреби `SITE_URL`, тему, макет) у середовищі збірки.
3. Додай власний `deploy.yml` (Cloudflare Pages) у `.github/workflows/` свого сайту — шаблон навмисно не містить workflow, щоб збірка не влучила в чужий прод-проєкт.
4. Пуш → Cloudflare Pages збереться автоматично.
