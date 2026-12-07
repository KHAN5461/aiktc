import React, { useState } from "react";
import { MagneticButton } from "./MagneticButton";

interface IdeationForgeProps {
  onOpenJoin: () => void;
}

const DOMAINS = [
  { id: "AI & Agents", guild: "Neural Forge", stack: ["Python", "LangGraph", "RAG"] },
  { id: "Campus Civic", guild: "Tech Pirates", stack: ["React", "TypeScript", "Postgres"] },
  { id: "FinTech", guild: "Tech Pirates", stack: ["Node.js", "Stripe/UPI", "Next.js"] },
  { id: "DevTools", guild: "Cloud & Cyber", stack: ["Docker", "Rust/Go", "CLI"] },
] as const;

const CONSTRAINTS = [
  "36h Offline Sprint",
  "Zero-Cost Edge",
  "Voice-First UX",
  "Open Source",
] as const;

const AUDIENCES = [
  "AIKTC Students",
  "Panvel Commuters",
  "Hackathon Mentors",
  "Indie Developers",
] as const;

const BRIEFS: Record<string, string> = {
  "AI & Agents":
    "Build an autonomous lab & syllabus copilot that turns fragmented PDFs and circular notices into verified, cited study plans.",
  "Campus Civic":
    "Ship a real-time campus shuttle, canteen queue, and auditorium seat-availability tracker built for daily student flow in New Panvel.",
  FinTech:
    "Design a split-expense & micro-grant ledger for student hackathon squads with transparent milestone payouts.",
  DevTools:
    "Create a one-command preview & security-audit CLI that ships containerized hackathon demos with zero config.",
};

export const IdeationForge: React.FC<IdeationForgeProps> = ({ onOpenJoin }) => {
  const [domainIdx, setDomainIdx] = useState(0);
  const [constraintIdx, setConstraintIdx] = useState(0);
  const [audienceIdx, setAudienceIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const domain = DOMAINS[domainIdx];
  const constraint = CONSTRAINTS[constraintIdx];
  const audience = AUDIENCES[audienceIdx];
  const briefText = `${BRIEFS[domain.id]} Tailored for ${audience} under a ${constraint} constraint.`;

  const randomize = () => {
    setDomainIdx(Math.floor(Math.random() * DOMAINS.length));
    setConstraintIdx(Math.floor(Math.random() * CONSTRAINTS.length));
    setAudienceIdx(Math.floor(Math.random() * AUDIENCES.length));
    setCopied(false);
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(
        `[${domain.id} · ${domain.guild}] ${briefText} Stack: ${domain.stack.join(", ")}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="forge" className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#DC143C] dark:text-[#FF476A]">
            03.5 · Live Ideation Forge
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Synthesize a Hackathon Brief
          </h2>
        </div>

        <MagneticButton
          onClick={randomize}
          className="gap-2 rounded-full border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2 font-mono text-xs font-semibold text-slate-800 dark:text-zinc-200 hover:border-[#DC143C] hover:text-[#DC143C] dark:hover:text-[#FF476A] cursor-pointer"
        >
          ↻ Randomize Prompt
        </MagneticButton>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 rounded-[28px] border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/65 p-6 sm:p-10 backdrop-blur-xl">
        {/* Left: Interactive Selectors */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              01 · Pick Domain
            </div>
            <div className="flex flex-wrap gap-2">
              {DOMAINS.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDomainIdx(i)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    domainIdx === i
                      ? "border-[#DC143C] bg-[#DC143C] text-white"
                      : "border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-slate-700 dark:text-zinc-300 hover:border-[#DC143C]/60"
                  }`}
                >
                  {d.id}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              02 · Engineering Constraint
            </div>
            <div className="flex flex-wrap gap-2">
              {CONSTRAINTS.map((c, i) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setConstraintIdx(i)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                    constraintIdx === i
                      ? "border-[#DC143C] bg-[#DC143C]/15 text-[#DC143C] dark:text-[#FF476A] font-semibold"
                      : "border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-slate-600 dark:text-zinc-400 hover:border-[#DC143C]/60"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              03 · Target Audience
            </div>
            <div className="flex flex-wrap gap-2">
              {AUDIENCES.map((a, i) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAudienceIdx(i)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                    audienceIdx === i
                      ? "border-slate-900 dark:border-white bg-slate-900 dark:bg-white text-white dark:text-zinc-950 font-semibold"
                      : "border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 text-slate-600 dark:text-zinc-400 hover:border-slate-400"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Synthesized Brief Output */}
        <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#09090F] p-6">
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#DC143C] dark:text-[#FF476A]">
                GENERATED BRIEF · {domain.guild}
              </span>
              <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                READY TO BUILD
              </span>
            </div>

            <p className="mt-5 font-serif-display italic text-2xl sm:text-3xl leading-snug text-slate-950 dark:text-white">
              &ldquo;{briefText}&rdquo;
            </p>

            <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px]">
              {domain.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-1 text-slate-700 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 dark:border-zinc-800 pt-5">
            <MagneticButton
              onClick={onOpenJoin}
              className="rounded-full bg-[#DC143C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#be1134] cursor-pointer"
            >
              Claim This Track →
            </MagneticButton>
            <button
              type="button"
              onClick={copyBrief}
              className="rounded-full border border-slate-300 dark:border-zinc-700 px-4 py-2.5 font-mono text-xs text-slate-700 dark:text-zinc-300 hover:border-[#DC143C] transition-colors cursor-pointer"
            >
              {copied ? "✓ Copied Brief" : "Copy Brief"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
