import React from 'react';
import ReactDOM from 'react-dom/client';

import RDFPreviewer from './RDFPreviewer';
import { loadTranslations, toLanguageTag } from './core/i18n';
import { loadPreviewConfig } from './core/limits';
import englishMessages from './public/rdf-i18n-en.json';
import './styles.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
const baseUrl = new URL('./', window.location.href);
const locale = new URLSearchParams(window.location.search).get('locale');

Promise.all([
  loadPreviewConfig(new URL('rdf-preview-config.json', baseUrl)),
  loadTranslations(baseUrl, locale, englishMessages),
]).then(([{ enableGraph, enableSparql, ...limits }, translate]) => {
  document.documentElement.lang = toLanguageTag(translate.locale);
  document.documentElement.dir = translate.direction;
  document.title = translate('app.title');
  root.render(
    <React.StrictMode>
      <RDFPreviewer limits={limits} enableGraph={enableGraph} enableSparql={enableSparql} />
    </React.StrictMode>,
  );
});
