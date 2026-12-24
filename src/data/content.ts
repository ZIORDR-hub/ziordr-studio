export type Language = 'ru' | 'de' | 'en';
export type ProductFilter = 'all' | 'ai' | 'browser' | 'files';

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
    themeLight: string;
    themeDark: string;
    openMenu: string;
    closeMenu: string;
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
      id: 'tiktok' | 'telegram' | 'github';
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
  tiktok: 'https://www.tiktok.com/@ziordr',
  telegram: 'https://t.me/ziordr',
  github: 'https://github.com/ziordr',
} as const;

export const DOWNLOAD_LINKS = {
  ai: 'https://github.com/ZIORDR-hub/ORETM-AI/releases/download/v1.0/oretm-ai.apk',
  browser: 'https://github.com/ZIORDR-hub/ORETM-Browser-/releases/download/v1.0/oretm-browser.apk',
} as const;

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

export const CONTENT: Record<Language, TranslationContent> = {
  ru: {
    meta: {
      title: 'ZIORDR Studio — ORETM AI, ORETM Browser & Files Conductor',
      description:
        'Официальный сайт инди-студии ZIORDR Studio. Скачайте ORETM AI (.APK) с игрой Freiberg Quest и быстрый браузер ORETM (.APK) для Android.',
    },
    nav: {
      apps: 'Приложения',
      updates: 'Обновления',
      about: 'О студии',
      download: 'Скачать',
      themeLight: 'Светлая тема',
      themeDark: 'Тёмная тема',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      studioLine: 'Независимая студия из Германии · Android-экосистема',
      headline: 'Быстрый софт с характером для каждого смартфона.',
      subheadline:
        'ORETM AI с режимом Deep Research и встроенной 32-битной игрой Freiberg Quest. Браузер ORETM с защитой, радио, ТВ и 15+ наборами иконок.',
      bannerSlogan: '📡 СКАЧАЙ ORETM AI И БРАУЗЕР — ЛОВИТ ДАЖЕ НА ПАРКОВКЕ!',
      bannerSub: 'Оптимизировано для слабого сигнала и старых Android-смартфонов',
      bannerSignalLabel: 'Стабильный приём',
      ctaAi: 'Скачать ORETM AI (.APK)',
      ctaBrowser: 'Скачать ORETM Browser (.APK)',
      ctaHint: 'Прямое скачивание без магазинов и лишней рекламы',
      jumpPreview: 'К флагманам',
    },
    products: {
      sectionTitle: 'Два флагмана ZIORDR Studio',
      sectionSub: 'Полноценные Android-приложения с прямой загрузкой APK и постоянными обновлениями.',
      apkLabel: 'Прямой APK',
      androidReq: 'Android 9.0+',
      ai: {
        name: 'ORETM AI',
        subtitle: 'ИИ-ассистент + 32-битная игра «Freiberg Quest»',
        version: 'v3.4',
        fileSize: '42 MB',
        description:
          'Умный мобильный помощник с глубоким исследованием тем, интерактивными артефактами и собственной ретро-вселенной прямо внутри приложения.',
        featuresTitle: 'Ключевые возможности',
        features: [
          {
            title: 'Deep Research',
            detail: 'Многошаговый разбор сложных вопросов с выжимкой и структурированными выводами.',
          },
          {
            title: 'Живые Артефакты',
            detail: 'Интерактивные карточки, схемы и мини-приложения, которые можно менять на ходу.',
          },
          {
            title: '3D-кастомизация',
            detail: 'Гибкая настройка внешнего вида интерфейса, тем, анимаций и визуальных сцен.',
          },
          {
            title: 'Боевой Пропуск',
            detail: 'Сезонные задания, награды за активность, уникальные рамки и коллекции.',
          },
          {
            title: 'Секретная игра «ORETM: Freiberg Quest»',
            detail: '32-битное приключение со скрытыми уровнями, отсылками и пасхалками для внимательных.',
          },
        ],
        downloadBtn: 'Скачать ORETM AI .APK',
        href: DOWNLOAD_LINKS.ai,
        gameTitle: 'ORETM: Freiberg Quest',
        gameDesc: '32-битный ретро-квест · Секретные комнаты · Пасхалки студии',
        gameBadge: 'Спрятано внутри',
        installToggle: 'Инструкция по установке .APK (3 шага)',
        installHeading: 'Как установить ORETM AI на Android',
        installSteps: [
          {
            number: '01',
            title: 'Скачайте файл oretm-ai.apk',
            description: 'Нажмите кнопку загрузки выше. Браузер сохранит APK в папку «Загрузки».',
          },
          {
            number: '02',
            title: 'Разрешите установку из браузера',
            description: 'Откройте файл. Если Android спросит разрешение, включите переключатель «Неизвестные источники» для вашего браузера.',
          },
          {
            number: '03',
            title: 'Подтвердите установку и запустите',
            description: 'Нажмите «Установить» и подождите пару секунд. После запуска ищите пасхалку к Freiberg Quest в меню тем.',
          },
        ],
        installDone: 'Отметить шаг как выполненный',
      },
      browser: {
        name: 'Браузер ORETM',
        subtitle: 'Быстрый браузер нового поколения',
        version: 'v4.1',
        fileSize: '36 MB',
        description:
          'Лёгкий и приватный комбайн для веба: защита от трекеров, родительский контроль, медиа-хаб с радио и ТВ, а также глубокая смена стиля.',
        featuresTitle: 'Ключевые возможности',
        features: [
          {
            title: 'ORETM Shield и Родительский контроль',
            detail: 'Блокировка лишних баннеров и трекеров плюс защита разделов PIN-кодом и отпечатком пальца.',
          },
          {
            title: '7 поисковиков + Голосовой поиск (70+ стран)',
            detail: 'Мгновенное переключение поисковых систем и распознавание речи с учётом региона.',
          },
          {
            title: 'ORETM Объектив',
            detail: 'Поиск по картинкам, быстрое распознавание текста и объектов прямо с камеры.',
          },
          {
            title: 'Радио ФМ и Всемирный ТВ',
            detail: 'Встроенный каталог онлайн-станций и открытых телеканалов со всего мира.',
          },
          {
            title: 'Встроенный Проводник',
            detail: 'Удобная работа со скачанными файлами, архивами и APK без сторонних программ.',
          },
          {
            title: '15+ наборов иконок и обои',
            detail: 'Стили One UI 8, HyperOS 3, Nothing OS, macOS и свежие обои в один тап.',
          },
        ],
        downloadBtn: 'Скачать ORETM Browser .APK',
        href: DOWNLOAD_LINKS.browser,
        iconPacksTitle: 'Предпросмотр наборов иконок',
        iconPacksSub: 'Нажмите на стиль, чтобы увидеть смену оформления ярлыков',
        iconPacks: ICON_PACK_PRESETS,
      },
      downloadNotice:
        'Загрузка .APK с GitHub Releases началась. Если файл не скачивается автоматически, откройте наш Telegram-канал @ziordr.',
      downloadDismiss: 'Закрыть',
    },
    filesConductor: {
      sectionKicker: 'Скоро от ZIORDR Studio',
      badge: '🚧 В РАЗРАБОТКЕ • СКОРО РЕЛИЗ',
      name: 'ORETM Files Conductor',
      tagline: 'Умный, сверхбыстрый файловый менеджер и проводник нового поколения для Android.',
      description:
        'Новый флагман экосистемы создаётся для мгновенного порядка в памяти смартфона. Без тормозов, лишней рекламы и запутанных меню — с полной связкой с ORETM AI и браузером ORETM.',
      features: [
        { title: 'Молниеносный поиск', detail: 'Мгновенная индексация по всем файлам, документам и APK.' },
        { title: 'Умная сортировка папок', detail: 'Автоматическое распределение загрузок, фото и проектов.' },
        { title: 'Встроенный архиватор', detail: 'Работа с ZIP, 7Z и RAR прямо внутри проводника.' },
        { title: 'Сейф под отпечатком пальца', detail: 'Зашифрованное хранилище для личных файлов и документов.' },
        { title: 'Очистка мусора', detail: 'Безопасное удаление кэша, пустых папок и дубликатов.' },
        { title: 'Глубокая кастомизация', detail: 'Фирменные темы, наборы иконок и гибкая сетка папок.' },
        { title: 'Единая связка экосистемы', detail: 'Прямой обмен с ORETM AI и ORETM Browser в одно касание.' },
      ],
      ctaButton: 'Узнать первым о выходе',
      previewLabel: 'Концепт интерфейса проводника',
      previewRows: [
        { name: 'ORETM-Builds', meta: '14 элементов · 184 MB', tag: 'APK' },
        { name: 'Freiberg_Saves_v3.zip', meta: 'Архив · 12.4 MB', tag: 'ZIP' },
        { name: 'Личный сейф', meta: 'Защищено отпечатком', tag: 'LOCK', locked: true },
        { name: 'Кэш и дубликаты', meta: 'Готово к очистке · 1.2 GB', tag: 'CLEAN' },
      ],
    },
    studio: {
      sectionTitle: 'О студии ZIORDR Studio',
      storyLead: 'Один разработчик из Германии. Целая экосистема для Android.',
      storyBody:
        'ZIORDR Studio — независимый проект 15-летнего инди-разработчика из Германии. Вместо громоздких корпоративных комбайнов здесь создаются живые, быстрые приложения с характером, аккуратной кастомизацией и настоящими секретами, которые интересно исследовать.',
      foreverBadgeTitle: '♾️ Вечная поддержка',
      foreverBadgeText:
        'ORETM AI и ORETM Browser будут обновляться всегда — новые функции, сезоны, темы и пасхалки выходят на постоянной основе!',
      socialsTitle: 'Сообщество и каналы',
      socialsSub: 'Свежие сборки, тизеры новых сезонов и обратная связь напрямую от автора.',
      socials: [
        {
          id: 'tiktok',
          name: 'TikTok',
          handle: '@ziordr',
          href: SOCIAL_LINKS.tiktok,
          desc: 'Короткие обзоры обновлений, пасхалки и закулисье разработки.',
        },
        {
          id: 'telegram',
          name: 'Telegram-канал',
          handle: '@ziordr',
          href: SOCIAL_LINKS.telegram,
          desc: 'Прямые релизы .APK, анонсы сезонов и ранний доступ к Files Conductor.',
        },
        {
          id: 'github',
          name: 'GitHub',
          handle: 'github.com/ziordr',
          href: SOCIAL_LINKS.github,
          desc: 'Публичные проекты, чейнджлоги и инструменты студии.',
        },
      ],
    },
    changelog: {
      sectionTitle: 'Лента обновлений',
      sectionSub: 'История последних релизов, улучшений и анонсов экосистемы ZIORDR Studio.',
      filters: [
        { id: 'all', label: 'Все' },
        { id: 'ai', label: 'ORETM AI' },
        { id: 'browser', label: 'ORETM Browser' },
        { id: 'files', label: 'Files Conductor' },
      ],
      items: [
        {
          id: 'ai-3-4',
          product: 'ai',
          productName: 'ORETM AI',
          version: 'v3.4',
          date: '18.12.2026',
          title: 'Deep Research, новый сезон и пасхалки Freiberg Quest',
          notes: [
            'Ускорен режим Deep Research при слабом мобильном интернете.',
            'Обновлены награды Боевого Пропуска и добавлены новые 3D-материалы оформления.',
            'В секретную игру «ORETM: Freiberg Quest» добавлена скрытая комната с отсылкой к студии.',
          ],
        },
        {
          id: 'browser-4-1',
          product: 'browser',
          productName: 'ORETM Browser',
          version: 'v4.1',
          date: '12.12.2026',
          title: '15+ наборов иконок, HyperOS 3 и усиленный ORETM Shield',
          notes: [
            'Добавлены свежие наборы иконок One UI 8, HyperOS 3, Nothing OS и macOS.',
            'Улучшена блокировка всплывающих окон и добавлен быстрый доступ к отпечатку пальца в родительском контроле.',
            'Расширен каталог станций в «Радио ФМ» и каналов во «Всемирном ТВ».',
          ],
        },
        {
          id: 'files-0-1',
          product: 'files',
          productName: 'ORETM Files Conductor',
          version: 'Превью',
          date: '05.12.2026',
          title: 'Публичный анонс нового проводника экосистемы',
          notes: [
            'Завершён дизайн ядра поиска по файлам и APK.',
            'В разработке сейф с биометрией и единый мост обмена с ORETM AI и браузером.',
          ],
        },
        {
          id: 'browser-3-9',
          product: 'browser',
          productName: 'ORETM Browser',
          version: 'v3.9',
          date: '21.11.2026',
          title: 'Голосовой поиск по 70+ странам и ORETM Объектив',
          notes: [
            'Добавлена поддержка региональных акцентов для 70+ стран.',
            'Улучшено распознавание текста на камере в ORETM Объективе.',
          ],
        },
      ],
    },
    telegramModal: {
      title: 'Узнать первым о выходе ORETM Files Conductor',
      subtitle: 'Telegram-канал ZIORDR Studio',
      body: 'Подпишитесь на официальный канал студии в Telegram — там первыми появляются бета-сборки, видео с демонстрацией и прямая ссылка на релиз .APK.',
      handle: 't.me/ziordr',
      primaryBtn: 'Перейти в Telegram',
      copyBtn: 'Скопировать ссылку',
      copiedBtn: 'Ссылка скопирована',
      closeLabel: 'Закрыть окно',
    },
    footer: {
      copyright: '© 2026 ZIORDR Studio',
      note: 'Инди-разработка из Германии · Прямые APK-релизы для Android',
      links: [
        { label: 'Приложения', href: '#apps' },
        { label: 'Files Conductor', href: '#files-conductor' },
        { label: 'Обновления', href: '#updates' },
        { label: 'О студии', href: '#about' },
      ],
    },
  },
  de: {
    meta: {
      title: 'ZIORDR Studio — ORETM AI, ORETM Browser & Files Conductor',
      description:
        'Offizielle Website des Indie-Studios ZIORDR Studio aus Deutschland. Lade ORETM AI (.APK) mit Freiberg Quest und ORETM Browser (.APK) für Android herunter.',
    },
    nav: {
      apps: 'Apps',
      updates: 'Updates',
      about: 'Studio',
      download: 'Download',
      themeLight: 'Helles Design',
      themeDark: 'Dunkles Design',
      openMenu: 'Menü öffnen',
      closeMenu: 'Menü schließen',
    },
    hero: {
      studioLine: 'Unabhängiges Studio aus Deutschland · Android-Ökosystem',
      headline: 'Schnelle Apps mit Charakter für jedes Smartphone.',
      subheadline:
        'ORETM AI mit Deep Research und dem 32-Bit-Spiel Freiberg Quest. ORETM Browser mit Schutzschild, Radio, TV und über 15 Icon-Packs.',
      bannerSlogan: '📡 ORETM AI & BROWSER LADEN — EMPFANG SOGAR IN DER TIEFGARAGE!',
      bannerSub: 'Optimiert für schwaches Netz und sparsame Android-Geräte',
      bannerSignalLabel: 'Stabiles Signal',
      ctaAi: 'ORETM AI herunterladen (.APK)',
      ctaBrowser: 'ORETM Browser laden (.APK)',
      ctaHint: 'Direkter APK-Download ohne Stores oder überladene Werbung',
      jumpPreview: 'Zu den Flaggschiffen',
    },
    products: {
      sectionTitle: 'Zwei Flaggschiffe von ZIORDR Studio',
      sectionSub: 'Echte Android-Apps mit direktem APK-Download und fortlaufenden Updates.',
      apkLabel: 'Direkte APK',
      androidReq: 'Android 9.0+',
      ai: {
        name: 'ORETM AI',
        subtitle: 'KI-Assistent + 32-Bit-Spiel „Freiberg Quest“',
        version: 'v3.4',
        fileSize: '42 MB',
        description:
          'Ein smarter mobiler Assistent mit tiefgehender Recherche, interaktiven Artefakten und einer eigenen Retro-Spielwelt direkt in der App.',
        featuresTitle: 'Wichtige Funktionen',
        features: [
          {
            title: 'Deep Research',
            detail: 'Mehrstufige Analyse komplexer Themen mit klaren, strukturierten Ergebnissen.',
          },
          {
            title: 'Lebende Artefakte',
            detail: 'Interaktive Karten, Übersichten und Mini-Tools, die sich live anpassen lassen.',
          },
          {
            title: '3D-Anpassung',
            detail: 'Flexible Gestaltung von Oberfläche, Themes, Animationen und 3D-Elementen.',
          },
          {
            title: 'Battle Pass',
            detail: 'Saisonale Aufgaben, Belohnungen, besondere Rahmen und Sammlungen.',
          },
          {
            title: 'Geheimspiel „ORETM: Freiberg Quest“',
            detail: 'Ein 32-Bit-Abenteuer mit versteckten Räumen, Anspielungen und Easter Eggs.',
          },
        ],
        downloadBtn: 'ORETM AI .APK herunterladen',
        href: DOWNLOAD_LINKS.ai,
        gameTitle: 'ORETM: Freiberg Quest',
        gameDesc: '32-Bit-Retro-Quest · Geheime Räume · Studio-Easter-Eggs',
        gameBadge: 'Im Inneren versteckt',
        installToggle: 'Installationsanleitung für .APK (3 Schritte)',
        installHeading: 'So installierst du ORETM AI auf Android',
        installSteps: [
          {
            number: '01',
            title: 'Datei oretm-ai.apk laden',
            description: 'Klicke oben auf Download. Dein Browser speichert die APK im Downloads-Ordner.',
          },
          {
            number: '02',
            title: 'Installation aus Browser erlauben',
            description: 'Öffne die Datei und aktiviere bei Nachfrage „Aus dieser Quelle zulassen“ in den Android-Einstellungen.',
          },
          {
            number: '03',
            title: 'Installieren und starten',
            description: 'Tippe auf „Installieren“. Das Easter Egg zu Freiberg Quest findest du im Theme-Menü.',
          },
        ],
        installDone: 'Schritt als erledigt markieren',
      },
      browser: {
        name: 'ORETM Browser',
        subtitle: 'Schneller Browser der nächsten Generation',
        version: 'v4.1',
        fileSize: '36 MB',
        description:
          'Leichtgewichtiger Browser mit Privatsphäre-Schutz, Kindersicherung, Radio- & TV-Hub sowie tiefgehender Optik-Anpassung.',
        featuresTitle: 'Wichtige Funktionen',
        features: [
          {
            title: 'ORETM Shield & Kindersicherung',
            detail: 'Schutz vor Trackern plus Sperre mit PIN-Code und Fingerabdruck.',
          },
          {
            title: '7 Suchmaschinen + Sprachsuche (70+ Länder)',
            detail: 'Schneller Wechsel zwischen Suchanbietern und regionale Spracherkennung.',
          },
          {
            title: 'ORETM Lens',
            detail: 'Bildersuche sowie schnelle Text- und Objekterkennung direkt über die Kamera.',
          },
          {
            title: 'FM-Radio & Welt-TV',
            detail: 'Integriertes Verzeichnis für Online-Radiosender und offene TV-Streams.',
          },
          {
            title: 'Integrierter Explorer',
            detail: 'Verwalte Downloads, Archive und APK-Dateien direkt ohne Zusatz-App.',
          },
          {
            title: '15+ Icon-Packs & Wallpaper',
            detail: 'Stile wie One UI 8, HyperOS 3, Nothing OS, macOS und frische Hintergrundbilder.',
          },
        ],
        downloadBtn: 'ORETM Browser .APK herunterladen',
        href: DOWNLOAD_LINKS.browser,
        iconPacksTitle: 'Vorschau der Icon-Packs',
        iconPacksSub: 'Tippe auf einen Stil, um den Look der App-Symbole zu testen',
        iconPacks: ICON_PACK_PRESETS,
      },
      downloadNotice:
        'Der .APK-Download von GitHub Releases wurde gestartet. Bei Problemen findest du aktuelle Builds im Telegram-Kanal @ziordr.',
      downloadDismiss: 'Schließen',
    },
    filesConductor: {
      sectionKicker: 'Bald von ZIORDR Studio',
      badge: '🚧 IN ENTWICKLUNG • BALD VERFÜGBAR',
      name: 'ORETM Files Conductor',
      tagline: 'Ein smarter, ultraschneller Dateimanager und Explorer der nächsten Generation für Android.',
      description:
        'Das nächste Produkt im Ökosystem bringt sofortige Ordnung in deinen Speicher — ohne Ballast, direkt verbunden mit ORETM AI und dem ORETM Browser.',
      features: [
        { title: 'Blitzschnelle Suche', detail: 'Sofortige Ergebnisse über alle Dateien, Ordner und APKs.' },
        { title: 'Smarte Ordnersortierung', detail: 'Automatische Struktur für Downloads, Medien und Projekte.' },
        { title: 'Integrierter Archiver', detail: 'Öffne und packe ZIP, 7Z und RAR direkt in der App.' },
        { title: 'Fingerabdruck-Tresor', detail: 'Geschützter Bereich für vertrauliche Dateien und Dokumente.' },
        { title: 'Speicherbereinigung', detail: 'Entferne Cache, leere Ordner und Duplikate sicher.' },
        { title: 'Tiefe Anpassung', detail: 'Eigene Themes, Icon-Packs und flexible Rasteransichten.' },
        { title: 'Nahtlose Verbindung', detail: 'Direkter Austausch mit ORETM AI und ORETM Browser.' },
      ],
      ctaButton: 'Als Erster erfahren',
      previewLabel: 'Vorschau des Explorer-Konzepts',
      previewRows: [
        { name: 'ORETM-Builds', meta: '14 Elemente · 184 MB', tag: 'APK' },
        { name: 'Freiberg_Saves_v3.zip', meta: 'Archiv · 12.4 MB', tag: 'ZIP' },
        { name: 'Privater Tresor', meta: 'Mit Fingerabdruck gesperrt', tag: 'LOCK', locked: true },
        { name: 'Cache & Duplikate', meta: 'Bereit zur Reinigung · 1.2 GB', tag: 'CLEAN' },
      ],
    },
    studio: {
      sectionTitle: 'Über ZIORDR Studio',
      storyLead: 'Ein 15-jähriger Indie-Entwickler aus Deutschland. Ein ganzes Ökosystem.',
      storyBody:
        'ZIORDR Studio ist das unabhängige Projekt eines 15-jährigen Entwicklers aus Deutschland. Statt träger Großkonzern-Software entstehen hier schnelle, liebevoll gestaltete Android-Apps mit Anpassbarkeit und echten Geheimnissen.',
      foreverBadgeTitle: '♾️ Ewiger Support',
      foreverBadgeText:
        'ORETM AI und ORETM Browser werden dauerhaft weiterentwickelt — neue Funktionen, Saisons, Themes und Easter Eggs erscheinen fortlaufend!',
      socialsTitle: 'Community & Kanäle',
      socialsSub: 'Frische Builds, Teaser für neue Saisons und direktes Feedback vom Entwickler.',
      socials: [
        {
          id: 'tiktok',
          name: 'TikTok',
          handle: '@ziordr',
          href: SOCIAL_LINKS.tiktok,
          desc: 'Kurze Clips zu Updates, Easter Eggs und Einblicke in die Entwicklung.',
        },
        {
          id: 'telegram',
          name: 'Telegram-Kanal',
          handle: '@ziordr',
          href: SOCIAL_LINKS.telegram,
          desc: 'Direkte .APK-Releases, Saison-News und früher Zugang zu Files Conductor.',
        },
        {
          id: 'github',
          name: 'GitHub',
          handle: 'github.com/ziordr',
          href: SOCIAL_LINKS.github,
          desc: 'Öffentliche Projekte, Changelogs und Studio-Werkzeuge.',
        },
      ],
    },
    changelog: {
      sectionTitle: 'Changelog',
      sectionSub: 'Aktuelle Versionen, Verbesserungen und Ankündigungen aus dem ZIORDR Studio Ökosystem.',
      filters: [
        { id: 'all', label: 'Alle' },
        { id: 'ai', label: 'ORETM AI' },
        { id: 'browser', label: 'ORETM Browser' },
        { id: 'files', label: 'Files Conductor' },
      ],
      items: [
        {
          id: 'ai-3-4',
          product: 'ai',
          productName: 'ORETM AI',
          version: 'v3.4',
          date: '18.12.2026',
          title: 'Deep Research, neue Saison & Freiberg Quest Easter Eggs',
          notes: [
            'Deep Research reagiert jetzt deutlich schneller bei schwacher Mobilverbindung.',
            'Neue Battle-Pass-Belohnungen und zusätzliche 3D-Oberflächen hinzugefügt.',
            'Versteckter Raum mit Studio-Anspielung in „ORETM: Freiberg Quest“.',
          ],
        },
        {
          id: 'browser-4-1',
          product: 'browser',
          productName: 'ORETM Browser',
          version: 'v4.1',
          date: '12.12.2026',
          title: '15+ Icon-Packs, HyperOS 3 & stärkeres ORETM Shield',
          notes: [
            'Neue Icon-Packs für One UI 8, HyperOS 3, Nothing OS und macOS.',
            'Verbesserter Popup-Blocker und Fingerabdruck-Schnellsperre für die Kindersicherung.',
            'Erweiterte Senderliste für FM-Radio und Welt-TV.',
          ],
        },
        {
          id: 'files-0-1',
          product: 'files',
          productName: 'ORETM Files Conductor',
          version: 'Preview',
          date: '05.12.2026',
          title: 'Ankündigung des neuen Datei-Explorers',
          notes: [
            'Architektur für die schnelle Datei- und APK-Suche abgeschlossen.',
            'Tresor-Funktion und Brücke zu ORETM AI & Browser befinden sich in aktiver Arbeit.',
          ],
        },
        {
          id: 'browser-3-9',
          product: 'browser',
          productName: 'ORETM Browser',
          version: 'v3.9',
          date: '21.11.2026',
          title: 'Sprachsuche für 70+ Länder & ORETM Lens',
          notes: [
            'Unterstützung für regionale Aussprachen in über 70 Ländern.',
            'Präzisere Texterkennung direkt über die Kamera in ORETM Lens.',
          ],
        },
      ],
    },
    telegramModal: {
      title: 'Als Erster vom Release von ORETM Files Conductor erfahren',
      subtitle: 'ZIORDR Studio Telegram-Kanal',
      body: 'Abonniere den offiziellen Telegram-Kanal — dort landen Beta-Builds, Vorschauvideos und der direkte .APK-Link zuerst.',
      handle: 't.me/ziordr',
      primaryBtn: 'Zu Telegram wechseln',
      copyBtn: 'Link kopieren',
      copiedBtn: 'Link kopiert',
      closeLabel: 'Fenster schließen',
    },
    footer: {
      copyright: '© 2026 ZIORDR Studio',
      note: 'Indie-Entwicklung aus Deutschland · Direkte APK-Releases für Android',
      links: [
        { label: 'Apps', href: '#apps' },
        { label: 'Files Conductor', href: '#files-conductor' },
        { label: 'Updates', href: '#updates' },
        { label: 'Studio', href: '#about' },
      ],
    },
  },
  en: {
    meta: {
      title: 'ZIORDR Studio — ORETM AI, ORETM Browser & Files Conductor',
      description:
        'Official website of indie studio ZIORDR Studio from Germany. Download ORETM AI (.APK) with Freiberg Quest and ORETM Browser (.APK) for Android.',
    },
    nav: {
      apps: 'Apps',
      updates: 'Updates',
      about: 'About',
      download: 'Download',
      themeLight: 'Light mode',
      themeDark: 'Dark mode',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      studioLine: 'Independent studio from Germany · Android ecosystem',
      headline: 'Fast software with real character for every phone.',
      subheadline:
        'ORETM AI featuring Deep Research and the 32-bit game Freiberg Quest. ORETM Browser with privacy shield, FM radio, TV, and 15+ icon packs.',
      bannerSlogan: '📡 GET ORETM AI & BROWSER — SIGNAL EVEN IN THE PARKING GARAGE!',
      bannerSub: 'Engineered for weak connections and everyday Android devices',
      bannerSignalLabel: 'Steady signal',
      ctaAi: 'Download ORETM AI (.APK)',
      ctaBrowser: 'Download ORETM Browser (.APK)',
      ctaHint: 'Direct APK downloads with no bloated app stores',
      jumpPreview: 'Explore apps',
    },
    products: {
      sectionTitle: 'Two flagship releases',
      sectionSub: 'Full Android apps with direct APK downloads and continuous updates.',
      apkLabel: 'Direct APK',
      androidReq: 'Android 9.0+',
      ai: {
        name: 'ORETM AI',
        subtitle: 'AI assistant + 32-bit game “Freiberg Quest”',
        version: 'v3.4',
        fileSize: '42 MB',
        description:
          'A sharp mobile AI assistant with deep topic research, interactive live artifacts, and a hidden retro game world built right inside.',
        featuresTitle: 'Key features',
        features: [
          {
            title: 'Deep Research',
            detail: 'Multi-step breakdown of tough topics with clear, structured takeaways.',
          },
          {
            title: 'Live Artifacts',
            detail: 'Interactive cards, diagrams, and mini-tools you can reshape on the fly.',
          },
          {
            title: '3D Customization',
            detail: 'Tune the interface with custom themes, smooth motion, and 3D scenes.',
          },
          {
            title: 'Battle Pass',
            detail: 'Seasonal challenges, unlockable rewards, frames, and collectible perks.',
          },
          {
            title: 'Secret game “ORETM: Freiberg Quest”',
            detail: 'A 32-bit adventure packed with hidden rooms, nods, and studio Easter eggs.',
          },
        ],
        downloadBtn: 'Download ORETM AI .APK',
        href: DOWNLOAD_LINKS.ai,
        gameTitle: 'ORETM: Freiberg Quest',
        gameDesc: '32-bit retro quest · Secret rooms · Studio Easter eggs',
        gameBadge: 'Hidden inside',
        installToggle: '3-step Android .APK install guide',
        installHeading: 'How to install ORETM AI on Android',
        installSteps: [
          {
            number: '01',
            title: 'Download oretm-ai.apk',
            description: 'Tap the download button above. Your browser will save the APK into your Downloads folder.',
          },
          {
            number: '02',
            title: 'Allow browser installs',
            description: 'Open the file and enable “Install unknown apps” for your browser when Android prompts you.',
          },
          {
            number: '03',
            title: 'Confirm install & launch',
            description: 'Tap Install and wait a moment. Look inside the theme menu to unlock Freiberg Quest.',
          },
        ],
        installDone: 'Mark step complete',
      },
      browser: {
        name: 'ORETM Browser',
        subtitle: 'Next-generation fast browser',
        version: 'v4.1',
        fileSize: '36 MB',
        description:
          'A lean, private mobile browser with built-in shield protection, parental lock, FM radio, world TV, explorer, and deep visual packs.',
        featuresTitle: 'Key features',
        features: [
          {
            title: 'ORETM Shield & Parental Control',
            detail: 'Blocks intrusive trackers and banners with PIN code and fingerprint lock.',
          },
          {
            title: '7 Search Engines + Voice Search (70+ countries)',
            detail: 'Instant engine switching with region-aware voice recognition.',
          },
          {
            title: 'ORETM Lens',
            detail: 'Visual search, quick text capture, and object lookup via your camera.',
          },
          {
            title: 'FM Radio & World TV',
            detail: 'Curated online radio stations and open TV streams inside the browser.',
          },
          {
            title: 'Built-in File Explorer',
            detail: 'Manage downloads, archives, and APKs without installing extra tools.',
          },
          {
            title: '15+ Icon Packs & Wallpapers',
            detail: 'One UI 8, HyperOS 3, Nothing OS, macOS icon styles and fresh wallpapers.',
          },
        ],
        downloadBtn: 'Download ORETM Browser .APK',
        href: DOWNLOAD_LINKS.browser,
        iconPacksTitle: 'Icon pack preview',
        iconPacksSub: 'Pick a style to preview how your browser shortcuts transform',
        iconPacks: ICON_PACK_PRESETS,
      },
      downloadNotice:
        'Your .APK download from GitHub Releases has started. If anything gets interrupted, check our Telegram channel @ziordr.',
      downloadDismiss: 'Dismiss',
    },
    filesConductor: {
      sectionKicker: 'Coming soon from ZIORDR Studio',
      badge: '🚧 IN DEVELOPMENT • COMING SOON',
      name: 'ORETM Files Conductor',
      tagline: 'A smart, ultra-fast next-generation file manager and explorer for Android.',
      description:
        'Built to keep your device storage effortless and clean — no bloat, no sluggish menus, and seamlessly linked with ORETM AI and ORETM Browser.',
      features: [
        { title: 'Instant search', detail: 'Find any file, document, or APK across storage in milliseconds.' },
        { title: 'Smart folder sorting', detail: 'Automatic grouping for downloads, media, and projects.' },
        { title: 'Built-in archiver', detail: 'Extract and create ZIP, 7Z, and RAR archives natively.' },
        { title: 'Fingerprint vault', detail: 'Encrypted private space locked behind your biometrics.' },
        { title: 'Junk cleanup', detail: 'Safely clear cache, empty folders, and duplicate files.' },
        { title: 'Deep customization', detail: 'Custom themes, icon packs, and tailored grid layouts.' },
        { title: 'Unified ecosystem link', detail: 'One-tap handoff with ORETM AI and ORETM Browser.' },
      ],
      ctaButton: 'Notify me at launch',
      previewLabel: 'Explorer concept preview',
      previewRows: [
        { name: 'ORETM-Builds', meta: '14 items · 184 MB', tag: 'APK' },
        { name: 'Freiberg_Saves_v3.zip', meta: 'Archive · 12.4 MB', tag: 'ZIP' },
        { name: 'Private Vault', meta: 'Locked with fingerprint', tag: 'LOCK', locked: true },
        { name: 'Cache & duplicates', meta: 'Ready to clean · 1.2 GB', tag: 'CLEAN' },
      ],
    },
    studio: {
      sectionTitle: 'About ZIORDR Studio',
      storyLead: 'One 15-year-old indie developer in Germany. An entire Android ecosystem.',
      storyBody:
        'ZIORDR Studio is an independent project by a 15-year-old developer from Germany. Rather than bloated corporate software, the studio ships fast, expressive Android apps with thoughtful customization and hidden secrets worth discovering.',
      foreverBadgeTitle: '♾️ Forever Support',
      foreverBadgeText:
        'ORETM AI and ORETM Browser will always be updated — new features, seasons, themes, and Easter eggs are shipped continuously!',
      socialsTitle: 'Community & Channels',
      socialsSub: 'Fresh builds, season teasers, and direct feedback from the creator.',
      socials: [
        {
          id: 'tiktok',
          name: 'TikTok',
          handle: '@ziordr',
          href: SOCIAL_LINKS.tiktok,
          desc: 'Short update previews, Easter eggs, and behind-the-scenes clips.',
        },
        {
          id: 'telegram',
          name: 'Telegram Channel',
          handle: '@ziordr',
          href: SOCIAL_LINKS.telegram,
          desc: 'Direct .APK drops, season news, and early access to Files Conductor.',
        },
        {
          id: 'github',
          name: 'GitHub',
          handle: 'github.com/ziordr',
          href: SOCIAL_LINKS.github,
          desc: 'Public repositories, changelogs, and studio utilities.',
        },
      ],
    },
    changelog: {
      sectionTitle: 'Changelog',
      sectionSub: 'Recent releases, refinements, and announcements across the ZIORDR Studio ecosystem.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'ai', label: 'ORETM AI' },
        { id: 'browser', label: 'ORETM Browser' },
        { id: 'files', label: 'Files Conductor' },
      ],
      items: [
        {
          id: 'ai-3-4',
          product: 'ai',
          productName: 'ORETM AI',
          version: 'v3.4',
          date: '18.12.2026',
          title: 'Deep Research boost, new season & Freiberg Quest rooms',
          notes: [
            'Faster Deep Research responses on weak mobile networks.',
            'Refreshed Battle Pass rewards and new 3D interface materials.',
            'Added a secret studio room inside “ORETM: Freiberg Quest”.',
          ],
        },
        {
          id: 'browser-4-1',
          product: 'browser',
          productName: 'ORETM Browser',
          version: 'v4.1',
          date: '12.12.2026',
          title: '15+ icon packs, HyperOS 3 & stronger ORETM Shield',
          notes: [
            'New One UI 8, HyperOS 3, Nothing OS, and macOS icon packs.',
            'Stronger popup filtering and quicker fingerprint unlock for parental controls.',
            'Expanded station lineup in FM Radio and World TV.',
          ],
        },
        {
          id: 'files-0-1',
          product: 'files',
          productName: 'ORETM Files Conductor',
          version: 'Preview',
          date: '05.12.2026',
          title: 'Public preview of the upcoming Android file manager',
          notes: [
            'Completed core indexing design for fast file and APK search.',
            'Biometric vault and direct ORETM AI / Browser sync actively underway.',
          ],
        },
        {
          id: 'browser-3-9',
          product: 'browser',
          productName: 'ORETM Browser',
          version: 'v3.9',
          date: '21.11.2026',
          title: 'Voice search in 70+ countries & ORETM Lens',
          notes: [
            'Expanded regional accent coverage across 70+ countries.',
            'Improved live camera text detection inside ORETM Lens.',
          ],
        },
      ],
    },
    telegramModal: {
      title: 'Be first when ORETM Files Conductor launches',
      subtitle: 'ZIORDR Studio Telegram Channel',
      body: 'Join the official Telegram channel to get beta builds, demo clips, and the direct .APK release link the moment it goes live.',
      handle: 't.me/ziordr',
      primaryBtn: 'Open Telegram',
      copyBtn: 'Copy link',
      copiedBtn: 'Link copied',
      closeLabel: 'Close dialog',
    },
    footer: {
      copyright: '© 2026 ZIORDR Studio',
      note: 'Indie development from Germany · Direct Android APK releases',
      links: [
        { label: 'Apps', href: '#apps' },
        { label: 'Files Conductor', href: '#files-conductor' },
        { label: 'Updates', href: '#updates' },
        { label: 'About', href: '#about' },
      ],
    },
  },
};
