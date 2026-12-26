import { ArrowUpRight, Languages, PhoneCall, Send } from 'lucide-react';
import { AppIconFrame } from './AppIconFrame';
import { Reveal } from './Reveal';
import { SnowCap } from './SnowCap';
import {
  SOCIAL_LINKS,
  type EcosystemExtraLocale,
  type TranslationContent,
} from '../data/content';
import { playUiSound, triggerHaptic } from '../utils/feedback';
import { EXTERNAL_LINK_REL, getSafeExternalUrl } from '../utils/security';

interface PromoBannersProps {
  t: TranslationContent;
  extra: EcosystemExtraLocale;
  snowEnabled?: boolean;
  snowLevel?: number;
  snowShakeSignal?: number;
  onNavigateSection: (id: string) => void;
  onOpenTelegramModal: () => void;
}

export function PromoBanners({
  t,
  extra,
  snowEnabled = false,
  snowLevel = 0,
  snowShakeSignal = 0,
  onNavigateSection,
  onOpenTelegramModal,
}: PromoBannersProps) {
  const combinedItems = [
    ...t.promo.items.slice(0, 3),
    ...extra.roadmap.futureApps.map((app) => ({
      id: app.id as 'learn' | 'call',
      kicker: app.badge,
      title: app.name,
      description: app.description,
      cta: app.cta,
    })),
    t.promo.items[3],
  ];

  return (
    <section
      aria-label={t.promo.sectionTitle}
      className="py-12 sm:py-16 border-b border-slate-200/70 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-7">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                {t.promo.sectionTitle}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {t.promo.sectionSub}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
            {combinedItems.map((item) => {
              const handleAction = () => {
                triggerHaptic(12);
                playUiSound('tap');
                if (item.id === 'telegram') {
                  onOpenTelegramModal();
                } else if (item.id === 'files') {
                  onNavigateSection('files-conductor');
                } else if (item.id === 'browser') {
                  onNavigateSection('card-browser');
                } else if (item.id === 'learn') {
                  onNavigateSection('card-learn');
                } else if (item.id === 'call') {
                  onNavigateSection('card-call');
                } else {
                  onNavigateSection('card-ai');
                }
              };

              return (
                <div key={item.id} className="relative flex h-full overflow-hidden rounded-2xl">
                  <SnowCap
                    enabled={snowEnabled}
                    level={snowLevel}
                    variant="compact"
                    shakeSignal={snowShakeSignal}
                    title={extra.shakeSnowHint}
                  />
                  <button
                    type="button"
                    onClick={handleAction}
                    className="glass-surface glass-surface-hover group flex h-full w-full flex-col rounded-2xl p-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <div className="flex w-full items-center justify-between gap-3">
                      {item.id === 'telegram' ? (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-sm">
                          <Send className="h-5 w-5" />
                        </div>
                      ) : item.id === 'learn' ? (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-sm">
                          <Languages className="h-5 w-5" />
                        </div>
                      ) : item.id === 'call' ? (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-sm">
                          <PhoneCall className="h-5 w-5" />
                        </div>
                      ) : (
                        <AppIconFrame variant={item.id} alt={item.title} size="sm" />
                      )}
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-300 smooth-control" />
                    </div>

                    <p className="mt-4 font-mono-tech text-[11px] font-medium text-sky-700 dark:text-sky-300">
                      {item.kicker}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-slate-950 dark:text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-sky-300">
                      <span>{item.cta}</span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </Reveal>

        <a
          href={getSafeExternalUrl(SOCIAL_LINKS.telegram)}
          className="sr-only"
          rel={EXTERNAL_LINK_REL}
          target="_blank"
        >
          Telegram @ziordr_studio
        </a>
      </div>
    </section>
  );
}
