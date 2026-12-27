import { useReducedMotion } from 'framer-motion';
import { assetPath } from '../utils/assetPath';

interface LivingStarryCanvasProps {
  src: string;
  alt: string;
  className?: string;
}

const STARRY_MP4_SRC = assetPath('/images/starry-night.mp4');
const STARRY_GIF_SRC = assetPath('/images/starry-night.gif');
const VAN_GOGH_CUTOUT_SRC = assetPath('/images/van-gogh-cutout.png');

/**
 * Displays the user's chosen GIPHY Starry Night animation (MP4 primary for smooth
 * 60fps playback & 3x smaller payload, GIF fallback) seamlessly behind the extracted
 * oil-impasto portrait of Van Gogh himself anchored cleanly in the right foreground.
 */
export function LivingStarryCanvas({ src, alt, className = '' }: LivingStarryCanvasProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0b1522]">
        <img
          src={src}
          alt={alt}
          fetchPriority="high"
          decoding="async"
          draggable={false}
          className={`h-full w-full object-cover object-center select-none ${className}`}
        />
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#0b1522] ${className}`}>
      {/* Layer 1: GIPHY animated Starry Night sky (https://giphy.com/gifs/van-gogh-g9wbFB61YEh1u) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={src}
        aria-label={alt}
        className="h-full w-full object-cover object-center scale-[1.03] brightness-[0.88] contrast-[1.06] saturate-[0.94] blur-[0.4px] select-none pointer-events-none"
      >
        <source src={STARRY_MP4_SRC} type="video/mp4" />
        <img
          src={STARRY_GIF_SRC}
          alt={alt}
          className="h-full w-full object-cover object-center select-none"
          draggable={false}
        />
      </video>

      {/* Subtle nocturnal midnight color wash harmonizing the GIF with the Starry Art palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0a1626]/28 mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#07101c]/38 via-transparent to-[#0d1c30]/18"
      />

      {/* Layer 2: Van Gogh portrait cutout preserved crisply in front of the swirling sky */}
      <img
        src={VAN_GOGH_CUTOUT_SRC}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        draggable={false}
        className="pointer-events-none select-none absolute bottom-0 right-0 z-[2] h-[80%] w-auto max-w-[44%] object-contain object-right-bottom brightness-[0.96] contrast-[1.04] drop-shadow-[-10px_8px_28px_rgba(4,9,18,0.68)]"
      />
    </div>
  );
}
