import { curatedProjects } from '../data/portfolioData';
import { siteConfig } from '../data/siteConfig';
import type {
  AdobePortfolioFeed,
  Language,
  LocalizedText,
  PortfolioProject,
  ServiceId,
} from '../types/portfolio';

const VALID_CATEGORIES: ServiceId[] = ['portrait', 'commercial', 'wedding', 'color'];

function toLoc(val: unknown, fallback: string): LocalizedText {
  if (typeof val === 'string' && val.trim()) {
    const s = val.trim();
    return { en: s, ar: s, de: s };
  }
  if (val && typeof val === 'object') {
    const o = val as Partial<Record<Language, unknown>>;
    const en = typeof o.en === 'string' && o.en.trim() ? o.en.trim() : fallback;
    const ar = typeof o.ar === 'string' && o.ar.trim() ? o.ar.trim() : en;
    const de = typeof o.de === 'string' && o.de.trim() ? o.de.trim() : en;
    return { en, ar, de };
  }
  return { en: fallback, ar: fallback, de: fallback };
}

function toLocStringList(val: unknown): Record<Language, string[]> | undefined {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return undefined;
  const o = val as Partial<Record<Language, unknown>>;
  const clean = (arr: unknown) =>
    Array.isArray(arr) ? arr.filter((d): d is string => typeof d === 'string' && d.trim().length > 0) : [];
  const en = clean(o.en);
  if (en.length === 0) return undefined;
  const ar = clean(o.ar);
  const de = clean(o.de);
  return { en, ar: ar.length ? ar : en, de: de.length ? de : en };
}

function normalizeProject(raw: unknown, idx: number): PortfolioProject | null {
  if (!raw || typeof raw !== 'object') return null;
  const item = raw as Record<string, unknown>;
  const afterImage = typeof item.afterImage === 'string' && item.afterImage.trim() ? item.afterImage.trim() : '';
  if (!afterImage) return null;

  const beforeImage =
    typeof item.beforeImage === 'string' && item.beforeImage.trim() ? item.beforeImage.trim() : afterImage;

  const catRaw = typeof item.category === 'string' ? item.category.toLowerCase() : 'color';
  const category: ServiceId = VALID_CATEGORIES.includes(catRaw as ServiceId)
    ? (catRaw as ServiceId)
    : 'color';

  const meta = (item.meta && typeof item.meta === 'object' ? item.meta : {}) as Record<string, unknown>;
  const profileStr = typeof meta.profile === 'string' ? meta.profile : 'Adobe Calibrated LUT';
  const tempStr = typeof meta.temperatureShift === 'string' ? meta.temperatureShift : 'D65 Calibrated';
  const rangeStr = typeof meta.dynamicRange === 'string' ? meta.dynamicRange : '13+ EV';
  const locationStr = typeof item.location === 'string' ? item.location : undefined;

  return {
    id: typeof item.id === 'string' && item.id.trim() ? item.id.trim() : `adobe-project-${idx}`,
    title: toLoc(item.title, `Plate ${idx + 1}`),
    category,
    client: typeof item.client === 'string' && item.client.trim() ? item.client.trim() : 'Adobe Portfolio',
    year: typeof item.year === 'string' || typeof item.year === 'number' ? String(item.year) : '2026',
    location: locationStr,
    locationLocalized: item.locationLocalized
      ? toLoc(item.locationLocalized, locationStr ?? '')
      : undefined,
    beforeImage,
    afterImage,
    objectPosition: typeof item.objectPosition === 'string' ? item.objectPosition : undefined,
    summary: toLoc(item.summary, 'Retouched and color-graded editorial commission.'),
    gradingNotes: toLoc(item.gradingNotes, 'Custom color grading, tone balance, and texture finishing.'),
    deliverables: Array.isArray(item.deliverables)
      ? item.deliverables.filter((d): d is string => typeof d === 'string' && d.trim().length > 0)
      : ['Color Graded Master'],
    deliverablesLocalized: toLocStringList(item.deliverablesLocalized),
    featured: Boolean(item.featured),
    adobeUrl:
      typeof item.adobeUrl === 'string' &&
      (item.adobeUrl.startsWith('https://') || item.adobeUrl.startsWith('http://'))
        ? item.adobeUrl
        : undefined,
    meta: {
      profile: profileStr,
      profileLocalized: meta.profileLocalized ? toLoc(meta.profileLocalized, profileStr) : undefined,
      temperatureShift: tempStr,
      temperatureShiftLocalized: meta.temperatureShiftLocalized
        ? toLoc(meta.temperatureShiftLocalized, tempStr)
        : undefined,
      dynamicRange: rangeStr,
      dynamicRangeLocalized: meta.dynamicRangeLocalized
        ? toLoc(meta.dynamicRangeLocalized, rangeStr)
        : undefined,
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

// Cache the in-flight/resolved feed promise so React StrictMode double-mounts
// do not trigger an aborted duplicate request for /data/adobe-portfolio.json.
let cachedFeedPromise: Promise<AdobePortfolioFeed> | null = null;

/**
 * Quietly loads Adobe Portfolio project entries from public/data/adobe-portfolio.json.
 * Falls back silently to the curated portfolio list if unavailable.
 */
export function loadAdobePortfolioFeed(): Promise<AdobePortfolioFeed> {
  if (cachedFeedPromise) return cachedFeedPromise;

  cachedFeedPromise = (async () => {
    try {
      const res = await fetch(siteConfig.adobePortfolio.jsonPath, {
        headers: { Accept: 'application/json' },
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
  })();

  return cachedFeedPromise;
}
