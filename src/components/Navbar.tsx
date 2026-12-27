import { useEffect, useState } from 'react';
import { ArrowRight, ArrowLeft, Menu, X } from 'lucide-react';
import type { Language } from '../types/portfolio';
import type { Translations } from '../i18n/translations';
import { siteConfig } from '../data/siteConfig';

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

export function Navbar({ lang, t, onChangeLang, onOpenQuote }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'services', label: t.nav.services },
    { id: 'work', label: t.nav.work },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);

      const offsets = navItems
        .map((item) => {
          const el = document.getElementById(item.id);
          if (!el) return null;
          return { id: item.id, top: el.getBoundingClientRect().top };
        })
        .filter((entry): entry is { id: string; top: number } => entry !== null);

      const active = offsets
        .filter((entry) => entry.top <= 180)
        .sort((a, b) => b.top - a.top)[0];

      if (active) setActiveId(active.id);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'bg-[#08111c]/88 backdrop-blur-md border-b border-[#ebe5d8]/10 shadow-[0_14px_38px_rgba(2,6,14,0.45)]'
          : 'bg-gradient-to-b from-[#070e18]/80 via-[#070e18]/32 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display brush-underline shrink-0 text-[1.6rem] font-medium tracking-[0.01em] text-[#f2ece0] transition-opacity hover:opacity-90"
        >
          {siteConfig.brandName}
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1 text-[0.84rem] tracking-[0.02em] transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#f2ece0] font-medium'
                    : 'text-[#c3cad3] hover:text-[#f2ece0]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#d8b25a] transition-all duration-300 ${
                    isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right controls: TRILINGUAL switcher + Quote button */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-full border border-[#ebe5d8]/15 bg-[#0c1726]/70 p-0.5"
          >
            {LANGUAGES.map((item) => {
              const selected = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  aria-label={item.aria}
                  aria-pressed={selected}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[0.72rem] font-medium tracking-[0.04em] transition-all whitespace-nowrap ${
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
            className="hidden sm:inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d8b25a]/55 bg-[#0d1928]/60 px-4 py-2 text-[0.82rem] font-medium text-[#f2ece0] transition-all hover:border-[#e7c978] hover:bg-[#d8b25a] hover:text-[#0b1522] whitespace-nowrap"
          >
            <span>{t.nav.getQuote}</span>
            <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.menu}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#ebe5d8]/18 bg-[#0c1726]/70 text-[#ebe5d8] transition-colors hover:border-[#d8b25a]/60 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="border-t border-[#ebe5d8]/10 bg-[#08111c]/96 px-6 py-6 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`rounded-xl px-4 py-3 text-[0.95rem] transition-colors ${
                    isActive
                      ? 'bg-[#d8b25a]/14 text-[#e7c978] font-medium'
                      : 'text-[#d4dae2] hover:bg-[#142336] hover:text-[#f2ece0]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote('freelance');
            }}
            className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#d8b25a] px-5 py-3 text-[0.9rem] font-medium text-[#0b1522] transition-colors hover:bg-[#e7c978]"
          >
            <span>{t.nav.getQuote}</span>
            <ArrowIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  );
}
