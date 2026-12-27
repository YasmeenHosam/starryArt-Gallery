import { ExternalLink, Maximize2 } from 'lucide-react';
import type { Language, PortfolioProject, ServiceId } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { servicePillars } from '../data/portfolioData';

interface SelectedWorkSectionProps {
  lang: Language;
  t: Translations;
  projects: PortfolioProject[];
  adobePortfolioUrl: string;
  activeFilter: ServiceId | 'all';
  onFilterChange: (filter: ServiceId | 'all') => void;
  onOpenProject: (project: PortfolioProject) => void;
}

export function SelectedWorkSection({
  lang,
  t,
  projects,
  adobePortfolioUrl,
  activeFilter,
  onFilterChange,
  onOpenProject,
}: SelectedWorkSectionProps) {

  const filtered =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const getCategoryTitle = (id: ServiceId) =>
    servicePillars.find((pillar) => pillar.id === id)?.title[lang] ?? id;

  return (
    <section id="work" className="relative z-10 isolate bg-[#0b1522] py-20 sm:py-24 px-5 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl text-start">
            <h2 className="font-display text-[2.35rem] sm:text-[2.85rem] font-medium leading-[1.08] tracking-[-0.02em] text-[#f4efe4]">
              {t.work.title}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[0.95rem] leading-relaxed text-[#c1c9d4]">
              {t.work.description}
            </p>
          </div>

          <a
            href={adobePortfolioUrl}
            target="_blank"
            rel="noreferrer"
            className="underline-offset-link inline-flex shrink-0 items-center gap-2 text-[0.86rem] font-medium text-[#e7c978] underline decoration-[#d8b25a]/45 transition-colors hover:text-[#f5dfa0]"
          >
            <span>{t.work.viewPortfolio}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={t.work.title}
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => onFilterChange('all')}
              className={`cursor-pointer rounded-full px-4 py-2 text-[0.8rem] font-medium transition-all ${
                activeFilter === 'all'
                  ? 'bg-[#d8b25a] text-[#0b1522]'
                  : 'border border-[#ebe5d8]/16 bg-[#101d2e] text-[#c7cfda] hover:border-[#d8b25a]/50 hover:text-[#f5f0e5]'
              }`}
            >
              {t.work.allFilter}
            </button>

            {servicePillars.map((pillar) => {
              const selected = activeFilter === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onFilterChange(pillar.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[0.8rem] font-medium transition-all ${
                    selected
                      ? 'bg-[#d8b25a] text-[#0b1522]'
                      : 'border border-[#ebe5d8]/16 bg-[#101d2e] text-[#c7cfda] hover:border-[#d8b25a]/50 hover:text-[#f5f0e5]'
                  }`}
                >
                  {pillar.title[lang]}
                </button>
              );
            })}
          </div>

          <span className="text-[0.8rem] text-[#9faab8] tabular-nums">
            {filtered.length} {t.work.itemsCount}
          </span>
        </div>

        {/* Gallery Grid */}
        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              onClick={() => onOpenProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`${project.title[lang]} — ${t.work.openCase}`}
              className="group cursor-pointer overflow-hidden rounded-[14px] border border-[#ebe5d8]/12 bg-[#101d2e] transition-all duration-400 hover:border-[#d8b25a]/55 hover:-translate-y-1 focus-visible:outline-[#e7c978]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#08101a]">
                <img
                  src={project.afterImage}
                  alt={project.title[lang]}
                  decoding="async"
                  style={{ objectPosition: project.objectPosition ?? '50% 50%' }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070e18]/75 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90"
                />
                <span className="absolute end-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#ebe5d8]/25 bg-[#070e18]/75 text-[#f2ece0] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="p-5 text-start">
                <div className="flex items-center justify-between gap-2 text-[0.74rem]">
                  <span className="text-[#e7c978] truncate">{getCategoryTitle(project.category)}</span>
                  <span className="text-[#8f9cad] tabular-nums shrink-0">{project.year}</span>
                </div>
                <h3 className="mt-1.5 font-display text-[1.42rem] font-medium leading-[1.2] text-[#f5f0e5]">
                  {project.title[lang]}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[0.83rem] leading-relaxed text-[#bfc8d4]">
                  {project.summary[lang]}
                </p>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#ebe5d8]/10 pt-3 text-[0.75rem]">
                  <span className="text-[#9faab8] truncate">{project.client}</span>
                  <span className="text-[#e7c978] shrink-0">{project.meta.profile}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="museum-divider mx-auto mt-24 max-w-7xl" aria-hidden="true" />
    </section>
  );
}
