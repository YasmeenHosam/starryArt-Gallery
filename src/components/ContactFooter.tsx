import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, Mail } from 'lucide-react';
import type { Language } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { siteConfig } from '../data/siteConfig';
import { copyTextWithFallback } from '../utils/dom';

interface ContactFooterProps {
  lang: Language;
  t: Translations;
  onOpenQuote: (mode: 'freelance' | 'remote') => void;
}

type CopyStatus = 'idle' | 'copied' | 'failed';

export function ContactFooter({ lang, t, onOpenQuote }: ContactFooterProps) {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const emailTextRef = useRef<HTMLSpanElement>(null);
  const resetTimerRef = useRef<number | null>(null);
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const selectEmailText = () => {
    const el = emailTextRef.current;
    if (!el || typeof window === 'undefined') return;
    try {
      const selection = window.getSelection();
      if (!selection) return;
      const range = document.createRange();
      range.selectNodeContents(el);
      selection.removeAllRanges();
      selection.addRange(range);
    } catch {
      // Ignore selection errors in restricted environments.
    }
  };

  const handleCopyEmail = async () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }

    const ok = await copyTextWithFallback(siteConfig.contact.email);
    if (ok) {
      setCopyStatus('copied');
      resetTimerRef.current = window.setTimeout(() => {
        setCopyStatus('idle');
        resetTimerRef.current = null;
      }, 2400);
    } else {
      setCopyStatus('failed');
      selectEmailText();
    }
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-24 relative z-10 isolate bg-[#070f1a] border-t border-[#d8b25a]/22 px-5 sm:px-8 lg:px-10 pt-20 pb-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="exhibition-plate rounded-[4px] p-8 sm:p-12 lg:p-14 text-start">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-balance text-[2.4rem] sm:text-[3.2rem] font-medium leading-[1.06] tracking-[-0.02em] text-[#f5f0e5]">
                {t.contact.title}
              </h2>
              <p className="mt-4 max-w-[54ch] text-pretty text-[0.98rem] leading-relaxed text-[#c6ced9]">
                {t.contact.description}
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-[0.82rem] text-[#e7c978]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#6dc89d]" aria-hidden="true" />
                <span>{siteConfig.availability.responseWindow[lang]}</span>
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <button
                type="button"
                onClick={() => onOpenQuote('freelance')}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2.5 rounded-[4px] bg-[#d8b25a] px-6 py-3 text-[0.9rem] font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978]"
              >
                <span>{t.contact.ctaQuote}</span>
                <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onOpenQuote('remote')}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2.5 rounded-[4px] border border-[#d8b25a]/45 bg-[#0a1422]/75 px-6 py-3 text-[0.9rem] font-medium text-[#f2ece0] transition-colors hover:border-[#e7c978] hover:bg-[#14253b]"
              >
                <span>{t.contact.ctaRemote}</span>
              </button>

              <div className="mt-1 flex flex-wrap items-center justify-between gap-2 border-t border-[#ebe5d8]/14 pt-3 text-[0.82rem]">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  dir="ltr"
                  className="inline-flex min-h-[44px] items-center gap-2 text-[#d6dde6] transition-colors hover:text-[#e7c978] min-w-0"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#d8b25a]" aria-hidden="true" />
                  <span ref={emailTextRef} className="truncate">
                    {siteConfig.contact.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#ebe5d8]/16 px-3.5 text-[0.76rem] text-[#f0d894] transition-colors hover:border-[#d8b25a]"
                >
                  {copyStatus === 'copied' ? (
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {copyStatus === 'copied' ? t.contact.emailCopied : t.contact.copyEmail}
                  </span>
                </button>
              </div>

              <p
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className={
                  copyStatus === 'failed'
                    ? 'text-[0.8rem] text-[#f0d894]'
                    : 'sr-only'
                }
              >
                {copyStatus === 'copied'
                  ? t.contact.emailCopied
                  : copyStatus === 'failed'
                    ? t.contact.copyFallback
                    : ''}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-6 border-t border-[#ebe5d8]/10 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="text-start">
            <span
              dir="ltr"
              className="font-latin-display brush-underline text-[1.55rem] text-[#f2ece0]"
            >
              {siteConfig.brandName}
            </span>
            <p className="mt-3 text-pretty text-[0.8rem] text-[#9faab8]">{t.contact.footerTagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[0.84rem] text-[#c3cbd6]">
            <a
              href={siteConfig.socials.adobePortfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#e7c978]"
            >
              <span>Adobe Portfolio</span>
              <ExternalLink className="h-3.5 w-3.5 ms-1 shrink-0 opacity-70" aria-hidden="true" />
              <span className="sr-only"> {t.contact.newTabLabel}</span>
            </a>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#e7c978]"
            >
              <span>Instagram</span>
              <ExternalLink className="h-3.5 w-3.5 ms-1 shrink-0 opacity-70" aria-hidden="true" />
              <span className="sr-only"> {t.contact.newTabLabel}</span>
            </a>
            <a
              href={siteConfig.socials.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#e7c978]"
            >
              <span>Behance</span>
              <ExternalLink className="h-3.5 w-3.5 ms-1 shrink-0 opacity-70" aria-hidden="true" />
              <span className="sr-only"> {t.contact.newTabLabel}</span>
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#e7c978]"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5 ms-1 shrink-0 opacity-70" aria-hidden="true" />
              <span className="sr-only"> {t.contact.newTabLabel}</span>
            </a>
            <span className="inline-flex min-h-[44px] items-center text-[#8f9cad]">
              <span>
                <span className="bidi-isolate tabular-nums">
                  © {new Date().getFullYear()} {siteConfig.brandName}.
                </span>{' '}
                {t.contact.rights}
              </span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
