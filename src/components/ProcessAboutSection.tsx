import { ArrowLeft, ArrowRight, Briefcase, Download, Globe, MapPin, Quote } from 'lucide-react';
import type { Language } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { processSteps, testimonials } from '../data/portfolioData';
import { siteConfig } from '../data/siteConfig';
import { assetPath } from '../utils/assetPath';

interface ProcessAboutSectionProps {
  lang: Language;
  t: Translations;
  onOpenQuote: (mode: 'freelance' | 'remote') => void;
}

export function ProcessAboutSection({ lang, t, onOpenQuote }: ProcessAboutSectionProps) {
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const stats = [
    { value: siteConfig.stats.yearsExperience, label: t.about.yearsLabel },
    { value: siteConfig.stats.projectsDelivered, label: t.about.projectsLabel },
    { value: siteConfig.stats.avgTurnaround, label: t.about.turnaroundLabel },
    { value: siteConfig.stats.clientRetention, label: t.about.retentionLabel },
  ];

  return (
    <>
      {/* 4-Step Process & Color-Calibrated Toolkit */}
      <section className="relative z-10 isolate bg-[#0b1522] py-20 sm:py-24 px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl text-start">
            <h2 className="font-display text-[2.35rem] sm:text-[2.85rem] font-medium leading-[1.08] tracking-[-0.02em] text-[#f4efe4]">
              {t.process.title}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[0.95rem] leading-relaxed text-[#c1c9d4]">
              {t.process.description}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="flex flex-col border-t border-[#d8b25a]/38 pt-6 text-start"
              >
                <span className="font-display text-[2rem] leading-none text-[#d8b25a]">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-[1.45rem] font-medium text-[#f5f0e5]">
                  {item.title[lang]}
                </h3>
                <p className="mt-2.5 text-[0.87rem] leading-relaxed text-[#bfc8d4]">
                  {item.description[lang]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-[#ebe5d8]/10 pt-8">
            <p className="mb-4 text-[0.82rem] font-medium text-[#9faab8] text-start">
              {t.process.toolsHeading}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {siteConfig.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[#ebe5d8]/14 bg-[#101e2f] px-4 py-1.5 text-[0.8rem] text-[#dbe2ea]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="museum-divider mx-auto mt-24 max-w-7xl" aria-hidden="true" />
      </section>

      {/* About & Testimonials */}
      <section id="about" className="relative z-10 isolate bg-[#0b1522] py-16 sm:py-24 px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 text-start">
              <h2 className="font-display text-[2.35rem] sm:text-[2.9rem] font-medium leading-[1.08] tracking-[-0.02em] text-[#f4efe4]">
                {t.about.title}
              </h2>
              <p className="mt-6 font-display text-[1.48rem] sm:text-[1.7rem] leading-[1.35] text-[#ebe5d8] max-w-[42ch]">
                {t.about.lead}
              </p>
              <p className="mt-5 max-w-[65ch] text-[0.95rem] leading-[1.72] text-[#c3cbd6]">
                {t.about.body1}
              </p>
              <p className="mt-4 max-w-[65ch] text-[0.95rem] leading-[1.72] text-[#c3cbd6]">
                {t.about.body2}
              </p>

              {/* Availability status pills */}
              <div className="mt-7 flex flex-wrap items-center gap-3 text-[0.82rem]">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#d8b25a]/40 bg-[#d8b25a]/10 px-4 py-2 text-[#f0d894]">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.about.availabilityFreelance}</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#6dc89d]/35 bg-[#6dc89d]/10 px-4 py-2 text-[#9be4c1]">
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.about.availabilityRemote}</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#ebe5d8]/14 bg-[#101e2f] px-4 py-2 text-[#c9d1dc]">
                  <MapPin className="h-3.5 w-3.5 text-[#d8b25a]" aria-hidden="true" />
                  <span>{siteConfig.location[lang]}</span>
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenQuote('remote')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#d8b25a] px-6 py-3 text-[0.88rem] font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978]"
                >
                  <span>{t.about.hireBtn}</span>
                  <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={siteConfig.contact.cvUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-[#ebe5d8]/24 px-6 py-3 text-[0.88rem] font-medium text-[#ebe5d8] transition-colors hover:border-[#d8b25a] hover:text-[#f0d894]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.about.downloadCv}</span>
                </a>
              </div>
            </div>

            {/* Quiet vertical portrait + tabular credentials */}
            <div className="lg:col-span-5 space-y-6">
              <div className="overflow-hidden rounded-[16px] border border-[#d8b25a]/28 bg-[#0e1b2b] p-3">
                <img
                  src={assetPath('/images/service-color.jpg')}
                  alt="Fine-art twilight alpine mountain color grading study representing Starry Art craft"
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: '50% 45%' }}
                  className="aspect-[16/10] w-full rounded-[10px] object-cover"
                />
              </div>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#ebe5d8]/12 pt-6 text-start">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[0.78rem] text-[#9faab8]">{stat.label}</dt>
                    <dd className="mt-1 font-display text-[2.2rem] font-medium leading-none text-[#e7c978] tabular-nums">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Client Testimonials */}
          <div className="mt-20 pt-14 border-t border-[#ebe5d8]/10">
            <h3 className="font-display text-[2rem] font-medium text-[#f4efe4] text-start">
              {t.about.testimonialsTitle}
            </h3>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {testimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="flex flex-col justify-between rounded-[14px] border border-[#ebe5d8]/12 bg-[#0f1d2e] p-6 text-start"
                >
                  <div>
                    <Quote className="h-5 w-5 text-[#d8b25a]/70 mb-4" aria-hidden="true" />
                    <p className="text-[0.9rem] leading-[1.68] text-[#dbe2ea]">
                      {item.quote[lang]}
                    </p>
                  </div>

                  <footer className="mt-6 border-t border-[#ebe5d8]/10 pt-4">
                    <p className="font-display text-[1.15rem] font-medium text-[#f4efe4]">
                      {item.author}
                    </p>
                    <p className="text-[0.78rem] text-[#9faab8]">{item.role[lang]}</p>
                    <p className="mt-1 text-[0.72rem] text-[#d8b25a]">{item.projectType[lang]}</p>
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
