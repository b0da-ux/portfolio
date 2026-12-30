import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IconChevronLeft,
  IconChevronRight,
  IconMaximize,
  IconMoon,
  IconSun,
  IconCircleCheck,
  IconLayersSubtract,
  IconDeviceMobile,
  IconSparkles,
} from '@tabler/icons-react';
import { Lang } from '../types/portfolio';
import { BENCH_APP_SCREENS, UI_COPY } from '../data/portfolioData';
import { EASE_EXPO } from './motion/MotionPrimitives';

interface BenchEcosystemProps {
  lang: Lang;
  onZoomImage: (src: string, caption: string) => void;
}

const BENCH_TOKENS = [
  { name: '--deep-teal', hex: '#015555', role: { en: 'Primary Brand', ar: 'اللون الأساسي' } },
  { name: '--growth-mint', hex: '#3DD6B5', role: { en: 'Positive / Growth', ar: 'النمو والإيجابية' } },
  { name: '--orange', hex: '#FD7E14', role: { en: 'Action CTA', ar: 'زر الإجراء' } },
  { name: '--warm-sand', hex: '#F5F1E8', role: { en: 'Editorial Surface', ar: 'السطح الدافئ' } },
  { name: '--midnight-navy', hex: '#0B1F2A', role: { en: 'Dark Canvas', ar: 'الوضع الداكن' } },
];

