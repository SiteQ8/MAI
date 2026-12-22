import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// docs/index.html is the published page and is written by hand, with the About page beside it.
// The build only refreshes the script and the styles that page loads.
export default defineConfig({
  plugins: [react()],
  base: './',
  publicDir: 'docs',
  build: {
    outDir: 'docs',
    emptyOutDir: false,
    copyPublicDir: false,
    rollupOptions: {
      input: 'src/main.jsx',
      output: { entryFileNames: 'assets/mai.js', assetFileNames: 'assets/mai[extname]' },
    },
  },
});
