import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ChapterMomentumGraphProps {
  prefersReducedMotion: boolean;
}

interface MilestoneNode {
  id: string;
  phase: string;
  title: string;
  metric: string;
  detail: string;
  x: number;
  y: number;
}

const MILESTONES: MilestoneNode[] = [
  {
    id: "orientation",
    phase: "01 · MONTH 01",
    title: "Chapter Orientation",
    metric: "120+ Builders",
    detail: "AIKTC Auditorium kickoff, Git workflow onboarding & 4-guild squad matching.",
    x: 80,
    y: 205,
  },
  {
    id: "ideathon",
    phase: "02 · MONTH 02",
    title: "Campus Ideathon",
    metric: "45 Squads",
    detail: "48-hour problem discovery sprint with alumni & industry architecture critiques.",
    x: 270,
    y: 155,
  },
  {
    id: "sprints",
    phase: "03 · MONTHS 03–04",
    title: "Weekly Guild Sprints",
    metric: "80+ Shipped PRs",
    detail: "Hands-on weekend labs shipping full-stack APIs, AI agents, and cloud deploys.",
    x: 470,
    y: 95,
  },
  {
    id: "hackathon",
    phase: "04 · MONTH 05",
    title: "Flagship Hackathon",
    metric: "500+ Hackers",
    detail: "36-hour HWI × AIKTC National Hackathon, live Demo Day & verified records.",
    x: 680,
    y: 42,
  },
];

const CURVE_PATH =
  "M 80 205 C 145 190, 205 170, 270 155 C 335 140, 405 118, 470 95 C 540 70, 610 54, 680 42";
const AREA_PATH = `${CURVE_PATH} L 680 240 L 80 240 Z`;

export const ChapterMomentumGraph: React.FC<ChapterMomentumGraphProps> = ({
  prefersReducedMotion,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const areaRef = useRef<SVGPathElement>(null);
  const [activeIdx, setActiveIdx] = useState(3);

  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;

    const totalLen = pathEl.getTotalLength();
    if (prefersReducedMotion) {
      pathEl.style.strokeDasharray = "none";
      pathEl.style.strokeDashoffset = "0";
      if (areaRef.current) areaRef.current.style.opacity = "1";
      return;
    }

    pathEl.style.strokeDasharray = String(totalLen);
    pathEl.style.strokeDashoffset = String(totalLen);

    const ctx = gsap.context(() => {
      gsap.to(pathEl, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          end: "bottom 72%",
          scrub: 0.6,
        },
      });

      if (areaRef.current) {
        gsap.fromTo(
          areaRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              end: "bottom 72%",
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const current = MILESTONES[activeIdx];

  return (
    <section
      id="momentum"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-6xl px-6 py-20 lg:px-10"
    >
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#DC143C] dark:text-[#FF476A]">
            03 · Cohort Velocity &amp; Animation Graph
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            From First PR to Flagship Demo Day
          </h2>
        </div>
        <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">
          Tap or hover nodes to inspect milestones
        </span>
      </div>

      <div className="grid items-center gap-8 rounded-[26px] border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/60 p-6 sm:p-8 backdrop-blur-xl lg:grid-cols-12">
        {/* Left: Scroll-Scrubbed SVG Spline Graph */}
        <div className="lg:col-span-8">
          <svg
            viewBox="0 0 760 260"
            className="w-full h-auto overflow-visible"
            role="img"
            aria-label="Chapter cohort momentum graph across 4 milestones"
          >
            <defs>
              <linearGradient id="crimsonAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e11d48" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#e11d48" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Subtle Horizontal Telemetry Grid */}
            {[60, 120, 180, 230].map((y) => (
              <line
                key={y}
                x1="40"
                y1={y}
                x2="720"
                y2={y}
                stroke="currentColor"
                className="text-slate-200 dark:text-zinc-800"
                strokeDasharray="4 6"
                strokeWidth="1"
              />
            ))}

            {/* Area Fill */}
            <path ref={areaRef} d={AREA_PATH} fill="url(#crimsonAreaGrad)" />

            {/* Scrubbed Crimson Curve */}
            <path
              ref={pathRef}
              d={CURVE_PATH}
              fill="none"
              stroke="#e11d48"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Interactive Milestone Nodes */}
            {MILESTONES.map((node, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <g
                  key={node.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.title}: ${node.metric}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIdx(idx);
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  {isSelected && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="16"
                      fill="#e11d48"
                      fillOpacity="0.18"
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 7.5 : 5.5}
                    fill={isSelected ? "#ff476a" : "#ffffff"}
                    stroke="#e11d48"
                    strokeWidth="2.5"
                  />
                  <text
                    x={node.x}
                    y="252"
                    textAnchor="middle"
                    className={`font-mono text-[11px] ${
                      isSelected
                        ? "fill-[#e11d48] dark:fill-[#ff476a] font-bold"
                        : "fill-slate-400 dark:fill-zinc-500"
                    }`}
                  >
                    0{idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right: Active Milestone Telemetry Card */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950/80 p-6">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#DC143C] dark:text-[#FF476A]">
              {current.phase}
            </span>
            <div className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              {current.metric}
            </div>
            <h3 className="mt-1 text-base font-bold text-slate-800 dark:text-zinc-200">
              {current.title}
            </h3>
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
              {current.detail}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-1.5 pt-4 border-t border-slate-200 dark:border-zinc-800">
            {MILESTONES.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Select ${m.title}`}
                className={`h-1.5 flex-1 rounded-full transition-colors cursor-pointer ${
                  idx === activeIdx
                    ? "bg-[#DC143C]"
                    : "bg-slate-200 dark:bg-zinc-800 hover:bg-rose-400/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
