import { useEffect, useRef, useState } from 'react';

interface Shape {
  width: number;
  height: number;
  footer: number;
  stroke: number;
  path: string;
  stops: { at: number; color: string }[];
}

const BLUE = '#1d4ed8';
const VIOLET = '#7c5cf0';
const AMBER = '#f0912e';

/**
 * One line that runs through the home page and is drawn as you scroll, from the first screens to the contact section.
 * It stays in the side margins and only crosses the page in the gaps between sections, so it never touches text.
 * It turns warm beside the consumer apps, like the writing does.
 *
 * The drawing effect is two opposite translations (see .thread in index.css). Scrolling triggers
 * no layout and no JavaScript. This component only measures the page when its size changes.
 */
export function Thread() {
  const ref = useRef<HTMLDivElement>(null);
  const [shape, setShape] = useState<Shape | null>(null);

  useEffect(() => {
    const layer = ref.current!;
    const page = layer.parentElement!;

    const measure = () => {
      const box = page.getBoundingClientRect();
      const place = (el: Element) => {
        const r = el.getBoundingClientRect();
        return { left: r.left - box.left, right: r.right - box.left, top: r.top - box.top, bottom: r.bottom - box.top };
      };
      const start = page.querySelector('[data-thread="start"]');
      const sections = [...page.querySelectorAll('[data-thread="section"]')].map(place);
      if (!start || !sections.length) return;

      const from = place(start);
      const rtl = getComputedStyle(page).direction === 'rtl';
      const margin = sections[0].left;
      const inset = margin - Math.min(margin / 2, 52);
      const side = (i: number) => ((i % 2 === 0) !== rtl ? box.width - inset : inset);

      let x = rtl ? from.left + (from.right - from.left) * 0.12 : from.right - (from.right - from.left) * 0.12;
      let y = from.bottom - 30; // starts hidden behind the window
      let path = `M${x} ${y}`;
      const curve = (toX: number, toY: number) => {
        const middle = (y + toY) / 2;
        path += `C${x} ${middle} ${toX} ${middle} ${toX} ${toY}`;
        x = toX;
        y = toY;
      };
      sections.forEach((section, i) => {
        curve(side(i), section.top + 12);
        y = section.bottom;
        path += `V${y}`;
      });
      curve(rtl ? box.width - margin - 60 : margin + 60, box.height + 4);

      const [, consumer, experience] = sections;
      const at = (value: number) => value / box.height;
      setShape({
        width: box.width,
        height: box.height,
        footer: document.documentElement.scrollHeight - (box.bottom + window.scrollY),
        stroke: box.width < 640 ? 3 : 6,
        path,
        stops: [
          { at: at(consumer.top - 160), color: BLUE },
          { at: at(consumer.top + 120), color: VIOLET },
          { at: at(consumer.bottom - 380), color: AMBER },
          { at: at(consumer.bottom), color: AMBER },
          { at: at(experience.top + 220), color: BLUE },
        ],
      });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(page);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="thread">
      {shape && (
        <div className="thread-reveal" style={{ '--footer': `${shape.footer}px` } as React.CSSProperties}>
          <div className="thread-art">
            <svg width={shape.width} height={shape.height} fill="none">
              <linearGradient id="thread" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2={shape.height}>
                {shape.stops.map(({ at, color }) => <stop key={at} offset={at} stopColor={color} />)}
              </linearGradient>
              <path d={shape.path} stroke="url(#thread)" strokeWidth={shape.stroke} strokeLinecap="round" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
