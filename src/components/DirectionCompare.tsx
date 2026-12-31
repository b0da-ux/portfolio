import { useState, type CSSProperties } from 'react';
import { IconArrowsHorizontal } from './icons';
import { useSite } from '../App';
import { COPY } from '../content/site';
import RubberSegment from './reactbits/RubberSegment';

const SPLIT = { en: 100, both: 50, ar: 0 };

/** The same screen in English and Arabic. Proof of the bilingual work, placed where it is seen first. */
export function DirectionCompare({ eager = false }: { eager?: boolean }) {
  const { t, asset } = useSite();
  const copy = COPY.direction;
  const [split, setSplit] = useState(SPLIT.both);
  const [dragging, setDragging] = useState(false);
  // On the home page the divider sweeps across once, so visitors see both screens and that it moves.
  const [intro, setIntro] = useState(eager);
  const mode = split >= 98 ? 'en' : split <= 2 ? 'ar' : 'both';
  const loading = eager ? 'eager' : 'lazy';

  return (
    <figure>
      {/* Always left to right: English sits on the left because its navigation does, Arabic on the right. */}
      <div
        dir="ltr"
        className="compare shot-window relative overflow-hidden"
        style={{ '--split': split } as CSSProperties}
        data-dragging={dragging || undefined}
        data-intro={intro || undefined}
        onAnimationEnd={() => setIntro(false)}
      >
        <img src={asset('work/bench-redesign/home-en.webp')} width={1176} height={712} alt={t(copy.altEn)} loading={loading} className="block h-auto w-full" />
        <img src={asset('work/bench-redesign/home-ar.webp')} width={1188} height={719} alt={t(copy.altAr)} loading={loading} className="compare-ar absolute inset-0 h-full w-full" />
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          aria-label={t(copy.slider)}
          onChange={(e) => {
            setIntro(false);
            setSplit(Number(e.target.value));
          }}
          onPointerDown={() => {
            setIntro(false);
            setDragging(true);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          className="absolute inset-0 z-10 m-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
        <div aria-hidden="true" className="compare-handle pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-accent">
          <span className="absolute top-1/2 left-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-accent text-white shadow-lg">
            <IconArrowsHorizontal size={22} />
          </span>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <RubberSegment
          aria-label={t(copy.label)}
          size="lg"
          items={[
            { value: 'en', label: <span lang="en">English</span> },
            { value: 'both', label: t(copy.both) },
            { value: 'ar', label: <span lang="ar">العربية</span> },
          ]}
          value={mode}
          onChange={(value) => {
            setIntro(false);
            setSplit(SPLIT[value as keyof typeof SPLIT]);
          }}
          trackColor="#e4e9f2"
          thumbColor="#1d4ed8"
          textColor="#131a2e"
          activeTextColor="#ffffff"
        />
        <figcaption className="text-[15px] text-muted">{t(copy.caption)}</figcaption>
      </div>
    </figure>
  );
}
