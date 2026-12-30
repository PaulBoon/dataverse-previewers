import React from 'react';
import ReactDOM from 'react-dom/client';

import RDFPreviewer from './RDFPreviewer';
import { loadPreviewConfig } from './core/limits';
import './styles.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
loadPreviewConfig(new URL('./rdf-preview-config.json', window.location.href)).then(({ enableGraph, enableSparql, ...limits }) => {
  root.render(
    <React.StrictMode>
      <RDFPreviewer limits={limits} enableGraph={enableGraph} enableSparql={enableSparql} />
    </React.StrictMode>,
  );
});
