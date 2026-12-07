import { useEffect, useState } from "react";
import { ChapterLedgerFooter } from "./components/ChapterLedgerFooter";
import { ChapterRail } from "./components/ChapterRail";
import { CursorFollower } from "./components/CursorFollower";
import { HeroSection } from "./components/HeroSection";
import { IntroLoader } from "./components/IntroLoader";
import { JoinChapterModal } from "./components/JoinChapterModal";
import { ManifestoBand } from "./components/ManifestoBand";
import { Navbar } from "./components/Navbar";
import { TeamSection } from "./components/TeamSection";
import { useScrollEngine } from "./lib/useScrollEngine";

export function App() {
  const [isDark, setIsDark] = useState(true);
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const { scrollProgress, prefersReducedMotion } = useScrollEngine();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 pb-16 text-slate-900 antialiased selection:bg-[#DC143C]/30 selection:text-white transition-colors duration-300 dark:bg-[#07070B] dark:text-zinc-100">
      <IntroLoader prefersReducedMotion={prefersReducedMotion} />
      <CursorFollower prefersReducedMotion={prefersReducedMotion} />

      {/* Ambient Background Layers */}
      <div className="pointer-events-none fixed -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-[#DC143C]/15 blur-[130px] dark:bg-[#DC143C]/18" />
      <div className="pointer-events-none fixed top-1/3 -right-32 h-[360px] w-[360px] rounded-full bg-rose-600/10 blur-[120px]" />

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenVerify={() => setVerifyOpen(true)}
        onOpenJoin={() => setJoinOpen(true)}
        scrollProgress={scrollProgress}
      />

      <main id="main-content">
        <HeroSection prefersReducedMotion={prefersReducedMotion} />
        <ManifestoBand prefersReducedMotion={prefersReducedMotion} />
        <TeamSection />
      </main>

      <ChapterLedgerFooter
        verifyOpen={verifyOpen}
        onOpenVerify={() => setVerifyOpen(true)}
        onCloseVerify={() => setVerifyOpen(false)}
      />

      <ChapterRail />
      <JoinChapterModal open={joinOpen} onClose={() => setJoinOpen(false)} />
    </div>
  );
}

export default App;
