import React, { useState } from "react";
import { CLUB_PROJECTS, type ProjectIdeaItem } from "../data/club";

const FILTERS = ["All", "AI & Agents", "Full-Stack", "Open Source"] as const;

export const ProjectsBento: React.FC = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selected, setSelected] = useState<ProjectIdeaItem | null>(null);

  const visibleProjects =
    filter === "All"
      ? CLUB_PROJECTS
      : CLUB_PROJECTS.filter((p) => p.category === filter);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="projects" className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#DC143C] dark:text-[#FF476A]">
            02.5 · Ideation &amp; Shipped Vault
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Built by AIKTC Squads
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
            Click any card to inspect its architecture, stack, and chapter build status.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                filter === tab
                  ? "border-[#DC143C] bg-[#DC143C] text-white"
                  : "border-slate-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:border-[#DC143C]/60"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            onMouseMove={handleMouseMove}
            onClick={() => setSelected(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelected(project);
              }
            }}
            className={`group relative overflow-hidden rounded-[24px] border border-slate-200 dark:border-zinc-800 bg-white/85 dark:bg-zinc-900/75 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#DC143C]/60 dark:hover:border-[#FF476A]/60 cursor-pointer ${
              project.span === "wide" ? "md:col-span-7" : "md:col-span-5"
            }`}
          >
            {/* Cursor-tracked crimson spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(220, 20, 60, 0.14), transparent 75%)",
              }}
            />

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#DC143C] dark:text-[#FF476A]">
                    {project.guild} · {project.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                      project.status === "SHIPPED"
                        ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                        : project.status === "SPRINTING"
                        ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                        : "bg-[#DC143C]/15 text-[#DC143C] dark:text-[#FF476A]"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-950 dark:text-white group-hover:text-[#DC143C] dark:group-hover:text-[#FF476A] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 dark:border-zinc-800 pt-4">
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-slate-100 dark:bg-zinc-800 px-2.5 py-0.5 text-slate-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-xs font-semibold text-[#DC143C] dark:text-[#FF476A]">
                  Inspect →
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Architecture Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#DC143C] dark:text-[#FF476A]">
                {selected.guild} · {selected.status}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="text-sm font-bold text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>
            <h3 className="mt-4 text-2xl font-bold text-slate-950 dark:text-white">
              {selected.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
              {selected.summary}
            </p>
            <div className="mt-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 p-4 font-mono text-xs text-slate-700 dark:text-zinc-300">
              <div className="mb-1 text-[10px] uppercase tracking-wider text-[#DC143C] dark:text-[#FF476A]">
                Architecture Note
              </div>
              {selected.architecture}
            </div>
            <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
              {selected.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-slate-200 dark:border-zinc-700 px-3 py-1 text-slate-700 dark:text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
