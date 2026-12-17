import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Domaine visé, achat à confirmer
export default defineConfig({
  site: 'https://lecarnetdesfenetres.fr',
  integrations: [sitemap()],
  build: { format: process.env.PUBLIC_APERCU === '1' ? 'file' : 'directory' },
});
