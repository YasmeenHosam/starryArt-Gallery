import { ArrowLeft, ArrowRight, Camera, Diamond, Palette, Sparkles } from 'lucide-react';
import type { Language, ServiceId } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { servicePillars } from '../data/portfolioData';
import { getResponsiveImageProps } from '../utils/image';
import { scrollToSectionId } from '../utils/dom';

interface ServicesSectionProps {
  lang: Language;
  t: Translations;
  onSelectServiceFilter: (id: ServiceId) => void;
  onBookService: (serviceId: ServiceId, serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<ServiceId, typeof Sparkles> = {
  portrait: Sparkles,
  commercial: Diamond,
  wedding: Camera,
  color: Palette,
};

function renderTurnaround(value: string) {
  const match = value.match(/^(\d+[–-]\d+)(\s*)(.*)$/);
  if (!match) {
    return <span className="tabular-nums">{value}</span>;
  }
  const [, range, space, unit] = match;
  return (
    <>
      <span className="bidi-isolate tabular-nums">{range}</span>
      {unit ? `${space}${unit}` : ''}
    </>
  );
}

export function ServicesSection({
  lang,
  t,
  onSelectServiceFilter,
  onBookService,
}: ServicesSectionProps) {
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="services"
      className="relative z-10 scroll-mt-24 isolate bg-[#0b1522] py-20 sm:py-28 px-5 sm:px-8 lg:px-10 shadow-[0_-24px_60px_rgba(4,9,18,0.85)]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl text-start">
            <h2 className="text-balance font-display text-[2.45rem] sm:text-[2.9rem] font-medium leading-[1.08] tracking-[-0.02em] text-[#f4efe4]">
              {t.services.title}
            </h2>
            <p className="mt-3 max-w-[58ch] text-pretty text-[0.95rem] leading-relaxed text-[#c1c9d4]">
              {t.services.description}
            </p>
          </div>

          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToSectionId('work');
            }}
            className="underline-offset-link inline-flex min-h-[44px] shrink-0 items-center gap-2 text-[0.88rem] font-medium text-[#e7c978] underline decoration-[#d8b25a]/45 transition-colors hover:text-[#f5dfa0] hover:decoration-[#f5dfa0]"
          >
            <span>{t.services.viewAll}</span>
            <ArrowIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* 4 spacious exhibition-plate photographic pillar cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {servicePillars.map((pillar) => {
            const Icon = SERVICE_ICONS[pillar.id];
            const imageProps = getResponsiveImageProps(
              pillar.image,
              '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw'
            );
            const exploreLabel = t.services.viewCategoryWork.replace(
              '{service}',
              pillar.title[lang]
            );

            return (
              <article
                key={pillar.id}
                className="exhibition-plate group relative flex flex-col sm:min-h-[420px] lg:min-h-[460px] overflow-hidden transition-all duration-500 hover:border-[#d8b25a]/60 hover:-translate-y-1"
              >
                {/* Top unobstructed 4:3 photo on mobile (full face & subject visible); full-bleed framed background from sm upward */}
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden sm:absolute sm:inset-0 sm:aspect-auto">
                  <img
                    {...imageProps}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{
                      objectPosition:
                        pillar.id === 'portrait' ? '50% 22%' : (pillar.objectPosition ?? '50% 50%'),
                    }}
                    className="pointer-events-none h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Deepened multi-stop overlay scrim for crisp contrast over bright subjects on sm+ */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060d16]/98 via-[#07111e]/78 to-[#07101c]/28"
                  style={{
                    backgroundImage:
                      'linear-gradient(to top, rgba(6,13,22,0.98) 0%, rgba(7,17,30,0.94) 44%, rgba(7,17,30,0.78) 68%, rgba(7,16,28,0.28) 100%)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="hidden sm:block pointer-events-none absolute inset-0 bg-[#060d16]/14 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Inner hairline brass mat framing echoing the museum gallery (sm+) */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block pointer-events-none absolute inset-2 z-[5] rounded-[2px] border border-[#e7c978]/18 transition-colors duration-300 group-hover:border-[#e7c978]/40"
                />

                {/* Upper sibling button: explores this discipline in Selected Work */}
                <button
                  type="button"
                  onClick={() => onSelectServiceFilter(pillar.id)}
                  aria-label={exploreLabel}
                  className="relative z-10 flex w-full flex-1 cursor-pointer flex-col justify-start p-5 pb-4 sm:px-5 sm:pb-4 sm:pt-[152px] lg:px-5 lg:pb-4 lg:pt-[168px] xl:px-6 text-start focus-visible:outline-2 focus-visible:outline-[#e7c978] focus-visible:outline-offset-[-4px]"
                >
                  <Icon
                    className="mb-3 h-5 w-5 shrink-0 text-[#e7c978] transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <h3 className="text-balance font-display text-[1.48rem] font-medium leading-[1.18] text-[#f5f0e5]">
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-2 text-pretty text-[0.83rem] leading-relaxed text-[#cfd6e0]">
                    {pillar.shortDescription[lang]}
                  </p>
                </button>

                {/* Bottom sibling footer: aligned turnaround + full-width booking button (never nested) */}
                <div className="relative z-10 mx-5 mb-5 flex flex-col gap-2.5 border-t border-[#ebe5d8]/16 pt-3 sm:mx-5 sm:mb-5 xl:mx-6 xl:mb-6">
                  <div className="text-start">
                    <span className="block text-[0.75rem] uppercase tracking-[0.04em] text-[#a9b4c2] rtl:normal-case rtl:tracking-normal">
                      {t.services.turnaroundLabel}
                    </span>
                    <span className="mt-0.5 block text-[0.78rem] font-medium text-[#e7c978] tabular-nums">
                      {renderTurnaround(pillar.turnaround[lang])}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookService(pillar.id, pillar.title[lang])}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[4px] border border-[#d8b25a]/48 bg-transparent sm:bg-[#070e18]/82 px-3.5 py-2 text-[0.75rem] font-medium text-[#f2ece0] sm:backdrop-blur-sm transition-colors hover:border-[#d8b25a] hover:bg-[#d8b25a] hover:text-[#0b1522] focus-visible:outline-2 focus-visible:outline-[#e7c978] focus-visible:outline-offset-2 whitespace-nowrap"
                  >
                    {t.services.requestService}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="museum-divider mx-auto mt-24 max-w-7xl" aria-hidden="true" />
    </section>
  );
}
