import { defineConfig } from 'astro/config';

// 网址是 https://davidhua04.github.io/food/
export default defineConfig({
  site: 'https://davidhua04.github.io',
  base: '/food',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  vite: { worker: { format: 'es' } },
});
