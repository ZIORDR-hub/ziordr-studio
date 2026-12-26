export type Language =
  | 'ru'
  | 'de'
  | 'en'
  | 'zh'
  | 'ms'
  | 'es'
  | 'it'
  | 'fr'
  | 'pt'
  | 'kk'
  | 'uk';

export type ThemeMode = 'obsidian' | 'light' | 'winter' | 'petronas';
export type MotionMode = 'full' | 'reduced';
export type FontSizeScale = 'sm' | 'md' | 'lg';
export type ProductFilter = 'all' | 'ai' | 'browser' | 'files';

export interface LanguageOption {
  id: Language;
  code: string;
  flag: string;
  nativeName: string;
}

export interface ChangelogItem {
  id: string;
  product: Exclude<ProductFilter, 'all'>;
  productName: string;
  version: string;
  date: string;
  title: string;
  notes: string[];
}

export interface InstallStep {
  number: string;
  title: string;
  description: string;
}

export interface IconPackPreview {
  id: string;
  name: string;
  styleTag: string;
  radius: string;
  bgClass: string;
  accentClass: string;
  glyphColor: string;
}

export interface PromoBannerItem {
  id: 'ai' | 'browser' | 'files' | 'telegram';
  kicker: string;
  title: string;
  description: string;
  cta: string;
}

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    apps: string;
    updates: string;
    about: string;
    download: string;
    settings: string;
    languages: string;
    openMenu: string;
    closeMenu: string;
    hnyBadge: string;
  };
  settings: {
    title: string;
    subtitle: string;
    closeLabel: string;
    themesTitle: string;
    themes: Record<ThemeMode, { name: string; desc: string }>;
    winterTitle: string;
    winterDesc: string;
    motionTitle: string;
    motionFull: string;
    motionReduced: string;
    fontSizeTitle: string;
    fontSizes: Record<FontSizeScale, string>;
    shareTitle: string;
    shareBtn: string;
    shareCopied: string;
  };
  hero: {
    studioLine: string;
    headline: string;
    subheadline: string;
    bannerSlogan: string;
    bannerSub: string;
    bannerSignalLabel: string;
    ctaAi: string;
    ctaBrowser: string;
    ctaHint: string;
    jumpPreview: string;
  };
  promo: {
    sectionTitle: string;
    sectionSub: string;
    items: PromoBannerItem[];
  };
  products: {
    sectionTitle: string;
    sectionSub: string;
    apkLabel: string;
    androidReq: string;
    ai: {
      name: string;
      subtitle: string;
      version: string;
      fileSize: string;
      description: string;
      featuresTitle: string;
      features: { title: string; detail: string }[];
      downloadBtn: string;
      href: string;
      gameTitle: string;
      gameDesc: string;
      gameBadge: string;
      installToggle: string;
      installHeading: string;
      installSteps: InstallStep[];
      installDone: string;
    };
    browser: {
      name: string;
      subtitle: string;
      version: string;
      fileSize: string;
      description: string;
      featuresTitle: string;
      features: { title: string; detail: string }[];
      downloadBtn: string;
      href: string;
      iconPacksTitle: string;
      iconPacksSub: string;
      iconPacks: IconPackPreview[];
    };
    downloadNotice: string;
    downloadDismiss: string;
  };
  filesConductor: {
    sectionKicker: string;
    badge: string;
    name: string;
    tagline: string;
    description: string;
    features: { title: string; detail: string }[];
    ctaButton: string;
    previewLabel: string;
    previewRows: { name: string; meta: string; tag: string; locked?: boolean }[];
  };
  studio: {
    sectionTitle: string;
    storyLead: string;
    storyBody: string;
    foreverBadgeTitle: string;
    foreverBadgeText: string;
    socialsTitle: string;
    socialsSub: string;
    socials: {
      id: 'telegram' | 'github';
      name: string;
      handle: string;
      href: string;
      desc: string;
    }[];
  };
  changelog: {
    sectionTitle: string;
    sectionSub: string;
    filters: { id: ProductFilter; label: string }[];
    items: ChangelogItem[];
  };
  telegramModal: {
    title: string;
    subtitle: string;
    body: string;
    handle: string;
    primaryBtn: string;
    copyBtn: string;
    copiedBtn: string;
    closeLabel: string;
  };
  footer: {
    copyright: string;
    note: string;
    links: { label: string; href: string }[];
  };
}

export const SOCIAL_LINKS = {
  telegram: 'https://t.me/ziordr_studio',
  github: 'https://github.com/ZIORDR-hub',
} as const;

export const DOWNLOAD_LINKS = {
  ai: 'https://github.com/ZIORDR-hub/ORETM-AI/releases/download/v1.0/oretm-ai.apk',
  browser: 'https://github.com/ZIORDR-hub/ORETM-Browser-/releases/download/v1.0/oretm-browser.apk',
  files: 'https://github.com/ZIORDR-hub/ORETM-Files-/releases/download/v1.0/oretm-files.apk',
} as const;

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { id: 'ru', code: 'RU', flag: '🇷🇺', nativeName: 'Русский' },
  { id: 'de', code: 'DE', flag: '🇩🇪', nativeName: 'Deutsch' },
  { id: 'en', code: 'EN', flag: '🇬🇧', nativeName: 'English' },
  { id: 'zh', code: 'ZH', flag: '🇨🇳', nativeName: '中文' },
  { id: 'ms', code: 'MS', flag: '🇲🇾', nativeName: 'Bahasa Melayu' },
  { id: 'es', code: 'ES', flag: '🇪🇸', nativeName: 'Español' },
  { id: 'it', code: 'IT', flag: '🇮🇹', nativeName: 'Italiano' },
  { id: 'fr', code: 'FR', flag: '🇫🇷', nativeName: 'Français' },
  { id: 'pt', code: 'PT', flag: '🇵🇹', nativeName: 'Português' },
  { id: 'kk', code: 'KK', flag: '🇰🇿', nativeName: 'Қазақша' },
  { id: 'uk', code: 'UA', flag: '🇺🇦', nativeName: 'Українська' },
];

export const ICON_PACK_PRESETS: IconPackPreview[] = [
  {
    id: 'oneui8',
    name: 'One UI 8',
    styleTag: 'Squircle · Soft Depth',
    radius: 'rounded-[14px]',
    bgClass: 'bg-gradient-to-br from-sky-500 to-indigo-600',
    accentClass: 'bg-white/25',
    glyphColor: 'text-white',
  },
  {
    id: 'hyperos3',
    name: 'HyperOS 3',
    styleTag: 'Glass · High Contrast',
    radius: 'rounded-[12px]',
    bgClass: 'bg-gradient-to-br from-orange-400 to-rose-500',
    accentClass: 'bg-white/25',
    glyphColor: 'text-white',
  },
  {
    id: 'nothingos',
    name: 'Nothing OS',
    styleTag: 'Monochrome · Dot Matrix',
    radius: 'rounded-full',
    bgClass: 'bg-neutral-900 dark:bg-neutral-100',
    accentClass: 'bg-red-500',
    glyphColor: 'text-white dark:text-neutral-900',
  },
  {
    id: 'macos',
    name: 'macOS',
    styleTag: 'Specular · Layered',
    radius: 'rounded-[10px]',
    bgClass: 'bg-gradient-to-b from-slate-200 to-slate-400 dark:from-slate-600 dark:to-slate-900',
    accentClass: 'bg-sky-500/80',
    glyphColor: 'text-slate-900 dark:text-white',
  },
];
