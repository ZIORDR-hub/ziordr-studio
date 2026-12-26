import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Send, X } from 'lucide-react';
import { SOCIAL_LINKS, type TranslationContent } from '../data/content';
import { EXTERNAL_LINK_REL, getSafeExternalUrl } from '../utils/security';

interface TelegramModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationContent;
}

export function TelegramModal({ open, onClose, t }: TelegramModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.telegram);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="telegram-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md rounded-3xl border border-slate-300 bg-white/[0.98] p-6 sm:p-8 shadow-2xl backdrop-blur-2xl dark:border-white/15 dark:bg-[#0B0F17]/95">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.telegramModal.closeLabel}
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-[0_10px_24px_-8px_rgba(14,165,233,0.7)]">
          <Send className="h-5 w-5" />
        </div>

        <p className="mt-4 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
          {t.telegramModal.subtitle}
        </p>
        <h3
          id="telegram-modal-title"
          className="mt-1 font-display text-lg sm:text-xl font-semibold tracking-tight text-slate-950 dark:text-white leading-snug"
        >
          {t.telegramModal.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.telegramModal.body}
        </p>

        <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
          <span className="font-mono-tech text-sm font-semibold text-slate-900 dark:text-white truncate">
            {t.telegramModal.handle}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-200/80 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-300/70 dark:bg-white/10 dark:text-slate-100 dark:hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{t.telegramModal.copiedBtn}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{t.telegramModal.copyBtn}</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
          <a
            href={getSafeExternalUrl(SOCIAL_LINKS.telegram)}
            target="_blank"
            rel={EXTERNAL_LINK_REL}
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            <span>{t.telegramModal.primaryBtn}</span>
            <ExternalLink className="h-4 w-4 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
}
