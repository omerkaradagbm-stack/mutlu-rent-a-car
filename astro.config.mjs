// @ts-check
import { defineConfig } from 'astro/config';

// Alan adı belli olunca buraya `site: 'https://…'` eklenir.
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
