import { useEffect, useState } from 'react';
import { useSite } from '../App';
import { COPY, PROFILE } from '../content/site';
import { CvLink } from './Layout';

const SECTIONS = ['work', 'experience', 'contact'] as const;
type Section = (typeof SECTIONS)[number];

/** The last section whose top has passed the middle of the window. On a case study that starts as "work". */
function useCurrentSection(onCasePage: boolean): Section | null {
  const [passed, setPassed] = useState<Partial<Record<Section, boolean>>>({ work: onCasePage });

  useEffect(() => {
    // Reaching far above the window means "still counted after it scrolls past", so one observer is enough.
    const observer = new IntersectionObserver(
      (entries) => setPassed((old) => ({ ...old, ...Object.fromEntries(entries.map((e) => [e.target.id, e.isIntersecting])) })),
      { rootMargin: '1000000px 0px -45% 0px' },
    );
    for (const id of SECTIONS) {
      const target = document.getElementById(id);
      if (target) observer.observe(target);
    }
    return () => observer.disconnect();
  }, []);

  return SECTIONS.filter((id) => passed[id]).pop() ?? null;
}

/** A bar that floats over the page. On a phone the section links move to the bottom, within reach of the thumb. */
export function Header() {
  const { t, lang, link, asset, route } = useSite();
  const other = lang === 'en' ? 'ar' : 'en';
  const current = useCurrentSection(Boolean(route.project));
  return (
    <header className="site-header">
      <div className="nav-bar nav-glass">
        <a href={link()} className="nav-brand">
          <img src={asset('work/avatar.webp')} width={96} height={96} alt="" />
          <span>{t(PROFILE.name)}</span>
        </a>
        <nav aria-label={t(COPY.nav.label)} className="nav-links nav-glass">
          <span
            aria-hidden="true"
            className="nav-marker"
            data-on={current ? '' : undefined}
            style={{ '--at': Math.max(0, SECTIONS.findIndex((id) => id === current)) } as React.CSSProperties}
          />
          {SECTIONS.map((id) => (
            <a key={id} href={id === 'contact' ? '#contact' : link({ hash: id })} aria-current={id === current ? 'true' : undefined}>
              {t(COPY.nav[id])}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a href={link({ project: route.project, lang: other })} lang={other} hrefLang={other} className="nav-lang">
            {t(COPY.nav.switchTo)}
          </a>
          <CvLink iconClass="max-lg:hidden" className="btn-primary nav-cv">
            <span className="lg:hidden" aria-hidden="true">{t(COPY.nav.cvShort)}</span>
            <span className="max-lg:sr-only">{t(COPY.nav.cv)}</span>
          </CvLink>
        </div>
      </div>
    </header>
  );
}
