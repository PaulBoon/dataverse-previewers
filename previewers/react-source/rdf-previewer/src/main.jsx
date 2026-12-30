import React from 'react';
import ReactDOM from 'react-dom/client';

import RDFPreviewer from './RDFPreviewer';
import { loadLimits } from './core/limits';
import './styles.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
loadLimits(new URL('./rdf-preview-config.json', window.location.href)).then((limits) => {
  root.render(
    <React.StrictMode>
      <RDFPreviewer limits={limits} />
    </React.StrictMode>,
  );
});
