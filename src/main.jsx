import { StrictMode, Suspense, lazy } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/be-vietnam-pro/700.css';
import './index.css';

const isAdmin = window.location.pathname.replace(/\/$/, '') === '/admin';
const Page = lazy(() => (isAdmin ? import('./admin/Admin.jsx') : import('./site/Site.jsx')));

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  </StrictMode>
);
if (root.firstChild) hydrateRoot(root, app); // máy chủ đã dựng sẵn trang
else createRoot(root).render(app);
