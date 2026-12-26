import { useState } from 'react';
import {
  Download,
  Fingerprint,
  FolderArchive,
  FolderSearch,
  Lock,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { AppIconFrame } from './AppIconFrame';
import { Reveal } from './Reveal';
import { SnowCap } from './SnowCap';
import { DOWNLOAD_LINKS, type TranslationContent } from '../data/content';
import { APK_LINK_REL, getSafeApkUrl } from '../utils/security';

interface FilesConductorSectionProps {
  t: TranslationContent;
  onDownloadClick: (productName: string) => void;
  onOpenTelegramModal?: () => void;
  snowEnabled: boolean;
  snowLevel: number;
  snowShakeSignal: number;
  shakeSnowHint: string;
}

export function FilesConductorSection({
  t,
  onDownloadClick,
  snowEnabled,
  snowLevel,
  snowShakeSignal,
  shakeSnowHint,
}: FilesConductorSectionProps) {
  const [selectedRow, setSelectedRow] = useState(0);

  return (
    <section
      id="files-conductor"
      className="scroll-mt-20 py-16 sm:py-24 border-b border-slate-200/70 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6">
            <p className="text-xs sm:text-sm font-semibold text-sky-700 dark:text-sky-300">
              {t.filesConductor.sectionKicker}
            </p>
          </div>

          {/* Static lightweight luminous border card aligned with flagship padding */}
          <div className="conductor-frame relative overflow-hidden">
            <div className="relative overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-white/95 backdrop-blur-md p-6 sm:p-8 lg:p-10 dark:bg-[#080C15]/92">
              <SnowCap
                enabled={snowEnabled}
                level={snowLevel}
                shakeSignal={snowShakeSignal}
                title={shakeSnowHint}
              />
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-stretch">
                {/* Left content column matching AI & Browser header anatomy */}
                <div className="lg:col-span-7 flex flex-col">
                  <div className="flex items-center gap-4 sm:gap-5 min-h-[76px]">
                    <AppIconFrame
                      variant="files"
                      alt={`${t.filesConductor.name} icon`}
                      size="lg"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="inline-flex items-center rounded-md bg-sky-500/12 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-sky-800 dark:bg-sky-400/15 dark:text-sky-200">
                        {t.filesConductor.badge}
                      </div>

                      <h2 className="mt-1.5 font-display text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight text-slate-950 dark:text-white leading-tight text-balance">
                        {t.filesConductor.name}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-6 text-base sm:text-lg font-medium text-slate-800 dark:text-slate-100 leading-snug">
                    {t.filesConductor.tagline}
                  </p>

                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
                    {t.filesConductor.description}
                  </p>

                  {/* 7 upcoming features on an even 2-column grid */}
                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                    {t.filesConductor.features.map((feat, idx) => (
                      <div key={feat.title} className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono-tech text-[11px] font-semibold text-sky-700 dark:text-sky-300 shrink-0">
                            0{idx + 1}.
                          </span>
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">
                            {feat.title}
                          </span>
                        </div>
                        <p className="mt-0.5 pl-6 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {feat.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-8">
                    <div className="relative inline-flex w-full sm:w-auto overflow-hidden rounded-xl">
                      <SnowCap
                        enabled={snowEnabled}
                        level={snowLevel}
                        variant="button"
                        shakeSignal={snowShakeSignal}
                        title={shakeSnowHint}
                      />
                      <a
                        href={getSafeApkUrl(DOWNLOAD_LINKS.files)}
                        download
                        rel={APK_LINK_REL}
                        onClick={() => onDownloadClick(t.filesConductor.name)}
                        className="smooth-control inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:from-sky-400 hover:to-blue-500 active:scale-[0.99] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        <Download className="h-4 w-4 shrink-0" />
                        <span>{t.filesConductor.ctaButton}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right interactive explorer preview visual */}
                <div className="lg:col-span-5 flex">
                  <div className="flex w-full flex-col rounded-2xl border border-slate-200/90 bg-slate-50/90 p-5 sm:p-6 dark:border-white/10 dark:bg-[#0B101C]/90">
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-white/10">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                        {t.filesConductor.previewLabel}
                      </span>
                      <span className="font-mono-tech text-[11px] text-sky-700 dark:text-sky-300">
                        Android
                      </span>
                    </div>

                    <div className="mt-4 flex-1 space-y-2.5">
                      {t.filesConductor.previewRows.map((row, idx) => {
                        const active = selectedRow === idx;
                        const RowIcon =
                          row.tag === 'LOCK'
                            ? Fingerprint
                            : row.tag === 'ZIP'
                              ? FolderArchive
                              : row.tag === 'CLEAN'
                                ? Trash2
                                : FolderSearch;

                        return (
                          <button
                            key={row.name}
                            type="button"
                            onClick={() => setSelectedRow(idx)}
                            className={`smooth-control flex w-full items-center gap-3.5 rounded-xl px-3.5 py-3 text-left cursor-pointer ${
                              active
                                ? 'bg-slate-900 text-white dark:bg-sky-500/20 dark:text-white ring-1 ring-sky-400/45'
                                : 'bg-white hover:bg-slate-100 text-slate-900 dark:bg-white/[0.03] dark:hover:bg-white/[0.07] dark:text-slate-100'
                            }`}
                          >
                            <div
                              className={`smooth-control flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                                active
                                  ? 'bg-sky-500 text-white'
                                  : 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200'
                              }`}
                            >
                              <RowIcon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold truncate">{row.name}</span>
                                {row.locked && (
                                  <Lock className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                                )}
                              </div>
                              <div
                                className={`text-xs truncate ${
                                  active
                                    ? 'text-slate-300'
                                    : 'text-slate-500 dark:text-slate-400'
                                }`}
                              >
                                {row.meta}
                              </div>
                            </div>
                            <span
                              className={`font-mono-tech text-[10px] font-semibold shrink-0 ${
                                active ? 'text-sky-300' : 'text-slate-400 dark:text-slate-500'
                              }`}
                            >
                              {row.tag}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10 flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400">
                      <Sparkles className="h-3.5 w-3.5 text-sky-600 dark:text-sky-300 shrink-0" />
                      <span>ORETM AI ↔ ORETM Browser ↔ Files Conductor</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
