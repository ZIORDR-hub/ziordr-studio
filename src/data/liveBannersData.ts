import type { Language } from './types';

export interface StorySlide {
  id: 'files' | 'ai' | 'browser' | 'roadmap' | 'telegram';
  badge: string;
  title: string;
  subtitle: string;
  cta: string;
  meta: string;
  accentFrom: string;
  accentTo: string;
  glowRgb: string;
}

export type LiveCategoryId = 'studio' | 'apps' | 'geo' | 'world' | 'humor';

export interface GeoCity {
  id: string;
  name: string;
  country: string;
  coords: string;
  lat: number;
  lon: number;
  fact: string;
}

export interface WorldBrief {
  id: string;
  region: string;
  tag: string;
  headline: string;
  summary: string;
  lat: number;
  lon: number;
}

export interface LiveBannersLocale {
  storiesHeader: string;
  storiesPause: string;
  storiesPlay: string;
  storiesPrev: string;
  storiesNext: string;
  slides: StorySlide[];
  securityBadge: string;
  sectionKicker: string;
  sectionTitle: string;
  sectionSub: string;
  tabs: Record<LiveCategoryId, string>;
  studioScene: {
    title: string;
    subtitle: string;
    stats: Array<{ value: string; label: string }>;
    roadmapLabel: string;
  };
  appsScene: {
    title: string;
    subtitle: string;
    jumpHint: string;
    items: Array<{
      id: string;
      name: string;
      tag: string;
      desc: string;
      target: string;
    }>;
  };
  geoScene: {
    title: string;
    subtitle: string;
    routeLabel: string;
    cities: GeoCity[];
  };
  worldScene: {
    title: string;
    subtitle: string;
    tickerLabel: string;
    briefs: WorldBrief[];
    ticker: string[];
  };
  humorScene: {
    title: string;
    subtitle: string;
    slogans: [string, string];
    nextJokeBtn: string;
    easterBtn: string;
    easterFoundTitle: string;
    easterFoundText: string;
    jokes: string[];
  };
  ideaRateLimitError: string;
  ideaCharCounter: string;
}

