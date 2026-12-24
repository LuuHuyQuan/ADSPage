import { StrictMode, Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import Site from './site/Site.jsx';

/** Dựng sẵn HTML trên máy chủ. Cây thành phần phải giống main.jsx để trình duyệt nối tiếp được. */
export const render = (content, lang) => renderToString(
  <StrictMode><Suspense fallback={null}><Site content={content} lang={lang} /></Suspense></StrictMode>,
);
