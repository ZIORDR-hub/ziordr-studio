import { BrandLogo } from './BrandLogo';
import type { TranslationContent } from '../data/content';

interface FooterProps {
  t: TranslationContent;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="border-t border-slate-200/80 dark:border-white/10 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo className="h-7 w-7 shrink-0" />
            <div>
              <div className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                {t.footer.copyright}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {t.footer.note}
              </div>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {t.footer.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
