// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || (process.env.NETLIFY ? process.env.URL : undefined),
  i18n: { defaultLocale: 'es', locales: ['es', 'en'] },
  vite: {
    plugins: [tailwindcss()]
  }
});