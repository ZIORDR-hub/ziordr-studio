import { useEffect, useState } from 'react';
import {
  BatteryCharging,
  Check,
  RotateCcw,
  Share2,
  Snowflake,
  Sparkles,
  Vibrate,
  Volume2,
  X,
} from 'lucide-react';
import type {
  EcosystemExtraLocale,
  FontSizeScale,
  MotionMode,
  ThemeMode,
  TranslationContent,
} from '../data/content';
import { playUiSound, triggerHaptic } from '../utils/feedback';

interface SettingsDrawerProps {
  open: boolean;
  onClose: () => void;
  t: TranslationContent;
  extra: EcosystemExtraLocale;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  winterAtmosphere: boolean;
  onToggleWinter: () => void;
  snowIntensity: number;
  onChangeSnowIntensity: (value: number) => void;
  onClearSnow: () => void;
  hapticsEnabled: boolean;
  onToggleHaptics: () => void;
  powerSaver: boolean;
  onTogglePowerSaver: () => void;
  uiSounds: boolean;
  onToggleSounds: () => void;
  motionMode: MotionMode;
  onChangeMotion: (mode: MotionMode) => void;
  fontSize: FontSizeScale;
  onChangeFontSize: (size: FontSizeScale) => void;
  onResetAll: () => void;
}

const THEME_SWATCHES: { id: ThemeMode; swatch: string }[] = [
  { id: 'obsidian', swatch: 'from-[#05060A] via-[#111936] to-[#2563EB]' },
  { id: 'light', swatch: 'from-[#FFFFFF] via-[#E8EDF7] to-[#93C5FD]' },
  { id: 'winter', swatch: 'from-[#061217] via-[#065F46] to-[#FBBF24]' },
  { id: 'petronas', swatch: 'from-[#040D0E] via-[#00A19B] to-[#00D2BE]' },
];

const FONT_OPTIONS: { id: FontSizeScale; preview: string }[] = [
  { id: 'sm', preview: 'A-' },
  { id: 'md', preview: 'A' },
  { id: 'lg', preview: 'A+' },
];

interface ToggleRowProps {
  checked: boolean;
  onToggle: () => void;
  title: string;
  desc: string;
  icon: React.ReactNode;
  activeAccent?: string;
}

