import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CONTENT, type Language } from './data/content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FlagshipShowcase } from './components/FlagshipShowcase';
import { FilesConductorSection } from './components/FilesConductorSection';
import { StudioAndChangelog } from './components/StudioAndChangelog';
import { TelegramModal } from './components/TelegramModal';
import { Footer } from './components/Footer';

const STORAGE_LANG_KEY = 'ziordr-lang';
const STORAGE_THEME_KEY = 'ziordr-theme';

function getInitialLang(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'ru' || saved === 'de' || saved === 'en') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'ru';
}

function getInitialDark(): boolean {
  try {
    const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'light') return false;
    if (saved === 'dark') return true;
  } catch {
    // ignore storage access issues
  }
  return true;
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [isDark, setIsDark] = useState<boolean>(getInitialDark);
  const [telegramModalOpen, setTelegramModalOpen] = useState(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const t = CONTENT[lang];

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang, t.meta.title]);

  const handleDownloadClick = (productName: string) => {
    setDownloadToast(productName);
    window.setTimeout(() => {
      setDownloadToast((curr) => (curr === productName ? null : curr));
    }, 6000);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F3F5FA] text-[#0B0F18] dark:bg-[#05060A] dark:text-[#F4F7FC] transition-colors duration-200">
      {/* Lightweight static ambient mesh backdrop */}
      <div className="ambient-mesh pointer-events-none fixed inset-0" aria-hidden="true" />

      <div className="relative z-10">
        <Navbar
          t={t}
          lang={lang}
          onChangeLang={setLang}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />

        <main>
          <HeroSection t={t} onDownloadClick={handleDownloadClick} />
          <FlagshipShowcase t={t} onDownloadClick={handleDownloadClick} />
          <FilesConductorSection
            t={t}
            onOpenTelegramModal={() => setTelegramModalOpen(true)}
          />
          <StudioAndChangelog t={t} />
        </main>

        <Footer t={t} />
      </div>

      <TelegramModal
        open={telegramModalOpen}
        onClose={() => setTelegramModalOpen(false)}
        t={t}
      />

      {/* Non-intrusive toast after clicking an APK download button */}
      {downloadToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-40 sm:max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-white/15 dark:bg-[#111521]"
        >
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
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
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
