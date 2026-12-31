import { useState, type ReactNode } from 'react';
import { IconBrandBehance, IconBrandLinkedin, IconBrandWhatsapp, IconDownload } from './icons';
import { useSite } from '../App';
import { COPY, PROFILE } from '../content/site';

export function CvLink({ className = '', iconClass, children }: { className?: string; iconClass?: string; children?: ReactNode }) {
  const { t, asset } = useSite();
  return (
    <a href={asset(PROFILE.cv)} download className={`btn ${className}`}>
      <IconDownload size={20} aria-hidden="true" className={iconClass} />
      {children ?? t(COPY.nav.cv)}
    </a>
  );
}

function Header() {
  const { t, lang, link, route } = useSite();
  const other = lang === 'en' ? 'ar' : 'en';
  const item = 'inline-flex min-h-11 items-center hover:text-accent';
  return (
    <header className="site-header z-30 border-b border-line bg-white md:sticky md:top-0">
      <div className="wrap flex flex-wrap items-center gap-x-4 max-[22.5rem]:gap-x-1.5 sm:gap-x-6 md:h-18 md:flex-nowrap">
        <a href={link()} className="me-auto inline-flex min-h-14 items-center font-semibold max-sm:text-base max-[22.5rem]:text-sm sm:text-lg">
          {t(PROFILE.name)}
        </a>
        <nav aria-label={t(COPY.nav.label)} className="order-last flex w-full gap-6 md:order-none md:w-auto">
          <a href={link({ hash: 'work' })} className={item}>{t(COPY.nav.work)}</a>
          <a href={link({ hash: 'experience' })} className={item}>{t(COPY.nav.experience)}</a>
          <a href="#contact" className={item}>{t(COPY.nav.contact)}</a>
        </nav>
        <a href={link({ project: route.project, lang: other })} lang={other} hrefLang={other} className={item}>
          {t(COPY.nav.switchTo)}
        </a>
        <CvLink iconClass="max-sm:hidden" className="btn-primary !min-h-11 !px-3 sm:!px-4">
          <span className="sm:hidden" aria-hidden="true">{t(COPY.nav.cvShort)}</span>
          <span className="max-sm:sr-only">{t(COPY.nav.cv)}</span>
        </CvLink>
      </div>
    </header>
  );
}

function Contact() {
  const { t, asset } = useSite();
  const copy = COPY.contact;
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  const social = 'inline-flex min-h-11 items-center gap-2 link';
  return (
    <footer id="contact" className="mt-24 bg-ink text-white sm:mt-32" data-dark>
      <div className="wrap grid items-end gap-10 pt-16 md:grid-cols-[1fr_minmax(0,320px)] md:pt-20">
        <div className="pb-4 md:pb-20">
          <h2 className="text-3xl sm:text-4xl">{t(copy.title)}</h2>
          <p className="mt-4 max-w-[56ch] text-white/85">{t(copy.body)}</p>
          <p className="mt-8">
            <a href={`mailto:${PROFILE.email}`} dir="ltr" className="inline-flex min-h-11 items-center text-xl font-medium break-all underline decoration-1 underline-offset-8 hover:decoration-2 sm:text-3xl">
              {PROFILE.email}
            </a>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CvLink className="bg-white text-ink hover:bg-[#dbe4fb]" />
            <button type="button" onClick={copyEmail} className="btn cursor-pointer border border-white/50 hover:bg-white/10">
              {t(copy.copy)}
            </button>
          </div>
          <p role="status" className="mt-3 min-h-7 text-[15px]">
            {status === 'copied' && t(copy.copied)}
            {status === 'failed' && t(copy.copyFailed)}
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-1 [&_a:hover]:text-white">
            <li><a className={social} href={PROFILE.linkedin}><IconBrandLinkedin size={20} aria-hidden="true" />LinkedIn</a></li>
            <li><a className={social} href={PROFILE.whatsapp}><IconBrandWhatsapp size={20} aria-hidden="true" />WhatsApp</a></li>
            <li><a className={social} href={PROFILE.behance}><IconBrandBehance size={20} aria-hidden="true" />Behance</a></li>
          </ul>
        </div>
        <img
          src={asset('work/portrait.webp')}
          width={640}
          height={800}
          loading="lazy"
          alt={t(copy.portraitAlt)}
          className="block h-auto w-56 rounded-t-slab md:w-full"
        />
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { t } = useSite();
  return (
    <>
      <a href="#main" className="fixed start-4 top-2 z-50 -translate-y-24 rounded-control bg-ink px-4 py-3 text-white focus:translate-y-0">
        {t(COPY.skip)}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Contact />
    </>
  );
}
