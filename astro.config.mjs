// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site: https://tansuyanse-netizen.github.io/su-tan-site/
// For a custom domain, set SITE_URL=https://example.com and BASE_PATH=/ (or change the defaults).
const site = process.env.SITE_URL ?? 'https://tansuyanse-netizen.github.io';
const base = process.env.BASE_PATH ?? '/su-tan-site';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
});
