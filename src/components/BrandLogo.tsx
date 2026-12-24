import { useState } from 'react';

interface BrandLogoProps {
  className?: string;
  alt?: string;
}

const LOGO_SRC = './assets/aistudio/file_00000000c1408210af6b86b696622540_74a6f60b.png';

export function BrandLogo({ className = 'w-9 h-9', alt = 'ZIORDR Studio logo' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-label={alt}
        role="img"
      >
        <path
          d="M14 16H50L14 48H50"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M10 32H4M60 32H54"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M52 10L53.5 14L57.5 15.5L53.5 17L52 21L50.5 17L46.5 15.5L50.5 14L52 10Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <img
      src={LOGO_SRC}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-contain select-none invert mix-blend-multiply dark:invert-0 dark:mix-blend-screen transition-[filter] duration-200`}
    />
  );
}
