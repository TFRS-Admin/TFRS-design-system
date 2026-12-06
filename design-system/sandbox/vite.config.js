// The sandbox: a second, separate build (React 19 + Tailwind 4) for library parts that need the newer versions.
// The viewer shows each such part inside an isolated frame that loads sandbox.js and sandbox.css from this build.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import path from 'node:path';
import fs from 'node:fs';
const here = import.meta.dirname;
export default defineConfig({
  root: here,
  base: './',
  css: { postcss: { plugins: [] } }, // do not pick up the viewer's Tailwind 3 setup from the folder above
  plugins: [
    // Parts live in ../library, which would otherwise find the viewer's React 18. Every plain package import from a part
    // is looked up in this folder's node_modules instead (and next/* are replaced by plain stand-ins in shims/).
    { name: 'sandbox-packages', enforce: 'pre', async resolveId(source, importer) {
      if (!importer || source.startsWith('.') || source.startsWith('/') || source.startsWith('\0')) return null;
      const imp = importer.replace(/\\/g, '/');
      if (!imp.includes('/library/') && !imp.includes('/sandbox/src/')) return null;
      const shim = path.join(here, 'shims', source.replace(/\//g, '__') + '.jsx');
      if (fs.existsSync(shim)) return shim;
      return this.resolve(source, path.join(here, 'src', 'main.jsx'), { skipSelf: true });
    } },
    react(),
    tailwind(),
  ],
  build: {
    outDir: path.join(here, '..', 'dist-sandbox'), emptyOutDir: true,
    rollupOptions: { input: path.join(here, 'index.html'), output: { entryFileNames: 'sandbox.js', chunkFileNames: 'chunks/[name]-[hash].js', assetFileNames: (a) => (a.names?.[0] || a.name || '').endsWith('.css') ? 'sandbox.css' : 'assets/[name]-[hash][extname]' } },
  },
});
