import { useReducedMotion } from 'framer-motion';
import { getResponsiveImageProps } from '../utils/image';

interface LivingStarryCanvasProps {
  src: string;
  alt: string;
  className?: string;
  isRtl?: boolean;
  mirrorInRtl?: boolean;
}

/**
 * Renders the cohesive high-resolution Starry Night-inspired Van Gogh painting
 * via responsive WebP variants, with gentle museum Ken Burns drift (disabled under
 * prefers-reduced-motion) and optional horizontal mirroring in RTL layouts so the
 * portrait sits opposite right-aligned Arabic copy.
 */
export function LivingStarryCanvas({
  src,
  alt,
  className = '',
  isRtl = false,
  mirrorInRtl = true,
}: LivingStarryCanvasProps) {
  const prefersReducedMotion = useReducedMotion();
  const imgProps = getResponsiveImageProps(src, '100vw');
  const shouldMirror = mirrorInRtl && isRtl;

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#0b1522] ${className}`}>
      <div className={`h-full w-full ${shouldMirror ? 'scale-x-[-1]' : ''}`}>
        <img
          {...imgProps}
          alt={alt}
          fetchPriority="high"
          decoding="async"
          draggable={false}
          className={`h-full w-full object-cover object-[72%_32%] select-none ${
            prefersReducedMotion ? '' : 'starry-living-img'
          }`}
        />
      </div>

      {/* Subtle edge-vignette wash to harmonize contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1522]/40 via-transparent to-[#070e18]/20"
      />
    </div>
  );
}
