import { useCallback, useRef, useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
  initialPosition?: number;
  aspectClass?: string;
  objectPosition?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  alt,
  initialPosition = 50,
  aspectClass = 'aspect-[4/3]',
  objectPosition = '50% 50%',
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(initialPosition);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(2, Math.min(98, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      setDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 3;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((prev) => Math.max(2, prev - step));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((prev) => Math.min(98, prev + step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(2);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(98);
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`${alt} — ${beforeLabel} vs ${afterLabel}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      dir="ltr"
      className={`group relative w-full ${aspectClass} overflow-hidden rounded-[14px] border border-[#ebe5d8]/14 bg-[#08101a] select-none touch-none cursor-ew-resize shadow-[0_24px_60px_rgba(2,6,14,0.6)]`}
    >
      {/* Base layer: Final graded / AFTER image */}
      <img
        src={afterSrc}
        alt={`${alt} — ${afterLabel}`}
        draggable={false}
        style={{ objectPosition }}
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
      />

      {/* Clipped top layer: Original RAW / BEFORE image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt=""
          draggable={false}
          style={{ objectPosition }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {/* Labels anchored to physical left/right corners matching clip direction */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2.5 left-2.5 sm:top-4 sm:left-4 rounded-full border border-[#ebe5d8]/22 bg-[#070e18]/80 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[0.66rem] sm:text-[0.72rem] font-medium tracking-[0.02em] text-[#ebe5d8] backdrop-blur-sm transition-opacity duration-200 ${
          position < 18 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {beforeLabel}
      </span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2.5 right-2.5 sm:top-4 sm:right-4 rounded-full border border-[#d8b25a]/45 bg-[#070e18]/82 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[0.66rem] sm:text-[0.72rem] font-medium tracking-[0.02em] text-[#f0d894] backdrop-blur-sm transition-opacity duration-200 ${
          position > 82 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {afterLabel}
      </span>

      {/* Crisp brass divider hairline + grab handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#f0d894]/70 via-[#d8b25a] to-[#f0d894]/70 shadow-[0_0_16px_rgba(0,0,0,0.85)]"
        style={{ left: `${position}%` }}
      >
        <div
          className={`absolute top-1/2 left-1/2 flex h-9 w-9 sm:h-11 sm:w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#f2dc9b]/70 bg-[#0b1522]/88 text-[#e7c978] shadow-[0_10px_24px_rgba(0,0,0,0.75)] backdrop-blur-sm transition-transform duration-150 ${
            dragging ? 'scale-110 bg-[#d8b25a] text-[#0b1522]' : 'group-hover:scale-105'
          }`}
        >
          <ChevronsLeftRight className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
        </div>
      </div>
    </div>
  );
}
