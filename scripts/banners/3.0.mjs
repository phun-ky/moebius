// Content of the release banners for 3.0. Copy this file for the next major
// (e.g. 4.0.mjs) and run: npm run banners -- 4.0
export default {
  slug: 'v3',
  pill: 'Release 3.0 · December 2026',
  title: ['Same palettes,', { accent: 'lighter install' }],
  body: 'Möbius 3.0 imports its two runtime libraries instead of bundling them: an app that already uses chroma-js ships it once. With a bundler, upgrading needs no code changes.',
  baseColor: '#2dd4bf',
  secondaryColor: '#f472b6',
  palettes: ['interpolate', 'monochromatic', 'complement', 'analogous']
};
