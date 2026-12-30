// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  // Astro genera los hashes de scripts y estilos de cada página.
  // Los atributos style controlan las animaciones CRT y la gráfica de NeoGrama.
  security: {
    csp: {
      directives: ["default-src 'self'"],
      styleDirective: {
        resources: ["'self'", { resource: "'unsafe-inline'", kind: "attribute" }],
      },
    },
  },
  i18n: { defaultLocale: 'es', locales: ['es', 'en'] },
  vite: {
    plugins: [tailwindcss()]
  }
});