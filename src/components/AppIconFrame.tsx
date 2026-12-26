import { useState } from 'react';
import { AppWindow } from 'lucide-react';

export const APP_ICONS = {
  ai: './assets/aistudio/42552__1__02685d32.png',
  browser: './assets/aistudio/1798293443488_9cb8c569.jpg',
  files: './assets/aistudio/1798293496926_a54a4107.jpg',
} as const;

export type AppIconVariant = keyof typeof APP_ICONS;

interface AppIconFrameProps {
  variant: AppIconVariant;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: 'h-12 w-12 rounded-[14px]',
  md: 'h-16 w-16 rounded-[18px]',
  lg: 'h-[72px] w-[72px] rounded-[20px]',
};

export function AppIconFrame({
  variant,
  alt,
  size = 'lg',
  className = '',
}: AppIconFrameProps) {
  const [failed, setFailed] = useState(false);

  const innerBg = variant === 'ai' ? 'bg-[#4D94FF]' : 'bg-[#C4E4FF]';

  return (
    <div
      className={`group/icon relative inline-flex shrink-0 overflow-hidden ${SIZE_MAP[size]} bg-gradient-to-b from-sky-300/45 via-blue-500/25 to-blue-900/35 p-[1.5px] shadow-[0_10px_24px_-12px_rgba(37,99,235,0.55),inset_0_1px_0_rgba(255,255,255,0.45)] smooth-control group-hover/icon:shadow-[0_14px_28px_-12px_rgba(37,99,235,0.68)] ${className}`}
    >
      <div className={`relative h-full w-full overflow-hidden rounded-[inherit] ${innerBg}`}>
        {failed ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-400 to-blue-600 text-white">
            <AppWindow className="h-1/2 w-1/2" />
          </div>
        ) : (
          <img
            src={APP_ICONS[variant]}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover select-none scale-[1.03] smooth-control group-hover/icon:scale-[1.06]"
          />
        )}

        <div
          aria-hidden="true"
          className="icon-specular-sheen pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/30"
        />
      </div>
    </div>
  );
}
