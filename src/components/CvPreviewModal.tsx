import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, ExternalLink } from 'lucide-react';
import { Lang } from '../types/portfolio';
import { PROFILE } from '../data/portfolioData';
import { EASE_EXPO, EASE_EXIT } from './motion/MotionPrimitives';

interface CvPreviewModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}

export function CvPreviewModal({ open, lang, onClose }: CvPreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Abdelrahman Ghanem CV"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_EXIT }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.99 }}
            transition={{ duration: 0.36, ease: EASE_EXPO }}
            className="flex max-h-[92vh] w-full max-w-[860px] flex-col overflow-hidden rounded-[24px] border"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--line-strong)',
              boxShadow: 'var(--shadow-float)',
            }}
          >
            {/* Modal Toolbar */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 sm:px-6"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--line)',
              }}
            >
              <div>
                <div className="text-[14px] font-bold text-[var(--ink)]">
                  Abdelrahman_Ghanem_CV.pdf
                </div>
                <div className="text-[12px] text-[var(--ink-muted)]">
                  {lang === 'ar'
                    ? 'النسخة المحدثة — خبرة +2 سنوات · Bench HR'
                    : 'Updated edition — 2+ Years · Bench HR'}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface-raised)]"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <Printer size={14} />
                  <span>{lang === 'ar' ? 'طباعة' : 'Print'}</span>
                </button>
                <a
                  href={PROFILE.cvPdfPath}
                  download="Abdelrahman_Ghanem_CV.pdf"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-bold no-underline transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <Download size={14} />
                  <span>{lang === 'ar' ? 'تحميل PDF' : 'Download PDF'}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border text-[var(--ink)] hover:bg-[var(--surface-raised)]"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Print-faithful Document Sheet (LTR English standard resume layout) */}
            <div className="overflow-y-auto p-4 sm:p-8" style={{ backgroundColor: 'var(--bg-subtle)' }}>
              <article
                dir="ltr"
                className="mx-auto max-w-[740px] rounded-2xl bg-white p-7 text-[#161b26] shadow-xl sm:p-11"
              >
                <header>
                  <h2 className="text-[28px] font-extrabold leading-tight tracking-[-0.025em] text-[#0f172a] sm:text-[32px]">
                    Abdelrahman Ghanem
                  </h2>
                  <p className="m-0 mt-1 text-[15px] font-semibold text-[#1d4ed8]">
                    UI/UX Designer — Arabic (RTL) &amp; MENA Market Products
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#334155]">
                    <span>Cairo, Egypt</span>
                    <span className="text-[#94a3b8]">|</span>
                    <a href={`mailto:${PROFILE.email}`} className="text-[#1d4ed8] underline">
                      {PROFILE.email}
                    </a>
                    <span className="text-[#94a3b8]">|</span>
                    <a href={`tel:${PROFILE.phoneRaw}`} className="text-[#1d4ed8] underline">
                      {PROFILE.phoneRaw}
                    </a>
                    <span className="text-[#94a3b8]">|</span>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1d4ed8] underline"
                    >
                      linkedin.com/in/b0da
                    </a>
                    <span className="text-[#94a3b8]">|</span>
                    <a
                      href={PROFILE.behanceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1d4ed8] underline"
                    >
                      behance.net/b0da
                    </a>
                  </div>
                </header>

                {/* Summary */}
                <section className="mt-6">
                  <h3 className="border-b border-[#cbd5e1] pb-1.5 text-[11.5px] font-bold tracking-[0.14em] text-[#1d4ed8] uppercase">
                    Summary
                  </h3>
                  <p className="m-0 mt-2.5 text-[13.5px] leading-[1.6] text-[#1e293b]">
                    UI/UX Designer with 2+ years of experience in mobile and web products for MENA
                    markets, specializing in Arabic (RTL) interfaces. Currently designing a
                    multi-module HR &amp; payroll SaaS for Saudi SMBs at Bench HR, working with the
                    founder and developers from requirements to shipped UI.
                  </p>
                </section>

                {/* Experience */}
                <section className="mt-6">
                  <h3 className="border-b border-[#cbd5e1] pb-1.5 text-[11.5px] font-bold tracking-[0.14em] text-[#1d4ed8] uppercase">
                    Experience
                  </h3>

                  <div className="mt-3">
                    <div className="text-[14.5px] font-bold text-[#0f172a]">
                      UI/UX Designer — Bench HR (Bench Information Technology Company)
                    </div>
                    <div className="mt-0.5 text-[12.5px] text-[#475569]">
                      Riyadh, Saudi Arabia (Remote) &nbsp;|&nbsp; March 2025 – Present &nbsp;|&nbsp;{' '}
                      <a
                        href="https://www.behance.net/gallery/254568549/System-Redesign-UXUI-Case-Study"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1d4ed8] underline"
                      >
                        Case study on Behance
                      </a>
                    </div>
                    <ul className="mt-2 space-y-1 pl-4 text-[13px] leading-[1.58] text-[#1e293b] list-disc">
                      <li>
                        Design end-to-end UX/UI for a cloud-based HR &amp; payroll SaaS (bench.sa)
                        used by 100+ companies in Saudi Arabia, fully in Arabic RTL.
                      </li>
                      <li>
                        Led a system-wide redesign that simplified core request flows and unified
                        patterns across modules.
                      </li>
                      <li>
                        Design flows, wireframes and prototypes for attendance, time-off, payslips
                        and employee self-service.
                      </li>
                      <li>
                        Turn business goals into design decisions with the founder, and work daily
                        with developers to ship them.
                      </li>
                      <li>
                        Build and maintain the design system (tokens, typography, variants) across
                        all modules.
                      </li>
                    </ul>
                  </div>

                  <div className="mt-4">
                    <div className="text-[14.5px] font-bold text-[#0f172a]">
                      UI/UX Designer (Contract) — Ragea Fady for Software Solutions
                    </div>
                    <div className="mt-0.5 text-[12.5px] text-[#475569]">
                      Egypt (Remote) &nbsp;|&nbsp; January 2025 – March 2025
                    </div>
                    <ul className="mt-2 space-y-1 pl-4 text-[13px] leading-[1.58] text-[#1e293b] list-disc">
                      <li>
                        Designed 50+ screens for a logistics marketplace serving merchants,
                        passengers and drivers.
                      </li>
                      <li>
                        Ran stakeholder interviews and user calls, producing personas, journey maps
                        and a prioritized UX backlog.
                      </li>
                      <li>Built the component library and led developer handoff and QA.</li>
                    </ul>
                  </div>
                </section>

                {/* Selected Projects */}
                <section className="mt-6">
                  <h3 className="border-b border-[#cbd5e1] pb-1.5 text-[11.5px] font-bold tracking-[0.14em] text-[#1d4ed8] uppercase">
                    Selected Projects
                  </h3>

                  <div className="mt-3 space-y-3.5 text-[13px] text-[#1e293b]">
                    <div>
                      <div className="font-bold text-[#0f172a]">
                        Rafiqi — Arabic-First Islamic Lifestyle App (Mobile UX/UI)
                      </div>
                      <div className="text-[12.5px] text-[#475569]">
                        <a
                          href="https://www.behance.net/gallery/243777853/Rafiqi-App-A-Modern-Gamified-Islamic-Experience"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1d4ed8] underline"
                        >
                          Case study
                        </a>{' '}
                        | Personal project · 2026
                      </div>
                      <ul className="mt-1 space-y-0.5 pl-4 list-disc">
                        <li>
                          Designed end-to-end UX/UI for an RTL Arabic mobile app — user research,
                          flows, high-fidelity UI, and interactive prototypes.
                        </li>
                        <li>
                          Maintained consistency across 30+ screens using a structured component
                          system.
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="font-bold text-[#0f172a]">
                        FitZone — Fitness Booking App (Mobile UX/UI)
                      </div>
                      <div className="text-[12.5px] text-[#475569]">
                        <a
                          href="https://www.behance.net/gallery/243544851/FitZone-Track-Train-Stay-Motivated"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1d4ed8] underline"
                        >
                          Case study
                        </a>{' '}
                        | Personal project · 2026
                      </div>
                      <ul className="mt-1 space-y-0.5 pl-4 list-disc">
                        <li>
                          Designed a session-booking flow surfacing real-time gym capacity in a
                          simplified 3-step booking experience across 25+ screens.
                        </li>
                        <li>
                          Designed progress insights, commitment rewards, and trainer interaction
                          flows.
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="font-bold text-[#0f172a]">
                        Ward — Responsive Gifting Marketplace (E-commerce UX/UI)
                      </div>
                      <div className="text-[12.5px] text-[#475569]">
                        <a
                          href="https://www.behance.net/gallery/240016977/Ward-Responsive-Gifting-Marketplace-Case-Study"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1d4ed8] underline"
                        >
                          Case study
                        </a>{' '}
                        | Personal project · 2025
                      </div>
                      <ul className="mt-1 space-y-0.5 pl-4 list-disc">
                        <li>
                          Designed a responsive e-commerce experience (browse, search/filter,
                          product detail, cart, checkout) across 20+ WCAG-aligned screens.
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Skills & Tools */}
                <section className="mt-6">
                  <h3 className="border-b border-[#cbd5e1] pb-1.5 text-[11.5px] font-bold tracking-[0.14em] text-[#1d4ed8] uppercase">
                    Skills &amp; Tools
                  </h3>
                  <div className="mt-2.5 space-y-1 text-[13px] leading-[1.58] text-[#1e293b]">
                    <p className="m-0">
                      <strong className="text-[#0f172a]">UX:</strong> User interviews, personas,
                      journey mapping, information architecture, user flows, wireframing,
                      prototyping, usability testing, developer handoff, RTL/Arabic UX
                    </p>
                    <p className="m-0">
                      <strong className="text-[#0f172a]">UI:</strong> Visual design, responsive
                      design, design systems, component libraries (Auto Layout, variants, tokens),
                      WCAG accessibility
                    </p>
                    <p className="m-0">
                      <strong className="text-[#0f172a]">Tools:</strong> Figma, FigJam, Adobe
                      Photoshop
                    </p>
                    <p className="m-0">
                      <strong className="text-[#0f172a]">AI in workflow:</strong> ChatGPT, Claude
                      Code, Gemini
                    </p>
                    <p className="m-0">
                      <strong className="text-[#0f172a]">Languages:</strong> Arabic (Native),
                      English (Professional)
                    </p>
                  </div>
                </section>

                {/* Education */}
                <section className="mt-6">
                  <h3 className="border-b border-[#cbd5e1] pb-1.5 text-[11.5px] font-bold tracking-[0.14em] text-[#1d4ed8] uppercase">
                    Education
                  </h3>
                  <div className="mt-2.5 space-y-2.5 text-[13px]">
                    <div>
                      <div className="font-bold text-[#0f172a]">
                        Bachelor&apos;s Degree in Management Information Systems (MIS)
                      </div>
                      <div className="text-[#475569]">
                        Institute of Management Information Systems, Damietta &nbsp;|&nbsp; 2019 –
                        2023
                      </div>
                    </div>
                    <div>
                      <div className="font-bold text-[#0f172a]">
                        Google UX Design Professional Certificate
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[#475569]">
                        <span>Coursera (Google) | Online | May 2024 – December 2024</span>
                        <a
                          href={PROFILE.courseraVerifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#1d4ed8] underline"
                        >
                          <span>Verify</span>
                          <ExternalLink size={11} />
                        </a>
                      </div>
                    </div>
                  </div>
                </section>
              </article>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
