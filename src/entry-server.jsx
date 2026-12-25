import { StrictMode, Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import Site from './site/Site.jsx';

/** Dựng sẵn HTML trên máy chủ. Cây thành phần phải giống main.jsx để trình duyệt nối tiếp được. */
export const render = (data) => renderToString(
  <StrictMode><Suspense fallback={null}><Site data={data} /></Suspense></StrictMode>,
);