export function BenchEcosystem({ lang, onZoomImage }: BenchEcosystemProps) {
  const [mode, setMode] = useState<'screens' | 'system'>('screens');
  const [activeIdx, setActiveIdx] = useState(0);

  // Live Interactive Design System sandbox state
  const [dsTheme, setDsTheme] = useState<'light' | 'dark'>('light');
  const [dsLang, setDsLang] = useState<Lang>(lang);
  const [dsToastVisible, setDsToastVisible] = useState(false);

  const activeScreen = BENCH_APP_SCREENS[activeIdx];
  const prevIdx = (activeIdx - 1 + BENCH_APP_SCREENS.length) % BENCH_APP_SCREENS.length;
  const nextIdx = (activeIdx + 1) % BENCH_APP_SCREENS.length;

  const goPrev = () => setActiveIdx(prevIdx);
  const goNext = () => setActiveIdx(nextIdx);

  const triggerDsToast = () => {
    setDsToastVisible(true);
    window.setTimeout(() => setDsToastVisible(false), 2800);
  };

  return (
    <section
      id="bench"
      className="relative isolate overflow-x-clip px-5 py-7 sm:px-10 sm:py-10"
    >
      {/* Header row matching Architectural Folio rhythm */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-[66ch]">
          <div className="flex items-center gap-2.5 text-[12.5px] font-semibold">
            <img src="./assets/bench/bench-mark.svg" alt="Bench HR" className="h-5 w-auto" />
            <span className="font-mono-data text-[var(--accent)]">bench.sa</span>
            <span className="text-[var(--ink-muted)]">·</span>
            <span className="text-[var(--ink-muted)]">
              {lang === 'ar' ? 'مارس 2025 — الآن' : 'Mar 2025 — Present'}
            </span>
          </div>

          <h2 className="mt-3.5 font-display text-[clamp(1.85rem,3.6vw,2.7rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
            {UI_COPY.benchStage.heading[lang]}
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.7] text-[var(--ink-secondary)]">
            {UI_COPY.benchStage.subheading[lang]}
          </p>
        </div>

        {/* Mode Switcher — strictly single-line pills */}
        <div
          role="tablist"
          aria-label={lang === 'ar' ? 'طريقة عرض Bench HR' : 'Bench HR view mode'}
          className="inline-flex shrink-0 flex-nowrap self-start rounded-full border p-1"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--line)',
          }}
        >
          {(
            [
              { id: 'screens', label: UI_COPY.benchStage.tabScreens[lang], icon: IconDeviceMobile },
              { id: 'system', label: UI_COPY.benchStage.tabSystem[lang], icon: IconLayersSubtract },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isSelected = mode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setMode(tab.id)}
                className="relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-200"
                style={{
                  backgroundColor: isSelected ? 'var(--accent)' : 'transparent',
                  color: isSelected ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                }}
              >
                <Icon size={16} stroke={1.75} className="shrink-0" />
                <span className="whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Content (isolated z-0 stacking context -> NEVER overlaps the sticky z-40 modal header!) */}
      <div className="relative z-0 mt-10">
        {mode === 'screens' ? (
          <motion.div
            key="screens"
            initial={{ opacity: 0.25, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: EASE_EXPO }}
            className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12"
          >
            {/* Left / Start: Fixed-Height Interactive 3-Phone Stage (ZERO layout shift across all 8 screens!) */}
            <div className="relative flex h-[500px] items-center justify-center overflow-hidden sm:h-[560px] lg:col-span-7">
              <div className="relative isolate flex h-full w-full max-w-[600px] items-center justify-center">
                {/* Previous ghost screen — FIXED dimensions */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={lang === 'ar' ? 'الشاشة السابقة' : 'Previous screen'}
                  className="hidden h-[350px] w-[170px] -me-6 shrink-0 opacity-45 transition-opacity duration-300 hover:opacity-80 sm:flex sm:items-center sm:justify-center"
                >
                  <img
                    src={BENCH_APP_SCREENS[prevIdx].src}
                    alt={BENCH_APP_SCREENS[prevIdx].title[lang]}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </button>

                {/* Active Hero App Store Screenshot — FIXED dimensions (z-10 inside isolate -> never bleeds over header!) */}
                <div className="relative z-10 h-[480px] w-[260px] shrink-0 sm:h-[540px] sm:w-[295px]">
                  <motion.div
                    key={activeScreen.id}
                    initial={{ opacity: 0.25, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.24, ease: EASE_EXPO }}
                    className="group relative flex h-full w-full items-center justify-center"
                  >
                    <img
                      src={activeScreen.src}
                      alt={activeScreen.title[lang]}
                      onClick={() =>
                        onZoomImage(
                          activeScreen.src,
                          `${activeScreen.title[lang]} — ${activeScreen.description[lang]}`
                        )
                      }
                      className="h-full w-full cursor-zoom-in object-contain"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onZoomImage(
                          activeScreen.src,
                          `${activeScreen.title[lang]} — ${activeScreen.description[lang]}`
                        )
                      }
                      aria-label={lang === 'ar' ? 'تكبير الشاشة' : 'Inspect screen full size'}
                      className="absolute end-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white opacity-90 backdrop-blur-md transition-opacity hover:bg-black/85"
                    >
                      <IconMaximize size={16} stroke={1.75} />
                    </button>
                  </motion.div>
                </div>

                {/* Next ghost screen — FIXED dimensions */}
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={lang === 'ar' ? 'الشاشة التالية' : 'Next screen'}
                  className="hidden h-[350px] w-[170px] -ms-6 shrink-0 opacity-45 transition-opacity duration-300 hover:opacity-80 sm:flex sm:items-center sm:justify-center"
                >
                  <img
                    src={BENCH_APP_SCREENS[nextIdx].src}
                    alt={BENCH_APP_SCREENS[nextIdx].title[lang]}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </button>
              </div>
            </div>

            {/* Right / End: Fixed-Height Active Screen Story + Locked Controls & 8-Screen Selector */}
            <div className="pt-2 lg:col-span-5">
              <div className="min-h-[196px] sm:min-h-[208px]">
                <motion.div
                  key={activeScreen.id}
                  initial={{ opacity: 0.25, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: EASE_EXPO }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="rounded-full px-3 py-1 text-[12px] font-semibold"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      {activeScreen.tag[lang]}
                    </span>
                    <span className="font-mono-data text-[12.5px] text-[var(--ink-muted)]">
                      {String(activeIdx + 1).padStart(2, '0')} /{' '}
                      {String(BENCH_APP_SCREENS.length).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[23px] font-bold leading-snug tracking-[-0.02em] text-[var(--ink)] sm:text-[26px]">
                    {activeScreen.title[lang]}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[var(--ink-secondary)]">
                    {activeScreen.description[lang]}
                  </p>
                </motion.div>
              </div>

              {/* Controls — 100% locked vertical position (zero jumping!) */}
              <div className="mt-4 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={lang === 'ar' ? 'السابق' : 'Previous'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--line)',
                  }}
                >
                  {lang === 'ar' ? (
                    <IconChevronRight size={18} stroke={1.75} />
                  ) : (
                    <IconChevronLeft size={18} stroke={1.75} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={lang === 'ar' ? 'التالي' : 'Next'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--line)',
                  }}
                >
                  {lang === 'ar' ? (
                    <IconChevronLeft size={18} stroke={1.75} />
                  ) : (
                    <IconChevronRight size={18} stroke={1.75} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onZoomImage(
                      activeScreen.src,
                      `${activeScreen.title[lang]} — ${activeScreen.description[lang]}`
                    )
                  }
                  className="ms-2 text-[13.5px] font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  {lang === 'ar' ? 'فتح الشاشة بالدقة الكاملة' : 'Inspect full resolution'}
                </button>
              </div>

              {/* 8-Screen Compact Filmstrip Selector — Fixed uniform cell height */}
              <div className="mt-6 grid grid-cols-4 gap-2.5">
                {BENCH_APP_SCREENS.map((scr, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={scr.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={scr.title[lang]}
                      className="relative flex h-[126px] w-full items-center justify-center overflow-hidden rounded-xl border p-1 transition-all duration-200"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: active ? 'var(--accent)' : 'var(--line)',
                        opacity: active ? 1 : 0.65,
                        boxShadow: active ? '0 0 0 1px var(--accent)' : 'none',
                      }}
                    >
                      <img
                        src={scr.src}
                        alt={scr.title[lang]}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="system"
            initial={{ opacity: 0.25, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: EASE_EXPO }}
            className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
          >
            {/* Left: Real Architecture Metrics & Tokens */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[var(--ink)]">
                  {lang === 'ar'
                    ? 'بنية نظام تصميم Bench ثنائي اللغة'
                    : 'Bench Design System Architecture'}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[var(--ink-secondary)]">
                  {lang === 'ar'
                    ? 'كل مكون موثق ومختبر عبر 4 حالات كاملة (فاتح/داكن × عربي/إنجليزي) باستخدام CSS Logical Properties وخط Readex Pro ورمز الريال السعودي.'
                    : 'Every component ships across 4 verified states (Light/Dark × RTL/LTR) via CSS Logical Properties, tabular Western numerals, Readex Pro, and the Saudi Riyal glyph.'}
                </p>

                <dl
                  className="mt-5 grid grid-cols-3 gap-3 border-y py-4"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <div>
                    <dd className="m-0 font-display text-[24px] font-bold text-[var(--ink)] tabular-nums">
                      164
                    </dd>
                    <dt className="text-[12px] text-[var(--ink-muted)]">
                      {lang === 'ar' ? 'مكون موثق' : 'Components'}
                    </dt>
                  </div>
                  <div>
                    <dd className="m-0 font-display text-[24px] font-bold text-[var(--ink)] tabular-nums">
                      1,173
                    </dd>
                    <dt className="text-[12px] text-[var(--ink-muted)]">
                      {lang === 'ar' ? 'أيقونة فيكتور' : 'Icon Paths'}
                    </dt>
                  </div>
                  <div>
                    <dd className="m-0 font-display text-[24px] font-bold text-[var(--ink)] tabular-nums">
                      28
                    </dd>
                    <dt className="text-[12px] text-[var(--ink-muted)]">
                      {lang === 'ar' ? 'رسم حالة فارغة' : 'Illustrations'}
                    </dt>
                  </div>
                </dl>
              </div>

              <div>
                <div className="mb-3 text-[12.5px] font-semibold text-[var(--ink-secondary)]">
                  {lang === 'ar' ? 'توكنز الهوية الفعلية من tokens.css' : 'Core tokens from tokens.css'}
                </div>
                <div className="space-y-2">
                  {BENCH_TOKENS.map((tk) => (
                    <div
                      key={tk.name}
                      className="flex items-center justify-between rounded-xl border px-3.5 py-2.5"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--line)',
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="h-5 w-5 rounded-md border border-black/15"
                          style={{ backgroundColor: tk.hex }}
                        />
                        <span className="font-mono-data text-[12.5px] text-[var(--ink)]" dir="ltr">
                          {tk.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[12px] text-[var(--ink-muted)]">
                          {tk.role[lang]}
                        </span>
                        <span className="font-mono-data text-[12px] text-[var(--ink-secondary)]" dir="ltr">
                          {tk.hex}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Live Interactive Component Sandbox */}
            <div className="lg:col-span-7">
              <div
                className="overflow-hidden rounded-[24px] border"
                style={{
                  borderColor: 'var(--line-strong)',
                  backgroundColor: dsTheme === 'light' ? '#F8FAFA' : '#0B1F2A',
                  color: dsTheme === 'light' ? '#243030' : '#EEF4F4',
                  boxShadow: 'var(--shadow-card)',
                  transition: 'background-color 240ms ease, color 240ms ease',
                }}
              >
                <div
                  className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5"
                  style={{
                    borderColor: dsTheme === 'light' ? '#D9E3E3' : 'rgba(255,255,255,0.1)',
                    backgroundColor: dsTheme === 'light' ? '#FFFFFF' : '#102836',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <img src="./assets/bench/bench-mark.svg" alt="" className="h-4 w-auto" />
                    <span className="font-mono-data text-[12px] opacity-75" dir="ltr">
                      Bench.hydrate() · Live Matrix Test
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDsLang((l) => (l === 'ar' ? 'en' : 'ar'))}
                      className="rounded-lg border px-2.5 py-1 text-[12px] font-semibold transition-opacity hover:opacity-85"
                      style={{
                        borderColor: dsTheme === 'light' ? '#BCCCCC' : 'rgba(255,255,255,0.2)',
                      }}
                    >
                      {dsLang === 'ar' ? 'RTL · عربي' : 'LTR · English'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDsTheme((t) => (t === 'light' ? 'dark' : 'light'))}
                      className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[12px] font-semibold transition-opacity hover:opacity-85"
                      style={{
                        borderColor: dsTheme === 'light' ? '#BCCCCC' : 'rgba(255,255,255,0.2)',
                      }}
                    >
                      {dsTheme === 'light' ? (
                        <IconMoon size={14} stroke={1.75} />
                      ) : (
                        <IconSun size={14} stroke={1.75} />
                      )}
                      <span>{dsTheme === 'light' ? 'Light' : 'Dark'}</span>
                    </button>
                  </div>
                </div>

                <div
                  dir={dsLang === 'ar' ? 'rtl' : 'ltr'}
                  className="font-bench relative p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold"
                        style={{
                          backgroundColor: dsTheme === 'light' ? '#D3F9D8' : 'rgba(61,214,181,0.16)',
                          color: dsTheme === 'light' ? '#2B8A3E' : '#3DD6B5',
                        }}
                      >
                        <IconCircleCheck size={14} stroke={1.85} />
                        {dsLang === 'ar'
                          ? 'على رأس العمل · نطاق جغرافي موثق'
                          : 'On Shift · Geofence Verified'}
                      </span>
                      <h4 className="mt-3 text-[20px] font-bold">
                        {dsLang === 'ar' ? 'مسير رواتب أكتوبر 2026' : 'October 2026 Payroll Slip'}
                      </h4>
                      <p className="mt-1 text-[13.5px] opacity-75">
                        {dsLang === 'ar'
                          ? 'متوافق مع نظام حماية الأجور (WPS) — صافي المستحق:'
                          : 'WPS-compliant disbursement — Net payable:'}
                      </p>
                    </div>

                    <div className="text-end">
                      <div className="text-[28px] font-bold tabular-nums" dir="ltr">
                        <span style={{ color: dsTheme === 'light' ? '#015555' : '#3DD6B5' }}>
                          14,850
                        </span>{' '}
                        <span className="text-[15px] font-semibold opacity-75">
                          {dsLang === 'ar' ? 'ر.س' : 'SAR'}
                        </span>
                      </div>
                      <span className="text-[12px] opacity-65">
                        {dsLang === 'ar' ? '166 س 30 د مجدولة' : '166h 30m scheduled'}
                      </span>
                    </div>
                  </div>

                  <div
                    className="mt-6 rounded-2xl border p-4"
                    style={{
                      backgroundColor: dsTheme === 'light' ? '#FFFFFF' : '#122E3D',
                      borderColor: dsTheme === 'light' ? '#D9E3E3' : 'rgba(255,255,255,0.1)',
                    }}
                  >
                    <div className="flex items-center justify-between text-[13px] font-semibold">
                      <span>
                        {dsLang === 'ar'
                          ? 'طلب إجازة سنوية — 5 أيام'
                          : 'Annual Leave Request — 5 Days'}
                      </span>
                      <span style={{ color: dsTheme === 'light' ? '#015555' : '#3DD6B5' }}>
                        {dsLang === 'ar' ? 'المرحلة 3 من 4' : 'Stage 3 of 4'}
                      </span>
                    </div>
                    <div className="mt-3.5 grid grid-cols-4 gap-2">
                      {[
                        { ar: 'مُرسل', en: 'Submitted', done: true },
                        { ar: 'المدير المباشر', en: 'Line Manager', done: true },
                        { ar: 'الموارد البشرية', en: 'HR Review', done: true },
                        { ar: 'معتمد', en: 'Approved', done: false },
                      ].map((stage, i) => (
                        <div key={i} className="space-y-1.5">
                          <div
                            className="h-1.5 rounded-full"
                            style={{
                              backgroundColor: stage.done
                                ? dsTheme === 'light'
                                  ? '#015555'
                                  : '#3DD6B5'
                                : dsTheme === 'light'
                                  ? '#D9E3E3'
                                  : 'rgba(255,255,255,0.14)',
                            }}
                          />
                          <span className="block truncate text-[11px] opacity-75">
                            {dsLang === 'ar' ? stage.ar : stage.en}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-[12.5px] opacity-75">
                      <IconSparkles size={15} stroke={1.75} style={{ color: '#FD7E14' }} />
                      <span>
                        {dsLang === 'ar'
                          ? 'جرّب تبديل اللغة والثيم من الأعلى'
                          : 'Toggle RTL/LTR and Light/Dark above to inspect parity'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={triggerDsToast}
                      className="rounded-xl px-4 py-2.5 text-[13px] font-bold text-white transition-opacity hover:opacity-90"
                      style={{ backgroundColor: '#FD7E14' }}
                    >
                      {dsLang === 'ar' ? 'تسجيل الانصراف (معاينة)' : 'Clock-Out (Demo Toast)'}
                    </button>
                  </div>

                  <AnimatePresence>
                    {dsToastVisible && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2, ease: EASE_EXPO }}
                        className="mt-4 flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-semibold"
                        style={{
                          backgroundColor: dsTheme === 'light' ? '#121A1A' : '#3DD6B5',
                          color: dsTheme === 'light' ? '#FFFFFF' : '#051C14',
                        }}
                      >
                        <IconCircleCheck size={15} stroke={1.85} />
                        <span>
                          {dsLang === 'ar'
                            ? 'تم تسجيل انصراف الوردية بنجاح · 08 س 04 د'
                            : 'Shift clock-out verified · 08h 04m logged'}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
