import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ROADMAP_PHASES } from "../data/club";

gsap.registerPlugin(ScrollTrigger);

interface RoadmapSectionProps {
  prefersReducedMotion: boolean;
}

export const RoadmapSection: React.FC<RoadmapSectionProps> = ({ prefersReducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );

      gsap.from("[data-roadmap-card]", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="roadmap"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-5xl px-6 py-24 lg:px-10"
    >
      <div className="mb-14">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#DC143C] dark:text-[#FF476A]">
          03 · Semester Roadmap
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
          From Orientation to Flagship Hackathon
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
          Four cohort milestones designed to take every AIKTC member from first PR to Demo Day.
        </p>
      </div>

      <div className="relative pl-8 sm:pl-12">
        {/* Background Rail */}
        <div className="absolute top-2 bottom-2 left-3 sm:left-4 w-px bg-slate-200 dark:bg-zinc-800" />
        {/* Scroll-Scrubbed Crimson Progress Rail */}
        <div
          ref={lineRef}
          className="absolute top-2 bottom-2 left-3 sm:left-4 w-[2px] origin-top bg-gradient-to-b from-[#DC143C] via-[#FF476A] to-rose-400"
        />

        <div className="space-y-8">
          {ROADMAP_PHASES.map((phase) => (
            <article
              key={phase.step}
              data-roadmap-card
              className="relative rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/75 p-6 backdrop-blur-md transition-colors hover:border-[#DC143C]/50 dark:hover:border-[#FF476A]/50"
            >
              {/* Node Dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-[26px] sm:-left-[38px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                  phase.status === "ACTIVE"
                    ? "border-[#DC143C] bg-[#DC143C] shadow-[0_0_12px_rgba(220,20,60,0.6)]"
                    : "border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950"
                }`}
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[#DC143C] dark:text-[#FF476A]">
                    PHASE {phase.step}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">
                    {phase.window}
                  </span>
                </div>

                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                    phase.status === "ACTIVE"
                      ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                      : phase.status === "FINALE"
                      ? "bg-[#DC143C]/15 text-[#DC143C] dark:text-[#FF476A]"
                      : "bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"
                  }`}
                >
                  {phase.status}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-bold text-slate-950 dark:text-white">
                {phase.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                {phase.summary}
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/70 px-3 py-1.5 font-mono text-[11px] text-slate-700 dark:text-zinc-300">
                <span className="text-[#DC143C] dark:text-[#FF476A]">↳</span>
                Deliverable: {phase.deliverable}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
