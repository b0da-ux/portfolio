import type { SVGProps } from 'react';

// Shapes from Tabler Icons (MIT), inlined so the build does not load the whole set.
const icon = (paths: string[]) =>
  function Icon({ size = 24, className = '', ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} {...props}>
        {paths.map((d) => <path key={d} d={d} />)}
      </svg>
    );
  };

export const IconArrowsHorizontal = icon(['M7 8l-4 4l4 4', 'M17 8l4 4l-4 4', 'M3 12l18 0']);
export const IconDownload = icon(['M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2', 'M7 11l5 5l5 -5', 'M12 4l0 12']);
export const IconArrowLeft = icon(['M5 12l14 0', 'M5 12l6 6', 'M5 12l6 -6']);
export const IconArrowRight = icon(['M5 12l14 0', 'M13 18l6 -6', 'M13 6l6 6']);
export const IconBrandLinkedin = icon(['M8 11v5', 'M8 8v.01', 'M12 16v-5', 'M16 16v-3a2 2 0 1 0 -4 0', 'M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4l0 -10']);
export const IconBrandWhatsapp = icon(['M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9', 'M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1']);
export const IconBrandBehance = icon(['M3 18v-12h4.5a3 3 0 0 1 0 6a3 3 0 0 1 0 6h-4.5', 'M3 12l4.5 0', 'M14 13h7a3.5 3.5 0 0 0 -7 0v2a3.5 3.5 0 0 0 6.64 1', 'M16 6l3 0']);
