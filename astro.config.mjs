import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domaine acheté chez OVH le 17/12/2026
export default defineConfig({
  site: 'https://lecarnetdesfenetres.fr',
  integrations: [sitemap()],
  build: { format: process.env.PUBLIC_APERCU === '1' ? 'file' : 'directory' },
});
