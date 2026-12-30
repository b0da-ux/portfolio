import React, { useEffect, useRef, useState } from 'react';
import { CursorState } from '../types/portfolio';

interface CustomCursorProps {
  cursor: CursorState;
  isDragging: boolean;
}

/**
 * Signature 120fps Ottoman Brass Diamond-Lens Custom Cursor
 * Uses pure GPU translate3d in a single lightweight rAF loop (0 React re-renders during mouse movement)
 * so pointer tracking feels instantaneous and zero-lag alongside WebGL!
 */
export function CustomCursor({ cursor, isDragging }: CustomCursorProps) {
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [overButton, setOverButton] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const targetPos = useRef({ x: -120, y: -120 });
  const ringPos = useRef({ x: -120, y: -120 });
  const activeRef = useRef(false);

  useEffect(() => {
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const tx = targetPos.current.x;
      const ty = targetPos.current.y;

      // Center diamond pin follows pointer 1:1 with zero latency
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      }

      // Outer sculpted brass reticle glides smoothly behind
      ringPos.current.x += (tx - ringPos.current.x) * 0.22;
      ringPos.current.y += (ty - ringPos.current.y) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;

      if (!activeRef.current) {
        activeRef.current = true;
        ringPos.current.x = e.clientX;
        ringPos.current.y = e.clientY;
        document.body.classList.add('custom-cursor-active');
        setActive(true);
      }

      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      setVisible(true);

      const el = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        el?.closest('a, button, input, textarea, [role="button"]')
      );
      setOverButton((prev) => (prev === isInteractive ? prev : isInteractive));
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => {
      if (activeRef.current) setVisible(true);
    };
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    rafId = requestAnimationFrame(animate);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, []);

  if (!active) return null;

  const showPill = cursor.mode === 'label' && Boolean(cursor.label) && !isDragging;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 140ms ease',
      }}
    >
      {/* Outer Sculpted Ottoman Brass Reticle / Contextual Pill */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 will-change-transform"
      >
        {showPill ? (
          <div
            className="flex h-9 items-center gap-2 rounded-full border px-4 shadow-xl backdrop-blur-md transition-transform duration-150"
            style={{
              backgroundColor: 'var(--ink)',
              borderColor: 'var(--accent)',
              color: 'var(--bg)',
              transform: pressed ? 'scale(0.92)' : 'scale(1)',
            }}
          >
            <span
              className="h-2 w-2 rotate-45"
              style={{ backgroundColor: 'var(--accent)' }}
            />
            <span className="whitespace-nowrap text-[11px] font-extrabold tracking-[0.09em] uppercase">
              {cursor.label}
            </span>
          </div>
        ) : isDragging ? (
          <div
            className="flex h-10 items-center gap-2 rounded-full border px-3.5 shadow-lg backdrop-blur-md"
            style={{
              backgroundColor: 'var(--hud-bg)',
              borderColor: 'var(--accent)',
              color: 'var(--ink)',
            }}
          >
            <span className="text-[11px] font-bold" style={{ color: 'var(--accent)' }}>‹</span>
            <span className="h-2 w-2 rotate-45" style={{ backgroundColor: 'var(--accent)' }} />
            <span className="text-[11px] font-bold" style={{ color: 'var(--accent)' }}>›</span>
          </div>
        ) : (
          /* Signature Architectural Brass Diamond Reticle (distinct from OS arrow!) */
          <div
            className="relative flex items-center justify-center transition-all duration-200"
            style={{
              width: overButton ? 40 : 28,
              height: overButton ? 40 : 28,
              transform: `scale(${pressed ? 0.8 : 1}) rotate(${overButton ? 45 : 45}deg)`,
              borderRadius: overButton ? '9999px' : '5px',
              border: `1.75px solid ${overButton ? 'var(--accent)' : 'var(--brass)'}`,
              backgroundColor: overButton ? 'var(--accent-soft)' : 'rgba(224, 180, 103, 0.06)',
              boxShadow: overButton
                ? '0 0 0 4px rgba(224, 180, 103, 0.12)'
                : '0 2px 10px rgba(0, 0, 0, 0.16)',
            }}
          >
            {/* Subtle corner architectural tick marks when resting */}
            {!overButton && (
              <span
                className="h-full w-full rounded-[4px] border"
                style={{
                  borderColor: 'var(--ink)',
                  opacity: 0.25,
                  transform: 'rotate(45deg) scale(0.84)',
                }}
              />
            )}
          </div>
        )}
      </div>

      {/* Zero-Latency Center Jewel Pin */}
      {!showPill && !isDragging && (
        <div
          ref={dotRef}
          className="fixed left-0 top-0 will-change-transform"
        >
          <div
            className="transition-transform duration-100"
            style={{
              width: overButton ? 7 : 6,
              height: overButton ? 7 : 6,
              transform: `rotate(45deg) scale(${pressed ? 1.45 : 1})`,
              backgroundColor: 'var(--accent)',
              boxShadow: '0 0 0 1.5px var(--bg)',
            }}
          />
        </div>
      )}
    </div>
  );
}
