import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { LANGUAGE_OPTIONS, type Language } from '../data/content';
import { triggerHaptic } from '../utils/haptics';

interface LanguageSelectorProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  ariaLabel: string;
  compact?: boolean;
}

export function LanguageSelector({
  lang,
  onChangeLang,
  ariaLabel,
  compact = false,
}: LanguageSelectorProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const current =
    LANGUAGE_OPTIONS.find((item) => item.id === lang) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const handleSelect = (id: Language) => {
    triggerHaptic(10);
    onChangeLang(id);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => {
          triggerHaptic(8);
          setOpen((prev) => !prev);
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        className={`smooth-control inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300/70 bg-white/80 text-slate-800 hover:border-slate-400 dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:bg-white/10 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
          compact ? 'h-10 px-2.5 text-xs font-semibold' : 'h-10 px-3 text-xs font-semibold'
        }`}
      >
        <span aria-hidden="true" className="text-sm leading-none">
          {current.flag}
        </span>
        <span>{current.code}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-slate-500 dark:text-slate-400 smooth-control ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="absolute right-0 mt-2 w-[276px] sm:w-[328px] max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-300 bg-white/[0.98] p-2 shadow-[0_24px_64px_-16px_rgba(15,23,42,0.35)] backdrop-blur-2xl dark:border-white/15 dark:bg-[#0B0F17]/95 dark:shadow-[0_24px_64px_-12px_rgba(0,0,0,0.92)] z-50"
        >
          <div className="grid grid-cols-2 gap-1">
            {LANGUAGE_OPTIONS.map((item) => {
              const active = item.id === lang;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => handleSelect(item.id)}
                  className={`smooth-control flex min-h-[42px] items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-800 hover:bg-slate-200/75 dark:text-slate-200 dark:hover:bg-white/[0.08]'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span aria-hidden="true" className="text-base leading-none shrink-0">
                      {item.flag}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold truncate">{item.nativeName}</span>
                      <span
                        className={`block font-mono-tech text-[10px] ${
                          active ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.code}
                      </span>
                    </span>
                  </span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
