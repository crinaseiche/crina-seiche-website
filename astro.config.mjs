import { defineConfig } from 'astro/config';

export default defineConfig({
  // Keep the whitespace behaviour of earlier Astro versions (Astro 7 defaults to 'jsx',
  // which drops spaces between inline elements such as "Download CV ↓").
  compressHTML: true,
  vite: {
    build: {
      // Keep CSS compatible with the browsers the site supported before the upgrade
      // (Vite 5 defaults). Without this, Lightning CSS emits media-query range syntax
      // such as (width>=768px), which Safari only supports from 16.4.
      cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari14'],
    },
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ro'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
