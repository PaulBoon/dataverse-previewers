import { basename } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function jsFileName(name) {
  const file = basename(name);
  return `js/${file.startsWith('rdf') ? '' : 'rdf-'}${file}`;
}

const jsChunkFileName = ({ name }) => jsFileName(`${name}.js`);

export default defineConfig({
  plugins: [react()],
  base: './',
  publicDir: 'src/public',
  worker: {
    format: 'es',
    rollupOptions: {
      output: {
        entryFileNames: jsChunkFileName,
        chunkFileNames: (chunk) => {
          // The Comunica bundle also includes the shared RDF parser's IRI resolver.
          if (chunk.name === 'index-browser') return jsChunkFileName(chunk);
          const modules = [chunk.facadeModuleId, ...chunk.moduleIds].filter(Boolean).join('\n');
          if (modules.includes('rdfxml-streaming-parser')) return 'js/rdfxml-parser.js';
          if (modules.includes('jsonld-streaming-parser')) return 'js/rdf-jsonld-parser.js';
          if (modules.includes('relative-to-absolute-iri')) return 'js/rdf-parser-common.js';
          return jsChunkFileName(chunk);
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
        chunkFileNames: jsChunkFileName,
        assetFileNames: (asset) => {
          if (asset.name?.endsWith('.css')) return 'css/rdf.css';
          if (asset.name?.endsWith('.js')) return jsFileName(asset.name);
          return 'assets/[name][extname]';
        },
      },
    },
  },
});