function ToggleRow({
  checked,
  onToggle,
  title,
  desc,
  icon,
  activeAccent = 'bg-sky-500',
}: ToggleRowProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className={`smooth-control flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left cursor-pointer ${
        checked
          ? 'border-sky-500/45 bg-sky-500/10 dark:border-sky-400/40 dark:bg-sky-400/10'
          : 'border-slate-200/80 bg-slate-50 hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.08]'
      }`}
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
          {icon}
          <span className="truncate">{title}</span>
        </div>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {desc}
        </p>
      </div>
      <span
        aria-hidden="true"
        className={`smooth-control relative inline-flex h-6 w-11 shrink-0 items-center rounded-full ${
          checked ? activeAccent : 'bg-slate-300 dark:bg-white/15'
        }`}
      >
        <span
          className={`smooth-control inline-block h-4 w-4 rounded-full bg-white shadow-sm ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </span>
    </button>
  );
}

export function SettingsDrawer({
  open,
  onClose,
  t,
  extra,
  theme,
  onChangeTheme,
  winterAtmosphere,
  onToggleWinter,
  snowIntensity,
  onChangeSnowIntensity,
  onClearSnow,
  hapticsEnabled,
  onToggleHaptics,
  powerSaver,
  onTogglePowerSaver,
  uiSounds,
  onToggleSounds,
  motionMode,
  onChangeMotion,
  fontSize,
  onChangeFontSize,
  onResetAll,
}: SettingsDrawerProps) {
  const [shared, setShared] = useState(false);
  const [clearedSnow, setClearedSnow] = useState(false);
  const [resetConfirmed, setResetConfirmed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleShare = async () => {
    triggerHaptic(14);
    playUiSound('tap');
    const shareData = {
      title: 'ZIORDR Studio',
      text: t.meta.description,
      url: window.location.href,
    };

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share(shareData);
        return;
      }
    } catch {
      // fallback to clipboard
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      playUiSound('success');
      window.setTimeout(() => setShared(false), 2200);
    } catch {
      setShared(false);
    }
  };

  const handleClearSnowClick = () => {
    triggerHaptic(16);
    playUiSound('snow');
    onClearSnow();
    setClearedSnow(true);
    window.setTimeout(() => setClearedSnow(false), 2000);
  };

  const handleResetClick = () => {
    triggerHaptic(20);
    playUiSound('toggle');
    onResetAll();
    setResetConfirmed(true);
    window.setTimeout(() => setResetConfirmed(false), 2200);
  };

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 smooth-control ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-drawer-title"
        className={`absolute top-0 right-0 flex h-full w-full max-w-[400px] flex-col border-l border-slate-300 bg-white/[0.98] p-6 shadow-2xl backdrop-blur-2xl dark:border-white/15 dark:bg-[#0B0F17]/95 smooth-control ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-white/12">
          <div>
            <h2
              id="settings-drawer-title"
              className="font-display text-lg font-semibold tracking-tight text-slate-950 dark:text-white"
            >
              {t.settings.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {t.settings.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              triggerHaptic(8);
              playUiSound('tap');
              onClose();
            }}
            aria-label={t.settings.closeLabel}
            className="smooth-control inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200/70 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-5 space-y-6 pr-1">
          {/* Themes */}
          <div>
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
              {t.settings.themesTitle}
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {THEME_SWATCHES.map(({ id, swatch }) => {
                const active = theme === id;
                const info = t.settings.themes[id];
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      triggerHaptic(12);
                      playUiSound('toggle');
                      onChangeTheme(id);
                    }}
                    className={`smooth-control flex items-center gap-3.5 rounded-xl border p-3 text-left cursor-pointer ${
                      active
                        ? 'border-sky-500 bg-sky-500/12 dark:border-sky-400 dark:bg-sky-400/15'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.08]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-9 w-9 shrink-0 rounded-lg bg-gradient-to-br ${swatch} ring-1 ring-inset ring-white/25`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                        {info.name}
                      </span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400 truncate">
                        {info.desc}
                      </span>
                    </span>
                    {active && <Check className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-300" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Winter atmosphere + intensity slider + clear snow */}
          <div className="pt-5 border-t border-slate-200/80 dark:border-white/12 space-y-3">
            <ToggleRow
              checked={winterAtmosphere}
              onToggle={() => {
                triggerHaptic(15);
                playUiSound('snow');
                onToggleWinter();
              }}
              title={t.settings.winterTitle}
              desc={t.settings.winterDesc}
              icon={
                <Snowflake
                  className={`h-4 w-4 shrink-0 ${
                    winterAtmosphere ? 'text-amber-500 dark:text-amber-300' : 'text-slate-400'
                  }`}
                />
              }
              activeAccent="bg-emerald-500"
            />

            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                <span>{extra.settingsExtra.snowIntensity}</span>
                <span className="font-mono-tech text-sky-600 dark:text-sky-300">
                  {snowIntensity}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={snowIntensity}
                onChange={(e) => onChangeSnowIntensity(Number(e.target.value))}
                className="w-full accent-sky-500 cursor-pointer"
                aria-label={extra.settingsExtra.snowIntensity}
              />
              <button
                type="button"
                onClick={handleClearSnowClick}
                className="smooth-control mt-3 inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.07] dark:text-white dark:hover:bg-white/12 cursor-pointer"
              >
                {clearedSnow ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>{extra.settingsExtra.snowCleared}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5 text-sky-500 dark:text-sky-300" />
                    <span>{extra.settingsExtra.clearSnow}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Interactive system toggles */}
          <div className="pt-5 border-t border-slate-200/80 dark:border-white/12 space-y-2.5">
            <ToggleRow
              checked={hapticsEnabled}
              onToggle={() => {
                onToggleHaptics();
                playUiSound('toggle');
              }}
              title={extra.settingsExtra.hapticsTitle}
              desc={extra.settingsExtra.hapticsDesc}
              icon={<Vibrate className="h-4 w-4 shrink-0 text-sky-500 dark:text-sky-300" />}
            />

            <ToggleRow
              checked={powerSaver}
              onToggle={() => {
                triggerHaptic(10);
                playUiSound('toggle');
                onTogglePowerSaver();
              }}
              title={extra.settingsExtra.powerSaverTitle}
              desc={extra.settingsExtra.powerSaverDesc}
              icon={<BatteryCharging className="h-4 w-4 shrink-0 text-emerald-500" />}
              activeAccent="bg-emerald-500"
            />

            <ToggleRow
              checked={uiSounds}
              onToggle={() => {
                triggerHaptic(10);
                onToggleSounds();
              }}
              title={extra.settingsExtra.soundsTitle}
              desc={extra.settingsExtra.soundsDesc}
              icon={<Volume2 className="h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-300" />}
              activeAccent="bg-indigo-500"
            />
          </div>

          {/* Animation smoothness */}
          <div className="pt-5 border-t border-slate-200/80 dark:border-white/12">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
              {t.settings.motionTitle}
            </h3>
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-200/75 p-1 dark:bg-white/[0.06]">
              {(['full', 'reduced'] as const).map((mode) => {
                const active = motionMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      triggerHaptic(10);
                      playUiSound('tap');
                      onChangeMotion(mode);
                    }}
                    className={`smooth-control min-h-[40px] rounded-lg px-3 text-xs font-semibold cursor-pointer ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm dark:bg-blue-600 dark:text-white'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {mode === 'full' ? t.settings.motionFull : t.settings.motionReduced}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Font size */}
          <div className="pt-5 border-t border-slate-200/80 dark:border-white/12">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
              {t.settings.fontSizeTitle}
            </h3>
            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-200/75 p-1 dark:bg-white/[0.06]">
              {FONT_OPTIONS.map((opt) => {
                const active = fontSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic(10);
                      playUiSound('tap');
                      onChangeFontSize(opt.id);
                    }}
                    className={`smooth-control min-h-[42px] rounded-lg px-2 py-1.5 text-center cursor-pointer ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm dark:bg-blue-600 dark:text-white'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    <span className="block text-sm font-bold leading-none">{opt.preview}</span>
                    <span className="mt-1 block text-[10px] font-medium truncate">
                      {t.settings.fontSizes[opt.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom actions: Share + Reset */}
        <div className="pt-4 border-t border-slate-200/80 dark:border-white/12 space-y-2">
          <button
            type="button"
            onClick={handleShare}
            className="smooth-control inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 cursor-pointer"
          >
            {shared ? (
              <>
                <Check className="h-4 w-4 text-emerald-500" />
                <span>{t.settings.shareCopied}</span>
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4" />
                <span>{t.settings.shareBtn}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleResetClick}
            className="smooth-control inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-transparent px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/12 dark:text-slate-300 dark:hover:bg-white/[0.06] cursor-pointer"
          >
            {resetConfirmed ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span>{extra.settingsExtra.resetDone}</span>
              </>
            ) : (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{extra.settingsExtra.resetAll}</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </div>
  );
}
