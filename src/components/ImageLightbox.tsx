import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { EASE_EXPO, EASE_EXIT } from './motion/MotionPrimitives';

export interface LightboxImage {
  src: string;
  caption: string;
}

export function ImageLightbox({
  image,
  onClose,
}: {
  image: LightboxImage | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!image) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={image.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_EXIT }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/90 p-5 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute end-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X size={20} />
          </button>

          <motion.img
            src={image.src}
            alt={image.caption}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.28, ease: EASE_EXPO }}
            className="max-h-[82vh] max-w-full rounded-2xl object-contain shadow-2xl"
          />
          {image.caption && (
            <p className="mt-4 max-w-[65ch] text-center text-[13.5px] text-white/80">
              {image.caption}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
