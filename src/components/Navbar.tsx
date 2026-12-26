import { useEffect, useState } from 'react';
import { Menu, SlidersHorizontal, Snowflake, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { LanguageSelector } from './LanguageSelector';
import type { Language, TranslationContent } from '../data/content';
import { triggerHaptic } from '../utils/haptics';

interface NavbarProps {
  t: TranslationContent;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenSettings: () => void;
  winterAtmosphere: boolean;
  onNavigateSection: (id: string) => void;
}

export function Navbar({
  t,
  lang,
  onChangeLang,
  onOpenSettings,
  winterAtmosphere,
  onNavigateSection,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t.nav.apps, id: 'apps' },
    { label: t.nav.updates, id: 'updates' },
    { label: t.nav.about, id: 'about' },
    { label: t.nav.download, id: 'download' },
  ];

  const handleNavClick = (id: string) => {
    triggerHaptic(8);
    setMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full smooth-control border-b ${
        scrolled
          ? 'bg-[#F3F5FA]/96 dark:bg-[#05060A]/96 backdrop-blur-xl border-slate-200/80 dark:border-white/[0.1]'
          : 'bg-[#F3F5FA]/92 dark:bg-[#05060A]/94 backdrop-blur-xl border-slate-200/40 dark:border-white/[0.06]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-6 lg:px-8">
        {/* Zone 1: Brand logo + single crisp wordmark */}
        <div className="flex items-center gap-3 min-w-0 shrink-0">
          <a
            href="#top"
            aria-label="ZIORDR Studio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('top');
            }}
            className="flex items-center gap-2.5 text-slate-950 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
          >
            <BrandLogo className="h-8 w-8 shrink-0" alt="" />
            <span className="font-display text-sm sm:text-[15px] font-semibold tracking-tight whitespace-nowrap shrink-0">
              ZIORDR Studio
            </span>
          </a>

          {winterAtmosphere && (
            <span className="hidden lg:inline-flex items-center gap-1 rounded-md bg-gradient-to-r from-emerald-500/15 to-amber-400/20 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300 border border-amber-400/35 whitespace-nowrap shrink-0">
              <Snowflake className="h-3 w-3" />
              <span>{t.nav.hnyBadge}</span>
            </span>
          )}
        </div>

        {/* Zone 2: Desktop navigation links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className="smooth-control text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-sky-500 after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 11-language dropdown, settings drawer trigger, mobile menu */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageSelector
            lang={lang}
            onChangeLang={onChangeLang}
            ariaLabel={t.nav.languages}
            compact
          />

          <button
            type="button"
            onClick={() => {
              triggerHaptic(10);
              onOpenSettings();
            }}
            aria-label={t.nav.settings}
            title={t.nav.settings}
            className="smooth-control inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300/70 bg-white/80 text-slate-700 hover:text-slate-950 hover:border-slate-400 dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:text-white dark:hover:bg-white/10 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              triggerHaptic(8);
              setMenuOpen((prev) => !prev);
            }}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className="smooth-control inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-300/70 bg-white/80 text-slate-800 dark:border-white/12 dark:bg-white/[0.06] dark:text-white cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-200/80 dark:border-white/10 bg-[#F3F5FA]/96 dark:bg-[#080C14]/96 backdrop-blur-md px-4 pb-5 pt-3">
          {winterAtmosphere && (
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-emerald-500/15 to-amber-400/20 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300 border border-amber-400/35">
              <Snowflake className="h-3.5 w-3.5" />
              <span>{t.nav.hnyBadge}</span>
            </div>
          )}

          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className="smooth-control flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-800 hover:bg-slate-200/60 dark:text-slate-100 dark:hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
