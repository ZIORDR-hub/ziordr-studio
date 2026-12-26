import { useEffect, useState, type FormEvent } from 'react';
import { Check, Lightbulb, Send, ShieldCheck, X } from 'lucide-react';
import { SOCIAL_LINKS, type EcosystemExtraLocale } from '../data/content';
import { playUiSound, triggerHaptic } from '../utils/feedback';
import {
  EXTERNAL_LINK_REL,
  checkIdeaRateLimit,
  getSafeExternalUrl,
  recordIdeaSubmission,
  sanitizeUserText,
} from '../utils/security';

interface SavedIdea {
  id: string;
  product: string;
  text: string;
}

const STORAGE_IDEAS_KEY = 'ziordr-ideas';
const MAX_IDEA_LENGTH = 400;
const PRODUCT_OPTIONS = [
  'ORETM AI',
  'ORETM Browser',
  'ORETM Files Conductor',
  'ORETM Learn Lang',
  'ORETM Call',
];

interface IdeaModalProps {
  open: boolean;
  onClose: () => void;
  extra: EcosystemExtraLocale;
  rateLimitMessage?: string;
}

function loadIdeas(): SavedIdea[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_IDEAS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed
        .filter(
          (item): item is SavedIdea =>
            item &&
            typeof item.id === 'string' &&
            typeof item.product === 'string' &&
            typeof item.text === 'string',
        )
        .slice(0, 5)
        .map((item) => ({
          id: sanitizeUserText(item.id, 32),
          product: PRODUCT_OPTIONS.includes(item.product) ? item.product : PRODUCT_OPTIONS[0],
          text: sanitizeUserText(item.text, MAX_IDEA_LENGTH),
        }))
        .filter((item) => item.text.length > 0);
    }
  } catch {
    // ignore
  }
  return [];
}

export function IdeaModal({
  open,
  onClose,
  extra,
  rateLimitMessage = 'Too fast! Wait {sec}s before sending again.',
}: IdeaModalProps) {
  const [product, setProduct] = useState(PRODUCT_OPTIONS[0]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const [ideas, setIdeas] = useState<SavedIdea[]>(loadIdeas);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const rate = checkIdeaRateLimit();
    if (!rate.allowed) {
      setError(rateLimitMessage.replace('{sec}', String(rate.retryAfterSec)));
      return;
    }

    const sanitized = sanitizeUserText(text, MAX_IDEA_LENGTH);
    if (!sanitized) {
      setError(extra.ideaModal.emptyError);
      return;
    }

    const safeProduct = PRODUCT_OPTIONS.includes(product) ? product : PRODUCT_OPTIONS[0];
    setError('');
    recordIdeaSubmission();

    const next: SavedIdea[] = [
      { id: `${Date.now()}`, product: safeProduct, text: sanitized },
      ...ideas,
    ].slice(0, 5);
    setIdeas(next);
    try {
      window.localStorage.setItem(STORAGE_IDEAS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setText('');
    setSaved(true);
    triggerHaptic(18);
    playUiSound('success');
    window.setTimeout(() => setSaved(false), 3000);
  };

  const safeTelegramUrl = getSafeExternalUrl(SOCIAL_LINKS.telegram);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="idea-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-lg rounded-3xl border border-slate-300 bg-white/[0.98] p-6 sm:p-8 shadow-2xl backdrop-blur-2xl dark:border-white/15 dark:bg-[#0B0F17]/96 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={() => {
            triggerHaptic(8);
            onClose();
          }}
          aria-label={extra.ideaModal.closeLabel}
          className="smooth-control absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-sm">
          <Lightbulb className="h-5 w-5" />
        </div>

        <p className="mt-4 text-xs font-semibold text-amber-600 dark:text-amber-300">
          {extra.ideaModal.subtitle}
        </p>
        <h3
          id="idea-modal-title"
          className="mt-1 font-display text-lg sm:text-xl font-semibold tracking-tight text-slate-950 dark:text-white leading-snug"
        >
          {extra.ideaModal.title}
        </h3>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="idea-product"
              className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5"
            >
              {extra.ideaModal.productLabel}
            </label>
            <select
              id="idea-product"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 dark:border-white/15 dark:bg-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
            >
              {PRODUCT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="idea-text"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {extra.ideaModal.inputLabel}
              </label>
              <span className="font-mono-tech text-[11px] text-slate-400">
                {text.length} / {MAX_IDEA_LENGTH}
              </span>
            </div>
            <textarea
              id="idea-text"
              rows={3}
              maxLength={MAX_IDEA_LENGTH}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (error) setError('');
              }}
              placeholder={extra.ideaModal.inputPlaceholder}
              className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 placeholder:text-slate-400 dark:border-white/15 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400 resize-none"
            />
            {error && <p className="mt-1.5 text-xs text-rose-500">{error}</p>}
          </div>

          {saved && (
            <div className="flex items-start gap-2.5 rounded-xl bg-emerald-500/12 px-3.5 py-2.5 text-xs text-emerald-700 dark:text-emerald-200 border border-emerald-500/30">
              <Check className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold">{extra.ideaModal.savedTitle}</div>
                <div className="opacity-90">{extra.ideaModal.savedNote}</div>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="submit"
              className="smooth-control inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer"
            >
              <span>{extra.ideaModal.submitBtn}</span>
            </button>

            <a
              href={safeTelegramUrl}
              target="_blank"
              rel={EXTERNAL_LINK_REL}
              onClick={() => triggerHaptic(10)}
              className="smooth-control inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-200 dark:border-white/15 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/15 whitespace-nowrap"
            >
              <Send className="h-4 w-4 shrink-0" />
              <span>{extra.ideaModal.sendTelegramBtn}</span>
            </a>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
            <span>Anti-spam rate limit &amp; HTML sanitization active</span>
          </div>
        </form>

        {ideas.length > 0 && (
          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-white/10">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2.5">
              {extra.ideaModal.recentTitle}
            </div>
            <ul className="space-y-2">
              {ideas.map((item) => (
                <li
                  key={item.id}
                  className="rounded-xl bg-slate-100/90 px-3.5 py-2.5 text-xs dark:bg-white/[0.05]"
                >
                  <div className="font-mono-tech text-[10px] font-semibold text-sky-700 dark:text-sky-300">
                    {item.product}
                  </div>
                  <div className="mt-0.5 text-slate-800 dark:text-slate-200 leading-relaxed break-words">
                    {item.text}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
