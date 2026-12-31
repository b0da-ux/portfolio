import { useSite } from '../App';
import { PROJECTS } from '../content/projects';
import { COPY } from '../content/site';

const find = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;

/** Real screens from three projects: the headline, shown instead of explained. Each one opens its case study. */
export function HeroStage() {
  const { t, asset, link } = useSite();
  const screens = [
    { project: find('bench-redesign'), src: 'work/bench-redesign/home-en.webp', width: 1176, height: 712, place: 'hero-window', frame: 'shot-window' },
    { project: find('rafiqi'), src: 'work/rafiqi/home.webp', width: 520, height: 1126, place: 'hero-phone hero-phone-back', frame: 'shot-phone' },
    { project: find('evo'), src: 'work/evo/screen-2.webp', width: 720, height: 1558, place: 'hero-phone hero-phone-front', frame: 'shot-phone' },
  ];
  return (
    <figure>
      <div dir="ltr" className="hero-stage">
        {screens.map(({ project, src, width, height, place, frame }) => (
          <div key={src} className={place} data-thread={place === 'hero-window' ? 'start' : undefined}>
            <a href={link({ project })} aria-label={t(project.title)} className="hero-screen block">
              <img src={asset(src)} width={width} height={height} alt="" className={`${frame} block h-auto w-full`} />
            </a>
          </div>
        ))}
      </div>
      <figcaption className="mt-5 text-[15px] max-sm:max-w-[72%] text-muted">{t(COPY.hero.caption)}</figcaption>
    </figure>
  );
}
