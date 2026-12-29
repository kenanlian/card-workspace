// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import { productDocs } from './src/product-docs.mjs';
import remarkObsidianLinks from './src/remark-obsidian-links.mjs';

// GitHub Pages project site for `kenanlian/card-workspace`:
//   https://kenanlian.github.io/card-workspace/
// so `base` must match the repository name.
const SITE = 'https://kenanlian.github.io';
const BASE = '/card-workspace';

export default defineConfig({
  site: SITE,
  base: BASE,
  markdown: {
    processor: unified({
      remarkPlugins: [[remarkObsidianLinks, { base: BASE }]],
    }),
  },
  integrations: [
    starlight({
      title: 'Card Workspace',
      description: 'Gather, organize, and reframe your Obsidian notes as a contextual card stream beside the editor.',
      // The docs header is the landing page's header. `Header` renders the
      // shared row — brand, version pill, and one row of tools — which replaces
      // Starlight's site title, social icons, and theme/language pickers, so
      // `MobileMenuFooter` has nothing left to repeat at the foot of the drawer.
      components: {
        Head: './src/components/Head.astro',
        Header: './src/components/Header.astro',
        MobileMenuFooter: './src/components/MobileMenuFooter.astro',
        ThemeProvider: './src/components/LightFirstThemeProvider.astro',
        PageTitle: './src/components/PageTitle.astro',
        SkipLink: './src/components/SkipLink.astro',
      },
      // Starlight emits og:title/og:description/twitter:card itself; only the
      // image needs an absolute URL, which it cannot build on its own.
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: `${SITE}${BASE}/og.png` } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: `${SITE}${BASE}/og.png` } },
      ],
      // Light-first graphite theme shared by the landing page and docs.
      customCss: ['./src/styles/theme.css'],
      // Locale pages live under /en/ and /zh/; the site root redirects to /en/.
      defaultLocale: 'en',
      locales: {
        en: { label: 'English', lang: 'en' },
        zh: { label: '简体中文', lang: 'zh-CN' },
      },
      sidebar: [
        ...productDocs,
        {
          label: 'Recent updates',
          translations: { 'zh-CN': '最近更新' },
          items: [
            { label: '1.7.0', slug: 'updates/1-7-0' },
            { label: '1.6.4–1.6.9', slug: 'updates/1-6-4-to-1-6-9' },
            { label: '1.5.4–1.6.3', slug: 'updates/1-5-4-to-1-6-3' },
            { label: '1.4.4–1.5.3', slug: 'updates/1-4-4-to-1-5-3' },
            { label: '1.3.5–1.4.3', slug: 'updates/1-3-5-to-1-4-3' },
            { label: '1.3.4', slug: 'updates/1-3-4' },
            { label: '1.2.7–1.3.3', slug: 'updates/1-2-7-to-1-3-3' },
            { label: '1.2.2–1.2.6', slug: 'updates/1-2-2-to-1-2-6' },
            { label: '1.1.7–1.2.1', slug: 'updates/1-1-7-to-1-2-1' },
            { label: '1.1.2–1.1.6', slug: 'updates/1-1-2-to-1-1-6' },
            { label: '1.0.0–1.0.5', slug: 'updates/1-0-0-to-1-0-5' },
          ],
        },
      ],
    }),
  ],
});
