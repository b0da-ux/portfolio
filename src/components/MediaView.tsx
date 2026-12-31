import { useEffect, useState, type CSSProperties } from 'react';
import { useSite } from '../App';
import { COPY } from '../content/site';
import type { Media, Project, Shot } from '../content/types';
import { DirectionCompare } from './DirectionCompare';
import CountUp from './reactbits/CountUp';
import TiltedCard from './reactbits/TiltedCard';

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

/** Shows the plain number until the page is interactive, so it is right without JavaScript too. */
function Percent({ value }: { value: number }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(!matchMedia('(prefers-reduced-motion: reduce)').matches), []);
  return ready ? <CountUp to={value} suffix="%" duration={1.1} /> : <>{value}%</>;
}

/** Links a project's card to the top image of its page, so one grows into the other. See index.css. */
const stageName = (project: Project) => ({ viewTransitionName: `work-${project.slug}` }) as CSSProperties;

/** Full media for a case study, on the project's own colour. */
export function MediaView({ media, project, eager }: { media: Media; project: Project; eager?: boolean }) {
  const { t, asset } = useSite();
  const text = project.onDark ? 'text-white' : 'text-ink';
  // The first image plays on load; the others follow the scroll.
  const slab = `stage rounded-slab ${text} ${eager ? 'stage-lead' : 'stage-scroll'}`;
  const style: CSSProperties = { background: project.slab, ...(eager ? stageName(project) : null) };

  switch (media.kind) {
    case 'direction':
      return <DirectionCompare />;

    case 'window':
    case 'plain':
      return (
        <div className={`${slab} p-4 sm:p-8 lg:p-10`} style={style}>
          <Img shot={media.shot} eager={eager} className="lift shot-window w-full" />
        </div>
      );

    case 'beforeAfter':
      return (
        <div className={`${slab} grid grid-cols-1 gap-6 p-4 sm:p-8`} style={style}>
          {(['before', 'after'] as const).map((key) => (
            <figure key={key} className={key === 'before' ? 'sm:w-3/5' : ''}>
              <figcaption className="mb-2 font-medium">{t(COPY.case[key])}</figcaption>
              <Img shot={media[key]} className="lift shot-window w-full" />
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
              <figure key={shot.src} className={`rise ${width} shrink-0`}>
                {media.kind === 'cards' ? (
                  <TiltedCard containerHeight="auto" imageWidth="100%" imageHeight="100%" style={{ aspectRatio: `${shot.width} / ${shot.height}` }} radius={14} rotateAmplitude={13} scaleOnHover={1.03} showTooltip={false} flipOnClick={false} gyroscope={false} intro={false}>
                    <Img shot={shot} eager={eager} className="w-full" />
                  </TiltedCard>
                ) : (
                  <Img shot={shot} eager={eager} className={`w-full ${media.kind === 'phones' ? 'shot-phone' : ''}`} />
                )}
                {shot.caption && <figcaption className="mt-5 text-center text-[15px]">{t(shot.caption)}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      );
    }

    case 'rides':
      return (
        <ul className={`${slab} grid grid-cols-2 gap-x-6 gap-y-10 overflow-clip p-6 sm:p-10 lg:grid-cols-4`} style={style}>
          {media.items.map((ride, i) => (
            <li key={ride.src}>
              <img src={asset(ride.src)} width={68} height={32} alt="" loading="lazy" className="drive block h-auto w-full" style={{ '--i': i } as CSSProperties} />
              <p className="mt-4 text-lg font-medium">{t(ride.name)}</p>
              <p>{ride.price} {t(COPY.case.price)}</p>
            </li>
          ))}
        </ul>
      );

    case 'survey':
      return (
        <figure className={`${slab} p-6 sm:p-10`} style={style}>
          <ul className="grid gap-7">
            {media.items.map(({ value, label }) => (
              <li key={value}>
                <p className="flex items-baseline gap-3">
                  <strong className="text-2xl font-semibold tabular-nums"><Percent value={value} /></strong>
                  <span>{t(label)}</span>
                </p>
                <div className="mt-2 h-2.5 rounded-full bg-white/15" aria-hidden="true">
                  <div className="bar h-full rounded-full bg-[#a99bff]" style={{ width: `${value}%` }} />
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
        <Img shot={lead.shot} className="lift shot-window w-full" />
      </div>
    );
  } else if (lead.kind === 'phones' || lead.kind === 'store') {
    const phone = lead.kind === 'phones';
    // Business screens stand straight; consumer apps get a little swing.
    const side = phone ? 'fan-tilt mt-14 -mx-3 w-[30%] max-w-[190px]' : 'mt-10 w-[34%] max-w-[230px] -mx-3';
    content = (
      <div dir="ltr" className="card-media absolute inset-x-3 top-8 flex items-start justify-center">
        {lead.shots.map((shot, i) => (
          <div key={shot.src} className={i === 1 ? 'fan-middle relative z-10 w-[36%] max-w-[225px]' : `${side} ${i ? 'fan-right' : 'fan-left'}`}>
            <Img shot={shot} className={`w-full ${phone ? 'shot-phone' : ''}`} />
          </div>
        ))}
      </div>
    );
  } else if (lead.kind === 'cards') {
    content = (
      <div dir="ltr" className="card-media absolute inset-x-5 top-9 flex items-start justify-center gap-4">
        {lead.shots.map((shot, i) => (
          <div key={shot.src} className={`w-1/2 max-w-[250px] ${i ? 'fan-right' : 'fan-left'}`}>
            <Img shot={shot} className="w-full rounded-lg" />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="stage stage-scroll relative h-full overflow-clip rounded-slab" style={{ background: project.slab, ...stageName(project) }} aria-hidden="true">
      {content}
    </div>
  );
}
