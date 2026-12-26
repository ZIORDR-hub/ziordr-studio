import { ArrowDownRight, Download, Radio } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { AppIconFrame } from './AppIconFrame';
import { SnowCap } from './SnowCap';
import type { TranslationContent } from '../data/content';
import { APK_LINK_REL, getSafeApkUrl } from '../utils/security';

interface HeroSectionProps {
  t: TranslationContent;
  onDownloadClick: (productName: string) => void;
  snowEnabled: boolean;
  snowLevel: number;
  snowShakeSignal: number;
  shakeSnowHint: string;
}

export function HeroSection({
  t,
  onDownloadClick,
  snowEnabled,
  snowLevel,
  snowShakeSignal,
  shakeSnowHint,
}: HeroSectionProps) {
  const dockItems = [
    { variant: 'ai' as const, name: t.products.ai.name, meta: t.products.ai.version, href: '#card-ai' },
    { variant: 'browser' as const, name: t.products.browser.name, meta: t.products.browser.version, href: '#card-browser' },
    { variant: 'files' as const, name: 'Files', meta: 'v1.0', href: '#files-conductor' },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/70 dark:border-white/[0.08] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      {/* Subtle static background grid accent */}
      <div className="hero-grid-subtle pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left hero copy */}
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-[13px] font-medium text-sky-700 dark:text-sky-300 tracking-wide mb-4 sm:mb-5">
              {t.hero.studioLine}
            </p>

            <h1 className="font-display text-balance font-semibold tracking-tight text-slate-950 dark:text-white leading-[1.08] text-[clamp(1.85rem,4.3vw,3.4rem)]">
              {t.hero.headline}
            </h1>

            <p className="mt-5 sm:mt-6 max-w-2xl text-[15px] sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300/95">
              {t.hero.subheadline}
            </p>

            {/* Primary download actions */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="relative inline-flex w-full sm:w-auto overflow-hidden rounded-xl">
                <SnowCap
                  enabled={snowEnabled}
                  level={snowLevel}
                  variant="button"
                  shakeSignal={snowShakeSignal}
                  title={shakeSnowHint}
                />
                <a
                  href={getSafeApkUrl(t.products.ai.href)}
                  download
                  rel={APK_LINK_REL}
                  onClick={() => onDownloadClick(t.products.ai.name)}
                  className="theme-accent-bg smooth-control inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 active:scale-[0.99] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span>{t.hero.ctaAi}</span>
                </a>
              </div>

              <div className="relative inline-flex w-full sm:w-auto overflow-hidden rounded-xl">
                <SnowCap
                  enabled={snowEnabled}
                  level={snowLevel}
                  variant="button"
                  shakeSignal={snowShakeSignal}
                  title={shakeSnowHint}
                />
                <a
                  href={getSafeApkUrl(t.products.browser.href)}
                  download
                  rel={APK_LINK_REL}
                  onClick={() => onDownloadClick(t.products.browser.name)}
                  className="glass-surface smooth-control inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-slate-900 dark:text-white hover:border-sky-400/50 active:scale-[0.99] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span>{t.hero.ctaBrowser}</span>
                </a>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{t.hero.ctaHint}</span>
              <span aria-hidden="true">·</span>
              <a
                href="#apps"
                className="smooth-control inline-flex items-center gap-1 font-medium text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-sky-300"
              >
                <span>{t.hero.jumpPreview}</span>
                <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right ecosystem glass dock: centered circular ZIORDR logo + 3 official 3D app icons */}
          <div className="lg:col-span-5">
            <div className="glass-surface relative overflow-hidden rounded-3xl px-6 pt-9 pb-7 sm:px-8 sm:pt-10 sm:pb-8">
              <SnowCap
                enabled={snowEnabled}
                level={snowLevel}
                shakeSignal={snowShakeSignal}
                title={shakeSnowHint}
              />
              <div className="flex flex-col items-center justify-center text-center">
                <div className="relative z-10 flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-slate-300/65 bg-white/85 p-3 dark:border-white/15 dark:bg-[#06080E]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                  <BrandLogo className="h-14 w-14 mx-auto" alt="ZIORDR Studio" />
                </div>

                <div className="mt-4 font-display text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
                  ZIORDR Studio
                </div>

                <div className="mt-6 w-full grid grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-slate-200/75 dark:border-white/10">
                  {dockItems.map((item) => (
                    <a
                      key={item.variant}
                      href={item.href}
                      className="group smooth-control flex flex-col items-center text-center rounded-2xl py-1.5 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <AppIconFrame
                        variant={item.variant}
                        alt={item.name}
                        size="md"
                      />
                      <span className="mt-2.5 text-xs font-semibold text-slate-900 dark:text-white truncate max-w-full">
                        {item.name}
                      </span>
                      <span className="font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                        {item.meta}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Calm interactive slogan banner (no jerky pointer tilt) */}
        <div className="mt-10 sm:mt-12">
          <a
            href="#apps"
            className="smooth-control group block overflow-hidden rounded-2xl border border-sky-400/25 bg-gradient-to-r from-[#091224] via-[#102044] to-[#08162C] p-6 sm:p-8 text-white shadow-[0_14px_36px_-22px_rgba(37,99,235,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] hover:-translate-y-0.5 hover:border-sky-300/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-3xl">
                <p className="font-display text-[15px] sm:text-xl lg:text-[22px] font-semibold leading-snug tracking-tight text-white">
                  {t.hero.bannerSlogan}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-sky-100/80">
                  {t.hero.bannerSub}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                <div className="flex items-end gap-1 h-7" aria-hidden="true">
                  <span className="w-1.5 h-2 rounded-sm bg-sky-300" />
                  <span className="w-1.5 h-3.5 rounded-sm bg-sky-300" />
                  <span className="w-1.5 h-5 rounded-sm bg-cyan-300" />
                  <span className="w-1.5 h-7 rounded-sm bg-emerald-300" />
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-200 whitespace-nowrap">
                    <Radio className="h-3.5 w-3.5" />
                    <span>{t.hero.bannerSignalLabel}</span>
                  </div>
                  <div className="font-mono-tech text-[11px] text-sky-100/70 whitespace-nowrap">
                    ORETM v3.4 / v4.2 / v1.0
                  </div>
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
