// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// En GitHub Pages el sitio cuelga de un subdirectorio; en illarek.org no.
// Una sola base de código, dos compilaciones:
//   npm run build           → para illarek.org
//   npm run build:pages     → para GitHub Pages (subdirectorio + noindex)
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: 'https://illarek.org',
  base,
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es-PE', en: 'en' },
      },
    }),
  ],
  build: { format: 'directory' },
});
