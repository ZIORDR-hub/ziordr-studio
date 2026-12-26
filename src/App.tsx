import { useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  CONTENT,
  ECOSYSTEM_EXTRAS,
  LANGUAGE_OPTIONS,
  type FontSizeScale,
  type Language,
  type MotionMode,
  type ThemeMode,
} from './data/content';
import { Navbar } from './components/Navbar';
import { RecommendationsCarousel } from './components/RecommendationsCarousel';
import { HeroSection } from './components/HeroSection';
import { LiveMotionShowcase } from './components/LiveMotionShowcase';
import { PromoBanners } from './components/PromoBanners';
import { FlagshipShowcase } from './components/FlagshipShowcase';
import { FilesConductorSection } from './components/FilesConductorSection';
import { RoadmapSection } from './components/RoadmapSection';
import { StudioAndChangelog } from './components/StudioAndChangelog';
import { TelegramModal } from './components/TelegramModal';
import { IdeaModal } from './components/IdeaModal';
import { SettingsDrawer } from './components/SettingsDrawer';
import { SnowOverlay } from './components/SnowOverlay';
import { Footer } from './components/Footer';
import { getLiveBannersLocale } from './data/liveBannersData';
import { playUiSound, setFeedbackPreferences, triggerHaptic } from './utils/feedback';

const STORAGE_LANG_KEY = 'ziordr-lang';
const STORAGE_THEME_KEY = 'ziordr-theme';
const STORAGE_SNOW_KEY = 'ziordr-snow';
const STORAGE_SNOW_INTENSITY_KEY = 'ziordr-snow-intensity';
const STORAGE_HAPTICS_KEY = 'ziordr-haptics';
const STORAGE_POWER_KEY = 'ziordr-power-saver';
const STORAGE_SOUNDS_KEY = 'ziordr-sounds';
const STORAGE_MOTION_KEY = 'ziordr-motion';
const STORAGE_FONT_KEY = 'ziordr-font-size';

const VALID_LANGS = new Set<string>(LANGUAGE_OPTIONS.map((l) => l.id));
const VALID_THEMES = new Set<string>(['obsidian', 'light', 'winter', 'petronas']);

function getInitialLang(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved && VALID_LANGS.has(saved)) return saved as Language;
  } catch {
    // ignore
  }
  return 'ru';
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
    if (saved && VALID_THEMES.has(saved)) return saved as ThemeMode;
    if (saved === 'dark') return 'obsidian';
  } catch {
    // ignore
  }
  return 'obsidian';
}

function getInitialBool(key: string, fallback: boolean): boolean {
  try {
    const saved = window.localStorage.getItem(key);
    if (saved === 'true') return true;
    if (saved === 'false') return false;
  } catch {
    // ignore
  }
  return fallback;
}

function getInitialNumber(key: string, fallback: number): number {
  try {
    const saved = Number(window.localStorage.getItem(key));
    if (Number.isFinite(saved) && saved >= 0 && saved <= 100) return saved;
  } catch {
    // ignore
  }
  return fallback;
}

function getInitialMotion(): MotionMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_MOTION_KEY);
    if (saved === 'reduced' || saved === 'full') return saved;
  } catch {
    // ignore
  }
  return 'full';
}

