// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://xyantix.com',
  integrations: [sitemap()],
  // Keep every script and stylesheet as a separate file so the
  // Content-Security-Policy in public/_headers can stay strict.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  markdown: {
    shikiConfig: { theme: 'vitesse-black', wrap: false },
  },
});
