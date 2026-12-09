import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Single scroll-driver hook syncing Lenis smooth scrolling with GSAP ScrollTrigger
 * and exposing normalized page scroll progress (0..1) plus reduced-motion state.
 */
export function useScrollEngine() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);

    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!mq.matches) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on("scroll", (e: { progress: number }) => {
        ScrollTrigger.update();
        setScrollProgress(e.progress ?? 0);
      });

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    } else {
      const onScroll = () => {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", onScroll);
        mq.removeEventListener("change", onMqChange);
      };
    }

    return () => {
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
      mq.removeEventListener("change", onMqChange);
    };
  }, []);

  return { scrollProgress, prefersReducedMotion };
}
