import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sohammore.com',
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
