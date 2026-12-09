import React, { useEffect, useMemo, useRef, useState } from "react";

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenVerify: () => void;
  onOpenJoin: () => void;
  scrollProgress: number;
  prefersReducedMotion: boolean;
}

interface ShatterParticle {
  nx: number;
  ny: number;
  txNorm: number;
  tyNorm: number;
  seed: number;
  size: number;
  isCrimson: boolean;
  arcX: number;
  arcY: number;
}

const TOP_NAV_LINKS = [
  { label: "Hackathons", href: "#hero" },
  { label: "Chapters", href: "#manifesto" },
  { label: "Tracks", href: "#team" },
  { label: "Mentors", href: "#team" },
  { label: "Schedule", href: "#ledger" },
] as const;

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "team", label: "Team" },
  { id: "ledger", label: "FAQ" },
] as const;

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export const Navbar: React.FC<NavbarProps> = ({
  isDark,
  onToggleTheme,
  onOpenVerify,
  onOpenJoin,
  scrollProgress,
  prefersReducedMotion,
}) => {
  const topBarRef = useRef<HTMLElement>(null);
  const dockRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [morph, setMorph] = useState(0);

  // Deterministic particle pool for the shatter -> reform bridge
  const particles = useMemo<ShatterParticle[]>(() => {
    const count = 340;
    return Array.from({ length: count }, (_, i) => {
      const seed = ((i * 9301 + 49297) % 233280) / 233280;
      const seed2 = ((i * 4253 + 17389) % 233280) / 233280;
      const seed3 = ((i * 7919 + 104729) % 233280) / 233280;
      return {
        nx: (i % 68) / 67,
        ny: Math.floor(i / 68) / 5,
        txNorm: seed2,
        tyNorm: (i % 17) / 16,
        seed,
        size: 1.8 + seed3 * 2.2,
        isCrimson: i % 3 !== 0,
        arcX: (seed - 0.5) * 260,
        arcY: 70 + seed2 * 190,
      };
    });
  }, []);

  // Compute scroll-scrubbed morph progress (0 = top navbar, 1 = left icon dock)
  useEffect(() => {
    const updateMorph = () => {
      const startY = 40;
      const endY = Math.max(300, window.innerHeight * 0.58);
      const next = clamp((window.scrollY - startY) / (endY - startY), 0, 1);
      setMorph(next);
    };

    updateMorph();
    window.addEventListener("scroll", updateMorph, { passive: true });
    window.addEventListener("resize", updateMorph, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateMorph);
      window.removeEventListener("resize", updateMorph);
    };
  }, []);

  // Render scroll-scrubbed pixel shatter & reform canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (canvas.width !== Math.floor(vw * dpr) || canvas.height !== Math.floor(vh * dpr)) {
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);

    // Only draw particles during the shatter/reform transition window
    if (morph <= 0.02 || morph >= 0.98) return;

    const topRect = topBarRef.current?.getBoundingClientRect() ?? {
      left: 0,
      top: 0,
      width: vw,
      height: 72,
    };
    const dockRect = dockRef.current?.getBoundingClientRect() ?? {
      left: vw < 768 ? vw / 2 - 120 : 20,
      top: vw < 768 ? vh - 68 : vh / 2 - 140,
      width: vw < 768 ? 240 : 52,
      height: vw < 768 ? 52 : 280,
    };

    const inkColor = isDark ? "244, 244, 245" : "15, 23, 42";
    const crimsonColor = isDark ? "255, 71, 106" : "220, 20, 60";

    for (const p of particles) {
      // Stagger each pixel slightly so the shatter feels organic
      const localT = clamp((morph - p.seed * 0.22) / 0.78, 0, 1);
      const t = easeInOutCubic(localT);

      const sx = topRect.left + 24 + p.nx * Math.max(40, topRect.width - 48);
      const sy = topRect.top + 14 + p.ny * Math.max(20, topRect.height - 28);

      const ex = dockRect.left + 8 + p.txNorm * Math.max(24, dockRect.width - 16);
      const ey = dockRect.top + 10 + p.tyNorm * Math.max(24, dockRect.height - 20);

      // Quadratic Bezier arc so pixels swirl out into the viewport before coalescing
      const cx = (sx + ex) * 0.5 + p.arcX;
      const cy = (sy + ey) * 0.5 + p.arcY;
      const inv = 1 - t;
      const x = inv * inv * sx + 2 * inv * t * cx + t * t * ex;
      const y = inv * inv * sy + 2 * inv * t * cy + t * t * ey;

      // Bell-curve visibility peaking mid-flight
      const alpha = Math.sin(morph * Math.PI) * (0.55 + p.seed * 0.45);
      if (alpha <= 0.02) continue;

      if (p.isCrimson) {
        ctx.shadowColor = `rgba(${crimsonColor}, 0.65)`;
        ctx.shadowBlur = 6;
        ctx.fillStyle = `rgba(${crimsonColor}, ${alpha.toFixed(3)})`;
      } else {
        ctx.shadowBlur = 0;
        ctx.fillStyle = `rgba(${inkColor}, ${(alpha * 0.85).toFixed(3)})`;
      }

      ctx.fillRect(x - p.size * 0.5, y - p.size * 0.5, p.size, p.size);
    }

    ctx.shadowBlur = 0;
  }, [isDark, morph, particles, prefersReducedMotion]);

  const topOpacity = prefersReducedMotion
    ? morph < 0.5
      ? 1
      : 0
    : clamp(1 - morph * 3.2, 0, 1);

  const dockOpacity = prefersReducedMotion
    ? morph >= 0.5
      ? 1
      : 0
    : clamp((morph - 0.68) / 0.32, 0, 1);

  const renderSectionIcon = (id: string) => {
    if (id === "hero") {
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z" />
        </svg>
      );
    }
    if (id === "team") {
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="7" r="3.5" />
          <path d="M2.5 20c0-3.5 2.9-5.5 6.5-5.5s6.5 2 6.5 5.5" />
          <circle cx="17" cy="8.5" r="2.5" />
          <path d="M16.5 14.5c2.6.4 4.5 2 4.5 5.5" />
        </svg>
      );
    }
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.8-2.5 2.2-2.5 4" />
        <circle cx="12" cy="17" r="0.5" fill="currentColor" />
      </svg>
    );
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-slate-900/10 dark:bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#BE123C] via-[#DC143C] to-[#FF476A] transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#DC143C] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {/* Scroll-Scrubbed Pixel Shatter Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 h-full w-full"
      />

      {/* 1. Ditto HWI Top Navigation Bar (Hero State) */}
      <header
        ref={topBarRef}
        style={{
          opacity: topOpacity,
          transform: `translate3d(0, ${(-morph * 18).toFixed(1)}px, 0)`,
          pointerEvents: topOpacity > 0.25 ? "auto" : "none",
        }}
        className="sticky top-0 z-40 will-change-[opacity,transform]"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-10 py-5">
          <a href="#hero" className="flex items-center gap-2.5 text-slate-950 dark:text-white group">
            <svg
              className="w-6 h-6 transition-transform duration-300 group-hover:scale-110"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M14 3L25 22H18.5L14 14L9.5 22H3L14 3Z" fill="currentColor" />
              <circle cx="14" cy="21" r="2.2" fill="#e11d48" />
            </svg>
            <span className="text-sm font-semibold tracking-tight">HWI</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-600 dark:text-zinc-400">
            {TOP_NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-slate-950 dark:hover:text-white transition"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle dark mode"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/70 dark:border-white/15 bg-white/80 dark:bg-zinc-900/80 text-slate-700 dark:text-zinc-300 hover:border-rose-500 transition-colors cursor-pointer"
            >
              {isDark ? (
                <svg className="h-3.5 w-3.5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg className="h-3.5 w-3.5 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenJoin}
              className="px-4 py-1.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-zinc-950 text-xs font-semibold transition shadow-sm cursor-pointer"
            >
              Register Now
            </button>
          </div>
        </div>
      </header>

      {/* 2. Reformed Left-Side Floating Icon Dock (Bottom Icon Bar on Mobile) */}
      <nav
        ref={dockRef}
        aria-label="Floating icon navigation"
        style={{
          opacity: dockOpacity,
          transform: `scale(${(0.92 + dockOpacity * 0.08).toFixed(3)})`,
          pointerEvents: dockOpacity > 0.35 ? "auto" : "none",
        }}
        className="fixed bottom-4 left-1/2 -translate-x-1/2 md:bottom-auto md:left-5 md:top-1/2 md:-translate-y-1/2 md:translate-x-0 z-40 flex flex-row md:flex-col items-center gap-2 md:gap-1.5 rounded-full border border-slate-200/80 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-2 md:p-1.5 shadow-2xl backdrop-blur-xl will-change-[opacity,transform]"
      >
        {SECTIONS.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            onClick={
              sec.id === "hero"
                ? (e) => {
                    e.preventDefault();
                    window.scrollTo({
                      top: 0,
                      behavior: prefersReducedMotion ? "auto" : "smooth",
                    });
                  }
                : undefined
            }
            aria-label={sec.label}
            className="group relative flex h-9 w-9 items-center justify-center rounded-full text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 hover:text-[#DC143C] dark:hover:text-[#FF476A] transition-colors"
          >
            {renderSectionIcon(sec.id)}
            <span className="pointer-events-none hidden md:block absolute left-12 whitespace-nowrap rounded-md border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-900 dark:text-zinc-100 opacity-0 shadow-md transition-opacity group-hover:opacity-100">
              {sec.label}
            </span>
          </a>
        ))}

        <div className="mx-0.5 h-5 w-px md:mx-0 md:my-0.5 md:h-px md:w-5 bg-slate-200 dark:bg-zinc-800" />

        {/* Theme Toggle Icon */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle dark mode"
          className="group relative flex h-9 w-9 items-center justify-center rounded-full text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          {isDark ? (
            <svg className="h-4 w-4 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          ) : (
            <svg className="h-4 w-4 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
          <span className="pointer-events-none hidden md:block absolute left-12 whitespace-nowrap rounded-md border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-900 dark:text-zinc-100 opacity-0 shadow-md transition-opacity group-hover:opacity-100">
            Theme
          </span>
        </button>

        {/* Verify Record Icon */}
        <button
          type="button"
          onClick={onOpenVerify}
          aria-label="Verify Chapter Record"
          className="group relative flex h-9 w-9 items-center justify-center rounded-full text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 hover:text-[#DC143C] dark:hover:text-[#FF476A] transition-colors cursor-pointer"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
          <span className="pointer-events-none hidden md:block absolute left-12 whitespace-nowrap rounded-md border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-900 dark:text-zinc-100 opacity-0 shadow-md transition-opacity group-hover:opacity-100">
            Verify
          </span>
        </button>

        {/* Join Chapter Icon */}
        <button
          type="button"
          onClick={onOpenJoin}
          aria-label="Join Chapter"
          className="group relative flex h-9 w-9 items-center justify-center rounded-full bg-[#DC143C] text-white hover:bg-[#be1134] transition-colors cursor-pointer"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span className="pointer-events-none hidden md:block absolute left-12 whitespace-nowrap rounded-md border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-900 dark:text-zinc-100 opacity-0 shadow-md transition-opacity group-hover:opacity-100">
            Join
          </span>
        </button>
      </nav>
    </>
  );
};
