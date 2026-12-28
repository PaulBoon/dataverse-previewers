import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  worker: {
    format: 'es',
    rollupOptions: {
      output: {
        entryFileNames: 'js/[name].js',
        chunkFileNames: 'js/[name].js',
      },
    },
  },
  build: {
    outDir: 'dist',
    cssCodeSplit: false,
    rollupOptions: {
      input: 'RDFPreview.html',
      output: {
        entryFileNames: 'js/rdf.js',
        chunkFileNames: 'js/[name].js',
        assetFileNames: (asset) => {
          if (asset.name?.endsWith('.css')) return 'css/rdf.css';
          if (asset.name?.endsWith('.js')) return 'js/[name][extname]';
          return 'assets/[name][extname]';
        },
      },
    },
  },
});