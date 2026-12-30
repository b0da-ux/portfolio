import React from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { FileText, Mail } from 'lucide-react';
import { GalleryStation, Lang, Theme } from '../../types/portfolio';
import { GALLERY_STATIONS, PROFILE } from '../../data/portfolioData';
import { EASE_EXPO } from '../motion/MotionPrimitives';

interface MobileGallery3DProps {
  lang: Lang;
  theme: Theme;
  activeIndex: number;
  onActiveChange: (index: number) => void;
  onSelectStation: (station: GalleryStation) => void;
}

/**
 * Mobile 60fps Neo-Islamic Ottoman Mashrabiya Swipe Gallery
 */
export function MobileGallery3D({
  lang,
  theme,
  activeIndex,
  onActiveChange,
  onSelectStation,
}: MobileGallery3DProps) {
  const station = GALLERY_STATIONS[activeIndex] ?? GALLERY_STATIONS[0];
  const total = GALLERY_STATIONS.length;
  const isLight = theme === 'light';

  const step = (delta: number) => {
    onActiveChange((activeIndex + delta + total) % total);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const dirFactor = lang === 'ar' ? -1 : 1;
    if (info.offset.x * dirFactor < -45) {
      step(1);
    } else if (info.offset.x * dirFactor > 45) {
      step(-1);
    }
  };

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-44"
      style={{
        background: isLight
          ? 'radial-gradient(ellipse 95% 44% at 50% 0%, #faf5ea 0%, #e7decb 54%, #cfc3ae 100%)'
          : 'radial-gradient(ellipse 95% 44% at 50% 0%, #2b384e 0%, #1c2331 54%, #121721 100%)',
      }}
    >
      {/* Subtle geometric wall grid atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: isLight
            ? 'radial-gradient(circle at 50% 24%, rgba(180,136,62,0.18), transparent 65%)'
            : 'radial-gradient(circle at 50% 24%, rgba(224,180,103,0.22), transparent 65%)',
        }}
      />

      {/* Reflective honed floor band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[31%]"
        style={{
          background: isLight
            ? 'linear-gradient(to bottom, rgba(162,148,128,0.28), rgba(138,124,104,0.52))'
            : 'linear-gradient(to bottom, rgba(30,38,52,0.55), rgba(16,20,28,0.92))',
          borderTop: isLight
            ? '2px solid rgba(180,136,62,0.5)'
            : '2px solid rgba(224,180,103,0.34)',
        }}
      />

      {/* Swipeable Ottoman Pointed-Arch Mashrabiya Window */}
      <div
        className="relative z-10 flex w-full max-w-[356px] flex-col items-center"
        style={{ perspective: 1100 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={station.id}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.22}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, scale: 0.92, rotateY: lang === 'ar' ? -14 : 14 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.92, rotateY: lang === 'ar' ? 14 : -14 }}
            transition={{ duration: 0.36, ease: EASE_EXPO }}
            onClick={() => onSelectStation(station)}
            className="w-full cursor-pointer select-none"
          >
            {/* Ottoman Arch Crown SVG above window */}
            <svg
              viewBox="0 0 360 72"
              className="mx-auto -mb-[2px] block w-[92%]"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="mobArchGlow" cx="50%" cy="65%" r="65%">
                  <stop offset="0%" stopColor={isLight ? '#fff7e0' : '#f4c774'} />
                  <stop offset="100%" stopColor={isLight ? '#d5be96' : '#354356'} />
                </radialGradient>
              </defs>
              <path
                d="M12 72 L12 52 C12 24 108 12 180 4 C252 12 348 24 348 52 L348 72 Z"
                fill="url(#mobArchGlow)"
                stroke={isLight ? '#b4883e' : '#e0b467'}
                strokeWidth="3"
              />
              {/* Delicate geometric star ornament in arch center */}
              <polygon
                points="180,22 186,36 200,42 186,48 180,62 174,48 160,42 174,36"
                fill={isLight ? 'rgba(15,104,83,0.28)' : 'rgba(20,24,33,0.45)'}
                stroke={isLight ? '#4a3120' : '#f4cb7d'}
                strokeWidth="1.6"
              />
            </svg>

            {/* Carved Cedarwood & Brass Window Frame */}
            <div
              className="overflow-hidden rounded-b-[14px] rounded-t-[6px] p-2.5"
              style={{
                backgroundColor: isLight ? '#4a3120' : '#352418',
                border: `2px solid ${isLight ? '#b88c42' : '#e0b467'}`,
                boxShadow: isLight
                  ? '0 26px 48px -16px rgba(32,24,14,0.34)'
                  : '0 28px 60px -14px rgba(0,0,0,0.72)',
              }}
            >
              <div
                className="overflow-hidden rounded-[6px] p-1"
                style={{ backgroundColor: isLight ? '#faf5ea' : '#1b2230' }}
              >
                {station.artworkSrc ? (
                  <img
                    src={station.artworkSrc}
                    alt={station.title[lang]}
                    className={`w-full rounded-[4px] object-cover ${
                      station.aspect < 1 ? 'aspect-[4/4.3] object-top' : 'aspect-[16/10.5]'
                    }`}
                  />
                ) : station.proceduralArt === 'cv-poster' ? (
                  <div className="flex aspect-[4/4.3] flex-col justify-between rounded-[4px] bg-[#fbf7ef] p-5 text-[#14171a]">
                    <div>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f6853]/12 text-[#0f6853]">
                        <FileText size={20} />
                      </div>
                      <div className="mt-3 font-display text-[21px] font-extrabold leading-tight">
                        {PROFILE.name[lang]}
                      </div>
                      <div className="mt-1 text-[12px] font-semibold text-[#0f6853]">
                        {PROFILE.shortRole[lang]}
                      </div>
                    </div>
                    <div className="space-y-1.5 border-t border-black/10 pt-3 text-[12px] text-[#4f483e]">
                      <div>• Bench HR — 100+ Saudi Companies</div>
                      <div>• Google UX Professional Certificate</div>
                      <div>• B.Sc. MIS · Figma · AI Workflow</div>
                    </div>
                  </div>
                ) : (
                  <div className="flex aspect-[16/10.5] flex-col justify-between rounded-[4px] bg-[#0e221e] p-5 text-[#faf5ea]">
                    <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold text-[#e4b96c]">
                      <Mail size={14} />
                      <span>{PROFILE.email}</span>
                    </div>
                    <div className="font-display text-[21px] font-extrabold leading-tight">
                      {lang === 'ar'
                        ? 'خلّينا نبني منتج استثنائي.'
                        : 'Let’s craft something lasting.'}
                    </div>
                    <div className="font-mono-data text-[11.5px] text-[#c5d4ce]" dir="ltr">
                      {PROFILE.phoneDisplay} · behance.net/b0da
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Clean subtle swipe hint below arched window (info lives once in bottom HUD) */}
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 text-[12px] font-medium text-[var(--ink-secondary)]">
          {lang === 'ar'
            ? 'اسحب للتنقل بين النوافذ · اضغط على النافذة للتقريب'
            : 'Swipe between arches · Tap window to zoom in'}
        </div>
      </div>
    </div>
  );
}
