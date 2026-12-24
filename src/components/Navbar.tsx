import { useState, useEffect } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { Language, TranslationContent } from '../data/content';

interface NavbarProps {
  t: TranslationContent;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const LANGS: { id: Language; label: string }[] = [
  { id: 'ru', label: 'RU' },
  { id: 'de', label: 'DE' },
  { id: 'en', label: 'EN' },
];

export function Navbar({ t, lang, onChangeLang, isDark, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t.nav.apps, href: '#apps' },
    { label: t.nav.updates, href: '#updates' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.download, href: '#apps' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full smooth-control ${
        scrolled
          ? 'bg-[#F3F5FA]/88 dark:bg-[#05060A]/86 backdrop-blur-md border-b border-slate-200/75 dark:border-white/[0.09]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand wordmark + logo */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-slate-950 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md"
        >
          <BrandLogo className="h-8 w-8 shrink-0" />
          <span className="font-display text-sm sm:text-[15px] font-semibold tracking-tight whitespace-nowrap shrink-0">
            ZIORDR Studio
          </span>
        </a>

        {/* Zone 2: Desktop navigation links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-indigo-500 after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language switcher + theme toggle + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="hidden sm:flex items-center rounded-lg bg-slate-200/75 p-0.5 dark:bg-white/[0.07] border border-slate-300/60 dark:border-white/10"
          >
            {LANGS.map((item) => {
              const active = lang === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeLang(item.id)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    active
                      ? 'bg-white text-slate-950 shadow-sm dark:bg-indigo-500 dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? t.nav.themeLight : t.nav.themeDark}
            title={isDark ? t.nav.themeLight : t.nav.themeDark}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300/70 bg-white/80 text-slate-700 hover:text-slate-950 hover:border-slate-400 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-300/70 bg-white/80 text-slate-800 dark:border-white/10 dark:bg-white/[0.06] dark:text-white transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-200/80 dark:border-white/10 bg-[#F6F7FA]/96 dark:bg-[#0B0D12]/96 backdrop-blur-xl px-4 pb-5 pt-4">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-800 hover:bg-slate-200/60 dark:text-slate-100 dark:hover:bg-white/10 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Language"
              className="flex items-center rounded-lg bg-slate-200/80 p-1 dark:bg-white/[0.07] border border-slate-300/60 dark:border-white/10 w-full"
            >
              {LANGS.map((item) => {
                const active = lang === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeLang(item.id)}
                    className={`flex-1 min-h-[40px] px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm dark:bg-indigo-500 dark:text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
