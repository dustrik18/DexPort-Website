import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { localScreenshots } from './vite.local-screenshots.js';

const root = fileURLToPath(new URL('.', import.meta.url));
const cleanRoutes = new Set(['/privacy', '/terms', '/license', '/support', '/releases', '/security']);

const cleanRoutePlugin = {
  name: 'dexport-clean-routes',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const path = (req.url || '').split('?')[0];
      if (cleanRoutes.has(path)) req.url = `${path}.html`;
      next();
    });
  },
  configurePreviewServer(server) {
    server.middlewares.use((req, _res, next) => {
      const path = (req.url || '').split('?')[0];
      if (cleanRoutes.has(path)) req.url = `${path}.html`;
      next();
    });
  },
};

export default defineConfig({
  root,
  publicDir: false,
  plugins: [
    cleanRoutePlugin,
    localScreenshots(),
  ],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    cors: false,
    fs: { strict: true, allow: [root] },
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        privacy: resolve(root, 'privacy.html'),
        terms: resolve(root, 'terms.html'),
        license: resolve(root, 'license.html'),
        support: resolve(root, 'support.html'),
        releases: resolve(root, 'releases.html'),
        security: resolve(root, 'security.html'),
      },
    },
  },
});
