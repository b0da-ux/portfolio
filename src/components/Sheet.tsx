import { useEffect, useRef, type ReactNode } from 'react';

/**
 * A full-width section of the home page that behaves like a sheet of paper: it rises over the section before it,
 * and holds still at its own end while the next one covers it. Scrolling stays native, nothing is hijacked.
 *
 * The page works without this script. It only tells the CSS how tall the sheet is, so a long sheet
 * scrolls to its end before it holds. Effects are under "Sheets" in index.css.
 */
export function Sheet({ id, tone, children }: { id?: string; tone: 'tint' | 'plain' | 'play'; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const sheet = ref.current!;
    const observer = new ResizeObserver(() => sheet.style.setProperty('--height', `${sheet.offsetHeight}px`));
    observer.observe(sheet);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* The anchor sits outside the sheet, because a held sheet reports a shifted position. */}
      {id && <div id={id} className="md:-scroll-mt-[96px]" />}
      <section ref={ref} className={`sheet sheet-${tone}`}>
        <div className="sheet-body">{children}</div>
      </section>
    </>
  );
}
