# CBD Site Template

Коробка сайту: **Astro + Tailwind CSS 4 + DaisyUI 5**. Тематика — CBD / hemp.

## Що всередині

- Лендінг: hero, переваги, каталог продуктів, FAQ, футер (дисклеймер FDA)
- Теми DaisyUI: light (за замовчуванням) + dark
- Структура: `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/styles/global.css`

## Як запустити

```bash
GH_TOKEN=... npm install
SITE_GEO=us GH_TOKEN=... npm run dev      # розробка на localhost:4321
SITE_GEO=us GH_TOKEN=<токен github> npm run build  # фетч бази + збірка в dist/
```

## Як зробити новий сайт з шаблону

1. Скопіюй репозиторій (без історії) під новою назвою
2. Зміни контент у `src/pages/index.astro` (масиви `products`, `benefits`, `faq`)
3. Пуш → Cloudflare Pages збереться автоматично
