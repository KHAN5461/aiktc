import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ManifestoBandProps {
  prefersReducedMotion: boolean;
}

const MANIFESTO_WORDS =
  "A college coding club shouldn’t just host slide decks—it should run like a launch studio where student ideas become shipped URLs.".split(
    " "
  );

export const ManifestoBand: React.FC<ManifestoBandProps> = ({ prefersReducedMotion }) => {
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !quoteRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-manifesto-word]",
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: quoteRef.current,
            start: "top 75%",
            end: "bottom 55%",
            scrub: true,
          },
        }
      );
    }, quoteRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section className="relative z-10 overflow-hidden py-16">
      {/* Opposing Kinetic Marquee Ribbon */}
      <div className="marquee-group border-y border-slate-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/50 py-3.5">
        <div className="animate-marquee-slow items-center gap-8 font-mono text-xs font-semibold uppercase tracking-widest text-slate-700 dark:text-zinc-300">
          {Array.from({ length: 2 }).map((_, i) => (
            <React.Fragment key={i}>
              <span>HACK WITH INDIA × AIKTC</span>
              <span className="text-[#DC143C] dark:text-[#FF476A]">✦</span>
              <span>BUILD IN PUBLIC</span>
              <span className="text-[#DC143C] dark:text-[#FF476A]">✦</span>
              <span>36-HOUR HACKATHON SPRINTS</span>
              <span className="text-[#DC143C] dark:text-[#FF476A]">✦</span>
              <span>NEW PANVEL · NAVI MUMBAI</span>
              <span className="text-[#DC143C] dark:text-[#FF476A]">✦</span>
              <span>OPEN CHAPTER RECORDS</span>
              <span className="text-[#DC143C] dark:text-[#FF476A]">✦</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Scroll-Scrubbed Word-by-Word Manifesto */}
      <div id="manifesto" ref={quoteRef} className="mx-auto max-w-6xl px-6 py-20 text-center lg:px-10">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DC143C] dark:text-[#FF476A]">
          02 · Chapter Manifesto
        </span>
        <blockquote className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.15] tracking-tight text-slate-950 dark:text-white">
          {MANIFESTO_WORDS.map((word, idx) => (
            <span
              key={idx}
              data-manifesto-word
              className={`inline-block mr-[0.26em] ${
                word === "launch" || word === "studio" || word === "shipped" || word === "URLs."
                  ? "text-[#DC143C] dark:text-[#FF476A]"
                  : ""
              }`}
            >
              {word}
            </span>
          ))}
        </blockquote>
      </div>
    </section>
  );
};
