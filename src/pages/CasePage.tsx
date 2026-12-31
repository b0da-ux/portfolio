import { IconArrowLeft, IconArrowRight } from '../components/icons';
import { useSite } from '../App';
import { CardMedia, MediaView } from '../components/MediaView';
import { PROJECTS } from '../content/projects';
import { COPY } from '../content/site';
import type { Project } from '../content/types';

export function CasePage({ project }: { project: Project }) {
  const { t, link, lang } = useSite();
  const copy = COPY.case;
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];
  const Back = lang === 'ar' ? IconArrowRight : IconArrowLeft;
  const Forward = lang === 'ar' ? IconArrowLeft : IconArrowRight;
  const facts = [
    [copy.role, t(project.role)],
    [copy.type, t(project.status)],
    [copy.platform, t(project.platform)],
    [copy.timeline, t(project.timeline)],
    [copy.tools, project.tools],
  ] as const;

  return (
    <>
      <article className="wrap pt-24 sm:pt-28">
        <a href={link({ hash: 'work' })} className="link inline-flex min-h-11 items-center gap-2 text-[15px]">
          <Back size={18} aria-hidden="true" />
          {t(copy.all)}
        </a>
        <div className="mt-4 grid grid-cols-1 gap-x-12 gap-y-7 lg:grid-cols-[7fr_5fr]">
          <div>
            <h1 className="text-[32px] sm:text-[48px]">{t(project.title)}</h1>
            <p className="mt-4 max-w-[60ch] text-lg text-muted">{t(project.intro)}</p>
            {project.behance && (
              <p className="mt-3">
                <a href={project.behance} className="link inline-flex min-h-11 items-center">{t(copy.behance)}</a>
              </p>
            )}
          </div>
          <dl className="self-end">
            {facts.map(([label, value]) => (
              <div key={label.en} className="grid grid-cols-[7rem_1fr] gap-3 border-t border-line py-2 text-[15px]">
                <dt className="text-muted">{t(label)}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-9">
          <MediaView media={project.lead} project={project} eager />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-16 sm:mt-24 sm:gap-24">
          {project.sections.map((section) => (
            <section key={section.heading.en}>
              <div className="grid grid-cols-1 gap-x-12 gap-y-4 lg:grid-cols-[5fr_7fr]">
                <h2 className="text-2xl sm:text-3xl">{t(section.heading)}</h2>
                <div className="grid max-w-[66ch] gap-4">
                  {section.body.map((text) => <p key={text.en}>{t(text)}</p>)}
                </div>
              </div>
              {section.media && (
                <div className="mt-8">
                  <MediaView media={section.media} project={project} />
                </div>
              )}
            </section>
          ))}
        </div>
      </article>

      <nav aria-label={t(copy.next)} className="wrap my-24 sm:my-32">
        <a href={link({ project: next })} className="card grid items-center gap-x-10 gap-y-5 border-t border-line pt-10 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="flex items-center gap-2 text-muted">
              {t(copy.next)}
              <Forward size={18} aria-hidden="true" />
            </p>
            <h2 className="card-title mt-2 text-3xl">{t(next.title)}</h2>
            <p className="mt-2 max-w-[52ch] text-muted">{t(next.line)}</p>
          </div>
          <div className="h-[260px]">
            <CardMedia project={next} />
          </div>
        </a>
      </nav>
    </>
  );
}
