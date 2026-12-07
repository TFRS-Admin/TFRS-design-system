// Builds the one-project viewer (see scripts/project-design.mjs). Same plugins and rules as the full viewer; only the entry differs.
// Never publish this file to a public page: parts can be licensed code.
import path from 'node:path';
import base from './vite.viewer.config.js';
export default {
  ...base,
  build: { outDir: 'dist-project', emptyOutDir: true, rollupOptions: { input: path.resolve(__dirname, '.project-build/index.html') } },
};
