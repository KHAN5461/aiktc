import { useEffect, useState } from "react";
import { ChapterLedgerFooter } from "./components/ChapterLedgerFooter";
import { HeroSection } from "./components/HeroSection";
import { JoinChapterModal } from "./components/JoinChapterModal";
import { ManifestoBand } from "./components/ManifestoBand";
import { Navbar } from "./components/Navbar";
import { TeamSection } from "./components/TeamSection";
import { useScrollEngine } from "./lib/useScrollEngine";

const THEME_STORAGE_KEY = "hwi-aiktc-theme";

function getInitialDark(): boolean {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) !== "light";
  } catch {
    return true;
  }
}

export function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialDark);
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const { scrollProgress, prefersReducedMotion } = useScrollEngine();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    root.removeAttribute("data-theme");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 pb-24 text-slate-900 antialiased selection:bg-[#DC143C]/30 selection:text-white transition-colors duration-300 md:pb-0 dark:bg-[#050507] dark:text-zinc-100">
      {/* Ambient Background Layers */}
      <div className="pointer-events-none fixed -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-[#DC143C]/12 blur-[130px] dark:bg-[#DC143C]/16" />
      <div className="pointer-events-none fixed top-1/3 -right-32 h-[360px] w-[360px] rounded-full bg-rose-600/10 blur-[120px]" />

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenVerify={() => setVerifyOpen(true)}
        onOpenJoin={() => setJoinOpen(true)}
        scrollProgress={scrollProgress}
        prefersReducedMotion={prefersReducedMotion}
      />

      <main id="main-content">
        <HeroSection
          prefersReducedMotion={prefersReducedMotion}
          onOpenJoin={() => setJoinOpen(true)}
        />
        <div className="md:pl-14 xl:pl-0">
          <ManifestoBand prefersReducedMotion={prefersReducedMotion} />
          <TeamSection />
        </div>
      </main>

      <div className="md:pl-14 xl:pl-0">
        <ChapterLedgerFooter
          verifyOpen={verifyOpen}
          onOpenVerify={() => setVerifyOpen(true)}
          onCloseVerify={() => setVerifyOpen(false)}
        />
      </div>

      <JoinChapterModal open={joinOpen} onClose={() => setJoinOpen(false)} />
    </div>
  );
}

export default App;
