import { useSite } from '../App';
import { COPY } from '../content/site';
import type { Media, Project, Shot } from '../content/types';
import { DirectionCompare } from './DirectionCompare';

function Img({ shot, className = '', eager = false }: { shot: Shot; className?: string; eager?: boolean }) {
  const { t, asset } = useSite();
  return (
    <img
      src={asset(shot.src)}
      width={shot.width}
      height={shot.height}
      alt={t(shot.alt)}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`block h-auto ${className}`}
    />
  );
}

/** Full media for a case study, on the project's own colour. */
export function MediaView({ media, project, eager }: { media: Media; project: Project; eager?: boolean }) {
  const { t } = useSite();
  const text = project.onDark ? 'text-white' : 'text-ink';
  const slab = `rounded-slab ${text}`;
  const style = { background: project.slab };

  switch (media.kind) {
    case 'direction':
      return <DirectionCompare />;

    case 'window':
    case 'plain':
      return (
        <div className={`${slab} p-4 sm:p-8 lg:p-10`} style={style}>
          <Img shot={media.shot} eager={eager} className="shot-window w-full" />
        </div>
      );

    case 'beforeAfter':
      return (
        <div className={`${slab} grid grid-cols-1 gap-6 p-4 sm:p-8`} style={style}>
          {(['before', 'after'] as const).map((key) => (
            <figure key={key} className={key === 'before' ? 'sm:w-3/5' : ''}>
              <figcaption className="mb-2 font-medium">{t(COPY.case[key])}</figcaption>
              <Img shot={media[key]} className="shot-window w-full" />
            </figure>
          ))}
        </div>
      );

    case 'phones':
    case 'store':
    case 'cards': {
      const width = {
        phones: 'w-[210px] sm:w-[230px]',
        store: 'w-[230px] sm:w-[240px]',
        cards: media.shots.length > 2 ? 'w-[210px] sm:w-[240px]' : 'w-[260px] sm:w-[340px]',
      }[media.kind];
      return (
        <div
          className={`${slab} rail overflow-x-auto`}
          style={style}
          tabIndex={0}
          role="group"
          aria-label={t(COPY.case.scroll)}
          data-dark={project.onDark || undefined}
        >
          <div className="mx-auto flex w-max items-start gap-6 px-6 py-8 sm:gap-9 sm:px-10 sm:py-12">
            {media.shots.map((shot) => (
              <figure key={shot.src} className={`${width} shrink-0`}>
                <Img shot={shot} eager={eager} className={`w-full ${media.kind === 'phones' ? 'shot-phone' : media.kind === 'cards' ? 'rounded-xl' : ''}`} />
                {shot.caption && <figcaption className="mt-5 text-center text-[15px]">{t(shot.caption)}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      );
    }

    case 'survey':
      return (
        <figure className={`${slab} p-6 sm:p-10`} style={style}>
          <ul className="grid gap-7">
            {media.items.map(({ value, label }) => (
              <li key={value}>
                <p className="flex items-baseline gap-3">
                  <strong className="text-2xl font-semibold tabular-nums">{value}%</strong>
                  <span>{t(label)}</span>
                </p>
                <div className="mt-2 h-2.5 rounded-full bg-white/15" aria-hidden="true">
                  <div className="h-full rounded-full bg-[#a99bff]" style={{ width: `${value}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <figcaption className="mt-8 text-[15px] text-white/80">{t(media.note)}</figcaption>
        </figure>
      );
  }
}

/** Cropped preview used on project links. Fills the height it is given. */
export function CardMedia({ project }: { project: Project }) {
  const { lead } = project;
  let content;
  if (lead.kind === 'window') {
    content = (
      <div className="card-media absolute inset-x-5 top-6 sm:inset-x-9 sm:top-10">
        <Img shot={lead.shot} className="shot-window w-full" />
      </div>
    );
  } else if (lead.kind === 'phones' || lead.kind === 'store') {
    const phone = lead.kind === 'phones';
    // Business screens stand straight; consumer apps get a little swing.
    const side = phone ? 'mt-14 -mx-3 w-[30%] max-w-[190px]' : 'mt-10 w-[34%] max-w-[230px] -mx-3';
    const tilt = phone ? ['-rotate-6', '', 'rotate-6'] : ['', '', ''];
    content = (
      <div dir="ltr" className="card-media absolute inset-x-3 top-8 flex items-start justify-center">
        {lead.shots.map((shot, i) => (
          <div key={shot.src} className={i === 1 ? 'relative z-10 w-[36%] max-w-[225px]' : `${side} ${tilt[i]}`}>
            <Img shot={shot} className={`w-full ${phone ? 'shot-phone' : ''}`} />
          </div>
        ))}
      </div>
    );
  } else if (lead.kind === 'cards') {
    content = (
      <div dir="ltr" className="card-media absolute inset-x-5 top-9 flex items-start justify-center gap-4">
        {lead.shots.map((shot) => (
          <div key={shot.src} className="w-1/2 max-w-[250px]">
            <Img shot={shot} className="w-full rounded-lg" />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="relative h-full overflow-hidden rounded-slab" style={{ background: project.slab }} aria-hidden="true">
      {content}
    </div>
  );
}
