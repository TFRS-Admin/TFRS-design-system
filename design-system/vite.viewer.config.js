// Builds the private viewer: one HTML file with the TFRS parts, everything saved under library/, and the design systems listed under systems/.
// Never publish this file to a public page: saved components can be paid, licensed code.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import path from 'node:path';
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  build: { outDir: 'dist-viewer', emptyOutDir: true, rollupOptions: { input: path.resolve(__dirname, 'viewer.html') } },
});
