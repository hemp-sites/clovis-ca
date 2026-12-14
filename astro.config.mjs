import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// site беру лише з середовища: шаблон обслуговує багато сайтів, а URL кожного
// задається при збірці (SITE_URL), інакше canonical будується з SITE_ID у data.js.
const site = process.env.SITE_URL;

export default defineConfig({
  ...(site ? { site } : {}),
  output: 'static',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
