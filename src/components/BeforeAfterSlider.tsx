import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronsLeftRight, ImageOff } from 'lucide-react';
import { getResponsiveImageProps } from '../utils/image';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
  initialPosition?: number;
  aspectClass?: string;
  objectPosition?: string;
  valueTextTemplate?: string;
  loadingLabel?: string;
  errorLabel?: string;
  sizes?: string;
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
  valueTextTemplate,
  loadingLabel,
  errorLabel,
  sizes,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const afterImgRef = useRef<HTMLImageElement>(null);
  const beforeImgRef = useRef<HTMLImageElement>(null);

  const clampedInitial = Math.max(2, Math.min(98, initialPosition));
  const [position, setPosition] = useState(clampedInitial);
  const [dragging, setDragging] = useState(false);

  const [afterLoaded, setAfterLoaded] = useState(false);
  const [beforeLoaded, setBeforeLoaded] = useState(false);
  const [afterError, setAfterError] = useState(false);
  const [beforeError, setBeforeError] = useState(false);

  const resolvedSizes = sizes ?? '(max-width: 1024px) 100vw, 66vw';
  const afterImgProps = getResponsiveImageProps(afterSrc, resolvedSizes);
  const beforeImgProps = getResponsiveImageProps(beforeSrc, resolvedSizes);

  useEffect(() => {
    const afterEl = afterImgRef.current;
    const beforeEl = beforeImgRef.current;

    setAfterLoaded(Boolean(afterEl?.complete && afterEl.naturalWidth > 0));
    setBeforeLoaded(Boolean(beforeEl?.complete && beforeEl.naturalWidth > 0));
    setAfterError(Boolean(afterEl?.complete && afterEl.naturalWidth === 0 && afterEl.currentSrc));
    setBeforeError(
      Boolean(beforeEl?.complete && beforeEl.naturalWidth === 0 && beforeEl.currentSrc)
    );
  }, [beforeSrc, afterSrc]);

  const hasError = afterError || beforeError;
  const isLoaded = afterLoaded && beforeLoaded;

  const roundedPosition = Math.round(position);
  const valueText = valueTextTemplate
    ? valueTextTemplate
        .replace('{pct}', String(roundedPosition))
        .replace('{before}', beforeLabel)
    : `${roundedPosition}% ${beforeLabel}`;

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(2, Math.min(98, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (hasError) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || hasError) return;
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
    if (hasError) return;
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
      aria-valuemin={2}
      aria-valuemax={98}
      aria-valuenow={roundedPosition}
      aria-valuetext={valueText}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      dir="ltr"
      className={`exhibition-plate-frame group relative w-full ${aspectClass} overflow-hidden bg-[#08101a] select-none touch-none focus-visible:outline-2 focus-visible:outline-[#e7c978] focus-visible:outline-offset-2 ${
        hasError ? 'cursor-default' : 'cursor-ew-resize'
      }`}
    >
      {/* Base layer: Final graded / AFTER image */}
      <img
        ref={afterImgRef}
        {...afterImgProps}
        alt={`${alt} — ${afterLabel}`}
        decoding="async"
        draggable={false}
        onLoad={() => {
          setAfterLoaded(true);
          setAfterError(false);
        }}
        onError={() => {
          setAfterError(true);
          setAfterLoaded(false);
        }}
        style={{ objectPosition }}
        className={`absolute inset-0 h-full w-full object-cover pointer-events-none transition-opacity duration-300 ${
          hasError ? 'opacity-0' : isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Clipped top layer: Original RAW / BEFORE image */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 overflow-hidden pointer-events-none transition-opacity duration-300 ${
          hasError ? 'opacity-0' : isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          ref={beforeImgRef}
          {...beforeImgProps}
          alt=""
          decoding="async"
          draggable={false}
          onLoad={() => {
            setBeforeLoaded(true);
            setBeforeError(false);
          }}
          onError={() => {
            setBeforeError(true);
            setBeforeLoaded(false);
          }}
          style={{ objectPosition }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {/* Subtle muted brass shimmer overlay while either image is loading */}
      {!isLoaded && !hasError && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-gradient-to-br from-[#0e1928] via-[#1b2a3c] to-[#0b1522] animate-pulse motion-reduce:animate-none"
        >
          {loadingLabel && (
            <span className="rounded-[3px] border border-[#d8b25a]/30 bg-[#070e18]/75 px-3 py-1.5 text-[0.76rem] text-[#e7c978]/90">
              {loadingLabel}
            </span>
          )}
        </div>
      )}

      {/* Calm centered error fallback if either comparison image fails to load */}
      {hasError && (
        <div
          role="status"
          className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#0c1725] px-6 text-center"
        >
          <ImageOff className="h-7 w-7 text-[#d8b25a]/75" aria-hidden="true" />
          <p className="max-w-sm text-pretty text-[0.86rem] leading-relaxed text-[#c7cfda]">
            {errorLabel ?? 'Comparison image unavailable.'}
          </p>
        </div>
      )}

      {/* Labels anchored to physical left/right corners matching clip direction */}
      {!hasError && (
        <>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-2.5 left-2.5 sm:top-4 sm:left-4 rounded-[3px] border border-[#ebe5d8]/24 bg-[#070e18]/82 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[0.75rem] font-medium tracking-[0.02em] text-[#ebe5d8] backdrop-blur-sm transition-opacity duration-200 ${
              position < 18 || !isLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {beforeLabel}
          </span>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-2.5 right-2.5 sm:top-4 sm:right-4 rounded-[3px] border border-[#d8b25a]/45 bg-[#070e18]/84 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[0.75rem] font-medium tracking-[0.02em] text-[#f0d894] backdrop-blur-sm transition-opacity duration-200 ${
              position > 82 || !isLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {afterLabel}
          </span>

          {/* Crisp brass divider hairline + grab handle */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#f0d894]/70 via-[#d8b25a] to-[#f0d894]/70 shadow-[0_0_16px_rgba(0,0,0,0.85)] transition-opacity duration-200 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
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
        </>
      )}
    </div>
  );
}
