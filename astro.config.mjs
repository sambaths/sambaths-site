import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

export default defineConfig({
  output: 'server',
  adapter: vercel({ middlewareMode: 'edge' }),
  site: 'https://sambaths.com',
  integrations: [
    mdx(),
    // The draw page belongs to draw.sambaths.com, not the sitemap.
    sitemap({ filter: (page) => new URL(page).pathname !== '/draw/' }),
    react(),
  ],
  // Lets `npm run dev` serve the draw page when visited as draw.sambaths.com.
  vite: { server: { allowedHosts: ['draw.sambaths.com'] } },
});
