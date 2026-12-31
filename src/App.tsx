import { createContext, useContext } from 'react';
import type { Bi, Lang, Project } from './content/types';
import { Layout } from './components/Layout';
import { CasePage } from './pages/CasePage';
import { Home } from './pages/Home';
import { pathOf, rootOf, type Route } from './routes';

interface Site {
  route: Route;
  lang: Lang;
  /** Picks the text for the current language. */
  t: (text: Bi) => string;
  /** Path to a file in public/. */
  asset: (file: string) => string;
  /** Link to the home page (optionally a section of it) or a project, in the current language. */
  link: (to?: { project?: Project; hash?: string; lang?: Lang }) => string;
}

const SiteContext = createContext<Site | null>(null);

export function useSite(): Site {
  const site = useContext(SiteContext);
  if (!site) throw new Error('useSite must be used inside <App>');
  return site;
}

export function App({ route }: { route: Route }) {
  const root = rootOf(route);
  const site: Site = {
    route,
    lang: route.lang,
    t: (text) => text[route.lang],
    asset: (file) => root + file,
    link: ({ project, hash, lang = route.lang } = {}) => root + pathOf({ lang, project }) + (hash ? `#${hash}` : ''),
  };
  return (
    <SiteContext.Provider value={site}>
      <Layout>{route.project ? <CasePage project={route.project} /> : <Home />}</Layout>
    </SiteContext.Provider>
  );
}
