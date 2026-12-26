import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Pause,
  Play,
  Send,
} from 'lucide-react';
import type { LiveBannersLocale } from '../data/liveBannersData';
import { DOWNLOAD_LINKS, type TranslationContent } from '../data/content';
import { SnowCap } from './SnowCap';
import { AppIconFrame } from './AppIconFrame';
import { playUiSound, triggerHaptic } from '../utils/feedback';
import { APK_LINK_REL, getSafeApkUrl } from '../utils/security';

interface RecommendationsCarouselProps {
  locale: LiveBannersLocale;
  t: TranslationContent;
  snowEnabled: boolean;
  snowLevel: number;
  snowShakeSignal: number;
  shakeSnowHint: string;
  powerSaver?: boolean;
  motionReduced?: boolean;
  onDownloadClick: (productName: string) => void;
  onNavigateSection: (id: string) => void;
  onOpenTelegramModal: () => void;
}

const SLIDE_DURATION_MS = 6500;

interface AmbientDot {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
}

export function RecommendationsCarousel({
  locale,
  t,
  snowEnabled,
  snowLevel,
  snowShakeSignal,
  shakeSnowHint,
  powerSaver = false,
  motionReduced = false,
  onDownloadClick,
  onNavigateSection,
  onOpenTelegramModal,
}: RecommendationsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [holdPaused, setHoldPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const swipeStartXRef = useRef<number | null>(null);
  const progressRef = useRef(0);
  const slides = locale.slides;
  const activeSlide = slides[activeIndex] ?? slides[0];
  const isPaused = userPaused || holdPaused;

  const goTo = useCallback(
    (index: number) => {
      const len = slides.length;
      const next = ((index % len) + len) % len;
      setActiveIndex(next);
      progressRef.current = 0;
      setProgress(0);
    },
    [slides.length],
  );

  // Smooth Stories progress auto-advance
  useEffect(() => {
    if (isPaused || motionReduced) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min(80, now - last);
      last = now;
      progressRef.current += dt / SLIDE_DURATION_MS;
      if (progressRef.current >= 1) {
        progressRef.current = 0;
        setActiveIndex((prev) => (prev + 1) % slides.length);
        setProgress(0);
      } else {
        setProgress(progressRef.current);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPaused, motionReduced, slides.length]);

  // Lightweight 60 FPS canvas wave & particle backdrop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const dotCount = powerSaver ? 14 : 34;
    const dots: AmbientDot[] = Array.from({ length: dotCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 18,
      vy: -6 - Math.random() * 14,
      a: 0.16 + Math.random() * 0.42,
    }));

    const drawStaticFrame = (tSec: number) => {
      ctx.clearRect(0, 0, w, h);

      // Soft ambient glow orbs
      const g1 = ctx.createRadialGradient(
        w * (0.2 + Math.sin(tSec * 0.35) * 0.08),
        h * 0.3,
        10,
        w * 0.2,
        h * 0.3,
        Math.max(w * 0.55, 180),
      );
      g1.addColorStop(0, `rgba(${activeSlide.glowRgb}, 0.28)`);
      g1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const g2 = ctx.createRadialGradient(
        w * (0.82 + Math.cos(tSec * 0.28) * 0.06),
        h * 0.72,
        10,
        w * 0.82,
        h * 0.72,
        Math.max(w * 0.48, 160),
      );
      g2.addColorStop(0, `rgba(${activeSlide.glowRgb}, 0.2)`);
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      // Layered silky sine waves
      for (let layer = 0; layer < 2; layer += 1) {
        ctx.beginPath();
        const baseY = h * (0.64 + layer * 0.12);
        const amp = 14 + layer * 8;
        const speed = layer === 0 ? 0.85 : -0.6;
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 24) {
          const y =
            baseY +
            Math.sin((x / w) * Math.PI * 2.4 + tSec * speed + layer) * amp +
            Math.cos((x / w) * Math.PI * 1.3 - tSec * 0.4) * (amp * 0.35);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle =
          layer === 0
            ? `rgba(${activeSlide.glowRgb}, 0.08)`
            : 'rgba(255, 255, 255, 0.045)';
        ctx.fill();
      }
    };

    if (powerSaver || motionReduced) {
      drawStaticFrame(0);
      return;
    }

    let rafId = 0;
    let last = performance.now();
    let tSec = 0;

    const frame = (now: number) => {
      rafId = window.requestAnimationFrame(frame);
      if (document.hidden || isPaused) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      tSec += dt;

      drawStaticFrame(tSec);

      // Floating glowing particles
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.y < -6) {
          d.y = h + 6;
          d.x = Math.random() * w;
        }
        if (d.x < -6) d.x = w + 6;
        if (d.x > w + 6) d.x = -6;
        ctx.globalAlpha = d.a;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [activeSlide.glowRgb, powerSaver, motionReduced, isPaused]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    swipeStartXRef.current = e.clientX;
    setHoldPaused(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartXRef.current !== null) {
      const dx = e.clientX - swipeStartXRef.current;
      if (Math.abs(dx) > 48) {
        triggerHaptic(10);
        playUiSound('tap');
        goTo(dx < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    }
    swipeStartXRef.current = null;
    setHoldPaused(false);
  };

  const handlePointerLeave = () => {
    swipeStartXRef.current = null;
    setHoldPaused(false);
  };

  const renderCta = () => {
    if (activeSlide.id === 'ai') {
      return (
        <a
          href={getSafeApkUrl(t.products.ai.href)}
          download
          rel={APK_LINK_REL}
          onClick={() => onDownloadClick(t.products.ai.name)}
          className="smooth-control inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm hover:bg-sky-50 active:scale-[0.98] whitespace-nowrap"
        >
          <Download className="h-4 w-4 shrink-0" />
          <span>{activeSlide.cta}</span>
        </a>
      );
    }

    if (activeSlide.id === 'browser') {
      return (
        <a
          href={getSafeApkUrl(t.products.browser.href)}
          download
          rel={APK_LINK_REL}
          onClick={() => onDownloadClick(t.products.browser.name)}
          className="smooth-control inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm hover:bg-cyan-50 active:scale-[0.98] whitespace-nowrap"
        >
          <Download className="h-4 w-4 shrink-0" />
          <span>{activeSlide.cta}</span>
        </a>
      );
    }

    if (activeSlide.id === 'files') {
      return (
        <a
          href={getSafeApkUrl(DOWNLOAD_LINKS.files)}
          download
          rel={APK_LINK_REL}
          onClick={() => onDownloadClick(t.filesConductor.name)}
          className="smooth-control inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm hover:bg-sky-50 active:scale-[0.98] whitespace-nowrap"
        >
          <Download className="h-4 w-4 shrink-0" />
          <span>{activeSlide.cta}</span>
        </a>
      );
    }

    if (activeSlide.id === 'roadmap') {
      return (
        <button
          type="button"
          onClick={() => {
            triggerHaptic(12);
            playUiSound('tap');
            onNavigateSection('roadmap');
          }}
          className="smooth-control inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm hover:bg-emerald-50 active:scale-[0.98] cursor-pointer whitespace-nowrap"
        >
          <span>{activeSlide.cta}</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </button>
      );
    }

    return (
      <button
        type="button"
        onClick={() => {
          triggerHaptic(12);
          playUiSound('tap');
          onOpenTelegramModal();
        }}
        className="smooth-control inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm hover:bg-indigo-50 active:scale-[0.98] cursor-pointer whitespace-nowrap"
      >
        <Send className="h-4 w-4 shrink-0" />
        <span>{activeSlide.cta}</span>
      </button>
    );
  };

  return (
    <section
      aria-label={locale.storiesHeader}
      className="pt-10 pb-2 sm:pt-12 sm:pb-3"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          onPointerCancel={handlePointerLeave}
          className="relative select-none touch-pan-y"
        >
          <div
            className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#070B14] text-white shadow-[0_18px_42px_-24px_rgba(15,23,42,0.72)]"
            style={{
              backgroundImage: `linear-gradient(125deg, #060A14 0%, ${activeSlide.accentFrom}44 55%, ${activeSlide.accentTo}38 100%)`,
            }}
          >
            <SnowCap
              enabled={snowEnabled}
              level={snowLevel}
              variant="banner"
              shakeSignal={snowShakeSignal}
              title={shakeSnowHint}
            />
            {/* 60 FPS Live Canvas Motion Layer */}
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full block"
            />

            {/* Top Stories Progress Bars */}
            <div className="relative z-10 px-5 pt-4 sm:px-7 sm:pt-5">
              <div className="flex items-center gap-1.5" role="tablist" aria-label={locale.storiesHeader}>
                {slides.map((s, idx) => {
                  const fill =
                    idx < activeIndex ? 1 : idx === activeIndex ? progress : 0;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={s.title}
                      onClick={() => {
                        triggerHaptic(8);
                        goTo(idx);
                      }}
                      className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20 cursor-pointer py-[3px] -my-[3px] bg-clip-content"
                    >
                      <span
                        className="block h-full w-full origin-left rounded-full bg-white will-change-transform"
                        style={{ transform: `scaleX(${fill})` }}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-medium text-white/75">
                <span className="font-mono-tech tracking-wide uppercase">
                  {locale.storiesHeader}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic(8);
                      setUserPaused((p) => !p);
                    }}
                    aria-label={isPaused ? locale.storiesPlay : locale.storiesPause}
                    className="smooth-control inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                  >
                    {isPaused ? (
                      <Play className="h-3.5 w-3.5" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic(8);
                      goTo(activeIndex - 1);
                    }}
                    aria-label={locale.storiesPrev}
                    className="smooth-control inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic(8);
                      goTo(activeIndex + 1);
                    }}
                    aria-label={locale.storiesNext}
                    className="smooth-control inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Slide Content */}
            <div className="relative z-10 grid grid-cols-1 items-center gap-4 px-5 pb-5 pt-3 sm:px-7 sm:pb-5 sm:pt-3 md:grid-cols-12">
              <div className="md:col-span-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-md bg-white/15 px-2 py-0.5 font-mono-tech text-[10px] font-semibold tracking-wider text-white backdrop-blur-sm">
                    {activeSlide.badge}
                  </span>
                  <span className="font-mono-tech text-[11px] text-white/75">
                    {activeSlide.meta}
                  </span>
                </div>

                <h2 className="mt-2 font-display text-base sm:text-xl lg:text-[22px] font-semibold leading-snug tracking-tight text-white">
                  {activeSlide.title}
                </h2>

                <p className="mt-1.5 max-w-2xl text-xs sm:text-[13px] leading-relaxed text-white/85">
                  {activeSlide.subtitle}
                </p>

                <div className="mt-3.5 flex flex-wrap items-center gap-3">
                  {renderCta()}
                </div>
              </div>

              <div className="hidden md:flex md:col-span-4 items-center justify-end pr-2">
                {activeSlide.id === 'files' ? (
                  <AppIconFrame variant="files" alt="ORETM Files Conductor" size="lg" />
                ) : activeSlide.id === 'ai' ? (
                  <AppIconFrame variant="ai" alt="ORETM AI" size="lg" />
                ) : activeSlide.id === 'browser' ? (
                  <AppIconFrame variant="browser" alt="ORETM Browser" size="lg" />
                ) : activeSlide.id === 'roadmap' ? (
                  <AppIconFrame variant="files" alt="ORETM Roadmap" size="lg" />
                ) : (
                  <div className="flex h-[76px] w-[76px] items-center justify-center rounded-[22px] bg-gradient-to-br from-sky-400 to-indigo-500 text-white shadow-[0_14px_32px_-12px_rgba(99,102,241,0.7)] ring-1 ring-inset ring-white/30">
                    <Send className="h-8 w-8" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
