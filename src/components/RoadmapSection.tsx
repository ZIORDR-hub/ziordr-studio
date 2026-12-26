import { useState } from 'react';
import { BellRing, Languages, Lightbulb, PhoneCall } from 'lucide-react';
import { Reveal } from './Reveal';
import { SnowCap } from './SnowCap';
import type { EcosystemExtraLocale } from '../data/content';
import { playUiSound, triggerHaptic } from '../utils/feedback';

interface RoadmapSectionProps {
  extra: EcosystemExtraLocale;
  snowEnabled: boolean;
  snowLevel: number;
  snowShakeSignal: number;
  onOpenTelegramModal: () => void;
  onOpenIdeaModal: () => void;
}

export function RoadmapSection({
  extra,
  snowEnabled,
  snowLevel,
  snowShakeSignal,
  onOpenTelegramModal,
  onOpenIdeaModal,
}: RoadmapSectionProps) {
  const [activeId, setActiveId] = useState(extra.roadmap.milestones[0]?.id ?? 'q4-2026');

  const activeMilestone =
    extra.roadmap.milestones.find((m) => m.id === activeId) ??
    extra.roadmap.milestones[0];

  const overallProgress = Math.round(
    extra.roadmap.milestones.reduce((acc, m) => acc + m.progress, 0) /
      Math.max(1, extra.roadmap.milestones.length),
  );

  return (
    <section
      id="roadmap"
      className="scroll-mt-20 py-16 sm:py-24 border-b border-slate-200/70 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Header + Suggest an Idea CTA */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs font-semibold text-sky-700 dark:text-sky-300 mb-2">
                {extra.roadmap.timelineLabel} · {overallProgress}%
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-950 dark:text-white text-balance">
                {extra.roadmap.sectionTitle}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300/95 leading-relaxed">
                {extra.roadmap.sectionSub}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(12);
                playUiSound('tap');
                onOpenIdeaModal();
              }}
              className="glass-surface smooth-control inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white hover:border-sky-400/50 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <Lightbulb className="h-4 w-4 text-amber-500 dark:text-amber-300 shrink-0" />
              <span>{extra.roadmap.suggestIdeaBtn}</span>
            </button>
          </div>

          {/* Interactive 2026 -> 2027 ecosystem progress bar */}
          <div className="glass-surface relative overflow-hidden mt-10 rounded-3xl p-6 sm:p-8">
            <SnowCap
              enabled={snowEnabled}
              level={snowLevel}
              shakeSignal={snowShakeSignal}
              title={extra.shakeSnowHint}
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {extra.roadmap.milestones.map((m) => {
                const active = m.id === activeMilestone.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic(10);
                      playUiSound('tap');
                      setActiveId(m.id);
                    }}
                    className={`smooth-control flex flex-col rounded-2xl border p-4 text-left cursor-pointer ${
                      active
                        ? 'border-sky-500/70 bg-sky-500/10 dark:border-sky-400/60 dark:bg-sky-400/12'
                        : 'border-slate-200/80 bg-white/60 hover:bg-slate-100/80 dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.07]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span className="font-mono-tech text-xs font-semibold text-blue-700 dark:text-sky-300">
                        {m.quarter}
                      </span>
                      <span className="font-mono-tech text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                        {m.progress}%
                      </span>
                    </div>
                    <div className="mt-2 text-sm font-semibold text-slate-950 dark:text-white leading-snug">
                      {m.title}
                    </div>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                      <div
                        className="smooth-control h-full rounded-full bg-gradient-to-r from-sky-500 to-blue-600"
                        style={{ width: `${m.progress}%` }}
                      />
                    </div>
                    <div className="mt-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {m.status}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200/75 dark:border-white/10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm font-semibold text-slate-950 dark:text-white">
                  {activeMilestone.quarter} · {activeMilestone.title}
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {activeMilestone.detail}
                </p>
              </div>
              <span className="font-mono-tech text-xs font-semibold text-sky-700 dark:text-sky-300 whitespace-nowrap shrink-0">
                {activeMilestone.status} · {activeMilestone.progress}%
              </span>
            </div>
          </div>

          {/* Two 2027 future product cards: ORETM Learn Lang & ORETM Call */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:gap-8 lg:grid-cols-2 items-stretch">
            {extra.roadmap.futureApps.map((app) => {
              const Icon = app.id === 'learn' ? Languages : PhoneCall;
              const iconBg =
                app.id === 'learn'
                  ? 'from-emerald-500 to-teal-500'
                  : 'from-blue-500 to-indigo-600';

              return (
                <article
                  key={app.id}
                  id={app.id === 'learn' ? 'card-learn' : 'card-call'}
                  className="glass-surface glass-surface-hover relative overflow-hidden scroll-mt-24 flex flex-col rounded-3xl p-6 sm:p-8"
                >
                  <SnowCap
                    enabled={snowEnabled}
                    level={snowLevel}
                    shakeSignal={snowShakeSignal}
                    title={extra.shakeSnowHint}
                  />

                  <div className="flex items-center gap-4 sm:gap-5 min-h-[76px]">
                    <div
                      className={`flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-[20px] bg-gradient-to-br ${iconBg} text-white shadow-[0_10px_24px_-12px_rgba(16,185,129,0.5)] ring-1 ring-inset ring-white/30`}
                    >
                      <Icon className="h-8 w-8" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="inline-flex items-center rounded-md bg-sky-500/12 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-sky-800 dark:bg-sky-400/15 dark:text-sky-200">
                        {app.badge}
                      </span>
                      <h3 className="mt-1.5 font-display text-xl sm:text-[22px] font-semibold tracking-tight text-slate-950 dark:text-white leading-tight">
                        {app.name}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 flex-1">
                    {app.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2 pt-5 border-t border-slate-200/75 dark:border-white/[0.08]">
                    {app.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-xl bg-slate-100/80 px-3 py-2 text-xs font-medium text-slate-700 dark:bg-white/[0.04] dark:text-slate-200"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic(12);
                        playUiSound('tap');
                        onOpenTelegramModal();
                      }}
                      className="smooth-control inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/12 cursor-pointer"
                    >
                      <BellRing className="h-4 w-4 shrink-0" />
                      <span>{app.cta}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
