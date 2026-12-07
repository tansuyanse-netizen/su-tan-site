// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Change this to your custom domain once you have one.
export const SITE_URL = 'https://su-tan-site.vercel.app';

export default defineConfig({
  site: SITE_URL,
  integrations: [mdx(), sitemap()],
});
