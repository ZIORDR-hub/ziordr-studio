import type { Language } from './types';

export interface RoadmapMilestone {
  id: string;
  quarter: string;
  title: string;
  detail: string;
  progress: number;
  status: string;
}

export interface FutureAppCard {
  id: 'learn' | 'call';
  badge: string;
  name: string;
  description: string;
  highlights: string[];
  cta: string;
}

export interface EcosystemExtraLocale {
  storyLead: string;
  storyBody: string;
  shakeSnowHint: string;
  settingsExtra: {
    snowIntensity: string;
    clearSnow: string;
    snowCleared: string;
    hapticsTitle: string;
    hapticsDesc: string;
    powerSaverTitle: string;
    powerSaverDesc: string;
    soundsTitle: string;
    soundsDesc: string;
    resetAll: string;
    resetDone: string;
  };
  roadmap: {
    sectionTitle: string;
    sectionSub: string;
    timelineLabel: string;
    milestones: RoadmapMilestone[];
    futureApps: FutureAppCard[];
    suggestIdeaBtn: string;
  };
  ideaModal: {
    title: string;
    subtitle: string;
    productLabel: string;
    inputLabel: string;
    inputPlaceholder: string;
    submitBtn: string;
    sendTelegramBtn: string;
    savedTitle: string;
    savedNote: string;
    recentTitle: string;
    emptyError: string;
    closeLabel: string;
  };
}

