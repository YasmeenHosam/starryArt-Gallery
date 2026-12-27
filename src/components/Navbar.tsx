import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Globe, Menu, X } from 'lucide-react';
import type { Language } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { siteConfig } from '../data/siteConfig';
import { scrollToSectionId } from '../utils/dom';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface NavbarProps {
  lang: Language;
  t: Translations;
  onChangeLang: (lang: Language) => void;
  onOpenQuote: (mode?: 'freelance' | 'remote') => void;
}

const LANGUAGES: { code: Language; label: string; aria: string }[] = [
  { code: 'en', label: 'EN', aria: 'Switch language to English' },
  { code: 'ar', label: 'AR', aria: 'تغيير اللغة إلى العربية' },
  { code: 'de', label: 'DE', aria: 'Sprache auf Deutsch wechseln' },
];

const SPY_SECTIONS: { id: string; navId: string }[] = [
  { id: 'services', navId: 'services' },
  { id: 'before-after', navId: 'before-after' },
  { id: 'work', navId: 'work' },
  { id: 'process', navId: 'about' },
  { id: 'about', navId: 'about' },
  { id: 'contact', navId: 'contact' },
];

export function Navbar({ lang, t, onChangeLang, onOpenQuote }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useFocusTrap(mobileOpen, drawerRef, closeBtnRef);

  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const navItems = [
    { id: 'services', label: t.nav.services },
    { id: 'before-after', label: t.nav.beforeAfter },
    { id: 'work', label: t.nav.work },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);

      if (window.scrollY < 200) {
        setActiveId('home');
        return;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 28) {
        setActiveId('contact');
        return;
      }

      const offsets = SPY_SECTIONS.map(({ id, navId }) => {
        const el = document.getElementById(id);
        if (!el) return null;
        return { navId, top: el.getBoundingClientRect().top };
      }).filter((entry): entry is { navId: string; top: number } => entry !== null);

      const active = offsets
        .filter((entry) => entry.top <= 180)
        .sort((a, b) => b.top - a.top)[0];

      setActiveId(active ? active.navId : 'home');
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [lang]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    scrollToSectionId(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled || mobileOpen
            ? 'border-b border-[#ebe5d8]/10 bg-[#08111c]/88 shadow-[0_14px_38px_rgba(2,6,14,0.45)] backdrop-blur-md'
            : 'bg-gradient-to-b from-[#070e18]/80 via-[#070e18]/32 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8 lg:px-8 xl:px-10">
          {/* Wordmark */}
          <a
            href="#home"
            dir="ltr"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="font-latin-display brush-underline inline-flex min-h-[44px] shrink-0 items-center text-[1.42rem] font-medium tracking-[0.01em] text-[#f2ece0] transition-opacity hover:opacity-90 sm:text-[1.5rem] xl:text-[1.6rem]"
          >
            {siteConfig.brandName}
          </a>

          {/* Desktop navigation */}
          <nav aria-label={t.nav.primaryLabel} className="hidden items-center gap-2 lg:flex xl:gap-5">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center whitespace-nowrap text-[0.82rem] tracking-[0.02em] transition-colors lg:px-1.5 xl:px-2.5 xl:text-[0.84rem] ${
                    isActive
                      ? 'font-medium text-[#f2ece0]'
                      : 'text-[#c3cad3] hover:text-[#f2ece0]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-1.5 bottom-1.5 h-[2px] rounded-full bg-[#d8b25a] transition-all duration-300 xl:inset-x-2.5 ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right controls: TRILINGUAL switcher + Quote button */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label={t.nav.langSwitcherLabel}
              className={`flex items-center rounded-full border border-[#ebe5d8]/15 bg-[#0c1726]/70 p-0.5 ${
                mobileOpen ? 'invisible pointer-events-none lg:visible lg:pointer-events-auto' : ''
              }`}
            >
              <Globe
                className="ms-2 me-1 hidden h-3.5 w-3.5 shrink-0 text-[#d8b25a] sm:block"
                aria-hidden="true"
              />
              {LANGUAGES.map((item) => {
                const selected = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onChangeLang(item.code)}
                    aria-label={item.aria}
                    aria-pressed={selected}
                    className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-2.5 text-[0.75rem] font-medium tracking-[0.04em] transition-all sm:min-w-[40px] ${
                      selected
                        ? 'bg-[#d8b25a] text-[#0b1522]'
                        : 'text-[#bcc4cf] hover:text-[#f2ece0]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onOpenQuote('freelance')}
              className="hidden min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#d8b25a]/55 bg-[#0d1928]/60 px-4 text-[0.8rem] font-medium text-[#f2ece0] transition-all hover:border-[#e7c978] hover:bg-[#d8b25a] hover:text-[#0b1522] sm:inline-flex xl:text-[0.82rem]"
            >
              <span>{t.nav.getQuote}</span>
              <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.menu}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#ebe5d8]/18 bg-[#0c1726]/70 text-[#ebe5d8] transition-colors hover:border-[#d8b25a]/60 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu drawer overlay (sibling of <header> so useFocusTrap keeps it interactive while background chrome is inert) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-20 z-30 bg-[#04080f]/80 backdrop-blur-sm lg:hidden"
          />

          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.mobileLabel}
            tabIndex={-1}
            className="fixed inset-x-0 top-0 z-40 max-h-[100svh] overflow-y-auto outline-none"
          >
            {/* Matching top bar inside active dialog: wordmark + close trigger, no duplicate compact language switcher */}
            <div className="flex h-20 items-center justify-between gap-2 border-b border-[#ebe5d8]/10 bg-[#08111c]/96 px-4 sm:px-8">
              <a
                href="#home"
                dir="ltr"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('home');
                }}
                className="font-latin-display brush-underline inline-flex min-h-[44px] shrink-0 items-center text-[1.42rem] font-medium tracking-[0.01em] text-[#f2ece0] transition-opacity hover:opacity-90 sm:text-[1.5rem]"
              >
                {siteConfig.brandName}
              </a>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={t.nav.closeMenu}
                aria-expanded="true"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#ebe5d8]/18 bg-[#0c1726]/70 text-[#ebe5d8] transition-colors hover:border-[#d8b25a]/60"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-[#ebe5d8]/10 bg-[#08111c]/96 px-6 py-6 shadow-[0_20px_50px_rgba(2,6,14,0.65)]">
              <nav aria-label={t.nav.mobileLabel} className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-[0.95rem] transition-colors ${
                        isActive
                          ? 'bg-[#d8b25a]/14 font-medium text-[#e7c978]'
                          : 'text-[#d4dae2] hover:bg-[#142336] hover:text-[#f2ece0]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>

              {/* Full-width native-label language row (sole visible switcher while drawer is open) */}
              <div className="mt-5 border-t border-[#ebe5d8]/10 pt-4">
                <div className="mb-2 flex items-center gap-2 px-1 text-[0.75rem] text-[#bcc4cf]">
                  <Globe className="h-3.5 w-3.5 text-[#d8b25a]" aria-hidden="true" />
                  <span>{t.nav.langSwitcherLabel}</span>
                </div>
                <div
                  role="group"
                  aria-label={t.nav.langSwitcherLabel}
                  className="grid grid-cols-3 gap-2"
                >
                  {LANGUAGES.map((item) => {
                    const selected = lang === item.code;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        lang={item.code}
                        dir={item.code === 'ar' ? 'rtl' : 'ltr'}
                        onClick={() => {
                          onChangeLang(item.code);
                          setMobileOpen(false);
                        }}
                        aria-label={item.aria}
                        aria-pressed={selected}
                        className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-xl border px-3 text-[0.86rem] font-medium transition-all ${
                          selected
                            ? 'border-[#d8b25a] bg-[#d8b25a] text-[#0b1522]'
                            : 'border-[#ebe5d8]/15 bg-[#0c1726]/80 text-[#d4dae2] hover:border-[#d8b25a]/50 hover:text-[#f2ece0]'
                        }`}
                      >
                        {t.nav.langNames[item.code]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote('freelance');
                }}
                className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#d8b25a] px-5 py-3 text-[0.9rem] font-semibold text-[#0b1522] transition-colors hover:bg-[#e7c978]"
              >
                <span>{t.nav.getQuote}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
