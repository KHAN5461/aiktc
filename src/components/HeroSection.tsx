import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  prefersReducedMotion: boolean;
  onOpenJoin: () => void;
}

const PILLAR_HEIGHTS = [
  "98%",
  "88%",
  "76%",
  "64%",
  "52%",
  "44%",
  "44%",
  "52%",
  "64%",
  "76%",
  "88%",
  "98%",
];

const LINE_1 = "We build the high";
const LINE_ITALIC = "performing";
const LINE_END = "builders.";

export const HeroSection: React.FC<HeroSectionProps> = ({
  prefersReducedMotion,
  onOpenJoin,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  const [typedCount, setTypedCount] = useState(
    prefersReducedMotion ? LINE_1.length + LINE_ITALIC.length + LINE_END.length : 0
  );

  const totalChars = LINE_1.length + LINE_ITALIC.length + LINE_END.length;

  // Typing headline reveal on mount
  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedCount(totalChars);
      return;
    }

    let idx = 0;
    setTypedCount(0);
    const id = setInterval(() => {
      idx += 1;
      setTypedCount(idx);
      if (idx >= totalChars) clearInterval(id);
    }, 26);

    return () => clearInterval(id);
  }, [prefersReducedMotion, totalChars]);

  // GSAP entrance & scroll-scrubbed pillar parallax
  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-crimson-pillar]", {
        scaleY: 0,
        transformOrigin: "bottom",
        duration: 1.05,
        stagger: { amount: 0.5, from: "center" },
        ease: "expo.out",
      });

      gsap.from("[data-hero-stagger]", {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
      });

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -26,
          opacity: 0.65,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (pillarsRef.current) {
        gsap.to(pillarsRef.current, {
          y: 36,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const l1Text = LINE_1.slice(0, Math.min(typedCount, LINE_1.length));
  const italicText =
    typedCount > LINE_1.length
      ? LINE_ITALIC.slice(0, Math.min(typedCount - LINE_1.length, LINE_ITALIC.length))
      : "";
  const endText =
    typedCount > LINE_1.length + LINE_ITALIC.length
      ? LINE_END.slice(0, typedCount - LINE_1.length - LINE_ITALIC.length)
      : "";

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative z-10 flex min-h-[calc(100svh-72px)] w-full flex-col items-center justify-center overflow-hidden px-5 py-14 text-center sm:px-8 lg:px-10"
    >
      {/* Crimson Vertical Gradient Pillars */}
      <div
        ref={pillarsRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 grid grid-cols-6 items-end sm:grid-cols-12 will-change-transform"
      >
        {PILLAR_HEIGHTS.map((height, i) => (
          <div
            key={i}
            data-crimson-pillar
            className={`crimson-pillar w-full ${i >= 6 ? "hidden sm:block" : ""}`}
            style={{ height }}
          />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-44 bg-gradient-to-t from-rose-600/35 via-rose-700/10 to-transparent"
      />

      {/* Centered Hero Content */}
      <div
        ref={contentRef}
        className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center"
      >
        {/* Builder Avatar Stack Pill */}
        <div
          data-hero-stagger
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-slate-300/80 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] px-3 py-1.5 backdrop-blur-sm"
        >
          <div className="flex -space-x-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-rose-500 text-[9px] font-bold text-zinc-950 ring-1 ring-black/40">
              A
            </span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-rose-300 to-red-700 text-[9px] font-bold text-white ring-1 ring-black/40">
              R
            </span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-emerald-300 to-teal-600 text-[9px] font-bold text-zinc-950 ring-1 ring-black/40">
              K
            </span>
          </div>
          <span className="pr-0.5 text-[11px] font-medium text-slate-700 dark:text-zinc-300">
            With 10K+ Builders · HWI × AIKTC
          </span>
        </div>

        {/* Typing Display Headline */}
        <h1 className="max-w-3xl text-[clamp(2.5rem,6vw,5.15rem)] font-medium leading-[1.06] tracking-[-0.035em] text-slate-950 dark:text-white">
          <span className="block min-h-[1.15em]">{l1Text}</span>
          <span className="mt-1 block min-h-[1.15em]">
            <span className="font-serif-display italic font-semibold text-rose-600 dark:text-rose-500">
              {italicText}
            </span>
            <span className="ml-2 font-semibold text-slate-950 dark:text-white">
              {endText}
            </span>
            <span className="typing-caret" aria-hidden="true" />
          </span>
        </h1>

        <p
          data-hero-stagger
          className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-slate-600 dark:text-zinc-400"
        >
          24-hour hackathons, open-source sprints, and student developer chapters at{" "}
          <span className="font-semibold text-slate-900 dark:text-zinc-200">
            AIKTC, New Panvel
          </span>
          .
        </p>

        {/* Responsive Touch-Friendly CTAs (min 44px height) */}
        <div
          data-hero-stagger
          className="mt-7 flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center"
        >
          <MagneticButton
            onClick={onOpenJoin}
            className="cta-bevel min-h-[44px] rounded-lg px-6 py-2.5 text-sm font-semibold text-zinc-950 cursor-pointer"
          >
            Connect With Us
          </MagneticButton>

          <MagneticButton
            href="#team"
            className="min-h-[44px] rounded-lg border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-zinc-900/70 px-6 py-2.5 text-sm font-semibold text-slate-900 dark:text-zinc-200 hover:border-rose-500/60"
          >
            Meet Chapter Team
          </MagneticButton>
        </div>

        <a
          data-hero-stagger
          href="#manifesto"
          className="mt-12 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500 dark:text-zinc-400 hover:text-rose-500 transition-colors"
        >
          <span>Scroll to explore</span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
};