export const ECOSYSTEM_EXTRAS: Record<Language, EcosystemExtraLocale> = {
  ru: {
    storyLead: 'Независимая студия разработки из Германии.',
    storyBody:
      'ZIORDR Studio — независимая студия разработки из Германии. Вместо громоздких корпоративных комбайнов здесь создаются быстрые, стильные приложения с характером, продуманной кастомизацией и пасхалками, которые интересно исследовать.',
    shakeSnowHint: 'Нажмите, чтобы стряхнуть снег',
    settingsExtra: {
      snowIntensity: 'Интенсивность снегопада и сугробов',
      clearSnow: 'Стряхнуть весь снег',
      snowCleared: 'Снег убран',
      hapticsTitle: 'Тактильный отклик (Вибрация)',
      hapticsDesc: 'Лёгкая вибрация при нажатии кнопок и переключателей.',
      powerSaverTitle: 'Экономия трафика и батареи',
      powerSaverDesc: 'Снижает плотность снега и отключает тяжёлые эффекты.',
      soundsTitle: 'Звуковые эффекты интерфейса',
      soundsDesc: 'Тихие аккуратные звуки при кликах и стряхивании снега.',
      resetAll: 'Сбросить все настройки',
      resetDone: 'Настройки сброшены',
    },
    roadmap: {
      sectionTitle: 'Шкала прогресса экосистемы ZIORDR (2026 → 2027)',
      sectionSub: 'Следите за развитием релизов и планами на 2027 год.',
      timelineLabel: 'Дорожная карта',
      milestones: [
        {
          id: 'q4-2026',
          quarter: 'Q4 2026',
          title: 'ORETM AI v3.4 и Browser v4.2',
          detail: 'Оба флагмана доступны для прямого скачивания .APK с GitHub Releases и постоянно обновляются.',
          progress: 100,
          status: 'Готово',
        },
        {
          id: 'q1-2027',
          quarter: '26.12.2026',
          title: 'ORETM Files Conductor v1.0',
          detail: 'Релиз вышел: полный доступ, архиватор .zip/.7z, глубокая очистка, Сейф и 20+ инструментов.',
          progress: 100,
          status: 'Готово',
        },
        {
          id: 'q2-2027',
          quarter: 'Q2 2027',
          title: 'ORETM Learn Lang',
          detail: 'Геймифицированное изучение языков мира в стиле Duolingo с живыми диалогами ИИ.',
          progress: 28,
          status: 'Релиз • 2027',
        },
        {
          id: 'q3-2027',
          quarter: 'Q3 2027',
          title: 'ORETM Call',
          detail: 'Сверхбыстрая защищённая звонилка с антиспамом и кастомными темами экрана вызова.',
          progress: 18,
          status: 'Релиз • 2027',
        },
      ],
      futureApps: [
        {
          id: 'learn',
          badge: 'Релиз • 2027',
          name: 'ORETM Learn Lang',
          description:
            'Изучение всех языков мира в стиле Duolingo: игровые уроки, живые диалоги с ИИ, стрики, лиги и озвучка произношения.',
          highlights: ['Игровые уроки и стрики', 'Живые диалоги с ИИ', 'Лиги и озвучка произношения'],
          cta: 'Узнать о релизе',
        },
        {
          id: 'call',
          badge: 'Релиз • 2027',
          name: 'ORETM Call',
          description:
            'Сверхбыстрая, чистая и защищённая звонилка с умным определителем номеров, блокировкой спама, красивыми темами экрана вызова и интеграцией с экосистемой ORETM.',
          highlights: ['Определитель и антиспам', 'Темы экрана вызова', 'Связка с экосистемой ORETM'],
          cta: 'Узнать о релизе',
        },
      ],
      suggestIdeaBtn: 'Предложить идею для обновления',
    },
    ideaModal: {
      title: 'Предложить идею для обновления',
      subtitle: 'Обратная связь ZIORDR Studio',
      productLabel: 'Приложение',
      inputLabel: 'Ваша идея или улучшение',
      inputPlaceholder: 'Например: добавить тёмный виджет для ORETM Browser или новый язык в Learn Lang…',
      submitBtn: 'Сохранить идею',
      sendTelegramBtn: 'Отправить в @ziordr_studio',
      savedTitle: 'Идея сохранена!',
      savedNote: 'Вы можете скопировать или сразу отправить её в Telegram-канал студии.',
      recentTitle: 'Ваши недавние идеи',
      emptyError: 'Пожалуйста, опишите вашу идею.',
      closeLabel: 'Закрыть окно',
    },
  },
  de: {
    storyLead: 'Unabhängiges Entwicklungsstudio aus Deutschland.',
    storyBody:
      'ZIORDR Studio ist ein unabhängiges Entwicklungsstudio aus Deutschland. Statt überladener Konzern-Software entstehen hier schnelle, stilvolle Apps mit Charakter, durchdachter Anpassbarkeit und Easter Eggs zum Entdecken.',
    shakeSnowHint: 'Tippen, um Schnee abzuschütteln',
    settingsExtra: {
      snowIntensity: 'Schneefall- & Schneewehen-Intensität',
      clearSnow: 'Schnee entfernen',
      snowCleared: 'Schnee entfernt',
      hapticsTitle: 'Haptisches Feedback (Vibration)',
      hapticsDesc: 'Leichte Vibration bei Buttons und Schaltern.',
      powerSaverTitle: 'Daten- & Batteriesparmodus',
      powerSaverDesc: 'Reduziert Schneemenge und Blur-Effekte.',
      soundsTitle: 'UI-Soundeffekte',
      soundsDesc: 'Dezent klickende Klänge für Oberfläche & Schnee.',
      resetAll: 'Alle Einstellungen zurücksetzen',
      resetDone: 'Zurückgesetzt',
    },
    roadmap: {
      sectionTitle: 'ZIORDR Ökosystem-Fortschritt (2026 → 2027)',
      sectionSub: 'Verfolge aktuelle Releases und Pläne für 2027.',
      timelineLabel: 'Roadmap',
      milestones: [
        { id: 'q4-2026', quarter: 'Q4 2026', title: 'ORETM AI v3.4 & Browser v4.2', detail: 'Beide Flaggschiffe sind als direkte .APK auf GitHub Releases verfügbar.', progress: 100, status: 'Fertig' },
        { id: 'q1-2027', quarter: '26.12.2026', title: 'ORETM Files Conductor v1.0', detail: 'Veröffentlicht: voller Zugriff, .zip/.7z, Tiefenreinigung, Tresor & 20+ Tools.', progress: 100, status: 'Fertig' },
        { id: 'q2-2027', quarter: 'Q2 2027', title: 'ORETM Learn Lang', detail: 'Spielerisches Sprachenlernen im Duolingo-Stil mit KI-Dialogen.', progress: 28, status: 'Release • 2027' },
        { id: 'q3-2027', quarter: 'Q3 2027', title: 'ORETM Call', detail: 'Ultraschnelle Telefon-App mit Spamschutz und Anruf-Themes.', progress: 18, status: 'Release • 2027' },
      ],
      futureApps: [
        {
          id: 'learn',
          badge: 'Release • 2027',
          name: 'ORETM Learn Lang',
          description: 'Alle Sprachen der Welt im Duolingo-Stil: spielerische Lektionen, Live-KI-Dialoge, Streaks, Ligen und Aussprache-Audio.',
          highlights: ['Spielerische Lektionen & Streaks', 'Live-Dialoge mit KI', 'Ligen & Aussprache'],
          cta: 'Release vormerken',
        },
        {
          id: 'call',
          badge: 'Release • 2027',
          name: 'ORETM Call',
          description: 'Ultraschnelle, saubere und geschützte Telefon-App mit smarter Anruferkennung, Spamschutz, schönen Anruf-Themes und ORETM-Integration.',
          highlights: ['Anruferkennung & Spamschutz', 'Anruf-Themes', 'ORETM-Integration'],
          cta: 'Release vormerken',
        },
      ],
      suggestIdeaBtn: 'Idee für ein Update vorschlagen',
    },
    ideaModal: {
      title: 'Idee für ein Update vorschlagen',
      subtitle: 'ZIORDR Studio Feedback',
      productLabel: 'App',
      inputLabel: 'Deine Idee oder Verbesserung',
      inputPlaceholder: 'Zum Beispiel: ein Widget für ORETM Browser oder eine neue Sprache in Learn Lang…',
      submitBtn: 'Idee speichern',
      sendTelegramBtn: 'An @ziordr_studio senden',
      savedTitle: 'Idee gespeichert!',
      savedNote: 'Du kannst sie direkt im Telegram-Kanal des Studios teilen.',
      recentTitle: 'Deine letzten Ideen',
      emptyError: 'Bitte beschreibe deine Idee.',
      closeLabel: 'Schließen',
    },
  },
  en: {
    storyLead: 'Independent development studio from Germany.',
    storyBody:
      'ZIORDR Studio is an independent development studio from Germany. Instead of bloated corporate suites, it builds fast, stylish apps with character, thoughtful customization, and Easter eggs worth discovering.',
    shakeSnowHint: 'Click to shake off snow',
    settingsExtra: {
      snowIntensity: 'Snowfall & drift intensity',
      clearSnow: 'Clear all snow',
      snowCleared: 'Snow cleared',
      hapticsTitle: 'Haptic feedback (Vibration)',
      hapticsDesc: 'Subtle vibration when tapping controls.',
      powerSaverTitle: 'Data & battery saver mode',
      powerSaverDesc: 'Lowers snow density and disables heavy blur.',
      soundsTitle: 'UI sound effects',
      soundsDesc: 'Quiet, crisp feedback sounds for clicks and snow.',
      resetAll: 'Reset all settings',
      resetDone: 'Settings reset',
    },
    roadmap: {
      sectionTitle: 'ZIORDR Ecosystem Progress (2026 → 2027)',
      sectionSub: 'Track released apps and upcoming milestones for 2027.',
      timelineLabel: 'Roadmap',
      milestones: [
        { id: 'q4-2026', quarter: 'Q4 2026', title: 'ORETM AI v3.4 & Browser v4.2', detail: 'Both flagships are live with direct .APK downloads on GitHub Releases.', progress: 100, status: 'Shipped' },
        { id: 'q1-2027', quarter: '26.12.2026', title: 'ORETM Files Conductor v1.0', detail: 'Released: full access, .zip/.7z archiver, deep cleaner, Vault & 20+ dev tools.', progress: 100, status: 'Shipped' },
        { id: 'q2-2027', quarter: 'Q2 2027', title: 'ORETM Learn Lang', detail: 'Duolingo-style language learning with live AI conversations.', progress: 28, status: 'Release • 2027' },
        { id: 'q3-2027', quarter: 'Q3 2027', title: 'ORETM Call', detail: 'Ultra-fast secure dialer with spam protection and call themes.', progress: 18, status: 'Release • 2027' },
      ],
      futureApps: [
        {
          id: 'learn',
          badge: 'Release • 2027',
          name: 'ORETM Learn Lang',
          description: 'Learn world languages Duolingo-style: gamified lessons, live AI dialogues, streaks, leagues, and native pronunciation audio.',
          highlights: ['Gamified lessons & streaks', 'Live AI dialogues', 'Leagues & pronunciation'],
          cta: 'Notify at launch',
        },
        {
          id: 'call',
          badge: 'Release • 2027',
          name: 'ORETM Call',
          description: 'Ultra-fast, clean, and private dialer with smart caller ID, spam blocking, call screen themes, and ORETM ecosystem sync.',
          highlights: ['Caller ID & spam shield', 'Custom call themes', 'ORETM ecosystem link'],
          cta: 'Notify at launch',
        },
      ],
      suggestIdeaBtn: 'Suggest an update idea',
    },
    ideaModal: {
      title: 'Suggest an update idea',
      subtitle: 'ZIORDR Studio Feedback',
      productLabel: 'Product',
      inputLabel: 'Your idea or improvement',
      inputPlaceholder: 'For example: add a compact widget to ORETM Browser or a new language in Learn Lang…',
      submitBtn: 'Save idea',
      sendTelegramBtn: 'Send to @ziordr_studio',
      savedTitle: 'Idea saved!',
      savedNote: 'You can also send it directly to the studio Telegram channel.',
      recentTitle: 'Your recent ideas',
      emptyError: 'Please write down your idea first.',
      closeLabel: 'Close',
    },
  },
  zh: {
    storyLead: '来自德国的独立开发工作室。',
    storyBody: 'ZIORDR Studio 是一家来自德国的独立开发工作室。我们不做臃肿的大厂套件，只打造快速、精致、个性鲜明且充满可探索彩蛋的应用。',
    shakeSnowHint: '点击抖落积雪',
    settingsExtra: {
      snowIntensity: '降雪与积雪强度',
      clearSnow: '清除所有积雪',
      snowCleared: '积雪已清除',
      hapticsTitle: '触觉反馈（震动）',
      hapticsDesc: '点击按钮和开关时提供轻微震动。',
      powerSaverTitle: '省流与省电模式',
      powerSaverDesc: '减少雪花数量并关闭高耗能模糊。',
      soundsTitle: '界面音效',
      soundsDesc: '点击与抖雪时的轻柔提示音。',
      resetAll: '重置所有设置',
      resetDone: '已重置设置',
    },
    roadmap: {
      sectionTitle: 'ZIORDR 生态进度条 (2026 → 2027)',
      sectionSub: '查看已发布旗舰与 2027 年新项目计划。',
      timelineLabel: '路线图',
      milestones: [
        { id: 'q4-2026', quarter: 'Q4 2026', title: 'ORETM AI v3.4 与 Browser v4.2', detail: '双旗舰已上线 GitHub Releases 直链下载。', progress: 100, status: '已完成' },
        { id: 'q1-2027', quarter: '26.12.2026', title: 'ORETM Files Conductor v1.0', detail: '已发布：全盘访问、.zip/.7z 压缩、深度清理、加密保险箱与 20+ 开发工具。', progress: 100, status: '已发布' },
        { id: 'q2-2027', quarter: 'Q2 2027', title: 'ORETM Learn Lang', detail: 'Duolingo 风格多语言学习与 AI 实时对话。', progress: 28, status: '发布 • 2027' },
        { id: 'q3-2027', quarter: 'Q3 2027', title: 'ORETM Call', detail: '极速安全拨号器，智能防骚扰与来电主题。', progress: 18, status: '发布 • 2027' },
      ],
      futureApps: [
        { id: 'learn', badge: '发布 • 2027', name: 'ORETM Learn Lang', description: '类似 Duolingo 的全球语言学习：游戏化课程、实时 AI 对话、连胜、排行榜与发音朗读。', highlights: ['游戏化课程与连胜', '实时 AI 对话', '排行榜与发音'], cta: '发布通知我' },
        { id: 'call', badge: '发布 • 2027', name: 'ORETM Call', description: '超快纯净的安全拨号器：智能来电识别、垃圾拦截、精美来电主题及生态联动。', highlights: ['来电识别与拦截', '来电主题', 'ORETM 生态互通'], cta: '发布通知我' },
      ],
      suggestIdeaBtn: '提交更新建议',
    },
    ideaModal: {
      title: '提交更新建议',
      subtitle: 'ZIORDR Studio 反馈',
      productLabel: '应用',
      inputLabel: '你的想法或建议',
      inputPlaceholder: '例如：为 ORETM Browser 增加小组件…',
      submitBtn: '保存建议',
      sendTelegramBtn: '发送到 @ziordr_studio',
      savedTitle: '建议已保存！',
      savedNote: '也可以直接发送至工作室 Telegram 频道。',
      recentTitle: '你最近的建议',
      emptyError: '请先输入你的建议。',
      closeLabel: '关闭',
    },
  },
  ms: {
    storyLead: 'Studio pembangunan bebas dari Jerman.',
    storyBody: 'ZIORDR Studio ialah studio pembangunan bebas dari Jerman. Kami membina aplikasi pantas, bergaya, dengan penyesuaian kemas serta Easter egg menarik untuk diterokai.',
    shakeSnowHint: 'Klik untuk buang salji',
    settingsExtra: {
      snowIntensity: 'Keamatan salji & timbunan',
      clearSnow: 'Bersihkan semua salji',
      snowCleared: 'Salji dibersihkan',
      hapticsTitle: 'Maklum balas haptik (Getaran)',
      hapticsDesc: 'Getaran ringan apabila menekan butang.',
      powerSaverTitle: 'Mod jimat data & bateri',
      powerSaverDesc: 'Kurangkan salji dan kesan kabur berat.',
      soundsTitle: 'Kesan bunyi antara muka',
      soundsDesc: 'Bunyi lembut apabila klik atau buang salji.',
      resetAll: 'Tetap semula semua tetapan',
      resetDone: 'Tetapan diset semula',
    },
    roadmap: {
      sectionTitle: 'Kemajuan Ekosistem ZIORDR (2026 → 2027)',
      sectionSub: 'Pantau keluaran semasa dan rancangan 2027.',
      timelineLabel: 'Peta Jalan',
      milestones: [
        { id: 'q4-2026', quarter: 'Q4 2026', title: 'ORETM AI v3.4 & Browser v4.2', detail: 'Kedua-dua aplikasi tersedia di GitHub Releases.', progress: 100, status: 'Selesai' },
        { id: 'q1-2027', quarter: '26.12.2026', title: 'ORETM Files Conductor v1.0', detail: 'Dilancarkan: akses penuh, .zip/.7z, pembersihan mendalam, peti & 20+ alat.', progress: 100, status: 'Siap' },
        { id: 'q2-2027', quarter: 'Q2 2027', title: 'ORETM Learn Lang', detail: 'Belajar bahasa dunia gaya Duolingo dengan AI.', progress: 28, status: 'Keluaran • 2027' },
        { id: 'q3-2027', quarter: 'Q3 2027', title: 'ORETM Call', detail: 'Pendail pantas selamat dengan penyekat spam.', progress: 18, status: 'Keluaran • 2027' },
      ],
      futureApps: [
        { id: 'learn', badge: 'Keluaran • 2027', name: 'ORETM Learn Lang', description: 'Belajar semua bahasa gaya Duolingo: pelajaran interaktif, dialog AI langsung, streak, liga dan audio sebutan.', highlights: ['Pelajaran & streak', 'Dialog AI langsung', 'Liga & sebutan'], cta: 'Maklumkan saya' },
        { id: 'call', badge: 'Keluaran • 2027', name: 'ORETM Call', description: 'Pendail pantas dan selamat dengan pengecam pemanggil pintar, sekatan spam, tema panggilan dan integrasi ORETM.', highlights: ['Pengecam & anti-spam', 'Tema skrin panggilan', 'Integrasi ORETM'], cta: 'Maklumkan saya' },
      ],
      suggestIdeaBtn: 'Cadangkan idea kemas kini',
    },
    ideaModal: {
      title: 'Cadangkan idea kemas kini',
      subtitle: 'Maklum Balas ZIORDR Studio',
      productLabel: 'Aplikasi',
      inputLabel: 'Idea atau penambahbaikan anda',
      inputPlaceholder: 'Contoh: tambah widget pada ORETM Browser…',
      submitBtn: 'Simpan idea',
      sendTelegramBtn: 'Hantar ke @ziordr_studio',
      savedTitle: 'Idea disimpan!',
      savedNote: 'Anda juga boleh hantar terus ke saluran Telegram studio.',
      recentTitle: 'Idea terkini anda',
      emptyError: 'Sila tulis idea anda dahulu.',
      closeLabel: 'Tutup',
    },
  },
  es: {
    storyLead: 'Estudio de desarrollo independiente en Alemania.',
    storyBody: 'ZIORDR Studio es un estudio de desarrollo independiente de Alemania. Creamos aplicaciones rápidas, elegantes y con personalidad, personalización cuidada y secretos por descubrir.',
    shakeSnowHint: 'Haz clic para sacudir la nieve',
    settingsExtra: {
      snowIntensity: 'Intensidad de nieve y acumulación',
      clearSnow: 'Limpiar toda la nieve',
      snowCleared: 'Nieve eliminada',
      hapticsTitle: 'Respuesta háptica (Vibración)',
      hapticsDesc: 'Vibración ligera al pulsar controles.',
      powerSaverTitle: 'Ahorro de datos y batería',
      powerSaverDesc: 'Reduce la nieve y los efectos pesados.',
      soundsTitle: 'Efectos de sonido UI',
      soundsDesc: 'Sonidos suaves al tocar y sacudir nieve.',
      resetAll: 'Restablecer ajustes',
      resetDone: 'Ajustes restablecidos',
    },
    roadmap: {
      sectionTitle: 'Progreso del ecosistema ZIORDR (2026 → 2027)',
      sectionSub: 'Sigue los lanzamientos actuales y planes para 2027.',
      timelineLabel: 'Hoja de ruta',
      milestones: [
        { id: 'q4-2026', quarter: 'Q4 2026', title: 'ORETM AI v3.4 y Browser v4.2', detail: 'Ambos disponibles en GitHub Releases.', progress: 100, status: 'Listo' },
        { id: 'q1-2027', quarter: '26.12.2026', title: 'ORETM Files Conductor v1.0', detail: 'Disponible: acceso total, .zip/.7z, limpieza profunda, bóveda y 20+ herramientas.', progress: 100, status: 'Listo' },
        { id: 'q2-2027', quarter: 'Q2 2027', title: 'ORETM Learn Lang', detail: 'Aprendizaje de idiomas al estilo Duolingo con IA.', progress: 28, status: 'Lanzamiento • 2027' },
        { id: 'q3-2027', quarter: 'Q3 2027', title: 'ORETM Call', detail: 'Marcador ultrarrápido y seguro contra spam.', progress: 18, status: 'Lanzamiento • 2027' },
      ],
      futureApps: [
        { id: 'learn', badge: 'Lanzamiento • 2027', name: 'ORETM Learn Lang', description: 'Aprende idiomas al estilo Duolingo: lecciones divertidas, diálogos con IA, rachas, ligas y pronunciación.', highlights: ['Lecciones y rachas', 'Diálogos IA', 'Ligas y audio'], cta: 'Avisarme' },
        { id: 'call', badge: 'Lanzamiento • 2027', name: 'ORETM Call', description: 'Marcador ultrarrápido y limpio con identificador inteligente, bloqueo de spam, temas y enlace ORETM.', highlights: ['Identificador y antispam', 'Temas de llamada', 'Enlace ORETM'], cta: 'Avisarme' },
      ],
      suggestIdeaBtn: 'Proponer una idea de mejora',
    },
    ideaModal: {
      title: 'Proponer una idea de mejora',
      subtitle: 'Comentarios ZIORDR Studio',
      productLabel: 'Aplicación',
      inputLabel: 'Tu idea o mejora',
      inputPlaceholder: 'Ej.: añadir widget para ORETM Browser…',
      submitBtn: 'Guardar idea',
      sendTelegramBtn: 'Enviar a @ziordr_studio',
      savedTitle: '¡Idea guardada!',
      savedNote: 'También puedes enviarla al canal de Telegram.',
      recentTitle: 'Tus ideas recientes',
      emptyError: 'Por favor escribe tu idea.',
      closeLabel: 'Cerrar',
    },
  },
  it: {
    storyLead: 'Studio di sviluppo indipendente dalla Germania.',
    storyBody: 'ZIORDR Studio è uno studio indipendente dalla Germania che realizza app veloci, eleganti, personalizzabili e ricche di Easter egg da scoprire.',
    shakeSnowHint: 'Clicca per togliere la neve',
    settingsExtra: {
      snowIntensity: 'Intensità neve e accumuli',
      clearSnow: 'Pulisci tutta la neve',
      snowCleared: 'Neve rimossa',
      hapticsTitle: 'Feedback aptico (Vibrazione)',
      hapticsDesc: 'Leggera vibrazione al tocco dei controlli.',
      powerSaverTitle: 'Risparmio dati e batteria',
      powerSaverDesc: 'Riduce neve ed effetti grafici.',
      soundsTitle: 'Effetti sonori UI',
      soundsDesc: 'Suoni leggeri per clic e neve.',
      resetAll: 'Ripristina impostazioni',
      resetDone: 'Ripristinato',
    },
    roadmap: {
      sectionTitle: 'Avanzamento ecosistema ZIORDR (2026 → 2027)',
      sectionSub: 'Segui i rilasci e i progetti per il 2027.',
      timelineLabel: 'Roadmap',
      milestones: [
        { id: 'q4-2026', quarter: 'Q4 2026', title: 'ORETM AI v3.4 e Browser v4.2', detail: 'Entrambi disponibili su GitHub Releases.', progress: 100, status: 'Pronto' },
        { id: 'q1-2027', quarter: '26.12.2026', title: 'ORETM Files Conductor v1.0', detail: 'Rilasciato: accesso completo, .zip/.7z, pulizia profonda, cassaforte e 20+ tool.', progress: 100, status: 'Pronto' },
        { id: 'q2-2027', quarter: 'Q2 2027', title: 'ORETM Learn Lang', detail: 'Studio delle lingue stile Duolingo con IA.', progress: 28, status: 'Rilascio • 2027' },
        { id: 'q3-2027', quarter: 'Q3 2027', title: 'ORETM Call', detail: 'Dialer veloce e sicuro con blocco spam.', progress: 18, status: 'Rilascio • 2027' },
      ],
      futureApps: [
        { id: 'learn', badge: 'Rilascio • 2027', name: 'ORETM Learn Lang', description: 'Impara tutte le lingue stile Duolingo: lezioni di gioco, dialoghi IA, streak, leghe e pronuncia audio.', highlights: ['Lezioni & streak', 'Dialoghi IA', 'Leghe & audio'], cta: 'Avvisami' },
        { id: 'call', badge: 'Rilascio • 2027', name: 'ORETM Call', description: 'Dialer veloce e pulito con identificatore chiamante, blocco spam, temi schermata e integrazione ORETM.', highlights: ['ID chiamante & antispam', 'Temi chiamata', 'Sync ORETM'], cta: 'Avvisami' },
      ],
      suggestIdeaBtn: 'Proponi un’idea di aggiornamento',
    },
    ideaModal: {
      title: 'Proponi un’idea di aggiornamento',
      subtitle: 'Feedback ZIORDR Studio',
      productLabel: 'Applicazione',
      inputLabel: 'La tua idea o miglioramento',
      inputPlaceholder: 'Es.: widget compatto per ORETM Browser…',
      submitBtn: 'Salva idea',
      sendTelegramBtn: 'Invia a @ziordr_studio',
      savedTitle: 'Idea salvata!',
      savedNote: 'Puoi inviarla anche al canale Telegram dello studio.',
      recentTitle: 'Le tue idee recenti',
      emptyError: 'Scrivi prima la tua idea.',
      closeLabel: 'Chiudi',
    },
  },
  fr: {
    storyLead: 'Studio de développement indépendant basé en Allemagne.',
    storyBody: 'ZIORDR Studio est un studio indépendant d’Allemagne qui crée des applications rapides, soignées, personnalisables et pleines d’Easter eggs.',
    shakeSnowHint: 'Cliquez pour secouer la neige',
    settingsExtra: {
      snowIntensity: 'Intensité de la neige et des congères',
      clearSnow: 'Retirer toute la neige',
      snowCleared: 'Neige retirée',
      hapticsTitle: 'Retour haptique (Vibration)',
      hapticsDesc: 'Légère vibration lors des clics.',
      powerSaverTitle: 'Mode économie batterie & données',
      powerSaverDesc: 'Réduit la neige et le flou.',
      soundsTitle: 'Effets sonores UI',
      soundsDesc: 'Sons discrets lors des interactions.',
      resetAll: 'Réinitialiser les paramètres',
      resetDone: 'Paramètres réinitialisés',
    },
    roadmap: {
      sectionTitle: 'Progression de l’écosystème ZIORDR (2026 → 2027)',
      sectionSub: 'Suivez les sorties et les projets prévus pour 2027.',
      timelineLabel: 'Feuille de route',
      milestones: [
        { id: 'q4-2026', quarter: 'Q4 2026', title: 'ORETM AI v3.4 & Browser v4.2', detail: 'Disponibles sur GitHub Releases.', progress: 100, status: 'Terminé' },
        { id: 'q1-2027', quarter: '26.12.2026', title: 'ORETM Files Conductor v1.0', detail: 'Disponible : accès complet, .zip/.7z, nettoyage profond, coffre & 20+ outils.', progress: 100, status: 'Publié' },
        { id: 'q2-2027', quarter: 'Q2 2027', title: 'ORETM Learn Lang', detail: 'Apprentissage des langues style Duolingo avec IA.', progress: 28, status: 'Sortie • 2027' },
        { id: 'q3-2027', quarter: 'Q3 2027', title: 'ORETM Call', detail: 'Téléphone ultra-rapide avec anti-spam et thèmes.', progress: 18, status: 'Sortie • 2027' },
      ],
      futureApps: [
        { id: 'learn', badge: 'Sortie • 2027', name: 'ORETM Learn Lang', description: 'Apprenez les langues style Duolingo : leçons ludiques, dialogues IA, séries, ligues et prononciation.', highlights: ['Leçons & séries', 'Dialogues IA', 'Ligues & audio'], cta: 'M’avertir' },
        { id: 'call', badge: 'Sortie • 2027', name: 'ORETM Call', description: 'Application d’appel rapide et sécurisée avec identification, blocage spam, thèmes et lien ORETM.', highlights: ['Anti-spam intelligent', 'Thèmes d’appel', 'Écosystème ORETM'], cta: 'M’avertir' },
      ],
      suggestIdeaBtn: 'Proposer une idée de mise à jour',
    },
    ideaModal: {
      title: 'Proposer une idée de mise à jour',
      subtitle: 'Retour ZIORDR Studio',
      productLabel: 'Application',
      inputLabel: 'Votre idée ou amélioration',
      inputPlaceholder: 'Ex. : ajouter un widget pour ORETM Browser…',
      submitBtn: 'Enregistrer',
      sendTelegramBtn: 'Envoyer à @ziordr_studio',
      savedTitle: 'Idée enregistrée !',
      savedNote: 'Vous pouvez aussi la partager sur Telegram.',
      recentTitle: 'Vos idées récentes',
      emptyError: 'Veuillez saisir votre idée.',
      closeLabel: 'Fermer',
    },
  },
  pt: {
    storyLead: 'Estúdio independente de desenvolvimento na Alemanha.',
    storyBody: 'O ZIORDR Studio é um estúdio independente da Alemanha focado em apps rápidos, elegantes, personalizáveis e repletos de Easter eggs.',
    shakeSnowHint: 'Clique para sacudir a neve',
    settingsExtra: {
      snowIntensity: 'Intensidade da neve e acúmulo',
      clearSnow: 'Limpar toda a neve',
      snowCleared: 'Neve limpa',
      hapticsTitle: 'Resposta tátil (Vibração)',
      hapticsDesc: 'Vibração leve ao tocar botões.',
      powerSaverTitle: 'Economia de dados e bateria',
      powerSaverDesc: 'Reduz a neve e efeitos de desfoque.',
      soundsTitle: 'Efeitos sonoros da interface',
      soundsDesc: 'Sons suaves nos cliques e neve.',
      resetAll: 'Redefinir configurações',
      resetDone: 'Redefinido',
    },
    roadmap: {
      sectionTitle: 'Progresso do ecossistema ZIORDR (2026 → 2027)',
      sectionSub: 'Acompanhe lançamentos e novidades para 2027.',
      timelineLabel: 'Roteiro',
      milestones: [
        { id: 'q4-2026', quarter: 'Q4 2026', title: 'ORETM AI v3.4 e Browser v4.2', detail: 'Disponíveis via GitHub Releases.', progress: 100, status: 'Concluído' },
        { id: 'q1-2027', quarter: '26.12.2026', title: 'ORETM Files Conductor v1.0', detail: 'Lançado: acesso total, .zip/.7z, limpeza profunda, cofre e 20+ ferramentas.', progress: 100, status: 'Pronto' },
        { id: 'q2-2027', quarter: 'Q2 2027', title: 'ORETM Learn Lang', detail: 'Idiomas no estilo Duolingo com IA ao vivo.', progress: 28, status: 'Lançamento • 2027' },
        { id: 'q3-2027', quarter: 'Q3 2027', title: 'ORETM Call', detail: 'Discador rápido e protegido contra spam.', progress: 18, status: 'Lançamento • 2027' },
      ],
      futureApps: [
        { id: 'learn', badge: 'Lançamento • 2027', name: 'ORETM Learn Lang', description: 'Aprenda idiomas estilo Duolingo: lições em jogo, diálogos com IA, ofensivas, ligas e pronúncia.', highlights: ['Lições e ofensivas', 'Diálogos IA', 'Ligas e áudio'], cta: 'Avisar' },
        { id: 'call', badge: 'Lançamento • 2027', name: 'ORETM Call', description: 'Discador rápido e seguro com identificador, bloqueio de spam, temas de chamada e integração ORETM.', highlights: ['Identificador e antispam', 'Temas de chamada', 'Sync ORETM'], cta: 'Avisar' },
      ],
      suggestIdeaBtn: 'Sugerir uma ideia de atualização',
    },
    ideaModal: {
      title: 'Sugerir uma ideia de atualização',
      subtitle: 'Feedback ZIORDR Studio',
      productLabel: 'Aplicativo',
      inputLabel: 'Sua ideia ou melhoria',
      inputPlaceholder: 'Ex.: novo widget para o ORETM Browser…',
      submitBtn: 'Salvar ideia',
      sendTelegramBtn: 'Enviar para @ziordr_studio',
      savedTitle: 'Ideia salva!',
      savedNote: 'Você também pode enviar no canal do Telegram.',
      recentTitle: 'Suas ideias recentes',
      emptyError: 'Escreva sua ideia primeiro.',
      closeLabel: 'Fechar',
    },
  },
  kk: {
    storyLead: 'Германиядағы тәуелсіз әзірлеу студиясы.',
    storyBody: 'ZIORDR Studio — Германиядағы тәуелсіз әзірлеу студиясы. Ауыр корпоративтік бағдарламалардың орнына мұнда жылдам, стильді, ыңғайлы бапталатын әрі пасхалкалары бар қолданбалар жасалады.',
    shakeSnowHint: 'Қарды сілку үшін басыңыз',
    settingsExtra: {
      snowIntensity: 'Қар жауу мен күртік қарқындылығы',
      clearSnow: 'Барлық қарды тазалау',
      snowCleared: 'Қар тазаланды',
      hapticsTitle: 'Тактильді кері байланыс (Діріл)',
      hapticsDesc: 'Батырмаларды басқанда жеңіл діріл.',
      powerSaverTitle: 'Трафик пен батареяны үнемдеу',
      powerSaverDesc: 'Қар мөлшерін және ауыр эффектілерді азайтады.',
      soundsTitle: 'Интерфейс дыбыстары',
      soundsDesc: 'Шерту мен қар сілкігендегі нәзік дыбыстар.',
      resetAll: 'Барлық баптауларды қалпына келтіру',
      resetDone: 'Қалпына келтірілді',
    },
    roadmap: {
      sectionTitle: 'ZIORDR экожүйесінің даму шкаласы (2026 → 2027)',
      sectionSub: 'Шыққан релиздер мен 2027 жылғы жоспарлар.',
      timelineLabel: 'Жол картасы',
      milestones: [
        { id: 'q4-2026', quarter: 'Q4 2026', title: 'ORETM AI v3.4 және Browser v4.2', detail: 'Екеуі де GitHub Releases-те қолжетімді.', progress: 100, status: 'Дайын' },
        { id: 'q1-2027', quarter: '26.12.2026', title: 'ORETM Files Conductor v1.0', detail: 'Шығарылды: толық қолжетімділік, .zip/.7z, терең тазалау, Сейф және 20+ құрал.', progress: 100, status: 'Дайын' },
        { id: 'q2-2027', quarter: 'Q2 2027', title: 'ORETM Learn Lang', detail: 'Duolingo стиліндегі тіл үйрену және ЖИ диалогтары.', progress: 28, status: 'Релиз • 2027' },
        { id: 'q3-2027', quarter: 'Q3 2027', title: 'ORETM Call', detail: 'Антиспам және әдемі тақырыптары бар жылдам қоңырау.', progress: 18, status: 'Релиз • 2027' },
      ],
      futureApps: [
        { id: 'learn', badge: 'Релиз • 2027', name: 'ORETM Learn Lang', description: 'Duolingo стилінде әлем тілдерін үйрену: ойын сабақтары, ЖИ диалогтары, стриктер, лигалар және дыбысталу.', highlights: ['Сабақтар мен стриктер', 'ЖИ диалогтары', 'Лигалар мен дыбыс'], cta: 'Хабарлау' },
        { id: 'call', badge: 'Релиз • 2027', name: 'ORETM Call', description: 'Нөмір анықтаушысы, спам бұғаттауы, әдемі қоңырау тақырыптары және ORETM интеграциясы бар жылдам қоңырау.', highlights: ['Антиспам және анықтау', 'Қоңырау тақырыптары', 'ORETM байланысы'], cta: 'Хабарлау' },
      ],
      suggestIdeaBtn: 'Жаңартуға идея ұсыну',
    },
    ideaModal: {
      title: 'Жаңартуға идея ұсыну',
      subtitle: 'ZIORDR Studio кері байланысы',
      productLabel: 'Қолданба',
      inputLabel: 'Идеяңыз немесе ұсынысыңыз',
      inputPlaceholder: 'Мысалы: ORETM Browser-ге виджет қосу…',
      submitBtn: 'Идеяны сақтау',
      sendTelegramBtn: '@ziordr_studio-ға жіберу',
      savedTitle: 'Идея сақталды!',
      savedNote: 'Оны студияның Telegram арнасына да жібере аласыз.',
      recentTitle: 'Соңғы идеяларыңыз',
      emptyError: 'Алдымен идеяңызды жазыңыз.',
      closeLabel: 'Жабу',
    },
  },
  uk: {
    storyLead: 'Незалежна студія розробки з Німеччини.',
    storyBody: 'ZIORDR Studio — незалежна студія розробки з Німеччини. Замість громіздких корпоративних комбайнів тут створюються швидкі, стильні додатки з характером, продуманою кастомізацією та пасхалками, які цікаво досліджувати.',
    shakeSnowHint: 'Натисніть, щоб струсити сніг',
    settingsExtra: {
      snowIntensity: 'Інтенсивність снігопаду й заметів',
      clearSnow: 'Струсити весь сніг',
      snowCleared: 'Сніг прибрано',
      hapticsTitle: 'Тактильний відгук (Вібрація)',
      hapticsDesc: 'Легка вібрація під час натискання кнопок.',
      powerSaverTitle: 'Економія трафіку й батареї',
      powerSaverDesc: 'Зменшує сніг і важкі ефекти.',
      soundsTitle: 'Звукові ефекти інтерфейсу',
      soundsDesc: 'Тихі звуки кліків і струшування снігу.',
      resetAll: 'Скинути всі налаштування',
      resetDone: 'Налаштування скинуто',
    },
    roadmap: {
      sectionTitle: 'Шкала прогресу екосистеми ZIORDR (2026 → 2027)',
      sectionSub: 'Стежте за релізами та планами на 2027 рік.',
      timelineLabel: 'Дорожня карта',
      milestones: [
        { id: 'q4-2026', quarter: 'Q4 2026', title: 'ORETM AI v3.4 та Browser v4.2', detail: 'Обидва флагмани доступні на GitHub Releases.', progress: 100, status: 'Готово' },
        { id: 'q1-2027', quarter: '26.12.2026', title: 'ORETM Files Conductor v1.0', detail: 'Вийшов реліз: повний доступ, .zip/.7z, глибоке очищення, Сейф і 20+ інструментів.', progress: 100, status: 'Готово' },
        { id: 'q2-2027', quarter: 'Q2 2027', title: 'ORETM Learn Lang', detail: 'Вивчення мов у стилі Duolingo з діалогами ШІ.', progress: 28, status: 'Реліз • 2027' },
        { id: 'q3-2027', quarter: 'Q3 2027', title: 'ORETM Call', detail: 'Швидка захищена дзвонилка з антиспамом.', progress: 18, status: 'Реліз • 2027' },
      ],
      futureApps: [
        { id: 'learn', badge: 'Реліз • 2027', name: 'ORETM Learn Lang', description: 'Вивчення всіх мов світу в стилі Duolingo: ігрові уроки, живі діалоги з ШІ, стріки, ліги та озвучка вимови.', highlights: ['Ігрові уроки й стріки', 'Живі діалоги з ШІ', 'Ліги та озвучка'], cta: 'Дізнатись про реліз' },
        { id: 'call', badge: 'Реліз • 2027', name: 'ORETM Call', description: 'Надшвидка, чиста й захищена дзвонилка з розумним визначником, блокуванням спаму, темами екрана виклику та інтеграцією ORETM.', highlights: ['Визначник і антиспам', 'Теми виклику', 'Зв’язок з ORETM'], cta: 'Дізнатись про реліз' },
      ],
      suggestIdeaBtn: 'Запропонувати ідею для оновлення',
    },
    ideaModal: {
      title: 'Запропонувати ідею для оновлення',
      subtitle: 'Зворотний зв’язок ZIORDR Studio',
      productLabel: 'Додаток',
      inputLabel: 'Ваша ідея або покращення',
      inputPlaceholder: 'Наприклад: додати віджет для ORETM Browser…',
      submitBtn: 'Зберегти ідею',
      sendTelegramBtn: 'Надіслати в @ziordr_studio',
      savedTitle: 'Ідею збережено!',
      savedNote: 'Також можна одразу надіслати її в Telegram-канал.',
      recentTitle: 'Ваші останні ідеї',
      emptyError: 'Будь ласка, опишіть вашу ідею.',
      closeLabel: 'Закрити',
    },
  },
};
