import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Globe,
  Languages,
  MapPin,
  PhoneCall,
  RefreshCw,
  Smile,
  Sparkles,
} from 'lucide-react';
import type { LiveBannersLocale, LiveCategoryId } from '../data/liveBannersData';
import { BrandLogo } from './BrandLogo';
import { AppIconFrame } from './AppIconFrame';
import { Reveal } from './Reveal';
import { SnowCap } from './SnowCap';
import { playUiSound, triggerHaptic } from '../utils/feedback';

interface LiveMotionShowcaseProps {
  locale: LiveBannersLocale;
  snowEnabled: boolean;
  snowLevel: number;
  snowShakeSignal: number;
  shakeSnowHint: string;
  powerSaver?: boolean;
  motionReduced?: boolean;
  onNavigateSection: (id: string) => void;
}

const CATEGORY_ORDER: LiveCategoryId[] = ['studio', 'apps', 'geo', 'world', 'humor'];

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
}

/**
 * Lightweight <canvas> stage for the 5 Live Motion Banner categories.
 */
function CategoryCanvas({
  category,
  activeCityLat,
  activeCityLon,
  activeBriefLat,
  activeBriefLon,
  confettiBurst,
  powerSaver,
  motionReduced,
}: {
  category: LiveCategoryId;
  activeCityLat: number;
  activeCityLon: number;
  activeBriefLat: number;
  activeBriefLon: number;
  confettiBurst: number;
  powerSaver: boolean;
  motionReduced: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const confettiRef = useRef<ConfettiPiece[]>([]);

  // Spawn lightweight canvas confetti burst when Easter egg is clicked
  useEffect(() => {
    if (confettiBurst <= 0) return;
    const canvas = canvasRef.current;
    const w = canvas ? canvas.clientWidth : 400;
    const h = canvas ? canvas.clientHeight : 260;
    const colors = ['#38BDF8', '#FBBF24', '#34D399', '#A78BFA', '#FB7185', '#FFFFFF'];
    const spawned: ConfettiPiece[] = Array.from({ length: 42 }, () => ({
      x: w * 0.5,
      y: h * 0.55,
      vx: (Math.random() - 0.5) * 320,
      vy: -140 - Math.random() * 200,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 3 + Math.random() * 4,
      life: 1.0,
    }));
    confettiRef.current = [...confettiRef.current.slice(-60), ...spawned];
  }, [confettiBurst]);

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

    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const projectSphere = (
      lat: number,
      lon: number,
      rotY: number,
      radius: number,
      cx: number,
      cy: number,
    ) => {
      const phi = toRad(lat);
      const lambda = toRad(lon) + rotY;
      const x = Math.cos(phi) * Math.sin(lambda);
      const y = -Math.sin(phi);
      const z = Math.cos(phi) * Math.cos(lambda);
      return { x: cx + x * radius, y: cy + y * radius, z };
    };

    const drawFrame = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);

      if (category === 'studio') {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rx = Math.min(w * 0.42, 165);
        const ry = Math.min(h * 0.34, 72);

        // Soft ambient radial core
        const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, rx * 1.15);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Tilted 3D orbital rings
        const ringColors = ['rgba(56,189,248,0.45)', 'rgba(99,102,241,0.35)', 'rgba(52,211,153,0.32)'];
        for (let r = 0; r < 3; r += 1) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate((r - 1) * 0.48 + Math.sin(t * 0.25 + r) * 0.08);
          ctx.beginPath();
          ctx.ellipse(0, 0, rx * (0.78 + r * 0.14), ry * (0.85 + r * 0.12), 0, 0, Math.PI * 2);
          ctx.strokeStyle = ringColors[r];
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Orbiting luminous satellite node
          const angle = t * (0.7 + r * 0.28) + r * 2.1;
          const nx = Math.cos(angle) * rx * (0.78 + r * 0.14);
          const ny = Math.sin(angle) * ry * (0.85 + r * 0.12);
          ctx.beginPath();
          ctx.arc(nx, ny, 4.2, 0, Math.PI * 2);
          ctx.fillStyle = r === 2 ? '#34D399' : r === 1 ? '#818CF8' : '#38BDF8';
          ctx.fill();
          ctx.restore();
        }
      } else if (category === 'apps') {
        // Gentle floating constellation lines
        const pts = 12;
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.18)';
        ctx.lineWidth = 1;
        for (let i = 0; i < pts; i += 1) {
          const x1 = (w / (pts - 1)) * i;
          const y1 = h * 0.5 + Math.sin(t * 0.8 + i * 0.7) * (h * 0.24);
          ctx.beginPath();
          ctx.arc(x1, y1, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? 'rgba(56,189,248,0.55)' : 'rgba(52,211,153,0.5)';
          ctx.fill();
          if (i < pts - 1) {
            const x2 = (w / (pts - 1)) * (i + 1);
            const y2 = h * 0.5 + Math.sin(t * 0.8 + (i + 1) * 0.7) * (h * 0.24);
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }
        }
      } else if (category === 'geo') {
        // Real-time rotating dotted 3D globe with Freiberg -> Kuala Lumpur great-circle arc
        const cx = w * 0.5;
        const cy = h * 0.5;
        const radius = Math.min(w, h) * 0.4;
        const rotY = -toRad(58) + Math.sin(t * 0.24) * 0.48;

        // Atmospheric halo
        const halo = ctx.createRadialGradient(cx, cy, radius * 0.7, cx, cy, radius * 1.25);
        halo.addColorStop(0, 'rgba(14, 165, 233, 0.22)');
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, w, h);

        // Globe rim
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(7, 16, 32, 0.78)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Latitude/Longitude dots
        for (let lat = -60; lat <= 60; lat += 20) {
          for (let lon = -180; lon < 180; lon += 20) {
            const p = projectSphere(lat, lon, rotY, radius, cx, cy);
            if (p.z > 0) {
              ctx.globalAlpha = 0.14 + p.z * 0.32;
              ctx.fillStyle = '#7DD3FC';
              ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
            }
          }
        }
        ctx.globalAlpha = 1;

        // Great-circle arc: Freiberg (50.91, 13.34) -> Kuala Lumpur (3.14, 101.69)
        const steps = 28;
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= steps; s += 1) {
          const frac = s / steps;
          const lat = 50.91 + (3.14 - 50.91) * frac + Math.sin(frac * Math.PI) * 14;
          const lon = 13.34 + (101.69 - 13.34) * frac;
          const p = projectSphere(lat, lon, rotY, radius * (1 + Math.sin(frac * Math.PI) * 0.16), cx, cy);
          if (p.z > -0.15) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          }
        }
        ctx.strokeStyle = '#34D399';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Animated traveler dot along route
        const prog = (t * 0.32) % 1;
        const tLat = 50.91 + (3.14 - 50.91) * prog + Math.sin(prog * Math.PI) * 14;
        const tLon = 13.34 + (101.69 - 13.34) * prog;
        const tp = projectSphere(tLat, tLon, rotY, radius * (1 + Math.sin(prog * Math.PI) * 0.16), cx, cy);
        if (tp.z > -0.2) {
          ctx.beginPath();
          ctx.arc(tp.x, tp.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = '#FBBF24';
          ctx.fill();
        }

        // Highlight active city beacon
        const cp = projectSphere(activeCityLat, activeCityLon, rotY, radius, cx, cy);
        if (cp.z > -0.25) {
          const pulse = 5 + ((t * 14) % 14);
          ctx.beginPath();
          ctx.arc(cp.x, cp.y, pulse, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(56, 189, 248, ${Math.max(0, 1 - pulse / 19)})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(cp.x, cp.y, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
        }
      } else if (category === 'world') {
        // Editorial dotted world grid with pulsing regional beacon
        const cols = 28;
        const rows = 12;
        for (let r = 0; r < rows; r += 1) {
          for (let c = 0; c < cols; c += 1) {
            const x = ((c + 0.5) / cols) * w;
            const y = ((r + 0.5) / rows) * h;
            // Gentle abstract continent density mask
            const wave =
              Math.sin(c * 0.35 + 1.1) * Math.cos(r * 0.5 - 0.3) +
              Math.sin(c * 0.18 - r * 0.3);
            if (wave > 0.15) {
              ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
              ctx.beginPath();
              ctx.arc(x, y, 1.8, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Radar sweep line
        const sweepX = ((t * 48) % (w + 80)) - 40;
        const sGrad = ctx.createLinearGradient(sweepX - 36, 0, sweepX + 12, 0);
        sGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        sGrad.addColorStop(0.8, 'rgba(56, 189, 248, 0.18)');
        sGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = sGrad;
        ctx.fillRect(sweepX - 36, 0, 48, h);

        // Map active brief coordinates
        const bx = ((activeBriefLon + 180) / 360) * w;
        const by = ((90 - activeBriefLat) / 180) * h;
        const pulse = 6 + ((t * 16) % 18);
        ctx.beginPath();
        ctx.arc(bx, by, pulse, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(52, 211, 153, ${Math.max(0, 1 - pulse / 24)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(bx, by, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#34D399';
        ctx.fill();
      } else {
        // Neon wave ribbons for Jokes & Easter Eggs
        const hues = ['rgba(244, 114, 182, 0.28)', 'rgba(56, 189, 248, 0.28)', 'rgba(251, 191, 36, 0.24)'];
        for (let l = 0; l < 3; l += 1) {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 20) {
            const y = h * (0.35 + l * 0.16) + Math.sin(x * 0.015 + t * (1.4 + l * 0.4) + l) * 18;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = hues[l];
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      // Update & render confetti particles if active
      if (confettiRef.current.length > 0) {
        const next: ConfettiPiece[] = [];
        for (let i = 0; i < confettiRef.current.length; i += 1) {
          const p = confettiRef.current[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 420 * dt;
          p.life -= dt * 0.85;
          if (p.life > 0) {
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size * 0.7);
            next.push(p);
          }
        }
        ctx.globalAlpha = 1;
        confettiRef.current = next;
      }
    };

    if (powerSaver || motionReduced) {
      drawFrame(0.6, 0.016);
      return;
    }

    let rafId = 0;
    let last = performance.now();
    let elapsed = 0;

    const loop = (now: number) => {
      rafId = window.requestAnimationFrame(loop);
      if (document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      elapsed += dt;
      drawFrame(elapsed, dt);
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [category, activeCityLat, activeCityLon, activeBriefLat, activeBriefLon, powerSaver, motionReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full block"
    />
  );
}

export function LiveMotionShowcase({
  locale,
  snowEnabled,
  snowLevel,
  snowShakeSignal,
  shakeSnowHint,
  powerSaver = false,
  motionReduced = false,
  onNavigateSection,
}: LiveMotionShowcaseProps) {
  const [category, setCategory] = useState<LiveCategoryId>('studio');
  const [cityIdx, setCityIdx] = useState(0);
  const [briefIdx, setBriefIdx] = useState(0);
  const [jokeIdx, setJokeIdx] = useState(0);
  const [easterUnlocked, setEasterUnlocked] = useState(false);
  const [confettiBurst, setConfettiBurst] = useState(0);

  const activeCity = locale.geoScene.cities[cityIdx] ?? locale.geoScene.cities[0];
  const activeBrief = locale.worldScene.briefs[briefIdx] ?? locale.worldScene.briefs[0];
  const activeJoke = locale.humorScene.jokes[jokeIdx % locale.humorScene.jokes.length];

  return (
    <section
      id="live-banners"
      aria-label={locale.sectionTitle}
      className="scroll-mt-20 py-14 sm:py-20 border-b border-slate-200/70 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs font-semibold text-sky-700 dark:text-sky-300 mb-2">
                {locale.sectionKicker}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 dark:text-white text-balance">
                {locale.sectionTitle}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300/95 leading-relaxed">
                {locale.sectionSub}
              </p>
            </div>
          </div>

          {/* 5 Category Tabs */}
          <div
            role="tablist"
            aria-label={locale.sectionTitle}
            className="mt-7 flex gap-2 overflow-x-auto pb-2 no-scrollbar"
          >
            {CATEGORY_ORDER.map((id) => {
              const active = category === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    triggerHaptic(10);
                    playUiSound('tap');
                    setCategory(id);
                  }}
                  className={`smooth-control inline-flex min-h-[40px] shrink-0 items-center rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer border ${
                    active
                      ? 'theme-accent-bg border-transparent bg-blue-600 text-white shadow-sm'
                      : 'border-slate-300/70 bg-white/80 text-slate-700 hover:bg-white dark:border-white/12 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/10'
                  }`}
                >
                  {locale.tabs[id]}
                </button>
              );
            })}
          </div>

          {/* Live Motion Stage Card with Delicate Inner Snow Frost */}
          <div className="relative mt-4">
            <div className="relative overflow-hidden rounded-3xl border border-slate-300/60 bg-[#060B15] text-white shadow-[0_24px_56px_-26px_rgba(15,23,42,0.85)] dark:border-white/15 min-h-[340px]">
              <SnowCap
                enabled={snowEnabled}
                level={snowLevel}
                variant="banner"
                shakeSignal={snowShakeSignal}
                title={shakeSnowHint}
              />
              {/* Live 60 FPS Canvas Layer */}
              <CategoryCanvas
                category={category}
                activeCityLat={activeCity.lat}
                activeCityLon={activeCity.lon}
                activeBriefLat={activeBrief.lat}
                activeBriefLon={activeBrief.lon}
                confettiBurst={confettiBurst}
                powerSaver={powerSaver}
                motionReduced={motionReduced}
              />

              {/* Scene 1: Studio Orbit */}
              {category === 'studio' && (
                <div className="relative z-10 grid grid-cols-1 gap-8 p-6 sm:p-9 lg:grid-cols-12 items-center min-h-[340px]">
                  <div className="lg:col-span-6">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                      {locale.studioScene.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 max-w-xl">
                      {locale.studioScene.subtitle}
                    </p>
                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {locale.studioScene.stats.map((st) => (
                        <div
                          key={st.label}
                          className="rounded-2xl border border-white/10 bg-white/[0.06] px-3.5 py-3 backdrop-blur-sm"
                        >
                          <div className="font-display text-lg sm:text-xl font-semibold text-sky-300">
                            {st.value}
                          </div>
                          <div className="mt-0.5 text-[11px] leading-snug text-slate-300">
                            {st.label}
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 font-mono-tech text-[11px] text-sky-200/80">
                      {locale.studioScene.roadmapLabel}
                    </p>
                  </div>

                  <div className="lg:col-span-6 flex items-center justify-center py-6">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-sky-400/40 bg-[#080E1C]/90 shadow-[0_0_48px_-6px_rgba(56,189,248,0.55)]">
                      <BrandLogo className="h-14 w-14" alt="ZIORDR Studio orbit" />
                    </div>
                  </div>
                </div>
              )}

              {/* Scene 2: Live Apps Preview */}
              {category === 'apps' && (
                <div className="relative z-10 p-6 sm:p-9 min-h-[340px] flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                      {locale.appsScene.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300">
                      {locale.appsScene.subtitle}
                    </p>
                  </div>

                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    {locale.appsScene.items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          triggerHaptic(10);
                          playUiSound('tap');
                          onNavigateSection(item.target);
                        }}
                        className="smooth-control group flex flex-col items-start rounded-2xl border border-white/12 bg-white/[0.06] p-4 text-left backdrop-blur-sm hover:-translate-y-1 hover:border-sky-400/50 hover:bg-white/[0.11] cursor-pointer"
                      >
                        <div className="flex w-full items-center justify-between">
                          {item.id === 'ai' || item.id === 'browser' || item.id === 'files' ? (
                            <AppIconFrame variant={item.id} alt={item.name} size="sm" />
                          ) : item.id === 'learn' ? (
                            <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-gradient-to-br from-emerald-500 to-teal-500 text-white">
                              <Languages className="h-5 w-5" />
                            </div>
                          ) : (
                            <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
                              <PhoneCall className="h-5 w-5" />
                            </div>
                          )}
                          <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-sky-300 smooth-control" />
                        </div>
                        <span className="mt-3 font-mono-tech text-[10px] font-semibold text-sky-300">
                          {item.tag}
                        </span>
                        <span className="mt-0.5 text-sm font-semibold text-white">
                          {item.name}
                        </span>
                        <span className="mt-1 text-[11px] leading-snug text-slate-300">
                          {item.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Scene 3: Geography Rotating Globe */}
              {category === 'geo' && (
                <div className="relative z-10 grid grid-cols-1 gap-6 p-6 sm:p-9 lg:grid-cols-12 items-center min-h-[340px]">
                  <div className="lg:col-span-5">
                    <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold text-emerald-300">
                      <Globe className="h-3.5 w-3.5" />
                      <span>{locale.geoScene.routeLabel}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                      {locale.geoScene.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {locale.geoScene.subtitle}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {locale.geoScene.cities.map((c, idx) => {
                        const active = idx === cityIdx;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => {
                              triggerHaptic(8);
                              playUiSound('tap');
                              setCityIdx(idx);
                            }}
                            className={`smooth-control rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                              active
                                ? 'bg-emerald-500 text-slate-950'
                                : 'bg-white/10 text-white hover:bg-white/20'
                            }`}
                          >
                            {c.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="lg:col-span-7 flex flex-col justify-end lg:items-end min-h-[160px]">
                    <div className="w-full max-w-sm rounded-2xl border border-white/15 bg-[#070D19]/85 p-4 backdrop-blur-md">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-sm font-semibold text-white">
                          <MapPin className="h-4 w-4 text-emerald-300 shrink-0" />
                          <span>
                            {activeCity.name}, {activeCity.country}
                          </span>
                        </div>
                        <span className="font-mono-tech text-[10px] text-sky-300 whitespace-nowrap">
                          {activeCity.coords}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {activeCity.fact}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Scene 4: World & Policy Neutral Briefs */}
              {category === 'world' && (
                <div className="relative z-10 flex min-h-[340px] flex-col justify-between">
                  <div className="p-6 sm:p-9">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold text-sky-300">
                          <Compass className="h-3.5 w-3.5" />
                          <span>{locale.worldScene.tickerLabel}</span>
                        </div>
                        <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                          {locale.worldScene.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-slate-300 max-w-2xl">
                          {locale.worldScene.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {locale.worldScene.briefs.map((b, idx) => {
                        const active = idx === briefIdx;
                        return (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => {
                              triggerHaptic(8);
                              setBriefIdx(idx);
                            }}
                            className={`smooth-control rounded-2xl border p-4 text-left backdrop-blur-sm cursor-pointer ${
                              active
                                ? 'border-emerald-400/60 bg-emerald-500/15'
                                : 'border-white/12 bg-white/[0.05] hover:bg-white/[0.1]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px]">
                              <span className="text-emerald-300 font-semibold">{b.tag}</span>
                              <span className="text-slate-400">{b.region}</span>
                            </div>
                            <div className="mt-2 text-xs font-semibold text-white leading-snug">
                              {b.headline}
                            </div>
                            <div className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
                              {b.summary}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Smooth horizontal news ticker */}
                  <div className="border-t border-white/10 bg-black/45 px-4 py-2.5 overflow-hidden">
                    <div className="ticker-track flex items-center gap-10 whitespace-nowrap font-mono-tech text-[11px] text-sky-200/90">
                      {[...locale.worldScene.ticker, ...locale.worldScene.ticker].map((line, i) => (
                        <span key={`${line}-${i}`} className="inline-flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          <span>{line}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Scene 5: Jokes & Easter Eggs */}
              {category === 'humor' && (
                <div className="relative z-10 p-6 sm:p-9 min-h-[340px] flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold text-amber-300">
                      <Smile className="h-3.5 w-3.5" />
                      <span>{locale.humorScene.slogans[0]} · {locale.humorScene.slogans[1]}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                      {locale.humorScene.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-300">
                      {locale.humorScene.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 rounded-2xl border border-white/15 bg-[#080E1B]/80 p-5 sm:p-6 backdrop-blur-md">
                    <p className="text-base sm:text-lg font-medium text-white leading-relaxed">
                      «{activeJoke}»
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          triggerHaptic(12);
                          playUiSound('tap');
                          setJokeIdx((prev) => (prev + 1) % locale.humorScene.jokes.length);
                        }}
                        className="smooth-control inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 hover:bg-sky-100 cursor-pointer"
                      >
                        <RefreshCw className="h-4 w-4 shrink-0" />
                        <span>{locale.humorScene.nextJokeBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          triggerHaptic(24);
                          playUiSound('success');
                          setEasterUnlocked(true);
                          setConfettiBurst((n) => n + 1);
                        }}
                        className="smooth-control inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-amber-400/50 bg-amber-400/15 px-4 py-2 text-xs sm:text-sm font-semibold text-amber-200 hover:bg-amber-400/25 cursor-pointer"
                      >
                        <Sparkles className="h-4 w-4 shrink-0" />
                        <span>{locale.humorScene.easterBtn}</span>
                      </button>
                    </div>

                    {easterUnlocked && (
                      <div className="mt-4 rounded-xl border border-emerald-400/40 bg-emerald-500/15 p-3.5 text-xs text-emerald-100">
                        <div className="font-semibold">{locale.humorScene.easterFoundTitle}</div>
                        <div className="mt-1 opacity-90">{locale.humorScene.easterFoundText}</div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
