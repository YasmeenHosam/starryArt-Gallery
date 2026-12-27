import { Fragment } from 'react';
import { ArrowLeft, ArrowRight, Briefcase, ChevronDown, Download, Globe, MapPin, Quote } from 'lucide-react';
import type { Language } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { processSteps, testimonials } from '../data/portfolioData';
import { siteConfig } from '../data/siteConfig';
import { getResponsiveImageProps } from '../utils/image';

interface ProcessAboutSectionProps {
  lang: Language;
  t: Translations;
  onOpenQuote: (mode: 'freelance' | 'remote') => void;
}

export function ProcessAboutSection({ lang, t, onOpenQuote }: ProcessAboutSectionProps) {
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const aboutImageProps = getResponsiveImageProps(
    '/images/service-color.jpg',
    '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw'
  );

  const stats = [
    { value: siteConfig.stats.yearsExperience, label: t.about.yearsLabel },
    { value: siteConfig.stats.projectsDelivered, label: t.about.projectsLabel },
    { value: siteConfig.stats.avgTurnaroundLocalized[lang], label: t.about.turnaroundLabel },
    { value: siteConfig.stats.clientRetention, label: t.about.retentionLabel },
  ];

  const standardsItems = [...siteConfig.toolGroups.standards, ...t.process.extraStandards];

  const renderStatValue = (value: string) => {
    if (lang !== 'ar') {
      return <span className="bidi-isolate tabular-nums">{value}</span>;
    }
    const match = value.match(/^(\d+(?:[–-]\d+)?[+%]?)(?:\s+(.+))?$/);
    if (!match) {
      return <span className="bidi-isolate tabular-nums">{value}</span>;
    }
    const [, numericPart, unitPart] = match;
    if (!unitPart) {
      return (
        <span dir="ltr" className="bidi-isolate tabular-nums">
          {numericPart}
        </span>
      );
    }
    return (
      <span className="inline-flex flex-wrap items-baseline gap-x-1.5">
        <span dir="ltr" className="bidi-isolate tabular-nums">
          {numericPart}
        </span>{' '}
        <span className="text-[0.64em] font-medium">{unitPart}</span>
      </span>
    );
  };

  const renderToolLabel = (label: string) => {
    if (/[\u0600-\u06FF]/.test(label)) {
      return <span>{label}</span>;
    }
    return <span className="bidi-isolate">{label}</span>;
  };

  const renderAboutLead = () => {
    if (lang !== 'ar' || !t.about.lead.includes(siteConfig.brandName)) {
      return t.about.lead;
    }
    const parts = t.about.lead.split(siteConfig.brandName);
    return parts.map((part, idx) => (
      <Fragment key={idx}>
        {part}
        {idx < parts.length - 1 && (
          <span dir="ltr" className="font-latin-display bidi-isolate">
            {siteConfig.brandName}
          </span>
        )}
      </Fragment>
    ));
  };

  return (
    <>
      {/* 4-Step Process & Color-Calibrated Toolkit */}
      <section
        id="process"
        className="scroll-mt-24 relative z-10 isolate bg-[#0b1522] py-20 sm:py-24 px-5 sm:px-8 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl text-start">
            <h2 className="font-display text-balance text-[2.35rem] sm:text-[2.85rem] font-medium leading-[1.08] tracking-[-0.02em] text-[#f4efe4]">
              {t.process.title}
            </h2>
            <p className="mt-3 max-w-[58ch] text-pretty text-[0.95rem] leading-relaxed text-[#c1c9d4]">
              {t.process.description}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item, idx) => (
              <div
                key={item.step}
                className="flex flex-col border-t border-[#d8b25a]/38 pt-6 text-start"
              >
                <span className="inline-flex items-baseline gap-2 self-start text-[#d8b25a]">
                  <span className="text-[0.86rem] font-medium">{t.process.stepPrefix}</span>
                  <span
                    dir="ltr"
                    className="font-latin-display bidi-isolate tabular-nums text-[1.75rem] leading-none"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </span>
                <h3 className="mt-4 font-display text-balance text-[1.45rem] font-medium text-[#f5f0e5]">
                  {item.title[lang]}
                </h3>
                <p className="mt-2.5 text-pretty text-[0.87rem] leading-relaxed text-[#bfc8d4]">
                  {item.description[lang]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-[#ebe5d8]/10 pt-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:gap-12">
              <div className="text-start">
                <p className="mb-3 text-[0.8rem] font-medium text-[#a9b4c2]">
                  {t.process.toolsSoftwareHeading}
                </p>
                <ul className="space-y-0">
                  {siteConfig.toolGroups.software.map((tool) => (
                    <li
                      key={tool}
                      className="flex items-center gap-2.5 border-b border-[#ebe5d8]/10 py-2.5 text-[0.86rem] text-[#dbe2ea] last:border-b-0"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#d8b25a]/75"
                        aria-hidden="true"
                      />
                      {renderToolLabel(tool)}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-start">
                <p className="mb-3 text-[0.8rem] font-medium text-[#a9b4c2]">
                  {t.process.toolsCraftHeading}
                </p>
                <ul className="space-y-0">
                  {standardsItems.map((tool) => (
                    <li
                      key={tool}
                      className="flex items-center gap-2.5 border-b border-[#ebe5d8]/10 py-2.5 text-[0.86rem] text-[#dbe2ea] last:border-b-0"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#d8b25a]/75"
                        aria-hidden="true"
                      />
                      {renderToolLabel(tool)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Working Details & FAQ Accordion */}
          <div className="mt-12 border-t border-[#ebe5d8]/10 pt-8">
            <h3 className="mb-4 text-[0.8rem] font-medium text-[#a9b4c2] text-start">
              {t.process.faqHeading}
            </h3>
            <div className="divide-y divide-[#ebe5d8]/10 border-t border-b border-[#ebe5d8]/10">
              {t.process.faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-start text-[0.94rem] font-medium text-[#f2ece0] transition-colors hover:text-[#e7c978] focus-visible:outline-2 focus-visible:outline-[#e7c978] focus-visible:outline-offset-[-2px] [&::-webkit-details-marker]:hidden">
                    <span>{faq.q}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[#d8b25a] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="max-w-[68ch] pb-4 text-pretty text-start text-[0.88rem] leading-relaxed text-[#bfc8d4]">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>

        <div className="museum-divider mx-auto mt-24 max-w-7xl" aria-hidden="true" />
      </section>

      {/* About & Testimonials */}
      <section
        id="about"
        className="scroll-mt-24 relative z-10 isolate bg-[#0b1522] py-16 sm:py-24 px-5 sm:px-8 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 text-start">
              <h2 className="font-display text-balance text-[2.35rem] sm:text-[2.9rem] font-medium leading-[1.08] tracking-[-0.02em] text-[#f4efe4]">
                {t.about.title}
              </h2>
              <p className="mt-6 max-w-[42ch] font-display text-pretty text-[1.48rem] sm:text-[1.7rem] leading-[1.35] text-[#ebe5d8]">
                {renderAboutLead()}
              </p>
              <p className="mt-5 max-w-[65ch] text-pretty text-[0.95rem] leading-[1.72] text-[#c3cbd6]">
                {t.about.body1}
              </p>
              <p className="mt-4 max-w-[65ch] text-pretty text-[0.95rem] leading-[1.72] text-[#c3cbd6]">
                {t.about.body2}
              </p>

              {/* Availability status tags */}
              <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#ebe5d8]/12 pt-5 text-[0.82rem]">
                <li className="inline-flex items-center gap-2 text-[#f0d894]">
                  <Briefcase className="h-3.5 w-3.5 shrink-0 text-[#d8b25a]" aria-hidden="true" />
                  <span>{t.about.availabilityFreelance}</span>
                </li>
                <li className="inline-flex items-center gap-2 text-[#9be4c1]">
                  <Globe className="h-3.5 w-3.5 shrink-0 text-[#6dc89d]" aria-hidden="true" />
                  <span>{t.about.availabilityRemote}</span>
                </li>
                <li className="inline-flex items-center gap-2 text-[#c9d1dc]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#d8b25a]" aria-hidden="true" />
                  <span>{siteConfig.location[lang]}</span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenQuote('freelance')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[4px] bg-[#d8b25a] px-5 py-2.5 text-[0.88rem] font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978]"
                >
                  <span>{t.about.freelanceBtn}</span>
                  <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenQuote('remote')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[4px] border border-[#d8b25a]/55 bg-[#0e1b2b]/80 px-5 py-2.5 text-[0.88rem] font-medium text-[#f2ece0] transition-colors hover:border-[#e7c978] hover:bg-[#d8b25a]/15"
                >
                  <span>{t.about.hireBtn}</span>
                </button>
                <a
                  href={siteConfig.contact.cvUrl}
                  download
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[#ebe5d8]/24 px-5 py-2.5 text-[0.88rem] font-medium text-[#ebe5d8] transition-colors hover:border-[#d8b25a] hover:text-[#f0d894]"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.about.downloadCv}</span>
                </a>
              </div>
            </div>

            {/* Quiet exhibition plate + tabular credentials */}
            <div className="lg:col-span-5 space-y-6">
              <div className="exhibition-plate overflow-hidden rounded-[4px] p-3">
                <img
                  {...aboutImageProps}
                  alt={t.about.photoAlt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: '50% 42%' }}
                  className="aspect-[4/3] w-full rounded-[2px] object-cover"
                />
              </div>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#ebe5d8]/12 pt-6 text-start">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[0.78rem] text-[#9faab8]">{stat.label}</dt>
                    <dd className="mt-1 font-display text-[1.8rem] sm:text-[2.2rem] font-medium leading-[1.15] text-[#e7c978]">
                      {renderStatValue(stat.value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Client Testimonials */}
          <div className="mt-20 pt-14 border-t border-[#ebe5d8]/10">
            <h3 className="font-display text-balance text-[2rem] font-medium text-[#f4efe4] text-start">
              {t.about.testimonialsTitle}
            </h3>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {testimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="exhibition-plate flex flex-col justify-between rounded-[4px] p-6 text-start"
                >
                  <div>
                    <Quote className="h-5 w-5 text-[#d8b25a]/70 mb-4" aria-hidden="true" />
                    <p className="text-pretty text-[0.9rem] leading-[1.68] text-[#dbe2ea]">
                      {item.quote[lang]}
                    </p>
                  </div>

                  <footer className="mt-6 border-t border-[#ebe5d8]/10 pt-4">
                    <p className="font-display text-[1.15rem] font-medium text-[#f4efe4]">
                      {item.author}
                    </p>
                    <p className="text-[0.78rem] text-[#9faab8]">{item.role[lang]}</p>
                    <p className="mt-1 text-[0.75rem] text-[#d8b25a]">{item.projectType[lang]}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
