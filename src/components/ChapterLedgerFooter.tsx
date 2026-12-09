import React, { useState } from "react";
import { CHAPTER_FAQS, CHAPTER_RECORDS, CLUB_META } from "../data/club";
import ParticleText from "./ParticleText";

interface ChapterLedgerFooterProps {
  verifyOpen: boolean;
  onCloseVerify: () => void;
  onOpenVerify: () => void;
}

export const ChapterLedgerFooter: React.FC<ChapterLedgerFooterProps> = ({
  verifyOpen,
  onCloseVerify,
  onOpenVerify,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [recordInput, setRecordInput] = useState("");
  const [recordResult, setRecordResult] = useState<{ ok: boolean; text: string } | null>(null);

  const handleVerify = () => {
    const key = recordInput.trim().toUpperCase();
    if (CHAPTER_RECORDS[key]) {
      setRecordResult({ ok: true, text: `✓ ${CHAPTER_RECORDS[key]}` });
    } else {
      setRecordResult({
        ok: false,
        text: "Record not found. Try HWI-2026-001, AIKTC-TP-04, or AIKTC-NF-02.",
      });
    }
  };

  return (
    <>
      {/* 05 · FAQ & Record Verification */}
      <section id="ledger" className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:px-10">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#DC143C] dark:text-[#FF476A]">
              05 · Chapter Ledger &amp; FAQ
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Common Questions
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenVerify}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2 font-mono text-xs font-semibold text-slate-800 dark:text-zinc-200 hover:border-[#DC143C] hover:text-[#DC143C] dark:hover:text-[#FF476A] transition-colors cursor-pointer"
          >
            Verify Chapter Pass →
          </button>
        </div>

        <div className="space-y-3">
          {CHAPTER_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm sm:text-base font-semibold text-slate-900 dark:text-zinc-100 hover:text-[#DC143C] dark:hover:text-[#FF476A] transition-colors cursor-pointer"
                >
                  <span>
                    <span className="mr-3 font-mono text-xs text-[#DC143C] dark:text-[#FF476A]">
                      0{idx + 1}
                    </span>
                    {item.q}
                  </span>
                  <span className="font-mono text-lg text-[#DC143C] dark:text-[#FF476A]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-slate-200 dark:border-zinc-800 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Oversized Wordmark Footer */}
      <footer className="relative z-10 mx-auto max-w-6xl border-t border-slate-200 dark:border-zinc-800 px-6 pt-12 pb-10 lg:px-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-500 dark:text-zinc-400">
          <span>{CLUB_META.brandFull}</span>
          <span>
            Cohort {CLUB_META.cohort} · {CLUB_META.coordinates}
          </span>
        </div>
        <div className="mt-6">
          <ParticleText
            text="Hack With India"
            highlightColor="#DC143C"
            fontSize="clamp(2.6rem, 10vw, 7.5rem)"
            fontWeight={800}
            particleSize={2}
            density={4}
            intro="gather"
            clickBurst
            className="h-[240px] sm:h-[280px] text-slate-900 dark:text-zinc-100"
          />
        </div>
      </footer>

      {/* Verify Record Modal */}
      {verifyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Verify Chapter Record"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#DC143C] dark:text-[#FF476A]">
                Open Chapter Records
              </span>
              <button
                type="button"
                onClick={onCloseVerify}
                aria-label="Close modal"
                className="text-sm font-bold text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-950 dark:text-white">
              Verify Member or Event Pass
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
              Try sample IDs:{" "}
              <code className="font-mono text-[#DC143C] dark:text-[#FF476A]">HWI-2026-001</code> or{" "}
              <code className="font-mono text-[#DC143C] dark:text-[#FF476A]">AIKTC-TP-04</code>
            </p>
            <div className="mt-4 flex gap-2">
              <input
                type="text"
                value={recordInput}
                onChange={(e) => setRecordInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleVerify();
                }}
                placeholder="Enter Record ID..."
                className="flex-1 rounded-xl border border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3.5 py-2 font-mono text-xs text-slate-900 dark:text-white focus:border-[#DC143C] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleVerify}
                className="rounded-xl bg-[#DC143C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#be1134] transition-colors cursor-pointer"
              >
                Check
              </button>
            </div>
            {recordResult && (
              <div
                className={`mt-4 rounded-xl border p-3 text-xs ${
                  recordResult.ok
                    ? "border-[#DC143C]/30 bg-[#DC143C]/10 font-medium text-[#DC143C] dark:text-[#FF476A]"
                    : "border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 text-slate-600 dark:text-zinc-400"
                }`}
              >
                {recordResult.text}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
