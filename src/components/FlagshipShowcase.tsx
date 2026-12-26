import { useState } from 'react';
import {
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  FolderOpen,
  Gamepad2,
  Globe,
  Radio,
  ShieldCheck,
  Tv,
} from 'lucide-react';
import { AppIconFrame } from './AppIconFrame';
import { Reveal } from './Reveal';
import { SnowCap } from './SnowCap';
import type { TranslationContent } from '../data/content';
import { APK_LINK_REL, getSafeApkUrl } from '../utils/security';

interface FlagshipShowcaseProps {
  t: TranslationContent;
  onDownloadClick: (productName: string) => void;
  snowEnabled: boolean;
  snowLevel: number;
  snowShakeSignal: number;
  shakeSnowHint: string;
}

export function FlagshipShowcase({
  t,
  onDownloadClick,
  snowEnabled,
  snowLevel,
  snowShakeSignal,
  shakeSnowHint,
}: FlagshipShowcaseProps) {
  const [guideOpen, setGuideOpen] = useState(true);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [activePackId, setActivePackId] = useState(t.products.browser.iconPacks[0]?.id ?? 'oneui8');

  const activePack =
    t.products.browser.iconPacks.find((p) => p.id === activePackId) ??
    t.products.browser.iconPacks[0];

  const toggleStep = (stepNumber: string) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepNumber]: !prev[stepNumber],
    }));
  };

  const previewApps = [
    { id: 'shield', label: 'Shield', Icon: ShieldCheck },
    { id: 'lens', label: 'Lens', Icon: Camera },
    { id: 'radio', label: 'FM', Icon: Radio },
    { id: 'tv', label: 'TV', Icon: Tv },
    { id: 'files', label: 'Files', Icon: FolderOpen },
    { id: 'web', label: 'Web', Icon: Globe },
  ];

  return (
    <section
      id="apps"
      className="scroll-mt-20 py-16 sm:py-24 border-b border-slate-200/70 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-950 dark:text-white text-balance">
              {t.products.sectionTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300/95 leading-relaxed">
              {t.products.sectionSub}
            </p>
          </div>
        </Reveal>

        <div
          id="download"
          className="scroll-mt-24 mt-10 sm:mt-12 grid grid-cols-1 gap-6 lg:gap-8 lg:grid-cols-2 items-stretch"
        >
          {/* Card 1: ORETM AI */}
          <Reveal className="flex">
            <article
              id="card-ai"
              className="glass-surface glass-surface-hover relative overflow-hidden scroll-mt-24 flex w-full flex-col rounded-3xl p-6 sm:p-8"
            >
              <SnowCap
                enabled={snowEnabled}
                level={snowLevel}
                shakeSignal={snowShakeSignal}
                title={shakeSnowHint}
              />
              {/* Unified header row matching Browser & Files Conductor */}
              <div className="flex items-center gap-4 sm:gap-5 min-h-[76px]">
                <AppIconFrame
                  variant="ai"
                  alt={`${t.products.ai.name} icon`}
                  size="lg"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs font-mono-tech text-slate-500 dark:text-slate-400">
                    <span>{t.products.ai.version}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.products.ai.fileSize}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-blue-600 dark:text-sky-300 font-medium">
                      {t.products.apkLabel}
                    </span>
                  </div>

                  <h3 className="mt-1 font-display text-xl sm:text-[22px] font-semibold tracking-tight text-slate-950 dark:text-white leading-tight">
                    {t.products.ai.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-blue-700 dark:text-sky-300 leading-snug">
                    {t.products.ai.subtitle}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 min-h-[68px]">
                {t.products.ai.description}
              </p>

              {/* Secret 32-bit game Freiberg Quest highlight slot */}
              <div className="mt-6 flex min-h-[144px] flex-col justify-center rounded-2xl bg-[#070B14] p-5 text-white border border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white">
                    <Gamepad2 className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-mono-tech text-sm font-semibold text-white">
                        {t.products.ai.gameTitle}
                      </span>
                      <span aria-hidden="true" className="text-slate-500">·</span>
                      <span className="text-xs font-medium text-sky-300 whitespace-nowrap">
                        {t.products.ai.gameBadge}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-slate-300">
                      {t.products.ai.gameDesc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature list */}
              <div className="mt-7 flex-1">
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                  {t.products.ai.featuresTitle}
                </h4>
                <ul className="divide-y divide-slate-200/75 dark:divide-white/[0.08]">
                  {t.products.ai.features.map((feat) => (
                    <li key={feat.title} className="py-3 first:pt-0 last:pb-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        {feat.title}
                      </div>
                      <div className="mt-0.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300/90">
                        {feat.detail}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Aligned bottom download footer */}
              <div className="mt-auto pt-7">
                <div className="border-t border-slate-200/75 dark:border-white/[0.08] pt-6">
                  <div className="relative overflow-hidden rounded-xl">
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
                      className="smooth-control inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <Download className="h-4 w-4 shrink-0" />
                      <span>{t.products.ai.downloadBtn}</span>
                    </a>
                  </div>

                  {/* Interactive 3-step Android install guide */}
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => setGuideOpen((prev) => !prev)}
                      aria-expanded={guideOpen}
                      className="smooth-control flex w-full min-h-[44px] items-center justify-between gap-3 rounded-xl bg-slate-200/65 px-4 py-2.5 text-left text-xs font-semibold text-slate-800 hover:bg-slate-200/95 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.09] border border-transparent dark:border-white/[0.08] cursor-pointer"
                    >
                      <span>{t.products.ai.installToggle}</span>
                      {guideOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
                      )}
                    </button>

                    {guideOpen && (
                      <div className="mt-3 space-y-2.5">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {t.products.ai.installHeading}
                        </p>
                        <ol className="space-y-2">
                          {t.products.ai.installSteps.map((step) => {
                            const checked = Boolean(completedSteps[step.number]);
                            return (
                              <li key={step.number}>
                                <button
                                  type="button"
                                  onClick={() => toggleStep(step.number)}
                                  aria-label={`${step.number}: ${t.products.ai.installDone}`}
                                  className={`smooth-control flex w-full items-start gap-3 rounded-xl px-3.5 py-3 text-left cursor-pointer ${
                                    checked
                                      ? 'bg-emerald-50/90 dark:bg-emerald-500/10'
                                      : 'bg-slate-100/80 hover:bg-slate-200/60 dark:bg-white/[0.03] dark:hover:bg-white/[0.07]'
                                  }`}
                                >
                                  <span
                                    className={`smooth-control mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono-tech text-[11px] font-semibold ${
                                      checked
                                        ? 'bg-emerald-600 text-white'
                                        : 'bg-slate-200 text-slate-700 dark:bg-white/10 dark:text-slate-200'
                                    }`}
                                  >
                                    {checked ? <Check className="h-3.5 w-3.5" /> : step.number}
                                  </span>
                                  <div className="min-w-0">
                                    <div
                                      className={`text-xs font-semibold ${
                                        checked
                                          ? 'text-emerald-800 dark:text-emerald-200 line-through'
                                          : 'text-slate-900 dark:text-white'
                                      }`}
                                    >
                                      {step.title}
                                    </div>
                                    <div className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                      {step.description}
                                    </div>
                                  </div>
                                </button>
                              </li>
                            );
                          })}
                        </ol>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Card 2: ORETM Browser */}
          <Reveal className="flex">
            <article
              id="card-browser"
              className="glass-surface glass-surface-hover relative overflow-hidden scroll-mt-24 flex w-full flex-col rounded-3xl p-6 sm:p-8"
            >
              <SnowCap
                enabled={snowEnabled}
                level={snowLevel}
                shakeSignal={snowShakeSignal}
                title={shakeSnowHint}
              />
              {/* Unified header row matching AI & Files Conductor */}
              <div className="flex items-center gap-4 sm:gap-5 min-h-[76px]">
                <AppIconFrame
                  variant="browser"
                  alt={`${t.products.browser.name} icon`}
                  size="lg"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs font-mono-tech text-slate-500 dark:text-slate-400">
                    <span>{t.products.browser.version}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.products.browser.fileSize}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-sky-700 dark:text-cyan-300 font-medium">
                      {t.products.apkLabel}
                    </span>
                  </div>

                  <h3 className="mt-1 font-display text-xl sm:text-[22px] font-semibold tracking-tight text-slate-950 dark:text-white leading-tight">
                    {t.products.browser.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-sky-700 dark:text-cyan-300 leading-snug">
                    {t.products.browser.subtitle}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 min-h-[68px]">
                {t.products.browser.description}
              </p>

              {/* Interactive Icon Pack Switcher Preview */}
              <div className="mt-6 min-h-[144px] rounded-2xl bg-slate-100/80 p-4 dark:bg-[#070A13]/90 border border-slate-200/80 dark:border-white/[0.09]">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    {t.products.browser.iconPacksTitle}
                  </div>
                  <div className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                    {activePack.styleTag}
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label={t.products.browser.iconPacksTitle}
                  className="flex flex-wrap gap-1.5 mb-4"
                >
                  {t.products.browser.iconPacks.map((pack) => {
                    const selected = pack.id === activePack.id;
                    return (
                      <button
                        key={pack.id}
                        role="tab"
                        type="button"
                        aria-selected={selected}
                        onClick={() => setActivePackId(pack.id)}
                        className={`smooth-control px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                          selected
                            ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                            : 'bg-white/80 text-slate-700 hover:bg-white dark:bg-white/[0.06] dark:text-slate-300 dark:hover:bg-white/12'
                        }`}
                      >
                        {pack.name}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-6 gap-2 sm:gap-3">
                  {previewApps.map(({ id, label, Icon }) => (
                    <div key={id} className="flex flex-col items-center gap-1.5">
                      <div
                        className={`smooth-control flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center shadow-sm ${activePack.radius} ${activePack.bgClass} ${activePack.glyphColor}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400 truncate max-w-full">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
                  {t.products.browser.iconPacksSub}
                </p>
              </div>

              {/* Feature list */}
              <div className="mt-7 flex-1">
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                  {t.products.browser.featuresTitle}
                </h4>
                <ul className="divide-y divide-slate-200/75 dark:divide-white/[0.08]">
                  {t.products.browser.features.map((feat) => (
                    <li key={feat.title} className="py-3 first:pt-0 last:pb-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        {feat.title}
                      </div>
                      <div className="mt-0.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300/90">
                        {feat.detail}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Aligned bottom download footer */}
              <div className="mt-auto pt-7">
                <div className="border-t border-slate-200/75 dark:border-white/[0.08] pt-6">
                  <div className="relative overflow-hidden rounded-xl">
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
                      className="smooth-control inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <Download className="h-4 w-4 shrink-0" />
                      <span>{t.products.browser.downloadBtn}</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