function getInitialFontSize(): FontSizeScale {
  try {
    const saved = window.localStorage.getItem(STORAGE_FONT_KEY);
    if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved;
  } catch {
    // ignore
  }
  return 'md';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  // Default ON for rich winter snowfall & accumulating drifts
  const [winterAtmosphere, setWinterAtmosphere] = useState<boolean>(() =>
    getInitialBool(STORAGE_SNOW_KEY, true),
  );
  const [snowIntensity, setSnowIntensity] = useState<number>(() =>
    getInitialNumber(STORAGE_SNOW_INTENSITY_KEY, 70),
  );
  const [snowDriftGrowth, setSnowDriftGrowth] = useState<number>(0.42);
  const [snowShakeSignal, setSnowShakeSignal] = useState<number>(0);

  const [hapticsEnabled, setHapticsEnabled] = useState<boolean>(() =>
    getInitialBool(STORAGE_HAPTICS_KEY, true),
  );
  const [powerSaver, setPowerSaver] = useState<boolean>(() =>
    getInitialBool(STORAGE_POWER_KEY, false),
  );
  const [uiSounds, setUiSounds] = useState<boolean>(() =>
    getInitialBool(STORAGE_SOUNDS_KEY, false),
  );

  const [motionMode, setMotionMode] = useState<MotionMode>(getInitialMotion);
  const [fontSize, setFontSize] = useState<FontSizeScale>(getInitialFontSize);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [telegramModalOpen, setTelegramModalOpen] = useState(false);
  const [ideaModalOpen, setIdeaModalOpen] = useState(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const t = CONTENT[lang];
  const extra = ECOSYSTEM_EXTRAS[lang];
  const liveLocale = getLiveBannersLocale(lang);

  // Sync feedback preferences globally
  useEffect(() => {
    setFeedbackPreferences({ haptics: hapticsEnabled, sound: uiSounds });
    try {
      window.localStorage.setItem(STORAGE_HAPTICS_KEY, String(hapticsEnabled));
      window.localStorage.setItem(STORAGE_SOUNDS_KEY, String(uiSounds));
    } catch {
      // ignore
    }
  }, [hapticsEnabled, uiSounds]);

  // Gradually accumulate snow drifts while snowfall is active
  useEffect(() => {
    if (!winterAtmosphere || snowIntensity <= 0) return;
    const timer = window.setInterval(() => {
      setSnowDriftGrowth((prev) => (prev >= 1 ? 1 : Math.min(1, prev + 0.06)));
    }, 3500);
    return () => window.clearInterval(timer);
  }, [winterAtmosphere, snowIntensity]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (winterAtmosphere && snowIntensity > 0) {
      root.classList.add('winter-atmosphere');
    } else {
      root.classList.remove('winter-atmosphere');
    }
    try {
      window.localStorage.setItem(STORAGE_SNOW_KEY, String(winterAtmosphere));
      window.localStorage.setItem(STORAGE_SNOW_INTENSITY_KEY, String(snowIntensity));
    } catch {
      // ignore
    }
  }, [winterAtmosphere, snowIntensity]);

  useEffect(() => {
    document.documentElement.dataset.powerSaver = String(powerSaver);
    try {
      window.localStorage.setItem(STORAGE_POWER_KEY, String(powerSaver));
    } catch {
      // ignore
    }
  }, [powerSaver]);

  useEffect(() => {
    document.documentElement.dataset.motion = motionMode;
    try {
      window.localStorage.setItem(STORAGE_MOTION_KEY, motionMode);
    } catch {
      // ignore
    }
  }, [motionMode]);

  useEffect(() => {
    document.documentElement.dataset.fontSize = fontSize;
    try {
      window.localStorage.setItem(STORAGE_FONT_KEY, fontSize);
    } catch {
      // ignore
    }
  }, [fontSize]);

  useEffect(() => {
    document.documentElement.lang = lang === 'uk' ? 'uk' : lang;
    document.title = t.meta.title;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang, t.meta.title]);

  const effectiveSnowLevel =
    winterAtmosphere && snowIntensity > 0
      ? Math.min(1, snowDriftGrowth * (0.35 + (snowIntensity / 100) * 0.65))
      : 0;

  const handleClearSnow = useCallback(() => {
    setSnowDriftGrowth(0);
    setSnowShakeSignal((s) => s + 1);
  }, []);

  const handleResetAll = useCallback(() => {
    setTheme('obsidian');
    setWinterAtmosphere(true);
    setSnowIntensity(70);
    setSnowDriftGrowth(0.42);
    setHapticsEnabled(true);
    setPowerSaver(false);
    setUiSounds(false);
    setMotionMode('full');
    setFontSize('md');
    setSnowShakeSignal((s) => s + 1);
  }, []);

  const handleNavigateSection = useCallback(
    (id: string) => {
      const behavior: ScrollBehavior =
        motionMode === 'reduced' || powerSaver ? 'auto' : 'smooth';
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior });
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior, block: 'start' });
      }
    },
    [motionMode, powerSaver],
  );

  const handleDownloadClick = (productName: string) => {
    triggerHaptic(16);
    playUiSound('tap');
    setDownloadToast(productName);
    window.setTimeout(() => {
      setDownloadToast((curr) => (curr === productName ? null : curr));
    }, 6000);
  };

  const snowEnabled = winterAtmosphere && snowIntensity > 0;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--canvas-bg)] text-[var(--canvas-ink)] smooth-control">
      {/* Lightweight static ambient mesh backdrop */}
      <div className="ambient-mesh pointer-events-none fixed inset-0" aria-hidden="true" />

      {/* Unified 60 FPS canvas snowfall engine */}
      {snowEnabled && (
        <SnowOverlay
          intensity={snowIntensity}
          powerSaver={powerSaver}
          isLightTheme={theme === 'light'}
        />
      )}

      <div className="relative z-10">
        <Navbar
          t={t}
          lang={lang}
          onChangeLang={setLang}
          onOpenSettings={() => setSettingsOpen(true)}
          winterAtmosphere={snowEnabled}
          onNavigateSection={handleNavigateSection}
        />

        <main>
          <HeroSection
            t={t}
            onDownloadClick={handleDownloadClick}
            snowEnabled={snowEnabled}
            snowLevel={effectiveSnowLevel}
            snowShakeSignal={snowShakeSignal}
            shakeSnowHint={extra.shakeSnowHint}
          />
          <RecommendationsCarousel
            locale={liveLocale}
            t={t}
            snowEnabled={snowEnabled}
            snowLevel={effectiveSnowLevel}
            snowShakeSignal={snowShakeSignal}
            shakeSnowHint={extra.shakeSnowHint}
            powerSaver={powerSaver}
            motionReduced={motionMode === 'reduced'}
            onDownloadClick={handleDownloadClick}
            onNavigateSection={handleNavigateSection}
            onOpenTelegramModal={() => setTelegramModalOpen(true)}
          />
          <LiveMotionShowcase
            locale={liveLocale}
            snowEnabled={snowEnabled}
            snowLevel={effectiveSnowLevel}
            snowShakeSignal={snowShakeSignal}
            shakeSnowHint={extra.shakeSnowHint}
            powerSaver={powerSaver}
            motionReduced={motionMode === 'reduced'}
            onNavigateSection={handleNavigateSection}
          />
          <PromoBanners
            t={t}
            extra={extra}
            snowEnabled={snowEnabled}
            snowLevel={effectiveSnowLevel}
            snowShakeSignal={snowShakeSignal}
            onNavigateSection={handleNavigateSection}
            onOpenTelegramModal={() => setTelegramModalOpen(true)}
          />
          <FlagshipShowcase
            t={t}
            onDownloadClick={handleDownloadClick}
            snowEnabled={snowEnabled}
            snowLevel={effectiveSnowLevel}
            snowShakeSignal={snowShakeSignal}
            shakeSnowHint={extra.shakeSnowHint}
          />
          <FilesConductorSection
            t={t}
            onDownloadClick={handleDownloadClick}
            onOpenTelegramModal={() => setTelegramModalOpen(true)}
            snowEnabled={snowEnabled}
            snowLevel={effectiveSnowLevel}
            snowShakeSignal={snowShakeSignal}
            shakeSnowHint={extra.shakeSnowHint}
          />
          <RoadmapSection
            extra={extra}
            snowEnabled={snowEnabled}
            snowLevel={effectiveSnowLevel}
            snowShakeSignal={snowShakeSignal}
            onOpenTelegramModal={() => setTelegramModalOpen(true)}
            onOpenIdeaModal={() => setIdeaModalOpen(true)}
          />
          <StudioAndChangelog
            t={t}
            snowEnabled={snowEnabled}
            snowLevel={effectiveSnowLevel}
            snowShakeSignal={snowShakeSignal}
            shakeSnowHint={extra.shakeSnowHint}
          />
        </main>

        <Footer
          t={t}
          securityBadge={liveLocale.securityBadge}
          onNavigateSection={handleNavigateSection}
        />
      </div>

      <SettingsDrawer
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        t={t}
        extra={extra}
        theme={theme}
        onChangeTheme={setTheme}
        winterAtmosphere={winterAtmosphere}
        onToggleWinter={() => setWinterAtmosphere((prev) => !prev)}
        snowIntensity={snowIntensity}
        onChangeSnowIntensity={setSnowIntensity}
        onClearSnow={handleClearSnow}
        hapticsEnabled={hapticsEnabled}
        onToggleHaptics={() => setHapticsEnabled((prev) => !prev)}
        powerSaver={powerSaver}
        onTogglePowerSaver={() => setPowerSaver((prev) => !prev)}
        uiSounds={uiSounds}
        onToggleSounds={() => setUiSounds((prev) => !prev)}
        motionMode={motionMode}
        onChangeMotion={setMotionMode}
        fontSize={fontSize}
        onChangeFontSize={setFontSize}
        onResetAll={handleResetAll}
      />

      <TelegramModal
        open={telegramModalOpen}
        onClose={() => setTelegramModalOpen(false)}
        t={t}
      />

      <IdeaModal
        open={ideaModalOpen}
        onClose={() => setIdeaModalOpen(false)}
        extra={extra}
        rateLimitMessage={liveLocale.ideaRateLimitError}
      />

      {downloadToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-40 sm:max-w-sm rounded-2xl border border-slate-300 bg-white/[0.98] p-4 shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-[#0B0F17]/95"
        >
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-blue-700 dark:text-sky-300">
                {downloadToast} (.APK)
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {t.products.downloadNotice}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDownloadToast(null)}
              aria-label={t.products.downloadDismiss}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
