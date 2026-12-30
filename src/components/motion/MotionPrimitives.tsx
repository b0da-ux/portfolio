import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import Lenis from 'lenis';

/**
 * IMPECCABLE MOTION THESIS CONSTANTS
 * Confident exponential arrivals; exits run faster than entrances.
 */
export const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_EXIT: [number, number, number, number] = [0.4, 0, 1, 1];

export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 32,
  mass: 0.7,
};

/**
 * SmoothScrollProvider — powered by darkroomengineering/lenis
 * Automatically disables when user prefers reduced motion or when an overlay locks scroll.
 */
export function SmoothScrollProvider({
  locked,
  children,
}: {
  locked: boolean;
  children: React.ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (locked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [locked]);

  return <>{children}</>;
}

/**
 * MaskedHeading — Adapted from React-Bits MaskedHeading + Impeccable Motion Thesis
 * Reveals crisp display typography through an overflow mask with exponential deceleration.
 * Visible fallback immediately when prefers-reduced-motion is active.
 */
export function MaskedHeading({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '104%', opacity: 0.01 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: 0.72,
          delay,
          ease: EASE_EXPO,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * RevealBlock — Restraint-first viewport arrival (Impeccable Craft Floor)
 * Never hides content permanently; short subtle spatial travel with exponential ease.
 */
export function RevealBlock({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduced ? { opacity: 0.92 } : { opacity: 0, y: 18 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: reduced ? 0.2 : 0.56,
        delay: reduced ? 0 : Math.min(delay, 0.24),
        ease: EASE_EXPO,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Magnet — Adapted from React-Bits Magnet & Motion-Primitives Magnetic
 * Outer wrapper stays stationary (obeying Impeccable's Hover Law so pointer hitbox never slips);
 * inner visual child shifts gently toward cursor with damped spring physics.
 */
export function Magnet({
  children,
  strength = 0.22,
  className = '',
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 300, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 300, damping: 24, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !containerRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = containerRef.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-10, Math.min(10, offsetX * strength)));
    rawY.set(Math.max(-8, Math.min(8, offsetY * strength)));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      <motion.div style={reduced ? undefined : { x, y }}>
        {children}
      </motion.div>
    </div>
  );
}

/**
 * SpotlightSurface — Adapted from React-Bits SpotlightCard
 * Tracks pointer position via CSS custom properties for zero React re-renders.
 */
export function SpotlightSurface({
  children,
  className = '',
  as: Tag = 'div',
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'section';
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const Component = Tag as React.ElementType;

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-surface ${className}`}
    >
      {children}
    </Component>
  );
}

/**
 * TiltedStage — Adapted from React-Bits TiltedCard
 * Subtle physical perspective tilt on hover for hero portrait / device frames.
 */
export function TiltedStage({
  children,
  maxTilt = 5,
  className = '',
}: {
  children: React.ReactNode;
  maxTilt?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(ry, { stiffness: 220, damping: 24 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rx.set(-py * maxTilt * 2);
    ry.set(px * maxTilt * 2);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 1100 }}
      className={className}
    >
      <motion.div
        style={
          reduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * CountUpNumber — Adapted from React-Bits CountUp
 * Animates numeric values once in view using tabular numerals.
 */
export function CountUpNumber({
  target,
  suffix = '',
  className = '',
}: {
  target: number;
  suffix?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(reduced ? target : 0);

  useEffect(() => {
    if (!isInView) return;
    if (reduced) {
      setDisplay(target);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, reduced, target]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
      {suffix}
    </span>
  );
}
