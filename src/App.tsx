import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { CursorState, GalleryStation, Lang, Theme } from './types/portfolio';
import { GALLERY_STATIONS, PROFILE } from './data/portfolioData';
import { EASE_EXPO } from './components/motion/MotionPrimitives';
import { CustomCursor } from './components/CustomCursor';
import { GalleryScene3D } from './components/gallery/GalleryScene3D';
import { MobileGallery3D } from './components/gallery/MobileGallery3D';
import { GalleryChrome } from './components/gallery/GalleryChrome';
import { CatalogueDrawer } from './components/gallery/CatalogueDrawer';
import { ExhibitOverlay } from './components/gallery/ExhibitOverlay';
import { CvPreviewModal } from './components/CvPreviewModal';
import { ImageLightbox, LightboxImage } from './components/ImageLightbox';

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem('ag-gallery-lang');
    return saved === 'ar' || saved === 'en' ? saved : 'en';
  });

  // Default to Daylight Architectural Museum (like Frantz Lamothe reference), with 1-click Night toggle
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('ag-gallery-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'light';
  });

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 900 : false
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [jumpRequest, setJumpRequest] = useState<{ index: number; token: number } | null>(null);
  const [zoomedStationId, setZoomedStationId] = useState<string | null>(null);
  const [overlayStation, setOverlayStation] = useState<GalleryStation | null>(null);

  const [catalogueOpen, setCatalogueOpen] = useState(false);
  const [printCvOpen, setPrintCvOpen] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);

  const [cursor, setCursor] = useState<CursorState>({ mode: 'default' });
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const [emailCopied, setEmailCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const zoomTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 899px)');
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Sync lang, dir, and theme to <html>
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    window.localStorage.setItem('ag-gallery-lang', lang);
    document.title =
      lang === 'ar'
        ? 'عبدالرحمن غانم — معرض أعمال UI/UX ثلاثي الأبعاد'
        : 'Abdelrahman Ghanem — 3D UI/UX Exhibition Gallery';
  }, [lang]);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('data-theme', theme);
    window.localStorage.setItem('ag-gallery-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#ECEAE4' : '#0C0D10');
    }
  }, [theme]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2400);
  }, []);

  const handleCopyEmail = useCallback(() => {
    const done = () => {
      setEmailCopied(true);
      showToast(
        lang === 'ar'
          ? `تم نسخ البريد الإلكتروني: ${PROFILE.email}`
          : `Copied to clipboard: ${PROFILE.email}`
      );
      window.setTimeout(() => setEmailCopied(false), 2400);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).then(done, done);
    } else {
      done();
    }
  }, [lang, showToast]);

  const jumpToIndex = useCallback((index: number) => {
    setActiveIndex(index);
    setHasInteracted(true);
    setJumpRequest({ index, token: Date.now() + Math.random() });
  }, []);

  /**
   * Cinematic 3D Zoom-In Choreography:
   * Camera glides smoothly across the gallery floor right up to the chosen frame,
   * then the Exhibit detail sheet unfolds effortlessly.
   */
  const zoomIntoStation = useCallback(
    (station: GalleryStation, explicitIdx?: number) => {
      const idx =
        explicitIdx ?? GALLERY_STATIONS.findIndex((s) => s.id === station.id);
      if (idx >= 0) {
        setActiveIndex(idx);
        setJumpRequest({ index: idx, token: Date.now() + Math.random() });
      }
      setHasInteracted(true);
      setCatalogueOpen(false);
      setCursor({ mode: 'default' });
      setZoomedStationId(station.id);

      if (zoomTimerRef.current) {
        window.clearTimeout(zoomTimerRef.current);
      }

      // On Desktop 3D, let the visitor feel the physical 3D camera zoom-in for 320ms before opening sheet!
      const delay = isMobile || Boolean(overlayStation) ? 40 : 340;
      zoomTimerRef.current = window.setTimeout(() => {
        setOverlayStation(station);
      }, delay);
    },
    [isMobile, overlayStation]
  );

  const handleReturnToGallery = useCallback(() => {
    if (zoomTimerRef.current) {
      window.clearTimeout(zoomTimerRef.current);
    }
    setOverlayStation(null);
    setZoomedStationId(null);
  }, []);

  const isAnyOverlayOpen = Boolean(
    zoomedStationId || overlayStation || catalogueOpen || printCvOpen || lightbox
  );

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Adaptive Gallery Lens Custom Cursor (Desktop Fine Pointer) */}
      <CustomCursor
        cursor={isAnyOverlayOpen ? { mode: 'default' } : cursor}
        isDragging={isDragging}
      />

      {/* Primary Stage: Full 3D WebGL Circular Museum (Desktop) / 60fps 3D Swipe Gallery (Mobile) */}
      {isMobile ? (
        <MobileGallery3D
          lang={lang}
          theme={theme}
          activeIndex={activeIndex}
          onActiveChange={(idx) => {
            setActiveIndex(idx);
            setHasInteracted(true);
          }}
          onSelectStation={(st) => zoomIntoStation(st)}
        />
      ) : (
        <GalleryScene3D
          lang={lang}
          theme={theme}
          activeIndex={activeIndex}
          zoomedStationId={zoomedStationId}
          paused={Boolean(overlayStation || catalogueOpen || printCvOpen || lightbox)}
          jumpRequest={jumpRequest}
          onActiveChange={setActiveIndex}
          onSelectStation={(st) => zoomIntoStation(st)}
          onCursorChange={setCursor}
          onDraggingChange={setIsDragging}
          onFirstInteraction={() => setHasInteracted(true)}
        />
      )}

      {/* Architectural Museum Top Bar + Active Plaque HUD + 10-Station Floor-Plan Dock */}
      <GalleryChrome
        lang={lang}
        theme={theme}
        activeIndex={activeIndex}
        isZoomed={Boolean(zoomedStationId)}
        hasInteracted={hasInteracted}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onJumpToIndex={jumpToIndex}
        onZoomStation={(st) => zoomIntoStation(st)}
        onOpenCatalogue={() => setCatalogueOpen(true)}
      />

      {/* All Works Visual Exhibition Catalogue */}
      <CatalogueDrawer
        open={catalogueOpen}
        lang={lang}
        activeIndex={activeIndex}
        onClose={() => setCatalogueOpen(false)}
        onSelectFromCatalogue={(st, idx) => zoomIntoStation(st, idx)}
      />

      {/* Zoomed-In Exhibit Detail Reader (Portrait/About, Projects, Bench App+DS, CV, Contact) */}
      <ExhibitOverlay
        station={overlayStation}
        lang={lang}
        emailCopied={emailCopied}
        onClose={handleReturnToGallery}
        onNavigateStation={(st, idx) => zoomIntoStation(st, idx)}
        onZoomImage={(src, caption) => setLightbox({ src, caption })}
        onCopyEmail={handleCopyEmail}
        onOpenPrintCv={() => setPrintCvOpen(true)}
      />

      {/* Print-Ready Full CV Sheet Modal */}
      <CvPreviewModal
        open={printCvOpen}
        lang={lang}
        onClose={() => setPrintCvOpen(false)}
      />

      {/* Full-Resolution Artwork Lightbox */}
      <ImageLightbox
        image={lightbox}
        onClose={() => setLightbox(null)}
      />

      {/* Confirmation Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.24, ease: EASE_EXPO }}
            className="fixed inset-x-0 bottom-6 z-[90] mx-auto flex w-fit max-w-[92vw] items-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold shadow-2xl"
            style={{
              backgroundColor: 'var(--ink)',
              color: 'var(--bg)',
            }}
          >
            <Check size={15} style={{ color: 'var(--accent)' }} />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
