import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { parsePath } from './routes';
import './index.css';

const container = document.getElementById('root')!;
// Built pages say which route they are, because the site may live under a sub-path.
const built = document.documentElement.dataset.route;
const route = parsePath(built ?? window.location.pathname) ?? { lang: 'en' as const };

const app = (
  <StrictMode>
    <App route={route} />
  </StrictMode>
);

if (built !== undefined) {
  hydrateRoot(container, app);
} else {
  document.documentElement.lang = route.lang;
  document.documentElement.dir = route.lang === 'ar' ? 'rtl' : 'ltr';
  createRoot(container).render(app);
}
