import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { COPY, PROFILE, SITE_URL } from './content/site';
import { ALL_ROUTES, pathOf, rootOf } from './routes';

/** Everything scripts/prerender.mjs needs to write one HTML file per page. */
export function renderAll() {
  return ALL_ROUTES.map((route) => {
    const { lang, project } = route;
    const name = PROFILE.name[lang];
    return {
      lang,
      path: pathOf(route),
      root: rootOf(route),
      title: project ? `${project.title[lang]} | ${name}` : `${name} | ${PROFILE.role[lang]}`,
      description: project ? project.line[lang] : COPY.hero.body[lang],
      canonical: SITE_URL + pathOf(route),
      alternates: { en: SITE_URL + pathOf({ lang: 'en', project }), ar: SITE_URL + pathOf({ lang: 'ar', project }) },
      image: `${SITE_URL}og/${project?.slug ?? 'home'}.jpg`,
      html: renderToString(
        <StrictMode>
          <App route={route} />
        </StrictMode>,
      ),
    };
  });
}
