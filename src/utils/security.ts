/**
 * ZIORDR Studio centralized security helpers.
 * - Strict allowlist validation for APK downloads and external links
 * - Input sanitization (HTML tag stripping, control chars, URI fragment cleanup)
 * - Sliding-window client-side rate limiter for the Idea submission form
 */

export const EXTERNAL_LINK_REL = 'noopener noreferrer nofollow';
export const APK_LINK_REL = 'noopener noreferrer nofollow';

const ALLOWED_APK_HOSTS = new Set<string>([
  'github.com',
  'objects.githubusercontent.com',
  'release-assets.githubusercontent.com',
]);

export const ALLOWED_APK_URLS = new Set<string>([
  'https://github.com/ZIORDR-hub/ORETM-AI/releases/download/v1.0/oretm-ai.apk',
  'https://github.com/ZIORDR-hub/ORETM-Browser-/releases/download/v1.0/oretm-browser.apk',
  'https://github.com/ZIORDR-hub/ORETM-Files-/releases/download/v1.0/oretm-files.apk',
]);

const ALLOWED_EXTERNAL_HOSTS = new Set<string>([
  'github.com',
  't.me',
  'telegram.me',
]);

const IDEA_RL_STORAGE_KEY = 'ziordr-idea-rate-limit';
const IDEA_RL_WINDOW_MS = 60_000;
const IDEA_RL_MAX_PER_WINDOW = 3;
const IDEA_RL_MIN_COOLDOWN_MS = 8_000;

/**
 * Validates that an APK download link strictly matches the official
 * ZIORDR-hub HTTPS GitHub Releases whitelist and ends with .apk.
 */
export function isSafeApkDownloadUrl(rawUrl: string): boolean {
  try {
    if (ALLOWED_APK_URLS.has(rawUrl)) return true;
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    if (!ALLOWED_APK_HOSTS.has(parsed.hostname.toLowerCase())) return false;
    if (!parsed.pathname.toLowerCase().endsWith('.apk')) return false;
    if (parsed.hostname.toLowerCase() === 'github.com') {
      return parsed.pathname.toLowerCase().startsWith('/ziordr-hub/');
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Returns the validated APK URL or a safe local anchor fallback if invalid.
 */
export function getSafeApkUrl(rawUrl: string): string {
  return isSafeApkDownloadUrl(rawUrl) ? rawUrl : '#download';
}

/**
 * Validates external URLs (HTTPS only, allowlisted hosts, blocks javascript:/data:).
 */
export function isSafeExternalUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    return ALLOWED_EXTERNAL_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

/**
 * Returns the validated external URL or '#' if blocked.
 */
export function getSafeExternalUrl(rawUrl: string): string {
  return isSafeExternalUrl(rawUrl) ? rawUrl : '#about';
}

/**
 * Sanitizes untrusted user text input before storage/display.
 * React already escapes text bindings; this additionally removes HTML tags,
 * script/data URI patterns, invisible control chars, and enforces length caps.
 */
export function sanitizeUserText(input: string, maxLength = 400): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/<[^>]*>/g, '') // strip HTML tags
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '') // control chars
    .replace(/\b(?:javascript|vbscript|data)\s*:/gi, '') // dangerous URI schemes
    .replace(/on[a-z]+\s*=/gi, '') // inline event handler patterns
    .replace(/[ \t]{2,}/g, ' ') // collapse excess horizontal spaces
    .replace(/\n{3,}/g, '\n\n') // cap consecutive newlines
    .trim()
    .slice(0, maxLength);
}

/**
 * Client-side sliding-window rate limiter to protect the Idea modal from spam.
 */
export function checkIdeaRateLimit(): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  let timestamps: number[] = [];

  try {
    const raw = window.localStorage.getItem(IDEA_RL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        timestamps = parsed.filter(
          (v): v is number => typeof v === 'number' && Number.isFinite(v) && now - v < IDEA_RL_WINDOW_MS,
        );
      }
    }
  } catch {
    timestamps = [];
  }

  const lastTs = timestamps.length > 0 ? Math.max(...timestamps) : 0;
  if (lastTs && now - lastTs < IDEA_RL_MIN_COOLDOWN_MS) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((IDEA_RL_MIN_COOLDOWN_MS - (now - lastTs)) / 1000)),
    };
  }

  if (timestamps.length >= IDEA_RL_MAX_PER_WINDOW) {
    const oldestTs = Math.min(...timestamps);
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((IDEA_RL_WINDOW_MS - (now - oldestTs)) / 1000)),
    };
  }

  return { allowed: true, retryAfterSec: 0 };
}

/**
 * Records a successful idea submission timestamp in the rate limiter window.
 */
export function recordIdeaSubmission(): void {
  const now = Date.now();
  let timestamps: number[] = [];

  try {
    const raw = window.localStorage.getItem(IDEA_RL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        timestamps = parsed.filter(
          (v): v is number => typeof v === 'number' && Number.isFinite(v) && now - v < IDEA_RL_WINDOW_MS,
        );
      }
    }
    timestamps.push(now);
    window.localStorage.setItem(IDEA_RL_STORAGE_KEY, JSON.stringify(timestamps));
  } catch {
    // ignore storage errors
  }
}
