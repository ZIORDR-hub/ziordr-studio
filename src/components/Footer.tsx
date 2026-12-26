import { ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { TranslationContent } from '../data/content';
import { triggerHaptic } from '../utils/haptics';

interface FooterProps {
  t: TranslationContent;
  securityBadge?: string;
  onNavigateSection: (id: string) => void;
}

export function Footer({
  t,
  securityBadge = 'Verified & Protected by ZIORDR Security',
  onNavigateSection,
}: FooterProps) {
  return (
    <footer className="border-t border-slate-200/75 dark:border-white/10 py-10">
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
            {t.footer.links.map((link) => {
              const targetId = link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    triggerHaptic(8);
                    onNavigateSection(targetId);
                  }}
                  className="smooth-control text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white whitespace-nowrap"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 pt-5 border-t border-slate-200/60 dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/[0.08] px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>{securityBadge}</span>
          </div>
          <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
            CSP · HTTPS Allowlist · Anti-XSS
          </span>
        </div>
      </div>
    </footer>
  );
}
