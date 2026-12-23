import { writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import { hostingHeaders } from './config/security.ts';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  server: { host: '127.0.0.1', port: 5173 },
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'never' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  vite: {
    build: { cssCodeSplit: false, assetsInlineLimit: 0, sourcemap: false },
    server: { strictPort: true },
  },
  integrations: [{
    name: 'ps-copiers-hosting-policy',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        await writeFile(new URL('_headers', dir), hostingHeaders, 'utf8');
      },
    },
  }],
});
