import React from "react";
import { ArcList } from "./ArcList";
import { OPEN_COHORT_SLOTS, ORGANIZER_TEAM } from "../data/club";

export const TeamSection: React.FC = () => {
  return (
    <section
      id="team"
      className="relative z-10 border-t border-slate-200/80 dark:border-zinc-800/80 bg-white/40 dark:bg-zinc-950/50 py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#DC143C] dark:text-[#FF476A]">
              04 · Squad &amp; Leadership
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Chapter Organizers &amp; Guild Leads
            </h2>
          </div>
        </div>

        {/* Reusable <ArcList /> with <OrganizerCard /> and no subtitles */}
        <ArcList
          items={ORGANIZER_TEAM}
          transition="blur"
          imageSide="left"
          imageWidth={310}
          imageAspect={0.634}
          subtitles={false}
          activeColor="#FF476A"
          textColor="#737373"
          ariaLabel="Chapter Organizers"
        />

        {/* Open Cohort '26–27 Blank Roster Strip */}
        <div className="mt-16 pt-12 border-t border-slate-200 dark:border-zinc-800">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#DC143C] dark:text-[#FF476A]">
                Open Cohort &apos;26–27
              </span>
              <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                Upcoming Member Slots
              </h3>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#DC143C]/30 bg-[#DC143C]/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#DC143C] dark:text-[#FF476A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DC143C] dark:bg-[#FF476A] animate-pulse" />
              Announcing Soon
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OPEN_COHORT_SLOTS.map((item) => (
              <article
                key={item.slot}
                className="flex flex-col rounded-[22px] border border-dashed border-slate-300 dark:border-zinc-700 bg-slate-50/70 dark:bg-zinc-900/40 p-4 transition-colors hover:border-[#DC143C]/60 dark:hover:border-[#FF476A]/60"
              >
                <div className="mb-3.5 flex h-[150px] w-full flex-col items-center justify-center rounded-[14px] border border-dashed border-slate-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/60">
                  <svg
                    className="h-9 w-9 text-slate-400 dark:text-zinc-600"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
                  </svg>
                  <span className="mt-2 font-mono text-[10px] uppercase tracking-widest text-slate-400 dark:text-zinc-500">
                    Portrait TBD
                  </span>
                </div>

                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#DC143C] dark:text-[#FF476A]">
                  {item.slot} · {item.guild}
                </span>
                <div className="mt-1.5 text-sm font-semibold text-slate-700 dark:text-zinc-300">
                  {item.role}
                </div>
                <div className="mt-2 h-3 w-2/3 rounded bg-slate-200 dark:bg-zinc-800" />
                <div className="mt-4 flex items-center gap-2 pt-1 font-mono text-[10px] text-slate-400 dark:text-zinc-500">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-dashed border-slate-300 dark:border-zinc-700">
                    GH
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-dashed border-slate-300 dark:border-zinc-700">
                    IN
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-dashed border-slate-300 dark:border-zinc-700">
                    @
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
