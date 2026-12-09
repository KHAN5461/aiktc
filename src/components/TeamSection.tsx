import React from "react";
import { ArcList } from "./ArcList";
import { ORGANIZER_TEAM } from "../data/club";

export const TeamSection: React.FC = () => {
  return (
    <section
      id="team"
      className="relative z-10 border-t border-slate-200/80 dark:border-zinc-800/80 bg-white/40 dark:bg-zinc-950/50 py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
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
          gap={72}
          subtitles={false}
          activeColor="#FF476A"
          textColor="#737373"
          ariaLabel="Chapter Organizers"
        />
      </div>
    </section>
  );
};
