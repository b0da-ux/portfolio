import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IconSun,
  IconMoon,
  IconWorld,
  IconLayoutGrid,
  IconArrowUpRight,
  IconChevronLeft,
  IconChevronRight,
  IconMouse,
} from '@tabler/icons-react';
import { GalleryStation, Lang, Theme } from '../../types/portfolio';
import { GALLERY_STATIONS, PROFILE, UI_COPY } from '../../data/portfolioData';
import { EASE_EXPO, EASE_EXIT } from '../motion/MotionPrimitives';
import {
  BehanceIcon,
  DownloadCvIcon,
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from '../SocialIcons';

interface GalleryChromeProps {
  lang: Lang;
  theme: Theme;
  activeIndex: number;
  isZoomed: boolean;
  hasInteracted: boolean;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onJumpToIndex: (index: number) => void;
  onZoomStation: (station: GalleryStation) => void;
  onOpenCatalogue: () => void;
}

export function GalleryChrome({
  lang,
  theme,
  activeIndex,
  isZoomed,
  hasInteracted,
  onToggleLang,
  onToggleTheme,
  onJumpToIndex,
  onZoomStation,
  onOpenCatalogue,
}: GalleryChromeProps) {
  const activeStation = GALLERY_STATIONS[activeIndex] ?? GALLERY_STATIONS[0];
  const total = GALLERY_STATIONS.length;

  const goPrev = () => onJumpToIndex((activeIndex - 1 + total) % total);
  const goNext = () => onJumpToIndex((activeIndex + 1) % total);

  const socialLinks = [
    { label: 'Facebook', href: PROFILE.facebookUrl, icon: FacebookIcon },
    { label: 'Instagram', href: PROFILE.instagramUrl, icon: InstagramIcon },
    { label: 'LinkedIn', href: PROFILE.linkedinUrl, icon: LinkedInIcon },
    { label: 'Behance', href: PROFILE.behanceUrl, icon: BehanceIcon },
    { label: 'GitHub', href: PROFILE.githubUrl, icon: GitHubIcon },
    {
      label: lang === 'ar' ? 'واتساب مباشر' : 'WhatsApp Direct',
      href: PROFILE.whatsappUrl,
      icon: WhatsAppIcon,
    },
  ];

  return (
    <>
      {/* =====================================================================
          CLEAN SEPARATED TOP BAR:
          Left = Identity + Catalogue Index
          Right = Unified Monochrome Social Links + Direct CV Download + EN/AR + Day/Night
          (ZERO duplication with bottom exhibition floor-plan rail!)
         ===================================================================== */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-[74px] sm:px-8">
          {/* Start: Identity Wordmark + All Works Catalogue Trigger */}
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => onJumpToIndex(0)}
              className="group flex shrink-0 items-center gap-2 rounded-full px-2.5 py-1.5 backdrop-blur-xl transition-colors sm:gap-2.5 sm:px-3"
              style={{
                backgroundColor: 'var(--hud-bg)',
                border: '1px solid var(--hud-border)',
              }}
            >
              <img
                src={PROFILE.portrait}
                alt={PROFILE.name[lang]}
                className="h-7 w-7 shrink-0 rounded-full object-cover object-top"
              />
              <span className="whitespace-nowrap font-display text-[13.5px] font-bold tracking-[-0.01em] text-[var(--ink)] sm:text-[14px]">
                <span className="sm:hidden">
                  {lang === 'ar' ? 'عبدالرحمن' : 'Abdelrahman'}
                </span>
                <span className="hidden sm:inline">{PROFILE.name[lang]}</span>
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCatalogue}
              aria-label={UI_COPY.nav.catalogue[lang]}
              className="inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-[12px] font-semibold text-[var(--ink)] backdrop-blur-xl transition-colors hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--hud-bg)',
                border: '1px solid var(--hud-border)',
              }}
            >
              <IconLayoutGrid size={17} stroke={1.75} style={{ color: 'var(--accent)' }} />
              <span className="hidden sm:inline">{UI_COPY.nav.catalogue[lang]}</span>
            </button>
          </div>

          {/* End: Unified Monochrome Social Bar + Direct CV PDF Icon + Lang + Day/Night */}
          <div className="pointer-events-auto flex items-center gap-2">
            {/* Unified Monochrome Social + WhatsApp + Direct CV Download Pill */}
            <div
              aria-label={lang === 'ar' ? 'حسابات التواصل وتحميل السيرة الذاتية' : 'Social links and direct CV download'}
              className="hidden items-center gap-0.5 rounded-full px-2 py-1 backdrop-blur-xl md:flex"
              style={{
                backgroundColor: 'var(--hud-bg)',
                border: '1px solid var(--hud-border)',
              }}
            >
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.label}
                    aria-label={item.label}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-secondary)] no-underline transition-colors duration-200 hover:bg-[var(--surface-raised)] hover:text-[var(--accent)]"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}

              {/* Subtle architectural divider */}
              <span
                aria-hidden="true"
                className="mx-1 h-4 w-[1px]"
                style={{ backgroundColor: 'var(--line-strong)' }}
              />

              {/* Direct CV PDF Download Icon */}
              <a
                href={PROFILE.cvPdfPath}
                download="Abdelrahman_Ghanem_CV.pdf"
                title={lang === 'ar' ? 'تحميل السيرة الذاتية PDF مباشرة' : 'Download CV PDF directly'}
                aria-label={lang === 'ar' ? 'تحميل السيرة الذاتية PDF' : 'Download CV PDF'}
                className="inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-bold text-[var(--accent)] no-underline transition-colors duration-200 hover:bg-[var(--accent-soft)]"
              >
                <DownloadCvIcon size={18} />
                <span>CV</span>
              </a>
            </div>

            {/* Compact Mobile Direct CV Download + WhatsApp */}
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink)] backdrop-blur-xl md:hidden"
              style={{
                backgroundColor: 'var(--hud-bg)',
                border: '1px solid var(--hud-border)',
              }}
            >
              <WhatsAppIcon size={18} />
            </a>
            <a
              href={PROFILE.cvPdfPath}
              download="Abdelrahman_Ghanem_CV.pdf"
              aria-label={lang === 'ar' ? 'تحميل CV' : 'Download CV'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--accent)] backdrop-blur-xl md:hidden"
              style={{
                backgroundColor: 'var(--hud-bg)',
                border: '1px solid var(--hud-border)',
              }}
            >
              <DownloadCvIcon size={18} />
            </a>

            {/* Single-Click Globe Language Toggle (matches Day/Night button cleanly!) */}
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'التبديل للعربية' : 'Switch to English'}
              className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold text-[var(--ink)] backdrop-blur-xl transition-colors hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--hud-bg)',
                border: '1px solid var(--hud-border)',
              }}
            >
              <IconWorld size={17} stroke={1.75} style={{ color: 'var(--accent)' }} />
              <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
            </button>

            {/* Daylight / Night Exhibition Switch */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'light' ? 'Switch to Night Exhibition' : 'Switch to Daylight Pavilion'
              }
              className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold text-[var(--ink)] backdrop-blur-xl transition-colors hover:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--hud-bg)',
                border: '1px solid var(--hud-border)',
              }}
            >
              {theme === 'light' ? (
                <IconMoon size={17} stroke={1.75} style={{ color: 'var(--accent)' }} />
              ) : (
                <IconSun size={17} stroke={1.75} style={{ color: 'var(--accent)' }} />
              )}
              <span className="hidden sm:inline">
                {theme === 'light' ? UI_COPY.gallery.nightMode[lang] : UI_COPY.gallery.dayMode[lang]}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          BOTTOM SPATIAL GALLERY WALKWAY BAR (Exclusively handles 360° navigation)
         ===================================================================== */}
      <AnimatePresence>
        {!isZoomed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.34, ease: EASE_EXPO }}
            className="pointer-events-none fixed inset-x-0 bottom-0 z-30 pb-4 sm:pb-5"
          >
            <div className="mx-auto flex max-w-[1160px] flex-col items-center gap-2.5 px-4 sm:px-6">
              <AnimatePresence>
                {!hasInteracted && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.3, ease: EASE_EXIT }}
                    className="hidden items-center gap-2 rounded-full px-3.5 py-1 text-[11.5px] font-medium text-[var(--ink-secondary)] backdrop-blur-md md:inline-flex"
                    style={{
                      backgroundColor: 'var(--hud-bg)',
                      border: '1px solid var(--hud-border)',
                    }}
                  >
                    <IconMouse size={15} stroke={1.75} style={{ color: 'var(--accent)' }} />
                    <span>{UI_COPY.gallery.scrollHint[lang]}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Active Mashrabiya Window Plaque Summary + Zoom Action */}
              <div
                className="pointer-events-auto flex w-full max-w-[820px] items-center justify-between gap-4 rounded-[20px] px-4 py-3 backdrop-blur-xl sm:px-5 sm:py-3.5"
                style={{
                  backgroundColor: 'var(--hud-bg)',
                  border: '1px solid var(--hud-border)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="hidden items-center gap-1 sm:flex">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label={lang === 'ar' ? 'النافذة السابقة' : 'Previous exhibit'}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]"
                      style={{ borderColor: 'var(--line)' }}
                    >
                      {lang === 'ar' ? (
                        <IconChevronRight size={17} stroke={1.75} />
                      ) : (
                        <IconChevronLeft size={17} stroke={1.75} />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label={lang === 'ar' ? 'النافذة التالية' : 'Next exhibit'}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]"
                      style={{ borderColor: 'var(--line)' }}
                    >
                      {lang === 'ar' ? (
                        <IconChevronLeft size={17} stroke={1.75} />
                      ) : (
                        <IconChevronRight size={17} stroke={1.75} />
                      )}
                    </button>
                  </div>

                  <motion.div
                    key={activeStation.id}
                    initial={{ opacity: 0.25, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: EASE_EXPO }}
                    className="min-w-0"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-semibold">
                      <span className="font-mono-data" style={{ color: 'var(--accent)' }}>
                        {activeStation.indexLabel}/{String(total).padStart(2, '0')}
                      </span>
                      <span className="text-[var(--ink-muted)]">·</span>
                      <span className="text-[var(--ink-muted)]">
                        {activeStation.duration[lang]}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate font-display text-[15.5px] font-bold text-[var(--ink)] sm:text-[17px]">
                      {activeStation.title[lang]}
                    </div>
                    <p className="m-0 hidden truncate text-[12.5px] text-[var(--ink-secondary)] md:block">
                      {activeStation.plaqueSummary[lang]}
                    </p>
                  </motion.div>
                </div>

                <button
                  type="button"
                  onClick={() => onZoomStation(activeStation)}
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13px] font-bold transition-opacity hover:opacity-90 sm:px-5"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <span>{activeStation.cursorLabel[lang]}</span>
                  <IconArrowUpRight size={17} stroke={1.85} />
                </button>
              </div>

              {/* 10-Bay Circular Exhibition Navigation Rail — Light, crisp cross-fade transition (NO jarring long-distance slide!) */}
              <div
                className="pointer-events-auto isolate no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1 backdrop-blur-xl"
                style={{
                  backgroundColor: 'var(--hud-bg)',
                  border: '1px solid var(--hud-border)',
                }}
              >
                {GALLERY_STATIONS.map((station, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={station.id}
                      type="button"
                      onClick={() => onJumpToIndex(idx)}
                      className="relative shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-all duration-200 ease-out"
                      style={
                        active
                          ? {
                              backgroundColor: 'var(--accent)',
                              color: 'var(--accent-ink)',
                              transform: 'scale(1)',
                            }
                          : {
                              backgroundColor: 'transparent',
                              color: 'var(--ink-secondary)',
                            }
                      }
                    >
                      <span className="flex items-center gap-1.5">
                        <span className="font-mono-data text-[10.5px] opacity-75">
                          {station.indexLabel}
                        </span>
                        <span>{station.shortLabel[lang]}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
