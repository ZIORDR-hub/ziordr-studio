import { useEffect, useRef } from 'react';

interface SnowOverlayProps {
  intensity: number; // 0..100
  powerSaver?: boolean;
  isLightTheme?: boolean;
}

interface Flake {
  x: number;
  y: number;
  radius: number;
  vy: number;
  vxDrift: number;
  phase: number;
  swayAmp: number;
  swayFreq: number;
  alpha: number;
}

/**
 * Unified 60 FPS lightweight <canvas> snow engine.
 * - Pre-renders soft radial sprites once so per-frame draw uses ultra-fast drawImage.
 * - Automatically pauses when tab is hidden to save battery.
 * - Scales smoothly by intensity and caps count in power-saver mode.
 */
export function SnowOverlay({
  intensity,
  powerSaver = false,
  isLightTheme = false,
}: SnowOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const normalized = Math.max(0, Math.min(100, intensity)) / 100;
    if (normalized <= 0.01) return;

    // Respect OS reduced motion
    const reducedMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMedia.matches) return;

    // Pre-render soft radial snowflake sprite onto an offscreen canvas
    const spriteSize = 32;
    const sprite = document.createElement('canvas');
    sprite.width = spriteSize;
    sprite.height = spriteSize;
    const sctx = sprite.getContext('2d');
    if (sctx) {
      const grad = sctx.createRadialGradient(
        spriteSize / 2,
        spriteSize / 2,
        0,
        spriteSize / 2,
        spriteSize / 2,
        spriteSize / 2,
      );
      if (isLightTheme) {
        grad.addColorStop(0, 'rgba(96, 165, 250, 0.92)');
        grad.addColorStop(0.45, 'rgba(147, 197, 253, 0.55)');
        grad.addColorStop(1, 'rgba(186, 230, 253, 0)');
      } else {
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
        grad.addColorStop(0.45, 'rgba(226, 240, 255, 0.58)');
        grad.addColorStop(1, 'rgba(210, 232, 255, 0)');
      }
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, spriteSize, spriteSize);
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const maxFlakes = powerSaver ? 26 : 110;
    const flakeCount = Math.max(8, Math.round(normalized * maxFlakes));
    const speedScale = 0.72 + normalized * 0.52;

    const createFlake = (randomY: boolean): Flake => {
      // Depth layers: 0..1
      const depth = Math.random();
      const radius = 1.6 + depth * 3.8;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12 - Math.random() * 60,
        radius,
        vy: (24 + depth * 56) * speedScale,
        vxDrift: (Math.random() - 0.35) * 14,
        phase: Math.random() * Math.PI * 2,
        swayAmp: 10 + depth * 22,
        swayFreq: 0.45 + Math.random() * 0.65,
        alpha: 0.28 + depth * 0.64,
      };
    };

    const flakes: Flake[] = Array.from({ length: flakeCount }, () => createFlake(true));

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let paused = document.hidden;

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused) {
        lastTime = performance.now();
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    const frame = (now: number) => {
      rafId = window.requestAnimationFrame(frame);
      if (paused) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      const globalWind = Math.sin(elapsed * 0.28) * 12;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.vy * dt;
        const sway = Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp;
        f.x += (f.vxDrift + globalWind) * dt;

        // Wrap horizontally
        if (f.x < -30) f.x = width + 20;
        if (f.x > width + 30) f.x = -20;

        // Recycle at bottom
        if (f.y > height + 20) {
          flakes[i] = createFlake(false);
          continue;
        }

        const drawSize = f.radius * 2.4;
        ctx.globalAlpha = f.alpha;
        ctx.drawImage(sprite, f.x + sway - drawSize / 2, f.y - drawSize / 2, drawSize, drawSize);
      }

      ctx.globalAlpha = 1;
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [intensity, powerSaver, isLightTheme]);

  if (intensity <= 0) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 block"
    />
  );
}
