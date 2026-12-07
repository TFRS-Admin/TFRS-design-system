// Builds the private viewer as a folder (index.html plus script files, one script per library source). The single-file version is vite.viewer.config.js.
// (old note) one HTML file with the TFRS parts, everything saved under library/, and the design systems listed under systems/.
// Never publish this file to a public page: saved components can be paid, licensed code.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import fs from 'node:fs';
export default defineConfig({
  plugins: [
    // Stand-ins: when a downloaded part imports a helper the download left out (for example @/components/ui/modal-utils/cx or next/image),
    // look in that part's own stand-ins/ folder first. Nothing outside the part changes. See library/STAND-INS.md.
    { name: 'require-shim', enforce: 'pre', transform(code, id) { // a few untouched parts call require("poly-decomp") in the browser; hand them the package instead
      if (!id.includes('/library/') || !code.includes('require("poly-decomp")')) return null;
      return { code: "import __polyDecomp from 'poly-decomp';\n" + code.replace(/require\("poly-decomp"\)/g, '__polyDecomp'), map: null };
    } },
    { name: 'part-stand-ins', enforce: 'pre', resolveId(source, importer) {
      if (!importer) return null;
      const m = importer.replace(/\\/g, '/').match(/\/library\/([^/]+)\/([^/]+)\//);
      if (!m) return null;
      // a plain relative import that really exists next to the importing file is used as is
      if (/^\.\.?\//.test(source)) { const base0 = path.resolve(path.dirname(importer), source); for (const ext of ['', '.tsx', '.ts', '.jsx', '.js']) { if (fs.existsSync(base0 + ext) && fs.statSync(base0 + ext).isFile()) return base0 + ext; } }
      if (source === 'react' && !importer.includes('react-use.js')) return path.resolve(__dirname, 'src/react-use.js');
      const src = source.replace(/\\/g, '/'); const root = path.resolve(__dirname, 'src').replace(/\\/g, '/'); // the @ alias may already have turned @/ into the src path
      const spec = src.startsWith('@repo/shadcn-ui/components/ui/') ? src.split('/').pop() : src.startsWith('@/hooks/') ? src.slice(2) : src.startsWith(root + '/hooks/') ? src.slice(root.length + 1) : src.startsWith('@/components/') ? src.replace(/^@\/components\/[^/]+\//, '') : src.startsWith(root + '/components/') ? src.slice(root.length + 1).replace(/^components\/[^/]+\//, '') : (['next/image','next/link','next/navigation','storybook/actions'].includes(src) ? src : null);
      // a helper kept under its full path (for example @/registry/default/ui/other-part) is found by that path
      const full = src.startsWith('@repo/') ? 'repo/' + src.slice(6) : src.startsWith('@/') ? src.slice(2) : src.startsWith(root + '/') ? src.slice(root.length + 1) : null;
      const rel = /^\.\.?\//.test(src) ? src.replace(/^(\.\.?\/)+/, '') : null; const alt = src.startsWith('@shadcn-chat/') ? 'shadcn-chat/' + src.slice(13) : src.startsWith('@smoothui/') ? 'smoothui-pkg/' + src.slice(10) : src.startsWith('@docs/') ? 'docs/' + src.slice(6) : null; for (const sp of [spec, full, rel, alt, (!src.startsWith('.') && !src.startsWith('/') && /\.(css|tsx?|jsx?)$/.test(src)) ? src : null, ['lucide-react','react-day-picker','react-resizable-panels','components'].includes(src) ? src : null]) {
        if (!sp) continue;
        const base = path.resolve(__dirname, 'library', m[1], m[2], 'stand-ins', sp);
        for (const ext of ['', '.tsx', '.ts', '.jsx', '.js', '/index.tsx', '/index.ts']) { if (fs.existsSync(base + ext) && fs.statSync(base + ext).isFile()) return base + ext; }
      }
      return null;
    } },
    react(),
  ],
  resolve: { alias: [
    { find: '@repo/shadcn-ui/lib/utils', replacement: path.resolve(__dirname, 'src/lib/utils.js') }, // Kibo's shared cn helper
    { find: '@', replacement: path.resolve(__dirname, 'src') },
  ] },
  base: './',
  // Many small files, one group per library source, so a part's code is only fetched when it is opened and one broken part cannot stop the rest.
  build: { outDir: 'dist-viewer-multi', emptyOutDir: true, rollupOptions: { input: path.resolve(__dirname, 'viewer.html'), output: { manualChunks(id) { const m = id.replace(/\\/g, '/').match(/\/library\/([^/]+)\//); if (m) return 'lib-' + m[1]; if (/node_modules\/(@shikijs|shiki)\//.test(id.replace(/\\/g, '/'))) return 'vendor-shiki'; return undefined; } } } },
});