const RU_DATA: LiveBannersLocale = {
  storiesHeader: 'Рекомендации ZIORDR Studio',
  storiesPause: 'Пауза',
  storiesPlay: 'Пуск',
  storiesPrev: 'Предыдущий слайд',
  storiesNext: 'Следующий слайд',
  securityBadge: 'Verified & Protected by ZIORDR Security',
  slides: [
    {
      id: 'files',
      badge: 'НОВЫЙ РЕЛИЗ',
      title: 'ORETM Files Conductor v1.0 уже доступен!',
      subtitle: 'Реальный доступ ко всем файлам Android, архиватор .zip/.7z, глубокая очистка, Сейф с шифрованием, мультивыделение и 20+ инструментов разработчика.',
      cta: 'Скачать (.APK) · 34.4 МБ',
      meta: 'Android · v1.0 · 34.4 МБ · 26.12.2026',
      accentFrom: '#0284C7',
      accentTo: '#38BDF8',
      glowRgb: '56, 189, 248',
    },
    {
      id: 'ai',
      badge: 'ТОП-РЕЛИЗ',
      title: 'Топ-релиз: ORETM AI v3.4',
      subtitle: 'Умный помощник, Deep Research и встроенная 32-битная игра Freiberg Quest внутри одного быстрого APK.',
      cta: 'Скачать ORETM AI (.APK)',
      meta: 'Android · v3.4 · GitHub Releases',
      accentFrom: '#1D4ED8',
      accentTo: '#06B6D4',
      glowRgb: '56, 189, 248',
    },
    {
      id: 'browser',
      badge: 'КАСТОМИЗАЦИЯ',
      title: 'Браузер с 15+ темами',
      subtitle: 'ORETM Browser v4.2: десктопные вкладки и горячие клавиши, экранная лупа, контекстные меню, оффлайн-экран и цветные иконки.',
      cta: 'Скачать ORETM Browser (.APK)',
      meta: 'Android · v4.2 · 25.12.2026',
      accentFrom: '#0369A1',
      accentTo: '#2DD4BF',
      glowRgb: '45, 212, 191',
    },
    {
      id: 'roadmap',
      badge: 'АНОНС 2027',
      title: 'Анонс 2027: ORETM Learn Lang & Call',
      subtitle: 'Интерактивное изучение языков с AI-диалогами и умная защищённая звонилка в единой экосистеме ORETM.',
      cta: 'Открыть дорожную карту',
      meta: 'Roadmap 2026 → 2027',
      accentFrom: '#047857',
      accentTo: '#3B82F6',
      glowRgb: '52, 211, 153',
    },
    {
      id: 'telegram',
      badge: 'ПРЯМОЙ ЭФИР',
      title: 'Прямой эфир в @ziordr_studio',
      subtitle: 'Ранние сборки, закулисье разработки, опросы о новых функциях и прямая связь с командой студии.',
      cta: 'Открыть @ziordr_studio',
      meta: 'Telegram · Сообщество',
      accentFrom: '#0284C7',
      accentTo: '#6366F1',
      glowRgb: '99, 102, 241',
    },
  ],
  sectionKicker: 'Live Motion Banners · 60 FPS',
  sectionTitle: 'Интерактивная витрина ZIORDR Studio',
  sectionSub: 'Лёгкие живые <canvas>-сцены без тяжёлых видеофайлов: переключайтесь между категориями и исследуйте детали.',
  tabs: {
    studio: '🏛️ О студии',
    apps: '📱 Приложения ORETM',
    geo: '🌍 География',
    world: '🧭 Политика и мир',
    humor: '😄 Шутки и пасхалки',
  },
  studioScene: {
    title: 'ZIORDR Studio · Орбита экосистемы',
    subtitle: 'Независимая студия разработки из Германии: создаём лёгкие, быстрые и запоминающиеся приложения для Android с характером.',
    stats: [
      { value: '5', label: 'приложений в плане' },
      { value: '11', label: 'языков интерфейса' },
      { value: '2026–2027', label: 'активный цикл релизов' },
    ],
    roadmapLabel: 'Синхронизация ядра: AI ↔ Browser ↔ Files ↔ Learn ↔ Call',
  },
  appsScene: {
    title: 'Живая сцена экосистемы ORETM',
    subtitle: 'Нажмите на любой экран, чтобы мгновенно перейти к карточке приложения.',
    jumpHint: 'Перейти',
    items: [
      { id: 'ai', name: 'ORETM AI', tag: 'v3.4 · Live', desc: 'Deep Research и Freiberg Quest', target: 'card-ai' },
      { id: 'browser', name: 'ORETM Browser', tag: 'v4.2 · Live', desc: 'Десктоп-вкладки, лупа и оффлайн-экран', target: 'card-browser' },
      { id: 'files', name: 'Files Conductor', tag: 'v1.0 · Live', desc: 'Сейф, .zip/.7z и 20+ dev-инструментов', target: 'files-conductor' },
      { id: 'learn', name: 'Learn Lang', tag: '2027', desc: 'Языки, стрики и AI-диалоги', target: 'card-learn' },
      { id: 'call', name: 'ORETM Call', tag: '2027', desc: 'Звонилка и антиспам-фильтр', target: 'card-call' },
    ],
  },
  geoScene: {
    title: 'От Фрайберга до Куала-Лумпура',
    subtitle: 'Вращающийся глобус маршрутов и культур, вдохновляющих дизайн-системы и темы ZIORDR Studio.',
    routeLabel: 'Активный маршрут: Freiberg (DE) ⇄ Kuala Lumpur (MY)',
    cities: [
      {
        id: 'freiberg',
        name: 'Фрайберг',
        country: 'Германия',
        coords: '50.91° N, 13.34° E',
        lat: 50.91,
        lon: 13.34,
        fact: 'Родной город студии и место действия секретной 32-битной игры Freiberg Quest внутри ORETM AI.',
      },
      {
        id: 'berlin',
        name: 'Берлин',
        country: 'Германия',
        coords: '52.52° N, 13.40° E',
        lat: 52.52,
        lon: 13.4,
        fact: 'Центр минималистичной типографики и европейской культуры открытого ПО.',
      },
      {
        id: 'astana',
        name: 'Астана',
        country: 'Казахстан',
        coords: '51.16° N, 71.47° E',
        lat: 51.16,
        lon: 71.47,
        fact: 'Мост между Европой и Азией — именно поэтому сайт полностью переведён на казахский язык (KK).',
      },
      {
        id: 'kl',
        name: 'Куала-Лумпур',
        country: 'Малайзия',
        coords: '3.14° N, 101.69° E',
        lat: 3.14,
        lon: 101.69,
        fact: 'Вдохновение для фирменной бирюзовой темы Petronas Malaysia Edition и поддержки Bahasa Melayu (MS).',
      },
      {
        id: 'tokyo',
        name: 'Токио',
        country: 'Япония',
        coords: '35.68° N, 139.65° E',
        lat: 35.68,
        lon: 139.65,
        fact: 'Ориентир по компактной плотности интерфейсов, микро-анимациям и чистому тактильному отклику.',
      },
    ],
  },
  worldScene: {
    title: 'Глобальные тренды и аналитика',
    subtitle: 'Нейтральный обзор мировых технологических и цифровых тенденций без шума и кликбейта.',
    tickerLabel: 'МИРОВАЯ СВОДКА',
    briefs: [
      {
        id: 'eu',
        region: 'Европа',
        tag: 'ПРИВАТНОСТЬ',
        headline: 'Укрепление стандартов локального хранения данных',
        summary: 'Пользователи всё чаще выбирают приложения с прозрачными разрешениями и локальным контролем файлов.',
        lat: 50.1,
        lon: 8.7,
      },
      {
        id: 'sea',
        region: 'Юго-Восточная Азия',
        tag: 'МОБИЛЬНАЯ ЭКОСИСТЕМА',
        headline: 'Рост спроса на лёгкие Android-приложения',
        summary: 'Оптимизация под батарею, трафик и плавность 60 FPS становятся главным критерием качества на смартфонах.',
        lat: 3.14,
        lon: 101.69,
      },
      {
        id: 'global',
        region: 'Глобально',
        tag: 'ОТКРЫТОЕ ПО',
        headline: 'Доверие к проверяемым релизам на GitHub',
        summary: 'Прямая публикация релизов с прозрачными хеш-контролями и строгими политиками безопасности CSP.',
        lat: 37.7,
        lon: -122.4,
      },
      {
        id: 'edu',
        region: 'Образование',
        tag: 'AI И ЯЗЫКИ',
        headline: 'Мультиязычные интерфейсы стирают барьеры',
        summary: 'Поддержка родных языков ускоряет обучение и делает цифровые инструменты доступнее для миллионов людей.',
        lat: 48.8,
        lon: 2.3,
      },
    ],
    ticker: [
      'Европа: приоритет приватности и локальной безопасности устройств',
      'Азия: высокий темп роста мобильных супер-лёгких приложений',
      'Мир: строгие веб-стандарты CSP и проверка целостности ссылок',
      'Экосистема ORETM: 11 языков и плавный цикл релизов 2026–2027',
    ],
  },
  humorScene: {
    title: 'Лаборатория шуток и пасхалок',
    subtitle: 'Немного фирменного юмора студии — нажимайте кнопки и ищите скрытый сюрприз!',
    slogans: ['«Ловит даже на парковке»', '«Без инета мы работать не будем»'],
    nextJokeBtn: 'Ещё шутка',
    easterBtn: 'Нажать подозрительную кнопку',
    easterFoundTitle: 'Пасхалка найдена! 🎉',
    easterFoundText: 'Секрет для внимательных: в игре Freiberg Quest внутри ORETM AI попробуй заглянуть за старую ратушу — там прячется особый диалог.',
    jokes: [
      'ORETM Browser открывает вкладки быстрее, чем ты вспоминаешь, зачем их открывал.',
      'Когда разработчик говорит «там правка на 5 минут», в этот момент включается режим 2027 года.',
      'Ловит даже на парковке — особенно когда ты туда просто зашёл проверить погоду.',
      'Без инета мы работать не будем, зато снег в приложении всё равно идёт с душой.',
      'Самая страшная фраза для Android: «Я только чуть-чуть улучшу анимацию теней».',
      'Настоящий 60 FPS — это когда телефон не греется, как батарея зимой во Фрайберге.',
    ],
  },
  ideaRateLimitError: 'Слишком часто! Подождите {sec} сек. перед следующей отправкой.',
  ideaCharCounter: '{count} / 400',
};

