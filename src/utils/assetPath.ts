/**
 * Resolves local public asset paths safely across both root deployments (Vercel: `/`)
 * and subpath deployments (GitHub Pages: `/starryArt-Gallery/`).
 */
export function assetPath(path: string): string {
  if (!path) return path;
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}
