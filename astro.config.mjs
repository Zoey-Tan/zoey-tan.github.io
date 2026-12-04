import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://zoey-tan.github.io',
  integrations: [
    mdx(),
    tailwind({
      applyBaseStyles: false
    })
  ]
});
