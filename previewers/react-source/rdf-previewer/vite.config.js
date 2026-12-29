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
        chunkFileNames: (chunk) => {
          const modules = [chunk.facadeModuleId, ...chunk.moduleIds].filter(Boolean).join('\n');
          if (modules.includes('rdfxml-streaming-parser')) return 'js/rdfxml-parser.js';
          if (modules.includes('jsonld-streaming-parser')) return 'js/jsonld-parser.js';
          if (modules.includes('relative-to-absolute-iri')) return 'js/rdf-parser-common.js';
          return 'js/[name].js';
        },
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