import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';

export function render(path: string) {
  const helmetContext: Record<string, any> = {};
  const html = renderToString(<HelmetProvider context={helmetContext}>
    <StaticRouter location={path}><App /></StaticRouter>
  </HelmetProvider>);
  const helmet = helmetContext.helmet;
  if (!helmet?.title?.toString()) throw new Error('Métadonnées manquantes : ' + path);
  return {html, head: [helmet.title,helmet.meta,helmet.link].map(x=>x.toString()).join('\n')};
}
