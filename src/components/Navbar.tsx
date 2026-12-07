import React from "react";

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenVerify: () => void;
  onOpenJoin: () => void;
  scrollProgress: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  isDark,
  onToggleTheme,
  onOpenVerify,
  onOpenJoin,
  scrollProgress,
}) => {
  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-slate-900/10 dark:bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#BE123C] via-[#DC143C] to-[#FF476A] transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#DC143C] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-200/70 dark:border-zinc-800/80 bg-slate-50/80 dark:bg-[#07070B]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm font-mono text-xs font-semibold tracking-tight text-slate-900 dark:text-white group-hover:border-[#DC143C] transition-colors">
              H<span className="text-[#DC143C] dark:text-[#FF476A]">×</span>A
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                HWI × AIKTC
              </span>
              <span className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-zinc-400">
                New Panvel · 2026
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-zinc-400">
            <a href="#hero" className="hover:text-[#DC143C] dark:hover:text-[#FF476A] transition-colors">
              Home
            </a>
            <a href="#team" className="hover:text-[#DC143C] dark:hover:text-[#FF476A] transition-colors">
              Team
            </a>
            <a href="#ledger" className="hover:text-[#DC143C] dark:hover:text-[#FF476A] transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle dark mode"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:border-[#DC143C] transition-colors cursor-pointer"
            >
              {isDark ? (
                <svg className="h-4 w-4 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg className="h-4 w-4 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenVerify}
              className="hidden sm:inline-flex items-center rounded-full border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-zinc-200 hover:border-[#DC143C] hover:text-[#DC143C] dark:hover:text-[#FF476A] transition-colors cursor-pointer"
            >
              Verify Record
            </button>

            <button
              type="button"
              onClick={onOpenJoin}
              className="inline-flex items-center gap-2 rounded-full bg-[#DC143C] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#be1134] transition-colors cursor-pointer"
            >
              Join Chapter
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
