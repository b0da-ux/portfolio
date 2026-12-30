import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IconX,
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconChevronLeft,
  IconChevronRight,
  IconMaximize,
  IconExternalLink,
  IconDownload,
  IconAward,
  IconBriefcase,
  IconSchool,
  IconMapPin,
  IconDeviceMobile,
  IconSparkles,
} from '@tabler/icons-react';
import { GalleryStation, Lang } from '../../types/portfolio';
import {
  EDUCATION,
  EXPERIENCE,
  GALLERY_STATIONS,
  PROCESS_STAGES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  UI_COPY,
} from '../../data/portfolioData';
import { EASE_EXPO, EASE_EXIT } from '../motion/MotionPrimitives';
import { BenchEcosystem } from '../BenchEcosystem';
import { ContactHub } from '../ContactHub';

interface ExhibitOverlayProps {
  station: GalleryStation | null;
  lang: Lang;
  emailCopied: boolean;
  onClose: () => void;
  onNavigateStation: (station: GalleryStation, index: number) => void;
  onZoomImage: (src: string, caption: string) => void;
  onCopyEmail: () => void;
  onOpenPrintCv: () => void;
}

export function ExhibitOverlay({
  station,
  lang,
  emailCopied,
  onClose,
  onNavigateStation,
  onZoomImage,
  onCopyEmail,
  onOpenPrintCv,
}: ExhibitOverlayProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [stageIdx, setStageIdx] = useState(0);

  const project =
    station?.kind === 'project' && station.projectId
      ? PROJECTS.find((p) => p.id === station.projectId) ?? null
      : null;

  // Build interactive Top Stage Real-UI Slide Deck for the active project
  const stageSlides = useMemo(() => {
    if (!project) return [];
    const slides: { src: string; label: string; isPhone?: boolean }[] = [
      { src: project.cover, label: project.shortTitle[lang] },
    ];
    if (project.phones && project.phones.length > 0) {
      project.phones.forEach((ph) => {
        slides.push({ src: ph.src, label: ph.title[lang], isPhone: true });
      });
    } else if (project.gallery && project.gallery.length > 0) {
      project.gallery.forEach((g) => {
        if (g.src !== project.cover) {
          slides.push({ src: g.src, label: g.caption[lang] });
        }
      });
    }
    return slides;
  }, [project, lang]);

  const goPrevSlide = () => {
    if (stageSlides.length <= 1) return;
    setStageIdx((prev) => (prev - 1 + stageSlides.length) % stageSlides.length);
  };

  const goNextSlide = () => {
    if (stageSlides.length <= 1) return;
    setStageIdx((prev) => (prev + 1) % stageSlides.length);
  };

  useEffect(() => {
    setStageIdx(0);
    if (!station) return;
    scrollRef.current?.scrollTo({ top: 0 });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [station, onClose]);

  useEffect(() => {
    if (!station || stageSlides.length <= 1) return;
    const onSlideKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setStageIdx((prev) =>
          lang === 'ar'
            ? (prev - 1 + stageSlides.length) % stageSlides.length
            : (prev + 1) % stageSlides.length
        );
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setStageIdx((prev) =>
          lang === 'ar'
            ? (prev + 1) % stageSlides.length
            : (prev - 1 + stageSlides.length) % stageSlides.length
        );
      }
    };
    window.addEventListener('keydown', onSlideKey);
    return () => window.removeEventListener('keydown', onSlideKey);
  }, [station, stageSlides.length, lang]);

  const currentIdx = station
    ? GALLERY_STATIONS.findIndex((s) => s.id === station.id)
    : -1;
  const total = GALLERY_STATIONS.length;
  const prevIdx = currentIdx >= 0 ? (currentIdx - 1 + total) % total : 0;
  const nextIdx = currentIdx >= 0 ? (currentIdx + 1) % total : 0;

  const activeSlide = stageSlides[stageIdx] ?? stageSlides[0];

  return (
    <AnimatePresence>
      {station && (
        <motion.div
          key="exhibit-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={station.title[lang]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_EXIT }}
          onClick={onClose}
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/55 backdrop-blur-md sm:items-center sm:p-4 lg:p-6"
        >
          <motion.div
            key={station.id}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 26, scale: 0.965 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.975 }}
            transition={{ duration: 0.38, ease: EASE_EXPO }}
            className="relative flex max-h-[93vh] w-full max-w-[1220px] flex-col overflow-hidden rounded-t-[28px] border sm:rounded-[28px]"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--hud-border)',
              boxShadow: 'var(--shadow-float)',
            }}
          >
            {/* ===============================================================
                ARCHITECTURAL MONOGRAPH TOP BAR (Pinned outside scroll container!)
               =============================================================== */}
            <div
              className="z-20 flex shrink-0 items-center justify-between gap-3 border-b px-5 py-3.5 backdrop-blur-xl sm:px-9"
              style={{
                backgroundColor: 'var(--hud-bg)',
                borderColor: 'var(--line)',
              }}
            >
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[13px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--line)',
                }}
              >
                {lang === 'ar' ? (
                  <IconArrowRight size={15} stroke={1.75} />
                ) : (
                  <IconArrowLeft size={15} stroke={1.75} />
                )}
                <span>{UI_COPY.gallery.returnGallery[lang]}</span>
              </button>

              {/* Center Exhibit Seal */}
              <div className="hidden items-center gap-2.5 text-[12.5px] font-semibold sm:flex">
                <span
                  className="inline-block h-2 w-2 rotate-45"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
                <span className="font-mono-data text-[var(--accent)]">
                  {lang === 'ar' ? `لوحة ${station.indexLabel}` : `EXHIBIT ${station.indexLabel}`}
                </span>
                <span className="text-[var(--ink-muted)]">/</span>
                <span className="text-[var(--ink)]">{station.title[lang]}</span>
              </div>

              <div className="flex items-center gap-2">
                {project?.behanceUrl && (
                  <a
                    href={project.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-bold no-underline transition-opacity hover:opacity-90 sm:inline-flex"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    <span>{UI_COPY.caseDrawer.openBehance[lang]}</span>
                    <IconArrowUpRight size={15} stroke={1.85} />
                  </a>
                )}
                {station.kind === 'cv' && (
                  <a
                    href={PROFILE.cvPdfPath}
                    download="Abdelrahman_Ghanem_CV.pdf"
                    className="hidden items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-bold no-underline sm:inline-flex"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    <IconDownload size={15} stroke={1.85} />
                    <span>PDF</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={UI_COPY.caseDrawer.close[lang]}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border text-[var(--ink)] hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--line)',
                  }}
                >
                  <IconX size={17} stroke={1.75} />
                </button>
              </div>
            </div>

            {/* Inner Scrollable Exhibit Body — keeps scrollbar strictly INSIDE the rounded modal! */}
            <div ref={scrollRef} className="modal-scroll min-h-0 flex-1 overflow-y-auto">

            {/* ===============================================================
                EXHIBIT KIND 1: ARTIST PORTRAIT / ABOUT ME
               =============================================================== */}
            {station.kind === 'about' && (
              <div className="px-5 py-8 sm:px-10 sm:py-10">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div
                      className="overflow-hidden rounded-[22px] border p-2"
                      style={{
                        borderColor: 'var(--hud-border)',
                        backgroundColor: 'var(--surface)',
                      }}
                    >
                      <img
                        src={PROFILE.portrait}
                        alt={PROFILE.name[lang]}
                        className="aspect-[4/4.5] w-full rounded-[16px] object-cover object-top"
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[var(--accent)]">
                      <IconMapPin size={15} stroke={1.75} />
                      <span>{PROFILE.location[lang]}</span>
                      <span>·</span>
                      <span>{PROFILE.availability[lang]}</span>
                    </div>
                    <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
                      {PROFILE.name[lang]}
                    </h2>
                    <p className="mt-2 text-[15.5px] font-semibold text-[var(--ink-secondary)]">
                      {PROFILE.role[lang]}
                    </p>
                    <p className="mt-4 text-[15.5px] leading-[1.75] text-[var(--ink-secondary)]">
                      {PROFILE.bio[lang]}
                    </p>

                    <dl
                      className="mt-6 grid grid-cols-3 gap-4 border-y py-4"
                      style={{ borderColor: 'var(--line)' }}
                    >
                      <div>
                        <dd className="m-0 font-display text-[26px] font-bold text-[var(--ink)]">
                          <bdi dir="ltr">2+</bdi>
                        </dd>
                        <dt className="text-[12px] text-[var(--ink-muted)]">
                          {lang === 'ar' ? 'سنوات خبرة' : 'Years Exp.'}
                        </dt>
                      </div>
                      <div>
                        <dd className="m-0 font-display text-[26px] font-bold text-[var(--ink)]">
                          <bdi dir="ltr">100+</bdi>
                        </dd>
                        <dt className="text-[12px] text-[var(--ink-muted)]">
                          {lang === 'ar' ? 'شركة على Bench' : 'Saudi Companies'}
                        </dt>
                      </div>
                      <div>
                        <dd className="m-0 font-display text-[26px] font-bold text-[var(--ink)]">
                          164
                        </dd>
                        <dt className="text-[12px] text-[var(--ink-muted)]">
                          {lang === 'ar' ? 'مكون بالنظام' : 'DS Components'}
                        </dt>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigateStation(GALLERY_STATIONS[8], 8)}
                        className="rounded-full px-5 py-2.5 text-[14px] font-bold"
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-ink)',
                        }}
                      >
                        {lang === 'ar' ? 'عرض الـ CV الكامل' : 'Inspect Full CV'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigateStation(GALLERY_STATIONS[9], 9)}
                        className="rounded-full border px-5 py-2.5 text-[14px] font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--line)',
                        }}
                      >
                        {lang === 'ar' ? 'تواصل معي' : 'Get in Touch'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* 4-Stage Product Design Process */}
                <div className="mt-12">
                  <h3 className="font-display text-[20px] font-bold text-[var(--ink)]">
                    {lang === 'ar' ? 'منهجيتي في تصميم المنتجات' : 'How I Design & Ship Products'}
                  </h3>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {PROCESS_STAGES.map((stage) => (
                      <div
                        key={stage.step}
                        className="rounded-[18px] border p-5"
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--line)',
                        }}
                      >
                        <span className="font-mono-data text-[12px] font-bold text-[var(--accent)]">
                          {stage.step}
                        </span>
                        <h4 className="mt-2 font-display text-[16.5px] font-bold text-[var(--ink)]">
                          {stage.title[lang]}
                        </h4>
                        <p className="m-0 mt-2 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                          {stage.body[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ===============================================================
                EXHIBIT KIND 2: REDESIGNED OTTOMAN-EDITORIAL CASE STUDY FOLIO
                Asymmetric Split Stage + Interactive Real-UI Switcher + Magazine Spread
               =============================================================== */}
            {project && (
              <div className="px-5 py-7 sm:px-10 sm:py-10">
                {/* 1. Asymmetric Split Hero Stage: Story Left (5 cols) | Live Real-UI Vitrine Right (7 cols) */}
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Editorial Story Lead */}
                  <div className="flex flex-col justify-between lg:col-span-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-semibold">
                        <span
                          className="rounded-full px-3 py-1"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)',
                          }}
                        >
                          {project.duration[lang]}
                        </span>
                        <span className="text-[var(--ink-muted)]">·</span>
                        <span className="text-[var(--ink-muted)]">
                          {project.clientOrType[lang]}
                        </span>
                      </div>

                      <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
                        {project.title[lang]}
                      </h2>

                      <p className="mt-4 text-[15.5px] leading-[1.72] text-[var(--ink-secondary)]">
                        {project.summary[lang]}
                      </p>

                      {/* Architectural 2×2 Spec Ledger */}
                      <dl
                        className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4 border-y py-5"
                        style={{ borderColor: 'var(--line)' }}
                      >
                        <div>
                          <dt className="text-[11.5px] font-semibold tracking-[0.05em] text-[var(--ink-muted)] uppercase">
                            {UI_COPY.caseDrawer.metaRole[lang]}
                          </dt>
                          <dd className="m-0 mt-1 text-[13.5px] font-bold text-[var(--ink)]">
                            {project.role[lang]}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11.5px] font-semibold tracking-[0.05em] text-[var(--ink-muted)] uppercase">
                            {UI_COPY.caseDrawer.metaPlatform[lang]}
                          </dt>
                          <dd className="m-0 mt-1 text-[13.5px] font-bold text-[var(--ink)]">
                            {project.platform[lang]}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11.5px] font-semibold tracking-[0.05em] text-[var(--ink-muted)] uppercase">
                            {UI_COPY.caseDrawer.metaDuration[lang]}
                          </dt>
                          <dd className="m-0 mt-1 text-[13.5px] font-bold text-[var(--ink)]">
                            {project.duration[lang]}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11.5px] font-semibold tracking-[0.05em] text-[var(--ink-muted)] uppercase">
                            {lang === 'ar' ? 'الأدوات' : 'Tools'}
                          </dt>
                          <dd className="m-0 mt-1 text-[13.5px] font-bold text-[var(--ink)]">
                            {project.tools.slice(0, 3).join(' · ')}
                          </dd>
                        </div>
                      </dl>

                      {/* Impact / Proof Highlights */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.metrics.map((m, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-semibold text-[var(--ink)]"
                            style={{
                              backgroundColor: 'var(--surface)',
                              borderColor: 'var(--line)',
                            }}
                          >
                            <IconSparkles size={13} stroke={1.75} style={{ color: 'var(--accent)' }} />
                            <span>{m[lang]}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Primary Action Row */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      {project.behanceUrl && (
                        <a
                          href={project.behanceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-[13.5px] font-bold no-underline transition-opacity hover:opacity-90"
                          style={{
                            backgroundColor: 'var(--accent)',
                            color: 'var(--accent-ink)',
                          }}
                        >
                          <span>{UI_COPY.caseDrawer.openBehance[lang]}</span>
                          <IconExternalLink size={15} stroke={1.85} />
                        </a>
                      )}
                      {activeSlide && (
                        <button
                          type="button"
                          onClick={() => onZoomImage(activeSlide.src, activeSlide.label)}
                          className="inline-flex h-11 items-center gap-2 rounded-full border px-4 text-[13.5px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                          style={{
                            backgroundColor: 'var(--surface)',
                            borderColor: 'var(--line)',
                          }}
                        >
                          <IconMaximize size={15} stroke={1.75} />
                          <span>{lang === 'ar' ? 'تكبير الشاشة' : 'Inspect Fullscreen'}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Interactive Real-UI Vitrine Stage (7 cols) */}
                  <div className="lg:col-span-7">
                    <div
                      className="overflow-hidden rounded-[24px] border"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--hud-border)',
                        boxShadow: 'var(--shadow-card)',
                      }}
                    >
                      {/* Stage Viewport */}
                      <div
                        className="relative flex aspect-[16/10.5] w-full items-center justify-center overflow-hidden"
                        style={{
                          backgroundColor:
                            project.id === 'fitzone' ? '#ffffff' : 'var(--surface-well)',
                        }}
                      >
                        {activeSlide && (
                          <motion.img
                            key={activeSlide.src}
                            src={activeSlide.src}
                            alt={activeSlide.label}
                            initial={{ opacity: 0.2, scale: 0.99 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.22, ease: EASE_EXPO }}
                            onClick={() => onZoomImage(activeSlide.src, activeSlide.label)}
                            className={`h-full w-full cursor-zoom-in ${
                              stageIdx === 0 && project.id === 'evo'
                                ? 'object-cover'
                                : 'object-contain p-2'
                            }`}
                          />
                        )}

                        {stageSlides.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={goPrevSlide}
                              aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous slide'}
                              className="absolute start-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:bg-black/80"
                            >
                              {lang === 'ar' ? (
                                <IconChevronRight size={20} stroke={1.85} />
                              ) : (
                                <IconChevronLeft size={20} stroke={1.85} />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={goNextSlide}
                              aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next slide'}
                              className="absolute end-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:bg-black/80"
                            >
                              {lang === 'ar' ? (
                                <IconChevronLeft size={20} stroke={1.85} />
                              ) : (
                                <IconChevronRight size={20} stroke={1.85} />
                              )}
                            </button>
                          </>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            activeSlide && onZoomImage(activeSlide.src, activeSlide.label)
                          }
                          aria-label={lang === 'ar' ? 'تكبير الصورة' : 'Zoom fullscreen'}
                          className="absolute end-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-black/85"
                        >
                          <IconMaximize size={16} stroke={1.75} />
                        </button>
                      </div>

                      {/* Stage Caption + Slide Navigation + Real Screen Switcher Strip */}
                      <div
                        className="border-t px-4 py-3.5 sm:px-5"
                        style={{ borderColor: 'var(--line)' }}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex min-w-0 items-center gap-2 text-[12.5px] font-semibold text-[var(--ink)]">
                            <IconDeviceMobile size={15} stroke={1.75} style={{ color: 'var(--accent)' }} />
                            <span className="truncate">{activeSlide?.label}</span>
                          </span>
                          {stageSlides.length > 1 && (
                            <div className="flex shrink-0 items-center gap-2">
                              <span className="font-mono-data text-[11.5px] text-[var(--ink-muted)]">
                                {String(stageIdx + 1).padStart(2, '0')} / {String(stageSlides.length).padStart(2, '0')}
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={goPrevSlide}
                                  aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous slide'}
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]"
                                  style={{ borderColor: 'var(--line)' }}
                                >
                                  {lang === 'ar' ? (
                                    <IconChevronRight size={15} stroke={1.75} />
                                  ) : (
                                    <IconChevronLeft size={15} stroke={1.75} />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={goNextSlide}
                                  aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next slide'}
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]"
                                  style={{ borderColor: 'var(--line)' }}
                                >
                                  {lang === 'ar' ? (
                                    <IconChevronLeft size={15} stroke={1.75} />
                                  ) : (
                                    <IconChevronRight size={15} stroke={1.75} />
                                  )}
                                </button>
                              </div>
                            </div>
                          )}
                        </div>

                        {stageSlides.length > 1 && (
                          <div className="no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto pb-0.5">
                            {stageSlides.map((slide, idx) => {
                              const isActive = idx === stageIdx;
                              return (
                                <button
                                  key={slide.src}
                                  type="button"
                                  onClick={() => setStageIdx(idx)}
                                  className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border transition-all duration-200"
                                  style={{
                                    borderColor: isActive ? 'var(--accent)' : 'var(--line)',
                                    opacity: isActive ? 1 : 0.58,
                                    boxShadow: isActive ? '0 0 0 1px var(--accent)' : 'none',
                                  }}
                                >
                                  <img
                                    src={slide.src}
                                    alt={slide.label}
                                    className="h-full w-full object-cover object-top"
                                    loading="lazy"
                                  />
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Magazine Diptych: Overview & Context vs. The Challenge */}
                <div
                  className="mt-12 grid grid-cols-1 gap-8 border-t pt-10 md:grid-cols-2 md:gap-12"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <div>
                    <span className="font-mono-data text-[11.5px] font-bold tracking-[0.1em] text-[var(--accent)] uppercase">
                      01 · {UI_COPY.caseDrawer.overview[lang]}
                    </span>
                    <div className="mt-3.5 space-y-3.5 text-[15px] leading-[1.78] text-[var(--ink-secondary)]">
                      {project.overview.map((p, i) => (
                        <p key={i} className="m-0">
                          {p[lang]}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div
                    className="md:border-s md:ps-10"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <span className="font-mono-data text-[11.5px] font-bold tracking-[0.1em] text-[var(--accent)] uppercase">
                      02 · {UI_COPY.caseDrawer.challenge[lang]}
                    </span>
                    <p className="m-0 mt-3.5 text-[15px] leading-[1.78] text-[var(--ink-secondary)]">
                      {project.challenge[lang]}
                    </p>
                  </div>
                </div>

                {/* 3. Design Decisions Architectural Strip */}
                <div
                  className="mt-10 rounded-[24px] border p-6 sm:p-8"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--line)',
                  }}
                >
                  <h3 className="m-0 font-display text-[19px] font-bold text-[var(--ink)]">
                    {UI_COPY.caseDrawer.approach[lang]}
                  </h3>
                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
                    {project.approach.map((step, i) => (
                      <div key={i} className="relative">
                        <span className="font-mono-data text-[12px] font-bold text-[var(--accent)]">
                          0{i + 1}
                        </span>
                        <h4 className="mt-2 font-display text-[16.5px] font-bold text-[var(--ink)]">
                          {step.title[lang]}
                        </h4>
                        <p className="m-0 mt-2 text-[14px] leading-[1.7] text-[var(--ink-secondary)]">
                          {step.body[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. EVO 3-Screen Mobile Flow */}
                {project.phones && project.phones.length > 0 && (
                  <div className="mt-12">
                    <h3 className="font-display text-[20px] font-bold text-[var(--ink)]">
                      {UI_COPY.caseDrawer.flowScreens[lang]}
                    </h3>
                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                      {project.phones.map((ph, i) => (
                        <figure key={i} className="m-0 flex flex-col items-center text-center">
                          <button
                            type="button"
                            onClick={() => onZoomImage(ph.src, ph.title[lang])}
                            className="group w-full max-w-[260px] overflow-hidden rounded-[28px] border p-2 transition-colors hover:border-[var(--accent)]"
                            style={{
                              backgroundColor: '#0c111d',
                              borderColor: 'var(--line-strong)',
                            }}
                          >
                            <img
                              src={ph.src}
                              alt={ph.title[lang]}
                              className="w-full rounded-[20px] transition-transform duration-500 group-hover:scale-[1.02]"
                              loading="lazy"
                            />
                          </button>
                          <figcaption className="mt-3.5">
                            <span className="block font-display text-[15.5px] font-bold text-[var(--ink)]">
                              {ph.title[lang]}
                            </span>
                            <span className="mt-1 block max-w-[30ch] text-[13px] text-[var(--ink-secondary)]">
                              {ph.caption[lang]}
                            </span>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. EVO 4 Native-Vector Ride Categories */}
                {project.cars && project.cars.length > 0 && (
                  <div className="mt-12">
                    {project.galleryTitle && (
                      <h3 className="font-display text-[20px] font-bold text-[var(--ink)]">
                        {project.galleryTitle[lang]}
                      </h3>
                    )}
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {project.cars.map((car, i) => (
                        <div
                          key={i}
                          className="flex flex-col justify-between rounded-[18px] border p-4"
                          style={{
                            backgroundColor: 'var(--surface)',
                            borderColor: car.popular ? 'var(--accent)' : 'var(--line)',
                          }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-[16px] font-bold text-[var(--ink)]">
                              {car.name[lang]}
                            </span>
                            <span
                              className="font-mono-data text-[15px] font-bold"
                              style={{ color: 'var(--accent)' }}
                            >
                              {car.price} {lang === 'ar' ? 'ر.س' : 'SAR'}
                            </span>
                          </div>
                          <div
                            className="my-4 flex h-[116px] items-center justify-center rounded-2xl border bg-white px-5 py-4"
                            style={{ borderColor: 'var(--line)' }}
                          >
                            <img
                              src={car.src}
                              alt={car.name[lang]}
                              className="h-[76px] w-[160px] max-w-full object-contain"
                            />
                          </div>
                          <div className="text-[12.5px] font-medium text-[var(--ink-secondary)]">
                            {car.subtitle[lang]}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. Full Original UI Screens Gallery */}
                {project.gallery && project.gallery.length > 0 && (
                  <div className="mt-12">
                    {project.galleryTitle && (
                      <h3 className="font-display text-[20px] font-bold text-[var(--ink)]">
                        {project.galleryTitle[lang]}
                      </h3>
                    )}
                    <div
                      className={`mt-5 grid grid-cols-1 gap-5 ${
                        project.galleryColumns === 4
                          ? 'sm:grid-cols-2 lg:grid-cols-4'
                          : project.galleryColumns === 3
                            ? 'sm:grid-cols-2 lg:grid-cols-3'
                            : project.galleryColumns === 2
                              ? 'sm:grid-cols-2'
                              : ''
                      }`}
                    >
                      {project.gallery.map((g, i) => (
                        <figure
                          key={i}
                          className="group m-0 overflow-hidden rounded-[20px] border transition-colors hover:border-[var(--accent)]"
                          style={{
                            backgroundColor: 'var(--surface)',
                            borderColor: 'var(--line)',
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => onZoomImage(g.src, g.caption[lang])}
                            className="block w-full overflow-hidden"
                            style={{ backgroundColor: 'var(--surface-well)' }}
                          >
                            <img
                              src={g.src}
                              alt={g.caption[lang]}
                              loading="lazy"
                              className={`w-full transition-transform duration-500 group-hover:scale-[1.02] ${
                                project.galleryColumns === 1
                                  ? 'max-h-[480px] object-contain p-4'
                                  : project.galleryColumns === 4
                                    ? 'h-[360px] object-contain p-2.5'
                                    : 'h-[320px] object-contain p-3'
                              }`}
                            />
                          </button>
                          <figcaption
                            className="flex items-center justify-between gap-3 border-t px-4 py-3 text-[12.5px] font-semibold text-[var(--ink-secondary)]"
                            style={{ borderColor: 'var(--line)' }}
                          >
                            <span>{g.caption[lang]}</span>
                            <IconMaximize size={14} stroke={1.75} className="shrink-0 opacity-60" />
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* ===============================================================
                EXHIBIT KIND 3: BENCH HR 8 APP STORE SCREENS + LIVE DS SANDBOX
               =============================================================== */}
            {station.kind === 'bench-ecosystem' && (
              <div className="relative z-0">
                <BenchEcosystem lang={lang} onZoomImage={onZoomImage} />
              </div>
            )}

            {/* ===============================================================
                EXHIBIT KIND 4: CURRICULUM VITAE & EXPERIENCE
               =============================================================== */}
            {station.kind === 'cv' && (
              <div className="px-5 py-8 sm:px-10 sm:py-10">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2 className="font-display text-[clamp(1.85rem,3.8vw,2.75rem)] font-extrabold tracking-[-0.03em] text-[var(--ink)]">
                      {lang === 'ar' ? 'السيرة الذاتية والخبرات' : 'Curriculum Vitae & Credentials'}
                    </h2>
                    <p className="m-0 mt-2 max-w-[60ch] text-[15px] text-[var(--ink-secondary)]">
                      {PROFILE.bio[lang]}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={onOpenPrintCv}
                      className="rounded-full border px-4 py-2 text-[13.5px] font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--line)',
                      }}
                    >
                      {lang === 'ar' ? 'معاينة للطباعة' : 'Print-Ready Sheet'}
                    </button>
                    <a
                      href={PROFILE.cvPdfPath}
                      download="Abdelrahman_Ghanem_CV.pdf"
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-[13.5px] font-bold no-underline"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-ink)',
                      }}
                    >
                      <IconDownload size={16} stroke={1.85} />
                      <span>{lang === 'ar' ? 'تحميل PDF' : 'Download PDF'}</span>
                    </a>
                  </div>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="space-y-6 lg:col-span-7">
                    <div className="flex items-center gap-2 text-[14px] font-bold text-[var(--ink)]">
                      <IconBriefcase size={17} stroke={1.75} style={{ color: 'var(--accent)' }} />
                      <span>{lang === 'ar' ? 'الخبرة العملية' : 'Work Experience'}</span>
                    </div>
                    {EXPERIENCE.map((exp) => (
                      <div
                        key={exp.id}
                        className="rounded-[20px] border p-5 sm:p-6"
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--line)',
                        }}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display text-[17.5px] font-bold text-[var(--ink)]">
                            {exp.role[lang]}
                          </h3>
                          <span className="font-mono-data text-[12px] font-semibold text-[var(--accent)]">
                            {exp.period[lang]}
                          </span>
                        </div>
                        <div className="mt-1 text-[13.5px] text-[var(--ink-secondary)]">
                          <strong className="text-[var(--ink)]">{exp.company[lang]}</strong> ·{' '}
                          {exp.location[lang]}
                        </div>
                        <ul className="mt-4 space-y-2 ps-0 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                          {exp.bullets.map((b, i) => (
                            <li key={i} className="relative list-none ps-4">
                              <span
                                aria-hidden="true"
                                className="absolute start-0 top-[0.65em] h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: 'var(--accent)' }}
                              />
                              {b[lang]}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-7 lg:col-span-5">
                    <div>
                      <div className="mb-4 flex items-center gap-2 text-[14px] font-bold text-[var(--ink)]">
                        <IconSchool size={18} stroke={1.75} style={{ color: 'var(--accent)' }} />
                        <span>{lang === 'ar' ? 'التعليم والشهادات' : 'Education & Certification'}</span>
                      </div>
                      <div
                        className="divide-y rounded-[20px] border"
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--line)',
                        }}
                      >
                        {EDUCATION.map((edu) => (
                          <div key={edu.id} className="p-5" style={{ borderColor: 'var(--line)' }}>
                            <span className="font-mono-data text-[11.5px] text-[var(--ink-muted)]">
                              {edu.period[lang]}
                            </span>
                            <div className="mt-1 font-display text-[15.5px] font-bold text-[var(--ink)]">
                              {edu.degree[lang]}
                            </div>
                            <div className="mt-1 text-[13px] text-[var(--ink-secondary)]">
                              {edu.institution[lang]}
                            </div>
                            {edu.verifyUrl && (
                              <a
                                href={edu.verifyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-2.5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--accent)] no-underline hover:underline"
                              >
                                <IconAward size={15} stroke={1.75} />
                                <span>{lang === 'ar' ? 'التحقق على Coursera' : 'Verify on Coursera'}</span>
                                <IconExternalLink size={12} stroke={1.75} />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      {SKILL_GROUPS.map((grp) => (
                        <div
                          key={grp.id}
                          className="border-t pt-3.5"
                          style={{ borderColor: 'var(--line)' }}
                        >
                          <div className="mb-2 text-[12.5px] font-bold text-[var(--ink)]">
                            {grp.label[lang]}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {grp.items.map((sk, i) => (
                              <span
                                key={i}
                                className="rounded-lg border px-2.5 py-1 text-[12px] font-medium text-[var(--ink-secondary)]"
                                style={{
                                  backgroundColor: 'var(--surface)',
                                  borderColor: 'var(--line)',
                                }}
                              >
                                {sk[lang]}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ===============================================================
                EXHIBIT KIND 5: REDESIGNED CONTACT CONCIERGE DESK
               =============================================================== */}
            {station.kind === 'contact' && (
              <ContactHub
                lang={lang}
                onCopyEmail={onCopyEmail}
                emailCopied={emailCopied}
              />
            )}

            {/* ===============================================================
                ARCHITECTURAL PREV / NEXT EXHIBIT FOOTER
               =============================================================== */}
            <div
              className="flex flex-wrap items-center justify-between gap-4 border-t px-5 py-5 sm:px-10"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--line)',
              }}
            >
              <button
                type="button"
                onClick={() => onNavigateStation(GALLERY_STATIONS[prevIdx], prevIdx)}
                className="group text-start"
              >
                <span className="block text-[11.5px] font-medium text-[var(--ink-muted)]">
                  {UI_COPY.caseDrawer.prevProject[lang]}
                </span>
                <span className="mt-0.5 inline-flex items-center gap-1.5 font-display text-[16px] font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  {lang === 'ar' ? (
                    <IconArrowRight size={16} stroke={1.75} />
                  ) : (
                    <IconArrowLeft size={16} stroke={1.75} />
                  )}
                  <span>{GALLERY_STATIONS[prevIdx].shortLabel[lang]}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateStation(GALLERY_STATIONS[nextIdx], nextIdx)}
                className="group text-end"
              >
                <span className="block text-[11.5px] font-medium text-[var(--ink-muted)]">
                  {UI_COPY.caseDrawer.nextProject[lang]}
                </span>
                <span className="mt-0.5 inline-flex items-center gap-1.5 font-display text-[16px] font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  <span>{GALLERY_STATIONS[nextIdx].shortLabel[lang]}</span>
                  {lang === 'ar' ? (
                    <IconArrowLeft size={16} stroke={1.75} />
                  ) : (
                    <IconArrowRight size={16} stroke={1.75} />
                  )}
                </span>
              </button>
            </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
