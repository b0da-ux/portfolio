import React, { useState } from 'react';
import {
  IconCheck,
  IconCopy,
  IconMail,
  IconSend,
  IconArrowUpRight,
  IconClock,
  IconMapPin,
} from '@tabler/icons-react';
import { Lang } from '../types/portfolio';
import { PROFILE, UI_COPY } from '../data/portfolioData';
import {
  BehanceIcon,
  DownloadCvIcon,
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from './SocialIcons';

interface ContactHubProps {
  lang: Lang;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

const TIMELINES = [
  { id: 'immediate', en: 'Immediate', ar: 'فوراً' },
  { id: 'month', en: 'This Month', ar: 'خلال الشهر' },
  { id: 'flexible', en: 'Flexible', ar: 'مرن' },
];

export function ContactHub({ lang, onCopyEmail, emailCopied }: ContactHubProps) {
  const [scope, setScope] = useState(UI_COPY.contact.scopes[0].id);
  const [timeline, setTimeline] = useState(TIMELINES[0].id);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const selectedScopeObj =
    UI_COPY.contact.scopes.find((s) => s.id === scope) ?? UI_COPY.contact.scopes[0];
  const selectedTimelineObj =
    TIMELINES.find((t) => t.id === timeline) ?? TIMELINES[0];

  const composeBody = () => {
    const scopeLabel = selectedScopeObj[lang];
    const timelineLabel = selectedTimelineObj[lang];
    const fromPart = name.trim()
      ? `${name.trim()} (${senderEmail.trim() || 'No email'})`
      : 'Portfolio Visitor';
    const msgPart =
      message.trim() ||
      (lang === 'ar'
        ? 'مرحباً عبدالرحمن، حابب نتواصل بخصوص مشروع/فرصة تصميم UI/UX.'
        : 'Hi Abdelrahman, I would like to connect regarding a UI/UX opportunity.');
    return `Scope: ${scopeLabel}\nTimeline: ${timelineLabel}\nFrom: ${fromPart}\n\n${msgPart}`;
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio] ${selectedScopeObj.en}${name.trim() ? ` — ${name.trim()}` : ''}`
    );
    const body = encodeURIComponent(composeBody());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSendWhatsapp = () => {
    const text = encodeURIComponent(composeBody());
    window.open(`${PROFILE.whatsappUrl}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const socialTiles = [
    {
      name: 'WhatsApp',
      handle: PROFILE.phoneDisplay,
      href: PROFILE.whatsappUrl,
      icon: WhatsAppIcon,
    },
    {
      name: 'LinkedIn',
      handle: 'in/b0da',
      href: PROFILE.linkedinUrl,
      icon: LinkedInIcon,
    },
    {
      name: 'Behance',
      handle: 'behance.net/b0da',
      href: PROFILE.behanceUrl,
      icon: BehanceIcon,
    },
    {
      name: 'GitHub',
      handle: '@b0da-ux',
      href: PROFILE.githubUrl,
      icon: GitHubIcon,
    },
    {
      name: 'Instagram',
      handle: '@abdoghanem.ph',
      href: PROFILE.instagramUrl,
      icon: InstagramIcon,
    },
    {
      name: 'Facebook',
      handle: '3bdo.ph1',
      href: PROFILE.facebookUrl,
      icon: FacebookIcon,
    },
  ];

  return (
    <section id="contact" className="px-5 py-7 sm:px-10 sm:py-10">
      {/* =====================================================================
          1. ARCHITECTURAL STUDIO INVITATION HEADER (Ottoman Brass Crest)
         ===================================================================== */}
      <div
        className="relative overflow-hidden rounded-[26px] border p-6 sm:p-9"
        style={{
          background:
            'radial-gradient(circle at 85% 15%, var(--accent-soft), transparent 55%), var(--surface)',
          borderColor: 'var(--hud-border)',
        }}
      >
        {/* Subtle geometric 8-point brass corner mark */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -end-8 -top-8 h-44 w-44 opacity-[0.09]"
          style={{ color: 'var(--brass)' }}
        >
          <polygon
            points="60,6 75,38 114,42 84,66 94,104 60,84 26,104 36,66 6,42 45,38"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <circle cx="60" cy="60" r="36" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[58ch]">
            <div className="flex flex-wrap items-center gap-3 text-[12.5px] font-semibold">
              <span
                className="inline-flex items-center gap-2 rounded-full px-3 py-1"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
                {lang === 'ar' ? 'متاح للتعاون والفرص المختارة' : 'Available for Select Roles & Projects'}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                <IconMapPin size={14} stroke={1.75} />
                {PROFILE.location[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                <IconClock size={14} stroke={1.75} />
                {lang === 'ar' ? 'رد خلال 24 ساعة' : 'Replies within 24h'}
              </span>
            </div>

            <h2 className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
              {UI_COPY.contact.heading[lang]}
            </h2>
            <p className="m-0 mt-3 text-[15px] leading-[1.68] text-[var(--ink-secondary)]">
              {UI_COPY.contact.subheading[lang]}
            </p>
          </div>

          {/* Fast Action Trio: Row 1 Email Copy | Row 2 WhatsApp + CV PDF side-by-side */}
          <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto sm:min-w-[300px]">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-[13.5px] font-bold transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              {emailCopied ? <IconCheck size={16} stroke={2} /> : <IconCopy size={16} stroke={1.8} />}
              <span className="font-mono-data text-[13px]" dir="ltr">
                {emailCopied ? UI_COPY.contact.copied[lang] : PROFILE.email}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-4 text-[13.5px] font-semibold text-[var(--ink)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--line-strong)',
                }}
              >
                <WhatsAppIcon size={17} />
                <span>{lang === 'ar' ? 'واتساب مباشر' : 'WhatsApp'}</span>
              </a>

              <a
                href={PROFILE.cvPdfPath}
                download="Abdelrahman_Ghanem_CV.pdf"
                className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-4 text-[13.5px] font-semibold text-[var(--ink)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--line-strong)',
                }}
              >
                <DownloadCvIcon size={17} />
                <span>CV PDF</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          2. ASYMMETRIC STUDIO DESK: SOCIAL PAVILION GRID + QUICK BRIEF COMPOSER
         ===================================================================== */}
      <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12">
        {/* Left: 2×3 Unified Social Channels Pavilion (5 cols) */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-5">
          <div>
            <div className="mb-3.5 text-[12.5px] font-bold tracking-[0.06em] text-[var(--ink-muted)] uppercase">
              {UI_COPY.contact.directTitle[lang]}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {socialTiles.map((tile) => {
                const Icon = tile.icon;
                return (
                  <a
                    key={tile.name}
                    href={tile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-[18px] border p-4 no-underline transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--line)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border text-[var(--ink)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
                        style={{
                          backgroundColor: 'var(--bg)',
                          borderColor: 'var(--line)',
                        }}
                      >
                        <Icon size={18} />
                      </span>
                      <IconArrowUpRight
                        size={16}
                        stroke={1.75}
                        className="text-[var(--ink-muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                      />
                    </div>
                    <div className="mt-4">
                      <div className="font-display text-[14.5px] font-bold text-[var(--ink)]">
                        {tile.name}
                      </div>
                      <div
                        className="mt-0.5 truncate font-mono-data text-[11.5px] text-[var(--ink-muted)]"
                        dir="ltr"
                      >
                        {tile.handle}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Direct Email & Phone Bar */}
          <a
            href={`mailto:${PROFILE.email}`}
            className="group flex items-center justify-between rounded-[18px] border px-4 py-3.5 no-underline transition-colors hover:border-[var(--accent)]"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--line)',
            }}
          >
            <div className="flex items-center gap-3">
              <span
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                <IconMail size={18} stroke={1.75} />
              </span>
              <div>
                <div className="text-[11.5px] font-medium text-[var(--ink-muted)]">
                  {lang === 'ar' ? 'راسلني مباشرة' : 'Direct Email'}
                </div>
                <div className="font-mono-data text-[13px] font-semibold text-[var(--ink)]" dir="ltr">
                  {PROFILE.email}
                </div>
              </div>
            </div>
            <IconArrowUpRight
              size={16}
              stroke={1.75}
              className="text-[var(--ink-muted)] group-hover:text-[var(--accent)]"
            />
          </a>
        </div>

        {/* Right: Structured Studio Brief Composer (7 cols) */}
        <form
          onSubmit={handleSendEmail}
          className="flex flex-col justify-between rounded-[24px] border p-6 sm:p-7 lg:col-span-7"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--line)',
          }}
        >
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="m-0 font-display text-[19px] font-bold text-[var(--ink)]">
                {UI_COPY.contact.briefTitle[lang]}
              </h3>
              <span className="font-mono-data text-[11.5px] text-[var(--ink-muted)]">
                01 — 03
              </span>
            </div>

            {/* Scope + Timeline Selection */}
            <div className="space-y-3">
              <div className="text-[12px] font-semibold text-[var(--ink-muted)]">
                {lang === 'ar' ? 'نوع المشروع أو الفرصة' : 'Engagement Scope'}
              </div>
              <div className="flex flex-wrap gap-2">
                {UI_COPY.contact.scopes.map((item) => {
                  const active = scope === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setScope(item.id)}
                      aria-pressed={active}
                      className="rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors"
                      style={
                        active
                          ? {
                              backgroundColor: 'var(--accent)',
                              color: 'var(--accent-ink)',
                              borderColor: 'transparent',
                            }
                          : {
                              backgroundColor: 'var(--bg)',
                              color: 'var(--ink-secondary)',
                              borderColor: 'var(--line)',
                            }
                      }
                    >
                      {item[lang]}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[12px] font-semibold text-[var(--ink-muted)]">
                  {lang === 'ar' ? 'الجدول الزمني:' : 'Timeline:'}
                </span>
                {TIMELINES.map((t) => {
                  const active = timeline === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTimeline(t.id)}
                      aria-pressed={active}
                      className="rounded-full border px-3 py-1 text-[12px] font-semibold transition-colors"
                      style={
                        active
                          ? {
                              backgroundColor: 'var(--ink)',
                              color: 'var(--bg)',
                              borderColor: 'transparent',
                            }
                          : {
                              backgroundColor: 'transparent',
                              color: 'var(--ink-secondary)',
                              borderColor: 'var(--line)',
                            }
                      }
                    >
                      {t[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Architectural Inputs */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="brief-name"
                  className="mb-1.5 block text-[12px] font-semibold text-[var(--ink-secondary)]"
                >
                  {UI_COPY.contact.namePlaceholder[lang]}
                </label>
                <input
                  id="brief-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'ar' ? 'مثال: سارة الحربي' : 'e.g. Sarah Al-Harbi'}
                  className="h-11 w-full rounded-xl border px-3.5 text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--line)',
                  }}
                />
              </div>
              <div>
                <label
                  htmlFor="brief-email"
                  className="mb-1.5 block text-[12px] font-semibold text-[var(--ink-secondary)]"
                >
                  {UI_COPY.contact.emailPlaceholder[lang]}
                </label>
                <input
                  id="brief-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@company.com"
                  dir="ltr"
                  className="h-11 w-full rounded-xl border px-3.5 text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--line)',
                  }}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="brief-msg"
                className="mb-1.5 block text-[12px] font-semibold text-[var(--ink-secondary)]"
              >
                {lang === 'ar' ? 'نبذة عن المشروع أو الدور المطلوب' : 'Project or Role Brief'}
              </label>
              <textarea
                id="brief-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={UI_COPY.contact.msgPlaceholder[lang]}
                className="w-full resize-none rounded-xl border p-3.5 text-[14px] leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--line)',
                }}
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 text-[14px] font-bold transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <IconSend size={16} stroke={1.85} />
              <span>{UI_COPY.contact.sendEmail[lang]}</span>
            </button>

            <button
              type="button"
              onClick={handleSendWhatsapp}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border px-5 text-[14px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--line-strong)',
              }}
            >
              <WhatsAppIcon size={17} />
              <span>{UI_COPY.contact.sendWhatsapp[lang]}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
