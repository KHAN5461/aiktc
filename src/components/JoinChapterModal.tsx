import React, { useState } from "react";
import { PRACTICE_GUILDS } from "../data/club";

interface JoinChapterModalProps {
  open: boolean;
  onClose: () => void;
}

export const JoinChapterModal: React.FC<JoinChapterModalProps> = ({ open, onClose }) => {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("Computer Engineering");
  const [guild, setGuild] = useState(PRACTICE_GUILDS[0].name);
  const [github, setGithub] = useState("");
  const [issuedPass, setIssuedPass] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const code = `AIKTC-26-${Math.floor(100 + Math.random() * 899)}`;
    setIssuedPass(code);
  };

  const handleResetAndClose = () => {
    setIssuedPass(null);
    setName("");
    setGithub("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Join HWI x AIKTC Chapter"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-3">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#DC143C] dark:text-[#FF476A]">
            Cohort 2026–27 · Application
          </span>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close application modal"
            className="text-sm font-bold text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
          >
            ✕
          </button>
        </div>

        {!issuedPass ? (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                Join HWI × AIKTC
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                Pick your primary Practice Guild to reserve your orientation pass.
              </p>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ayesha Khan"
                className="w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-[#DC143C] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-1.5">
                  Department
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-2.5 text-xs text-slate-900 dark:text-white focus:border-[#DC143C] focus:outline-none"
                >
                  <option>Computer Engineering</option>
                  <option>AI &amp; Data Science</option>
                  <option>IT / Cyber</option>
                  <option>Other AIKTC</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-1.5">
                  Practice Guild
                </label>
                <select
                  value={guild}
                  onChange={(e) => setGuild(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-2.5 text-xs text-slate-900 dark:text-white focus:border-[#DC143C] focus:outline-none"
                >
                  {PRACTICE_GUILDS.map((g) => (
                    <option key={g.id}>{g.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-1.5">
                GitHub Handle (Optional)
              </label>
              <input
                type="text"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                placeholder="@username"
                className="w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3.5 py-2.5 font-mono text-xs text-slate-900 dark:text-white focus:border-[#DC143C] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#DC143C] py-3 text-sm font-semibold text-white hover:bg-[#be1134] transition-colors cursor-pointer"
            >
              Generate Chapter Pass →
            </button>
          </form>
        ) : (
          <div className="mt-5 rounded-2xl border border-[#DC143C]/30 bg-[#DC143C]/10 p-5 text-center">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#DC143C] dark:text-[#FF476A]">
              Orientation Pass Reserved
            </span>
            <h4 className="mt-2 text-xl font-bold text-slate-950 dark:text-white">
              {name}
            </h4>
            <p className="mt-1 text-xs text-slate-600 dark:text-zinc-300">
              {department} · {guild}
            </p>
            <div className="mt-4 rounded-xl bg-white dark:bg-zinc-950 px-4 py-3 font-mono text-sm font-bold tracking-widest text-[#DC143C] dark:text-[#FF476A]">
              {issuedPass}
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-4 w-full rounded-xl border border-slate-300 dark:border-zinc-700 py-2 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-white/60 dark:hover:bg-zinc-800 cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
