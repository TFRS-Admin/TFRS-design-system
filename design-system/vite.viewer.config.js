// Builds the private viewer: one HTML file with the TFRS parts, everything saved under library/, and the design systems listed under systems/.
// Never publish this file to a public page: saved components can be paid, licensed code.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import path from 'node:path';
export default defineConfig({
  plugins: [
    // The Choice Cards download imports shadcn field sub-parts that were not included; give it a stand-in without touching the repo's own Field.
    { name: 'choice-cards-field', enforce: 'pre', resolveId(source, importer) {
      if (/components\/ui\/field$/.test(source) && importer && importer.includes('21st-felipemenezes098/choice-cards')) return path.resolve(__dirname, 'library/21st-felipemenezes098/choice-cards/field-stand-in/field.tsx');
      return null;
    } },
    react(), viteSingleFile(),
  ],
  resolve: { alias: [
    // Helper files that came with a downloaded part but live beside it, not in src/.
    { find: '@/components/ui/modal-utils', replacement: path.resolve(__dirname, 'library/21st-boardui/modal/modal-utils') },
    { find: '@/components/ui/table-20-utils', replacement: path.resolve(__dirname, 'library/21st-felipemenezes098/complex-data-table/table-20-utils') },
    { find: '@/components/ui/approval-queue-utils', replacement: path.resolve(__dirname, 'library/21st-my/approval-queue/approval-queue-utils') },
    { find: '@/components/ui/resizable', replacement: path.resolve(__dirname, 'library/21st-bankkroll/file-viewer/resizable-stand-in/resizable') },
    { find: '@/components/ui/app-dashboard-shell-utils', replacement: path.resolve(__dirname, 'library/21st-isaiahbjork/app-dashboard-shell/app-dashboard-shell-utils') },
    { find: '@/components/ui/mockup', replacement: path.resolve(__dirname, 'library/21st-mikolajdobrucki/hero-section/hero-section-utils/mockup') },
    { find: '@/components/ui/glow', replacement: path.resolve(__dirname, 'library/21st-mikolajdobrucki/hero-section/hero-section-utils/glow') },
    { find: '@/components/ui/icons', replacement: path.resolve(__dirname, 'library/21st-mikolajdobrucki/hero-section/hero-section-utils/icons') },
    // This viewer is not a Next.js app; give next/image a plain img.
    { find: 'next/image', replacement: path.resolve(__dirname, 'library/21st-mikolajdobrucki/hero-section/hero-section-utils/next-image-stand-in') },
    { find: '@', replacement: path.resolve(__dirname, 'src') },
  ] },
  build: { outDir: 'dist-viewer', emptyOutDir: true, rollupOptions: { input: path.resolve(__dirname, 'viewer.html') } },
});
