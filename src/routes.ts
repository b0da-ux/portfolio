import { PROJECTS } from './content/projects';
import type { Lang, Project } from './content/types';

export interface Route {
  lang: Lang;
  project?: Project;
}

/** Site-relative path with a trailing slash, for example "ar/work/evo/". Home in English is "". */
export function pathOf({ lang, project }: Route): string {
  return (lang === 'ar' ? 'ar/' : '') + (project ? `work/${project.slug}/` : '');
}

export function parsePath(path: string): Route | null {
  const clean = path.replace(/^\/+|\/+$/g, '');
  const parts = clean ? clean.split('/') : [];
  const lang: Lang = parts[0] === 'ar' ? 'ar' : 'en';
  if (lang === 'ar') parts.shift();
  if (parts.length === 0) return { lang };
  if (parts.length !== 2 || parts[0] !== 'work') return null;
  const project = PROJECTS.find((p) => p.slug === parts[1]);
  return project ? { lang, project } : null;
}

export const ALL_ROUTES: Route[] = (['en', 'ar'] as const).flatMap((lang) => [
  { lang },
  ...PROJECTS.map((project) => ({ lang, project })),
]);

/** Links are relative so the same build works at a domain root and under /portfolio/ on GitHub Pages. */
export function rootOf(route: Route): string {
  return '../'.repeat(pathOf(route).split('/').length - 1) || './';
}
