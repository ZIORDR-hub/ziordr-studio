export * from './types';
export * from './ecosystemExtras';
import { CORE_LOCALES } from './localesCore';
import { EXTENDED_LOCALES } from './localesExtended';
import { ECOSYSTEM_EXTRAS } from './ecosystemExtras';
import type { Language, TranslationContent } from './types';

const RAW_LOCALES: Record<Language, TranslationContent> = {
  ...CORE_LOCALES,
  ...EXTENDED_LOCALES,
};

// Apply neutral age-free studio story across all 11 languages
// and ensure ORETM Browser v4.2 (25.12.2026) appears at the top of the changelog everywhere.
const BROWSER_42_FALLBACK_ENTRY = {
  id: 'browser-4-2',
  product: 'browser' as const,
  productName: 'ORETM Browser',
  version: 'v4.2',
  date: '25.12.2026',
  title: 'Desktop UI, screen magnifier & long-press menus',
  notes: [
    'Adaptive desktop interface with top tab bar and keyboard shortcuts.',
    'Built-in screen magnifier for close inspection of pages.',
    'Long-press context menus for photos and pages.',
    'Signature offline screen and refreshed colored minimalist icons.',
  ],
};

const FILES_10_FALLBACK_ENTRY = {
  id: 'files-1-0',
  product: 'files' as const,
  productName: 'ORETM Files Conductor',
  version: 'v1.0 · 34.4 MB',
  date: '26.12.2026',
  title: 'Official release of ORETM Files Conductor v1.0',
  notes: [
    'Full access to all Android device files and storage.',
    'Built-in .zip/.7z archiver and deep junk cleanup.',
    'Encrypted Vault and long-press multi-select.',
    '20+ built-in developer tools (APK: 34.4 MB).',
  ],
};

export const CONTENT: Record<Language, TranslationContent> = Object.fromEntries(
  (Object.keys(RAW_LOCALES) as Language[]).map((code) => {
    const loc = RAW_LOCALES[code];
    const extra = ECOSYSTEM_EXTRAS[code];
    const hasFiles10 = loc.changelog.items.some((i) => i.id === 'files-1-0');
    const hasBrowser42 = loc.changelog.items.some((i) => i.id === 'browser-4-2');
    return [
      code,
      {
        ...loc,
        studio: {
          ...loc.studio,
          storyLead: extra.storyLead,
          storyBody: extra.storyBody,
        },
        changelog: {
          ...loc.changelog,
          items: [
            ...(hasFiles10 ? [] : [FILES_10_FALLBACK_ENTRY]),
            ...(hasBrowser42 ? [] : [BROWSER_42_FALLBACK_ENTRY]),
            ...loc.changelog.items,
            {
              id: 'learn-2027',
              product: 'files',
              productName: 'ORETM Learn Lang',
              version: extra.roadmap.futureApps[0].badge,
              date: '2027',
              title: extra.roadmap.futureApps[0].name,
              notes: [extra.roadmap.futureApps[0].description],
            },
            {
              id: 'call-2027',
              product: 'files',
              productName: 'ORETM Call',
              version: extra.roadmap.futureApps[1].badge,
              date: '2027',
              title: extra.roadmap.futureApps[1].name,
              notes: [extra.roadmap.futureApps[1].description],
            },
          ],
        },
      },
    ];
  }),
) as Record<Language, TranslationContent>;
