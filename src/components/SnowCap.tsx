import { useId, useState, type MouseEvent } from 'react';
import { playUiSound, triggerHaptic } from '../utils/feedback';

interface SnowCapProps {
  enabled: boolean;
  /** Accumulated drift factor from 0 to 1 */
  level: number;
  variant?: 'card' | 'banner' | 'button' | 'compact';
  shakeSignal?: number;
  title?: string;
}

/**
 * Ultra-delicate frosted snow dusting strictly fitted inside each element's rounded top edge.
 * - Max height: 4-7 px (airy translucent frost, never thick protruding bars).
 * - Click to dissolve/shake off downward with gentle haptic/sound feedback.
 */
export function SnowCap({
  enabled,
  level,
  variant = 'card',
  shakeSignal = 0,
  title = 'Shake off snow',
}: SnowCapProps) {
  const gradVId = useId();
  const maskId = useId();
  const maskGradId = useId();
  const [clearedAtSignal, setClearedAtSignal] = useState(-1);
  const [shaking, setShaking] = useState(false);

  if (!enabled || level <= 0.03) return null;

  const isLocalCleared = clearedAtSignal === shakeSignal;
  const effectiveLevel = isLocalCleared ? 0 : Math.min(1, Math.max(0, level));

  if (effectiveLevel <= 0.02 && !shaking) return null;

  const handleShake = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    triggerHaptic(12);
    playUiSound('snow');
    setShaking(true);
    window.setTimeout(() => {
      setClearedAtSignal(shakeSignal);
      setShaking(false);
    }, 300);
  };

  // Delicate 4-7 px max height strictly inside top rounded edge
  const heightClass =
    variant === 'button'
      ? 'h-[4px]'
      : variant === 'compact'
        ? 'h-[5px]'
        : variant === 'banner'
          ? 'h-[6px]'
          : 'h-[7px]';

  // Gently undulating organic wave anchored cleanly flush at y=0
  const path =
    variant === 'button'
      ? 'M0,0 L240,0 L240,2.2 C210,4 176,1.4 136,3.4 C96,5 58,1.8 28,3.6 C14,4.2 5,3.2 0,2.2 Z'
      : 'M0,0 L420,0 L420,2.8 C382,6.5 344,2.4 294,5.6 C244,8.2 192,2.2 138,5.8 C88,8.4 42,3.4 0,2.8 Z';

  const viewBox = variant === 'button' ? '0 0 240 6' : '0 0 420 9';

  return (
    <button
      type="button"
      onClick={handleShake}
      title={title}
      aria-label={title}
      className={`snow-cap-smooth left-0 right-0 top-0 ${heightClass} ${shaking ? 'snow-cap-cascade' : ''}`}
      style={{
        opacity: shaking ? 0 : Math.min(0.88, 0.25 + effectiveLevel * 0.63),
        transform: `translate3d(0, 0, 0) scaleY(${Math.max(0.2, effectiveLevel)})`,
      }}
    >
      <svg
        viewBox={viewBox}
        preserveAspectRatio="none"
        className="h-full w-full block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradVId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.85)" />
            <stop offset="55%" stopColor="rgba(235,245,255,0.52)" />
            <stop offset="100%" stopColor="rgba(220,238,255,0)" />
          </linearGradient>
          <linearGradient id={maskGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="8%" stopColor="white" stopOpacity="1" />
            <stop offset="92%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id={maskId}>
            <rect width="100%" height="100%" fill={`url(#${maskGradId})`} />
          </mask>
        </defs>
        <path d={path} fill={`url(#${gradVId})`} mask={`url(#${maskId})`} />
      </svg>
    </button>
  );
}
