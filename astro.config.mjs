// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/** Every character on the site is in `latin`. Add 'latin-ext' if a name such as
 * "Łukasz" is ever published (CLAUDE.md D42).
 * @type {['latin']} */
const subsets = ['latin'];

/** Shared by both Raleway entries: Astro merges families that agree on these. */
const raleway = {
  provider: fontProviders.google(),
  name: 'Raleway',
  cssVariable: '--font-body-face',
  subsets,
  fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
  display: /** @type {const} */ ('swap'),
};

// Static site on GitHub Pages at the apex domain: no `base`.
// `trailingSlash: 'always'` + `build.format: 'directory'` reproduce the live
// WordPress URLs exactly (docs/plan.md §5).
export default defineConfig({
  site: 'https://abiboughtonthomas.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,


  // Fonts are downloaded and served from this origin at build time, with no
  // runtime request to Google (CLAUDE.md, locked stack). Weights are only those
  // the live site actually renders (docs/design-tokens.md §3). Raleway is split
  // in two because only 700 is needed in italic ("choice" on the homepage).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Trirong',
      cssVariable: '--font-heading-face',
      weights: [500],
      styles: ['normal'],
      subsets,
      fallbacks: ['ui-serif', 'Georgia', 'serif'],
      display: 'swap',
    },
    { ...raleway, weights: [500, 600, 700], styles: ['normal'] },
    { ...raleway, weights: [700], styles: ['italic'] },
  ],

  vite: { plugins: [tailwindcss()] },
});
