import { curatedProjects } from '../data/portfolioData';
import { siteConfig } from '../data/siteConfig';
import { assetPath } from '../utils/assetPath';
import type { AdobePortfolioFeed, PortfolioProject, ServiceId } from '../types/portfolio';

const VALID_CATEGORIES: ServiceId[] = ['portrait', 'commercial', 'wedding', 'color'];

function normalizeProject(raw: unknown, idx: number): PortfolioProject | null {
  if (!raw || typeof raw !== 'object') return null;
  const item = raw as Record<string, unknown>;
  const afterImageRaw = typeof item.afterImage === 'string' && item.afterImage.trim() ? item.afterImage.trim() : '';
  if (!afterImageRaw) return null;

  const afterImage = assetPath(afterImageRaw);
  const beforeImage =
    typeof item.beforeImage === 'string' && item.beforeImage.trim()
      ? assetPath(item.beforeImage.trim())
      : afterImage;

  const catRaw = typeof item.category === 'string' ? item.category.toLowerCase() : 'color';
  const category: ServiceId = VALID_CATEGORIES.includes(catRaw as ServiceId)
    ? (catRaw as ServiceId)
    : 'color';

  const toLoc = (val: unknown, fallback: string) => {
    if (typeof val === 'string' && val.trim()) {
      return { en: val.trim(), ar: val.trim(), de: val.trim() };
    }
    if (val && typeof val === 'object') {
      const o = val as Partial<Record<'en' | 'ar' | 'de', unknown>>;
      const en = typeof o.en === 'string' && o.en.trim() ? o.en.trim() : fallback;
      const ar = typeof o.ar === 'string' && o.ar.trim() ? o.ar.trim() : en;
      const de = typeof o.de === 'string' && o.de.trim() ? o.de.trim() : en;
      return { en, ar, de };
    }
    return { en: fallback, ar: fallback, de: fallback };
  };

  const meta = (item.meta && typeof item.meta === 'object' ? item.meta : {}) as Record<string, unknown>;

  return {
    id: typeof item.id === 'string' && item.id.trim() ? item.id.trim() : `adobe-project-${idx}`,
    title: toLoc(item.title, `Plate ${idx + 1}`),
    category,
    client: typeof item.client === 'string' && item.client.trim() ? item.client.trim() : 'Adobe Portfolio',
    year: typeof item.year === 'string' || typeof item.year === 'number' ? String(item.year) : '2026',
    location: typeof item.location === 'string' ? item.location : undefined,
    beforeImage,
    afterImage,
    objectPosition: typeof item.objectPosition === 'string' ? item.objectPosition : undefined,
    summary: toLoc(item.summary, 'Retouched and color-graded editorial commission.'),
    gradingNotes: toLoc(item.gradingNotes, 'Custom color grading, tone balance, and texture finishing.'),
    deliverables: Array.isArray(item.deliverables)
      ? item.deliverables.filter((d): d is string => typeof d === 'string' && d.trim().length > 0)
      : ['Color Graded Master'],
    featured: Boolean(item.featured),
    adobeUrl:
      typeof item.adobeUrl === 'string' &&
      (item.adobeUrl.startsWith('https://') || item.adobeUrl.startsWith('http://'))
        ? item.adobeUrl
        : undefined,
    meta: {
      profile: typeof meta.profile === 'string' ? meta.profile : 'Adobe Calibrated LUT',
      temperatureShift: typeof meta.temperatureShift === 'string' ? meta.temperatureShift : 'D65 Calibrated',
      dynamicRange: typeof meta.dynamicRange === 'string' ? meta.dynamicRange : '13+ EV',
      retouchHours:
        typeof meta.retouchHours === 'number' && Number.isFinite(meta.retouchHours)
          ? meta.retouchHours
          : 2.5,
      software: Array.isArray(meta.software)
        ? meta.software.filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
        : ['Photoshop', 'Lightroom Classic'],
    },
  };
}

/**
 * Quietly loads Adobe Portfolio project entries from public/data/adobe-portfolio.json.
 * Falls back silently to the curated portfolio list if unavailable.
 */
export async function loadAdobePortfolioFeed(signal?: AbortSignal): Promise<AdobePortfolioFeed> {
  try {
    const res = await fetch(siteConfig.adobePortfolio.jsonPath, {
      headers: { Accept: 'application/json' },
      signal,
    });
    if (!res.ok) throw new Error(`HTTP_${res.status}`);

    const data = (await res.json()) as Partial<AdobePortfolioFeed> & { projects?: unknown[] };
    const list = Array.isArray(data.projects)
      ? data.projects
          .map((entry, idx) => normalizeProject(entry, idx))
          .filter((entry): entry is PortfolioProject => entry !== null)
      : [];

    if (list.length === 0) throw new Error('EMPTY_FEED');

    return {
      source: typeof data.source === 'string' ? data.source : 'Adobe Portfolio',
      adobePortfolioUrl:
        typeof data.adobePortfolioUrl === 'string' && data.adobePortfolioUrl.startsWith('http')
          ? data.adobePortfolioUrl
          : siteConfig.adobePortfolio.profileUrl,
      updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : undefined,
      projects: list,
    };
  } catch {
    return {
      source: 'Adobe Portfolio',
      adobePortfolioUrl: siteConfig.adobePortfolio.profileUrl,
      projects: curatedProjects,
    };
  }
}
