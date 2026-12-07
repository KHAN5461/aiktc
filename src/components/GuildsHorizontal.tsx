import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRACTICE_GUILDS } from "../data/club";

gsap.registerPlugin(ScrollTrigger);

interface GuildsHorizontalProps {
  prefersReducedMotion: boolean;
}

export const GuildsHorizontal: React.FC<GuildsHorizontalProps> = ({ prefersReducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(1);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      if (!track) return;
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 160);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.8,
          start: "top top",
          end: () => `+=${Math.max(600, getScrollAmount())}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              PRACTICE_GUILDS.length,
              Math.max(1, Math.round(self.progress * (PRACTICE_GUILDS.length - 1)) + 1)
            );
            setActiveSlide(idx);
          },
        },
      });
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="guilds"
      ref={sectionRef}
      className="relative z-10 overflow-hidden border-y border-slate-200/80 dark:border-zinc-800/80 bg-white/50 dark:bg-zinc-950/60 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#DC143C] dark:text-[#FF476A]">
              02 · Tracks Pipeline
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Four Practice Guilds
            </h2>
          </div>
          <div className="hidden lg:flex items-center gap-3 font-mono text-xs text-slate-500 dark:text-zinc-400">
            <span>SCROLL TO INSPECT</span>
            <span className="rounded-full border border-slate-300 dark:border-zinc-700 px-3 py-1 font-semibold text-[#DC143C] dark:text-[#FF476A]">
              0{activeSlide} / 0{PRACTICE_GUILDS.length}
            </span>
          </div>
        </div>

        {/* Horizontal Track on Desktop (>= 1024px), Responsive Grid on Mobile/Tablet */}
        <div
          ref={trackRef}
          className="grid gap-6 sm:grid-cols-2 lg:flex lg:w-max lg:flex-nowrap lg:gap-8"
        >
          {PRACTICE_GUILDS.map((guild) => (
            <article
              key={guild.id}
              className="group relative flex w-full flex-col justify-between rounded-[24px] border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/85 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#DC143C]/60 dark:hover:border-[#FF476A]/60 lg:w-[420px] lg:shrink-0"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#DC143C] dark:text-[#FF476A]">
                    {guild.index} / GUILD
                  </span>
                  <span className="rounded-full border border-slate-200 dark:border-zinc-700 px-2.5 py-0.5 font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                    {guild.leadRole}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                  {guild.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-500 dark:text-zinc-400">
                  {guild.tagline}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {guild.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-200 dark:border-zinc-800">
                <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                  Output: {guild.deliverable}
                </div>
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {guild.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-slate-100 dark:bg-zinc-800 px-3 py-1 text-slate-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
