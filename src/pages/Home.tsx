import { Fragment, type CSSProperties } from 'react';
import { useSite } from '../App';
import { HeroStage } from '../components/HeroStage';
import { CvLink } from '../components/Layout';
import { CardMedia } from '../components/MediaView';
import { Sheet } from '../components/Sheet';
import { PROJECTS } from '../content/projects';
import { COPY, EDUCATION, EXPERIENCE, SKILLS } from '../content/site';
import type { Bi, Project } from '../content/types';

function ProjectCard({ project, className = '', wide = false }: { project: Project; className?: string; wide?: boolean }) {
  const { t, link } = useSite();
  return (
    <a href={link({ project })} className={`card block rounded-slab ${wide ? 'md:grid md:grid-cols-[2fr_1fr] md:items-end md:gap-9' : ''} ${className}`}>
      <div className="h-[280px] sm:h-[400px]">
        <CardMedia project={project} />
      </div>
      <div className="mt-5 md:mb-1">
        <h3 className="card-title text-2xl">{t(project.title)}</h3>
        <p className="mt-2 max-w-[56ch] text-muted">{t(project.line)}</p>
        <p className="mt-2 text-[15px] font-medium">{t(project.status)}</p>
      </div>
    </a>
  );
}

function WorkGroup({ title, body, projects, spans }: { title: Bi; body: Bi; projects: Project[]; spans: string[] }) {
  const { t } = useSite();
  return (
    <div className="wrap py-20 sm:py-28">
      <h2 className="text-3xl sm:text-4xl">{t(title)}</h2>
      <p className="mt-3 max-w-[62ch] text-muted">{t(body)}</p>
      <div className="mt-9 grid grid-cols-1 gap-x-7 gap-y-14 md:grid-cols-12">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} className={spans[i] ?? 'md:col-span-6'} wide={spans[i] === 'md:col-span-12'} />
        ))}
      </div>
    </div>
  );
}

export function Home() {
  const { t } = useSite();
  const { hero, work, experience } = COPY;
  return (
    <div className="sheets">
      <Sheet tone="tint">
        <div className="wrap grid grid-cols-1 items-center gap-x-12 gap-y-9 pt-26 pb-16 sm:pt-32 lg:min-h-[min(100svh-88px,860px)] lg:grid-cols-[5fr_7fr] lg:pt-28 lg:pb-16">
        <div>
          <h1 className="text-[29px] sm:text-[44px] lg:text-[46px]">
            {t(hero.title).split(' ').map((word, i) => (
              <Fragment key={i}>
                <span className="word" style={{ '--i': i } as CSSProperties}>{word}</span>{' '}
              </Fragment>
            ))}
          </h1>
          <p className="mt-5 max-w-[56ch] text-muted">{t(hero.body)}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#work" className="btn btn-primary">{t(hero.seeWork)}</a>
            <CvLink className="btn-quiet max-sm:hidden" />
          </div>
        </div>
        <HeroStage />
        </div>
      </Sheet>

      <Sheet id="work" tone="plain">
        <WorkGroup
          title={work.b2bTitle}
          body={work.b2bBody}
          projects={PROJECTS.filter((p) => p.audience === 'b2b')}
          spans={['md:col-span-7', 'md:col-span-5', 'md:col-span-7', 'md:col-span-5']}
        />
      </Sheet>

      <Sheet tone="play">
        <WorkGroup
          title={work.b2cTitle}
          body={work.b2cBody}
          projects={PROJECTS.filter((p) => p.audience === 'b2c')}
          spans={['md:col-span-12', 'md:col-span-6', 'md:col-span-6']}
        />
      </Sheet>

      <Sheet id="experience" tone="plain">
        <div className="wrap py-20 sm:py-28">
        <h2 className="text-3xl sm:text-4xl">{t(experience.title)}</h2>
        <ol className="mt-9 border-t border-line">
          {EXPERIENCE.map((job) => (
            <li key={job.company.en} className="grid gap-x-8 gap-y-3 border-b border-line py-8 md:grid-cols-[1fr_2fr]">
              <div>
                <h3 className="text-xl">
                  {job.url ? <a href={job.url} className="link">{t(job.company)}</a> : t(job.company)}
                </h3>
                <p className="mt-1">{t(job.role)}</p>
                <p className="text-[15px] text-muted">{t(job.period)}</p>
                <p className="text-[15px] text-muted">{t(job.place)}</p>
              </div>
              <ul className="grid max-w-[68ch] list-disc gap-2 ps-5 marker:text-muted">
                {job.points.map((point) => <li key={point.en}>{t(point)}</li>)}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-2xl">{t(experience.education)}</h2>
            <ul className="mt-5 grid gap-6">
              {EDUCATION.map((item) => (
                <li key={item.title.en}>
                  <h3 className="text-[17px] leading-normal">{t(item.title)}</h3>
                  <p className="text-[15px] text-muted">{t(item.detail)}</p>
                  {item.verify && <a href={item.verify} className="link inline-flex min-h-11 items-center text-[15px]">{t(experience.verify)}</a>}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl">{t(experience.skills)}</h2>
            <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {SKILLS.map((group) => (
                <div key={group.title.en}>
                  <dt className="font-medium">{t(group.title)}</dt>
                  <dd className="text-muted">{t(group.items)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      </Sheet>
    </div>
  );
}
