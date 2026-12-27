/**
 * Maps repository JPEG paths to generated responsive WebP variants in /images/opt/.
 * Any custom external or newly dropped image URL passes through untouched so
 * public/data/adobe-portfolio.json remains freely swappable.
 */
const OPTIMIZED_WIDTHS: Record<string, number[]> = {
  '/images/hero-starry-portrait.jpg': [640, 1024, 1344],
  '/images/service-portrait.jpg': [480, 864],
  '/images/service-commercial.jpg': [480, 864],
  '/images/service-wedding.jpg': [480, 864],
  '/images/service-color.jpg': [480, 864],
  '/images/work-alpine-before.jpg': [480, 864],
  '/images/work-estate-after.jpg': [480, 960],
  '/images/work-estate-before.jpg': [480, 960],
  '/images/work-fashion-after.jpg': [480, 864],
  '/images/work-fashion-before.jpg': [480, 864],
  '/images/work-food-after.jpg': [480, 960],
  '/images/work-food-before.jpg': [480, 960],
  '/images/work-product-after.jpg': [480, 960],
  '/images/work-product-before.jpg': [480, 960],
  '/images/work-wedding-after.jpg': [480, 960],
  '/images/work-wedding-before.jpg': [480, 960],
};

function toVariantPath(src: string, width: number): string {
  const filename = src.replace(/^\/images\//, '').replace(/\.jpe?g$/i, '');
  return `/images/opt/${filename}-${width}.webp`;
}

export function getResponsiveImageProps(src: string, sizes: string): {
  src: string;
  srcSet?: string;
  sizes?: string;
} {
  const widths = OPTIMIZED_WIDTHS[src];
  if (!widths || widths.length === 0) {
    return { src };
  }
  const largest = widths[widths.length - 1];
  return {
    src: toVariantPath(src, largest),
    srcSet: widths.map((w) => `${toVariantPath(src, w)} ${w}w`).join(', '),
    sizes,
  };
}