const EN_DATA: LiveBannersLocale = {
  storiesHeader: 'ZIORDR Studio Picks',
  storiesPause: 'Pause',
  storiesPlay: 'Play',
  storiesPrev: 'Previous slide',
  storiesNext: 'Next slide',
  securityBadge: 'Verified & Protected by ZIORDR Security',
  slides: [
    {
      id: 'files',
      badge: 'NEW RELEASE',
      title: 'ORETM Files Conductor v1.0 is live!',
      subtitle: 'Full Android file access, built-in .zip/.7z archiver, deep cleaner, encrypted Vault, multi-select, and 20+ dev tools.',
      cta: 'Download (.APK) · 34.4 MB',
      meta: 'Android · v1.0 · 34.4 MB · 26.12.2026',
      accentFrom: '#0284C7',
      accentTo: '#38BDF8',
      glowRgb: '56, 189, 248',
    },
    {
      id: 'ai',
      badge: 'TOP RELEASE',
      title: 'Top release: ORETM AI v3.4',
      subtitle: 'Smart assistant, Deep Research, and the built-in 32-bit Freiberg Quest game inside one fast APK.',
      cta: 'Download ORETM AI (.APK)',
      meta: 'Android · v3.4 · GitHub Releases',
      accentFrom: '#1D4ED8',
      accentTo: '#06B6D4',
      glowRgb: '56, 189, 248',
    },
    {
      id: 'browser',
      badge: 'CUSTOMIZATION',
      title: 'Browser with 15+ themes',
      subtitle: 'ORETM Browser v4.2: adaptive desktop tabs & hotkeys, screen magnifier, long-press menus, offline screen & colored icons.',
      cta: 'Download ORETM Browser (.APK)',
      meta: 'Android · v4.2 · 25.12.2026',
      accentFrom: '#0369A1',
      accentTo: '#2DD4BF',
      glowRgb: '45, 212, 191',
    },
    {
      id: 'roadmap',
      badge: '2027 ANNOUNCE',
      title: '2027 Preview: ORETM Learn Lang & Call',
      subtitle: 'Interactive language learning with AI dialogues and a clean spam-shielded dialer in one ecosystem.',
      cta: 'View Roadmap',
      meta: 'Roadmap 2026 → 2027',
      accentFrom: '#047857',
      accentTo: '#3B82F6',
      glowRgb: '52, 211, 153',
    },
    {
      id: 'telegram',
      badge: 'LIVE CHANNEL',
      title: 'Live updates in @ziordr_studio',
      subtitle: 'Early builds, behind-the-scenes progress, feature polls, and direct contact with the studio.',
      cta: 'Open @ziordr_studio',
      meta: 'Telegram · Community',
      accentFrom: '#0284C7',
      accentTo: '#6366F1',
      glowRgb: '99, 102, 241',
    },
  ],
  sectionKicker: 'Live Motion Banners · 60 FPS',
  sectionTitle: 'Interactive ZIORDR Showcase',
  sectionSub: 'Lightweight <canvas> motion scenes with zero heavy video files: switch categories and explore live details.',
  tabs: {
    studio: '🏛️ Studio',
    apps: '📱 ORETM Apps',
    geo: '🌍 Geography',
    world: '🧭 World & Policy',
    humor: '😄 Jokes & Eggs',
  },
  studioScene: {
    title: 'ZIORDR Studio · Ecosystem Orbit',
    subtitle: 'Independent dev studio in Germany crafting fast, expressive, battery-friendly Android apps.',
    stats: [
      { value: '5', label: 'ecosystem apps' },
      { value: '11', label: 'UI languages' },
      { value: '2026–2027', label: 'release cycle' },
    ],
    roadmapLabel: 'Core sync: AI ↔ Browser ↔ Files ↔ Learn ↔ Call',
  },
  appsScene: {
    title: 'Live ORETM Ecosystem Stage',
    subtitle: 'Tap any screen preview to jump straight to that app card.',
    jumpHint: 'Jump',
    items: [
      { id: 'ai', name: 'ORETM AI', tag: 'v3.4 · Live', desc: 'Deep Research & Freiberg Quest', target: 'card-ai' },
      { id: 'browser', name: 'ORETM Browser', tag: 'v4.2 · Live', desc: 'Desktop tabs, magnifier & offline UI', target: 'card-browser' },
      { id: 'files', name: 'Files Conductor', tag: 'v1.0 · Live', desc: 'Vault, .zip/.7z & 20+ dev tools', target: 'files-conductor' },
      { id: 'learn', name: 'Learn Lang', tag: '2027', desc: 'Languages, streaks & AI chat', target: 'card-learn' },
      { id: 'call', name: 'ORETM Call', tag: '2027', desc: 'Clean dialer & spam shield', target: 'card-call' },
    ],
  },
  geoScene: {
    title: 'From Freiberg to Kuala Lumpur',
    subtitle: 'A rotating globe linking the cities and cultures inspiring ZIORDR Studio themes.',
    routeLabel: 'Active route: Freiberg (DE) ⇄ Kuala Lumpur (MY)',
    cities: [
      { id: 'freiberg', name: 'Freiberg', country: 'Germany', coords: '50.91° N, 13.34° E', lat: 50.91, lon: 13.34, fact: 'Home of the studio and the setting for Freiberg Quest inside ORETM AI.' },
      { id: 'berlin', name: 'Berlin', country: 'Germany', coords: '52.52° N, 13.40° E', lat: 52.52, lon: 13.4, fact: 'Minimalist typography hub and open-source engineering culture.' },
      { id: 'astana', name: 'Astana', country: 'Kazakhstan', coords: '51.16° N, 71.47° E', lat: 51.16, lon: 71.47, fact: 'Bridge between Europe and Asia — full Kazakh (KK) localization included.' },
      { id: 'kl', name: 'Kuala Lumpur', country: 'Malaysia', coords: '3.14° N, 101.69° E', lat: 3.14, lon: 101.69, fact: 'Inspiration behind Petronas Malaysia Edition and Bahasa Melayu (MS) support.' },
      { id: 'tokyo', name: 'Tokyo', country: 'Japan', coords: '35.68° N, 139.65° E', lat: 35.68, lon: 139.65, fact: 'Benchmark for compact density, micro-motion, and tactile polish.' },
    ],
  },
  worldScene: {
    title: 'Global Trends & Briefs',
    subtitle: 'Calm, neutral overview of international digital and mobile trends.',
    tickerLabel: 'WORLD WIRE',
    briefs: [
      { id: 'eu', region: 'Europe', tag: 'PRIVACY', headline: 'Stronger local-first data standards', summary: 'Users increasingly favor apps with transparent permissions and local file control.', lat: 50.1, lon: 8.7 },
      { id: 'sea', region: 'Southeast Asia', tag: 'MOBILE', headline: 'Rising demand for ultra-light Android apps', summary: 'Battery life, low data use, and steady 60 FPS define quality on everyday phones.', lat: 3.14, lon: 101.69 },
      { id: 'global', region: 'Global', tag: 'OPEN SOURCE', headline: 'Verifiable GitHub releases build trust', summary: 'Allowlisted APK downloads and strict CSP headers protect users from spoofing.', lat: 37.7, lon: -122.4 },
      { id: 'edu', region: 'Education', tag: 'LANGUAGE AI', headline: 'Multilingual UI lowers digital barriers', summary: 'Native-language tools accelerate learning across regions worldwide.', lat: 48.8, lon: 2.3 },
    ],
    ticker: [
      'Europe: focus on local-first privacy and transparent permissions',
      'Southeast Asia: rapid adoption of lightweight mobile tools',
      'Global: strict CSP headers and verified release downloads',
      'ORETM ecosystem: 11 languages on track for 2026–2027',
    ],
  },
  humorScene: {
    title: 'Jokes & Easter Egg Lab',
    subtitle: 'Signature studio humor — tap to cycle IT jokes or trigger a hidden surprise!',
    slogans: ['“Gets signal even in a parking garage”', '“No internet? Then we are off duty”'],
    nextJokeBtn: 'Another joke',
    easterBtn: 'Press suspicious button',
    easterFoundTitle: 'Easter egg unlocked! 🎉',
    easterFoundText: 'Secret tip: in Freiberg Quest inside ORETM AI, look behind the old town hall for a hidden dialogue.',
    jokes: [
      'ORETM Browser opens tabs faster than you remember why you opened them.',
      'When a dev says “just a 5-minute tweak”, the calendar quietly jumps to 2027.',
      'Gets signal even in a parking garage — especially when you only checked the weather.',
      'Without internet we politely rest, yet the snowfall keeps drifting with style.',
      'Scariest sentence on Android: “Let me just polish this shadow animation.”',
      'Real 60 FPS means your phone stays cooler than Freiberg in December.',
    ],
  },
  ideaRateLimitError: 'Too fast! Please wait {sec}s before sending another idea.',
  ideaCharCounter: '{count} / 400',
};

