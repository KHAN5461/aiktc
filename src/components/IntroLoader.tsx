import React, { useEffect, useState } from "react";

interface IntroLoaderProps {
  prefersReducedMotion: boolean;
}

export const IntroLoader: React.FC<IntroLoaderProps> = ({ prefersReducedMotion }) => {
  const [progress, setProgress] = useState(prefersReducedMotion ? 100 : 0);
  const [done, setDone] = useState(prefersReducedMotion);
  const [hidden, setHidden] = useState(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let frame = 0;
    const start = performance.now();
    const duration = 620;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 120);
        setTimeout(() => setHidden(true), 700);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [prefersReducedMotion]);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#07070B] px-6 py-8 text-zinc-100 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] sm:px-10 ${
        done ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-zinc-500">
        <span>HWI × AIKTC · NEW PANVEL</span>
        <span>COHORT 2026–27</span>
      </div>

      <div className="my-auto flex flex-col items-start">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#DC143C] animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF476A]">
            Initializing Launch Studio
          </span>
        </div>
        <div className="mt-4 text-4xl font-extrabold tracking-tighter sm:text-6xl">
          Hack With India <span className="text-[#DC143C]">×</span> AIKTC
        </div>
      </div>

      <div className="flex items-end justify-between border-t border-zinc-800 pt-5">
        <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
          Build Pipeline Ready
        </span>
        <span className="font-mono text-3xl font-bold tabular-nums text-white sm:text-5xl">
          {String(progress).padStart(3, "0")}%
        </span>
      </div>
    </div>
  );
};
