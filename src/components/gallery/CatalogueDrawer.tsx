import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { GalleryStation, Lang } from '../../types/portfolio';
import { GALLERY_STATIONS, UI_COPY } from '../../data/portfolioData';
import { EASE_EXPO, EASE_EXIT } from '../motion/MotionPrimitives';

interface CatalogueDrawerProps {
  open: boolean;
  lang: Lang;
  activeIndex: number;
  onClose: () => void;
  onSelectFromCatalogue: (station: GalleryStation, index: number) => void;
}

export function CatalogueDrawer({
  open,
  lang,
  activeIndex,
  onClose,
  onSelectFromCatalogue,
}: CatalogueDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={UI_COPY.gallery.catalogueTitle[lang]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_EXIT }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.36, ease: EASE_EXPO }}
            className="flex max-h-[88vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-[26px] border"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--line-strong)',
              boxShadow: 'var(--shadow-float)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between gap-4 border-b px-6 py-4 sm:px-8"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--line)',
              }}
            >
              <div>
                <h2 className="font-display text-[20px] font-bold text-[var(--ink)]">
                  {UI_COPY.gallery.catalogueTitle[lang]}
                </h2>
                <p className="m-0 mt-0.5 text-[13px] text-[var(--ink-secondary)]">
                  {UI_COPY.gallery.catalogueSubtitle[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close catalogue"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border text-[var(--ink)] hover:bg-[var(--surface-raised)]"
                style={{ borderColor: 'var(--line)' }}
              >
                <X size={17} />
              </button>
            </div>

            {/* Grid of all 10 exhibition frames */}
            <div className="grid grid-cols-1 gap-4 overflow-y-auto p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-3">
              {GALLERY_STATIONS.map((st, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => onSelectFromCatalogue(st, idx)}
                    className="group flex flex-col overflow-hidden rounded-[18px] border text-start transition-colors hover:border-[var(--accent)]"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: isCurrent ? 'var(--accent)' : 'var(--line)',
                    }}
                  >
                    <div
                      className="relative aspect-[16/10] w-full overflow-hidden"
                      style={{ backgroundColor: 'var(--surface-well)' }}
                    >
                      {st.artworkSrc ? (
                        <img
                          src={st.artworkSrc}
                          alt={st.title[lang]}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between p-4"
                          style={{
                            backgroundColor:
                              st.proceduralArt === 'cv-poster' ? '#fcfbf8' : '#0f1d1a',
                            color: st.proceduralArt === 'cv-poster' ? '#0f172a' : '#f4f1ea',
                          }}
                        >
                          <span className="font-mono-data text-[11px] opacity-70">
                            {st.categoryTag[lang]}
                          </span>
                          <span className="font-display text-[18px] font-extrabold">
                            {st.title[lang]}
                          </span>
                        </div>
                      )}
                      <span
                        className="absolute start-3 top-3 rounded-full px-2.5 py-0.5 font-mono-data text-[11px] font-bold backdrop-blur-md"
                        style={{
                          backgroundColor: 'rgba(11,12,14,0.72)',
                          color: '#ffffff',
                        }}
                      >
                        {st.indexLabel}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="text-[11.5px] font-medium text-[var(--ink-muted)]">
                          {st.duration[lang]}
                        </div>
                        <div className="mt-1 font-display text-[15.5px] font-bold text-[var(--ink)]">
                          {st.title[lang]}
                        </div>
                        <p className="m-0 mt-1 line-clamp-2 text-[12.5px] text-[var(--ink-secondary)]">
                          {st.plaqueSummary[lang]}
                        </p>
                      </div>
                      <div
                        className="mt-3 flex items-center justify-between border-t pt-2.5 text-[12px] font-bold"
                        style={{
                          borderColor: 'var(--line)',
                          color: 'var(--accent)',
                        }}
                      >
                        <span>{st.cursorLabel[lang]}</span>
                        <ArrowUpRight size={14} />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
