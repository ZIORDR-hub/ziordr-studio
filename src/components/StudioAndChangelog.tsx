import { useState } from 'react';
import { ArrowUpRight, Github, Infinity as InfinityIcon, Send } from 'lucide-react';
import { Reveal } from './Reveal';
import { SnowCap } from './SnowCap';
import type { ProductFilter, TranslationContent } from '../data/content';
import { triggerHaptic } from '../utils/haptics';
import { EXTERNAL_LINK_REL, getSafeExternalUrl } from '../utils/security';

interface StudioAndChangelogProps {
  t: TranslationContent;
  snowEnabled?: boolean;
  snowLevel?: number;
  snowShakeSignal?: number;
  shakeSnowHint?: string;
}

export function StudioAndChangelog({
  t,
  snowEnabled = false,
  snowLevel = 0,
  snowShakeSignal = 0,
  shakeSnowHint = 'Shake off snow',
}: StudioAndChangelogProps) {
  const [filter, setFilter] = useState<ProductFilter>('all');

  const visibleItems =
    filter === 'all'
      ? t.changelog.items
      : t.changelog.items.filter((item) => item.product === filter);

  return (
    <>
      {/* Changelog section */}
      <section
        id="updates"
        className="scroll-mt-20 py-16 sm:py-24 border-b border-slate-200/70 dark:border-white/[0.08]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-950 dark:text-white text-balance">
                  {t.changelog.sectionTitle}
                </h2>
                <p className="mt-3 text-base text-slate-600 dark:text-slate-300/95 leading-relaxed">
                  {t.changelog.sectionSub}
                </p>
              </div>

              <div
                role="group"
                aria-label={t.changelog.sectionTitle}
                className="glass-surface inline-flex flex-wrap items-center gap-1 rounded-xl p-1 self-start md:self-auto"
              >
                {t.changelog.filters.map((f) => {
                  const active = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        triggerHaptic(8);
                        setFilter(f.id);
                      }}
                      className={`smooth-control px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'theme-accent-bg bg-blue-600 text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="glass-surface mt-10 rounded-3xl px-5 sm:px-8 divide-y divide-slate-200/75 dark:divide-white/[0.08]">
              {visibleItems.map((entry) => (
                <article
                  key={entry.id}
                  className="grid grid-cols-1 gap-4 py-6 sm:py-7 sm:grid-cols-12 sm:gap-8"
                >
                  <div className="sm:col-span-3 flex sm:flex-col items-baseline sm:items-start gap-2 sm:gap-1">
                    <span className="font-mono-tech text-xs font-semibold text-blue-700 dark:text-sky-300">
                      {entry.productName}
                    </span>
                    <div className="flex items-center gap-2 font-mono-tech text-xs text-slate-500 dark:text-slate-400">
                      <span>{entry.version}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.date}</span>
                    </div>
                  </div>

                  <div className="sm:col-span-9">
                    <h3 className="text-base sm:text-lg font-semibold text-slate-950 dark:text-white">
                      {entry.title}
                    </h3>
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                      {entry.notes.map((note) => (
                        <li key={note} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 rounded-full bg-sky-500 dark:bg-sky-400 shrink-0"
                          />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* About ZIORDR Studio + Forever Support Badge + Socials (Telegram & GitHub only — TikTok removed) */}
      <section id="about" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-950 dark:text-white text-balance">
                  {t.studio.sectionTitle}
                </h2>
                <p className="mt-5 text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                  {t.studio.storyLead}
                </p>
                <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300/95">
                  {t.studio.storyBody}
                </p>

                {/* Prominent Forever Support studio badge */}
                <div className="mt-8 rounded-2xl border border-sky-400/30 bg-gradient-to-br from-blue-600 via-blue-700 to-sky-700 p-6 sm:p-7 text-white shadow-sm dark:from-blue-600/24 dark:via-indigo-600/20 dark:to-sky-500/18 backdrop-blur-md">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/20">
                      <InfinityIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-semibold tracking-tight text-white">
                        {t.studio.foreverBadgeTitle}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-sky-50/95 dark:text-slate-200">
                        {t.studio.foreverBadgeText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Community links column: Telegram @ziordr_studio + GitHub */}
              <div className="lg:col-span-5">
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                  {t.studio.socialsTitle}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t.studio.socialsSub}
                </p>

                <div className="mt-6 space-y-4">
                  {t.studio.socials.map((soc) => {
                    const Icon = soc.id === 'telegram' ? Send : Github;

                    return (
                      <div key={soc.id} className="relative overflow-hidden rounded-2xl">
                        <SnowCap
                          enabled={snowEnabled}
                          level={snowLevel}
                          variant="compact"
                          shakeSignal={snowShakeSignal}
                          title={shakeSnowHint}
                        />
                        <a
                          href={getSafeExternalUrl(soc.href)}
                          target="_blank"
                          rel={EXTERNAL_LINK_REL}
                          onClick={() => triggerHaptic(10)}
                          className="glass-surface glass-surface-hover group flex items-start justify-between gap-4 rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                        >
                          <div className="flex items-start gap-3.5 min-w-0">
                            <div className="smooth-control flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-200/70 text-slate-900 group-hover:bg-blue-600 group-hover:text-white dark:bg-white/[0.08] dark:text-white dark:group-hover:bg-sky-500">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-baseline gap-x-2">
                                <span className="text-sm font-semibold text-slate-950 dark:text-white">
                                  {soc.name}
                                </span>
                                <span className="font-mono-tech text-xs text-blue-700 dark:text-sky-300">
                                  {soc.handle}
                                </span>
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                {soc.desc}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="smooth-control h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-sky-300 mt-1" />
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