const DE_DATA: LiveBannersLocale = {
  ...EN_DATA,
  storiesHeader: 'Empfehlungen von ZIORDR Studio',
  storiesPause: 'Pause',
  storiesPlay: 'Start',
  storiesPrev: 'Vorherige Folie',
  storiesNext: 'Nächste Folie',
  slides: [
    {
      id: 'files',
      badge: 'NEUES RELEASE',
      title: 'ORETM Files Conductor v1.0 ist da!',
      subtitle: 'Voller Android-Dateizugriff, .zip/.7z-Archiver, Tiefenreinigung, verschlüsselter Tresor, Mehrfachauswahl und 20+ Entwickler-Tools.',
      cta: 'Herunterladen (.APK) · 34.4 MB',
      meta: 'Android · v1.0 · 34.4 MB · 26.12.2026',
      accentFrom: '#0284C7',
      accentTo: '#38BDF8',
      glowRgb: '56, 189, 248',
    },
    { ...EN_DATA.slides[1], badge: 'TOP-RELEASE', title: 'Top-Release: ORETM AI v3.4', subtitle: 'Smarter Assistent, Deep Research und das 32-Bit-Spiel Freiberg Quest in einer schnellen APK.', cta: 'ORETM AI herunterladen (.APK)' },
    { ...EN_DATA.slides[2], badge: 'UPDATE v4.2', title: 'ORETM Browser v4.2', subtitle: 'Desktop-Tabs & Hotkeys, Bildschirmlupe, Kontextmenüs, Offline-Screen und neue farbige Icons.', cta: 'ORETM Browser herunterladen (.APK)' },
    { ...EN_DATA.slides[3], badge: 'VORSCHAU 2027', title: '2027: ORETM Learn Lang & Call', subtitle: 'Interaktives Sprachenlernen mit KI-Dialogen und ein sicherer Dialer im ORETM-Ökosystem.', cta: 'Roadmap öffnen' },
    { ...EN_DATA.slides[4], badge: 'LIVE', title: 'Live im Kanal @ziordr_studio', subtitle: 'Frühe Builds, Abstimmungen und direkte News aus dem Studio.', cta: '@ziordr_studio öffnen' },
  ],
  sectionTitle: 'Interaktive ZIORDR Live-Banner',
  sectionSub: 'Leichte <canvas>-Szenen ohne schwere Videodateien — direkt auf 60 FPS animiert.',
  tabs: {
    studio: '🏛️ Studio',
    apps: '📱 ORETM Apps',
    geo: '🌍 Geografie',
    world: '🧭 Politik & Welt',
    humor: '😄 Witze & Extras',
  },
  studioScene: {
    ...EN_DATA.studioScene,
    title: 'ZIORDR Studio · Ökosystem-Orbit',
    subtitle: 'Unabhängiges Entwicklungsstudio aus Deutschland: schnelle, stilvolle Android-Apps mit Charakter.',
  },
  geoScene: {
    ...EN_DATA.geoScene,
    title: 'Von Freiberg nach Kuala Lumpur',
    subtitle: 'Ein rotierender Globus zwischen den Städten, die unsere Themes inspirieren.',
  },
  humorScene: {
    ...EN_DATA.humorScene,
    title: 'Witze & Easter-Egg-Labor',
    nextJokeBtn: 'Noch ein Witz',
    easterBtn: 'Verdächtigen Knopf drücken',
  },
  ideaRateLimitError: 'Zu schnell! Bitte warte {sec} Sek. vor dem nächsten Vorschlag.',
};

export function getLiveBannersLocale(lang: Language): LiveBannersLocale {
  if (lang === 'ru' || lang === 'uk' || lang === 'kk') return RU_DATA;
  if (lang === 'de') return DE_DATA;
  return EN_DATA;
}
