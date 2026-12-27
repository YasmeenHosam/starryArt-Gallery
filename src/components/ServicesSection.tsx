import { ArrowLeft, ArrowRight, Camera, Diamond, Palette, Sparkles } from 'lucide-react';
import type { Language, ServiceId } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { servicePillars } from '../data/portfolioData';

interface ServicesSectionProps {
  lang: Language;
  t: Translations;
  onSelectServiceFilter: (id: ServiceId) => void;
  onBookService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<ServiceId, typeof Sparkles> = {
  portrait: Sparkles,
  commercial: Diamond,
  wedding: Camera,
  color: Palette,
};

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
      className="relative z-10 isolate bg-[#0b1522] py-20 sm:py-28 px-5 sm:px-8 lg:px-10 shadow-[0_-24px_60px_rgba(4,9,18,0.85)]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl text-start">
            <h2 className="font-display text-[2.45rem] sm:text-[2.9rem] font-medium leading-[1.08] tracking-[-0.02em] text-[#f4efe4]">
              {t.services.title}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[0.95rem] leading-relaxed text-[#c1c9d4]">
              {t.services.description}
            </p>
          </div>

          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="underline-offset-link inline-flex shrink-0 items-center gap-2 text-[0.88rem] font-medium text-[#e7c978] underline decoration-[#d8b25a]/45 transition-colors hover:text-[#f5dfa0] hover:decoration-[#f5dfa0]"
          >
            <span>{t.services.viewAll}</span>
            <ArrowIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* 4 spacious full-width visual photographic pillar cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {servicePillars.map((pillar) => {
            const Icon = SERVICE_ICONS[pillar.id];
            return (
              <article
                key={pillar.id}
                className="group relative flex flex-col justify-end overflow-hidden rounded-[14px] border border-[#ebe5d8]/14 bg-[#0d1928] aspect-[4/3] sm:aspect-[3/4] cursor-pointer transition-all duration-500 hover:border-[#d8b25a]/55 hover:-translate-y-1"
                onClick={() => onSelectServiceFilter(pillar.id)}
              >
                <img
                  src={pillar.image}
                  alt={pillar.title[lang]}
                  decoding="async"
                  style={{ objectPosition: pillar.objectPosition ?? '50% 50%' }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070e18]/96 via-[#0a1524]/48 to-[#070e18]/18 transition-opacity duration-300 group-hover:via-[#0a1524]/64"
                />

                <div className="relative z-10 p-5 sm:p-6 text-start">
                  <Icon
                    className="h-5 w-5 text-[#e7c978] mb-3 transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-[1.5rem] font-medium leading-[1.18] text-[#f5f0e5]">
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[0.83rem] leading-relaxed text-[#cfd6e0]">
                    {pillar.shortDescription[lang]}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#ebe5d8]/14 pt-3">
                    <span className="text-[0.74rem] text-[#e7c978] tabular-nums">
                      {pillar.turnaround[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookService(pillar.title[lang]);
                      }}
                      className="cursor-pointer rounded-full border border-[#ebe5d8]/24 px-3 py-1 text-[0.72rem] font-medium text-[#f2ece0] transition-colors hover:border-[#d8b25a] hover:bg-[#d8b25a] hover:text-[#0b1522] whitespace-nowrap"
                    >
                      {t.services.requestService}
                    </button>
                  </div>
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
