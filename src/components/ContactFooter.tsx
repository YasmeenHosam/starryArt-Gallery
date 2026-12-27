import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Mail } from 'lucide-react';
import type { Language } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { siteConfig } from '../data/siteConfig';

interface ContactFooterProps {
  lang: Language;
  t: Translations;
  onOpenQuote: (mode: 'freelance' | 'remote') => void;
}

export function ContactFooter({ lang, t, onOpenQuote }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback gracefully if clipboard unavailable.
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-10 isolate bg-[#070f1a] border-t border-[#d8b25a]/22 px-5 sm:px-8 lg:px-10 pt-20 pb-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[20px] border border-[#d8b25a]/24 bg-gradient-to-br from-[#102035] via-[#0c1828] to-[#08111c] p-8 sm:p-12 lg:p-14 text-start">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[2.4rem] sm:text-[3.2rem] font-medium leading-[1.06] tracking-[-0.02em] text-[#f5f0e5]">
                {t.contact.title}
              </h2>
              <p className="mt-4 max-w-[54ch] text-[0.98rem] leading-relaxed text-[#c6ced9]">
                {t.contact.description}
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-[0.82rem] text-[#e7c978]">
                <span className="h-2 w-2 rounded-full bg-[#6dc89d]" aria-hidden="true" />
                <span>{siteConfig.availability.responseWindow[lang]}</span>
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <button
                type="button"
                onClick={() => onOpenQuote('freelance')}
                className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#d8b25a] px-6 py-3.5 text-[0.9rem] font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978]"
              >
                <span>{t.contact.ctaQuote}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onOpenQuote('remote')}
                className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#d8b25a]/45 bg-[#0a1422]/70 px-6 py-3.5 text-[0.9rem] font-medium text-[#f2ece0] transition-colors hover:border-[#e7c978] hover:bg-[#14253b]"
              >
                <span>{t.contact.ctaRemote}</span>
              </button>

              <div className="mt-1 flex flex-wrap items-center justify-between gap-3 rounded-full border border-[#ebe5d8]/12 bg-[#070f19]/80 px-4 py-2 text-[0.82rem]">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 text-[#d6dde6] transition-colors hover:text-[#e7c978] truncate"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#d8b25a]" aria-hidden="true" />
                  <span className="truncate">{siteConfig.contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#ebe5d8]/16 px-3 py-1 text-[0.74rem] text-[#f0d894] transition-colors hover:border-[#d8b25a]"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{copied ? t.contact.emailCopied : t.contact.copyEmail}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-6 border-t border-[#ebe5d8]/10 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="text-start">
            <span className="font-display brush-underline text-[1.5rem] text-[#f2ece0]">
              {siteConfig.brandName}
            </span>
            <p className="mt-3 text-[0.8rem] text-[#9faab8]">{t.contact.footerTagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[0.84rem] text-[#c3cbd6]">
            <a
              href={siteConfig.socials.adobePortfolio}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#e7c978]"
            >
              Adobe Portfolio
            </a>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#e7c978]"
            >
              Instagram
            </a>
            <a
              href={siteConfig.socials.behance}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#e7c978]"
            >
              Behance
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#e7c978]"
            >
              LinkedIn
            </a>
            <span className="text-[#8f9cad] tabular-nums">
              © {new Date().getFullYear()} {siteConfig.brandName}. {t.contact.rights}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
