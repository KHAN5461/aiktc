import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CLUB_META } from "../data/club";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  prefersReducedMotion: boolean;
}

type KeywordId = "hackathons" | "guilds" | "systems";

export const HeroSection: React.FC<HeroSectionProps> = ({ prefersReducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [activeKeyword, setActiveKeyword] = useState<KeywordId | null>(null);
  const [allPopped, setAllPopped] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", {
        yPercent: 110,
        duration: 0.95,
        stagger: 0.1,
        ease: "power4.out",
      });

      gsap.from("[data-hero-stagger]", {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.15,
        ease: "power3.out",
      });

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -24,
          opacity: 0.72,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const toggleKeyword = (id: KeywordId) => {
    setAllPopped(false);
    setActiveKeyword((prev) => (prev === id ? null : id));
  };

  const handleKeyDown = (id: KeywordId, e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleKeyword(id);
    }
  };

  const isPopped = (id: KeywordId) => allPopped || activeKeyword === id;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative z-10 mx-auto flex min-h-[calc(100vh-76px)] w-full max-w-6xl flex-col items-center justify-center px-6 py-14 text-center lg:px-10"
    >
      <div ref={contentRef} className="flex w-full flex-col items-center">
        {/* Status Pill */}
        <div
          data-hero-stagger
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-slate-200 dark:border-zinc-800 bg-white/85 dark:bg-zinc-900/80 px-3.5 py-1.5 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DC143C] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#DC143C]" />
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-800 dark:text-zinc-200">
            HACK WITH INDIA × AIKTC · HOVER KEYWORDS BELOW
          </span>
        </div>

        {/* Stacked Hoverable Display Headline */}
        <h1 className="select-none text-4xl sm:text-6xl lg:text-[74px] font-extrabold leading-[1.08] tracking-[-0.035em] text-slate-950 dark:text-white">
          <span className="block overflow-hidden">
            <span data-hero-line className="block">
              Where students
            </span>
          </span>

          <span className="block mt-1">
            <span>build </span>
            {/* Hover Word 1: Hackathons */}
            <span
              className={`hover-word ${isPopped("hackathons") ? "is-active" : ""}`}
              data-accent="crimson"
              tabIndex={0}
              role="button"
              aria-pressed={isPopped("hackathons")}
              aria-label="Inspect Hackathons"
              onClick={() => toggleKeyword("hackathons")}
              onKeyDown={(e) => handleKeyDown("hackathons", e)}
            >
              Hackathons,
              <span
                className="pop-chip rounded-xl border border-slate-900 dark:border-zinc-700 bg-[#DC143C] px-3 py-1.5 font-mono text-xs font-semibold text-white shadow-[4px_4px_0px_#141414]"
                style={
                  {
                    "--tx": "-175px",
                    "--ty": "-82px",
                    "--tx-sm": "-95px",
                    "--ty-sm": "-68px",
                    "--rot": "-10deg",
                  } as React.CSSProperties
                }
              >
                ⚡ 24h Sprints
              </span>
              <span
                className="pop-chip rounded-xl border border-slate-900 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-1.5 font-mono text-xs font-bold text-slate-900 dark:text-white shadow-[4px_4px_0px_#DC143C]"
                style={
                  {
                    "--tx": "165px",
                    "--ty": "-88px",
                    "--tx-sm": "95px",
                    "--ty-sm": "-65px",
                    "--rot": "9deg",
                  } as React.CSSProperties
                }
              >
                50K+ Builders
              </span>
              <span
                className="pop-chip rounded-full border border-slate-900 dark:border-zinc-700 bg-amber-600 px-3 py-1 font-mono text-[11px] font-bold text-white shadow-sm"
                style={
                  {
                    "--tx": "-205px",
                    "--ty": "30px",
                    "--tx-sm": "-105px",
                    "--ty-sm": "44px",
                    "--rot": "7deg",
                  } as React.CSSProperties
                }
              >
                $99 Credits
              </span>
              <span
                className="pop-chip rounded-xl border border-slate-900 dark:border-zinc-700 bg-slate-100 dark:bg-zinc-800 px-3 py-1.5 font-mono text-xs font-semibold text-[#DC143C] dark:text-[#FF476A] shadow-[3px_3px_0px_#141414]"
                style={
                  {
                    "--tx": "195px",
                    "--ty": "28px",
                    "--tx-sm": "100px",
                    "--ty-sm": "46px",
                    "--rot": "-8deg",
                  } as React.CSSProperties
                }
              >
                🏆 Swags &amp; Prizes
              </span>
              <span
                className="pop-chip rounded-full border border-slate-900 dark:border-zinc-700 bg-slate-950 dark:bg-zinc-950 px-3 py-1 font-mono text-[11px] font-medium text-white"
                style={
                  {
                    "--tx": "0px",
                    "--ty": "-108px",
                    "--tx-sm": "0px",
                    "--ty-sm": "-86px",
                    "--rot": "-2deg",
                  } as React.CSSProperties
                }
              >
                Build With India
              </span>
            </span>
          </span>

          <span className="block mt-1">
            {/* Hover Word 2: Guilds */}
            <span
              className={`hover-word ${isPopped("guilds") ? "is-active" : ""}`}
              data-accent="gold"
              tabIndex={0}
              role="button"
              aria-pressed={isPopped("guilds")}
              aria-label="Inspect Guilds"
              onClick={() => toggleKeyword("guilds")}
              onKeyDown={(e) => handleKeyDown("guilds", e)}
            >
              Guilds
              <span
                className="pop-chip rounded-xl border border-slate-900 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-1.5 font-mono text-xs font-bold text-[#DC143C] dark:text-[#FF476A] shadow-[4px_4px_0px_#141414]"
                style={
                  {
                    "--tx": "-165px",
                    "--ty": "-75px",
                    "--tx-sm": "-75px",
                    "--ty-sm": "-64px",
                    "--rot": "-11deg",
                  } as React.CSSProperties
                }
              >
                &lt;/&gt; Tech Pirates
              </span>
              <span
                className="pop-chip rounded-xl border border-slate-900 dark:border-zinc-700 bg-amber-600 px-3 py-1.5 font-mono text-xs font-bold text-white shadow-[4px_4px_0px_#141414]"
                style={
                  {
                    "--tx": "145px",
                    "--ty": "-80px",
                    "--tx-sm": "85px",
                    "--ty-sm": "-62px",
                    "--rot": "8deg",
                  } as React.CSSProperties
                }
              >
                ◈ Neural Forge
              </span>
              <span
                className="pop-chip rounded-full border border-slate-900 dark:border-zinc-700 bg-slate-100 dark:bg-zinc-800 px-3 py-1 font-mono text-[11px] font-semibold text-slate-900 dark:text-zinc-100"
                style={
                  {
                    "--tx": "-170px",
                    "--ty": "55px",
                    "--tx-sm": "-85px",
                    "--ty-sm": "52px",
                    "--rot": "6deg",
                  } as React.CSSProperties
                }
              >
                ✦ Pixel &amp; Motion
              </span>
              <span
                className="pop-chip rounded-full border border-slate-900 dark:border-zinc-700 bg-slate-950 dark:bg-zinc-950 px-3 py-1 font-mono text-[11px] font-semibold text-white"
                style={
                  {
                    "--tx": "155px",
                    "--ty": "58px",
                    "--tx-sm": "85px",
                    "--ty-sm": "54px",
                    "--rot": "-7deg",
                  } as React.CSSProperties
                }
              >
                ⚡ Cloud &amp; Cyber
              </span>
            </span>
            <span> &amp; </span>
            {/* Hover Word 3: Systems */}
            <span
              className={`hover-word ${isPopped("systems") ? "is-active" : ""}`}
              data-accent="crimson"
              tabIndex={0}
              role="button"
              aria-pressed={isPopped("systems")}
              aria-label="Inspect Systems"
              onClick={() => toggleKeyword("systems")}
              onKeyDown={(e) => handleKeyDown("systems", e)}
            >
              Systems
              <span
                className="pop-chip rounded-xl border border-slate-900 dark:border-zinc-700 bg-slate-950 dark:bg-zinc-900 px-3 py-1.5 font-mono text-xs font-semibold text-white shadow-[4px_4px_0px_#DC143C]"
                style={
                  {
                    "--tx": "-145px",
                    "--ty": "-82px",
                    "--tx-sm": "-75px",
                    "--ty-sm": "-68px",
                    "--rot": "-9deg",
                  } as React.CSSProperties
                }
              >
                React · TS · Node
              </span>
              <span
                className="pop-chip rounded-xl border border-slate-900 dark:border-zinc-700 bg-[#DC143C] px-3 py-1.5 font-mono text-xs font-semibold text-white shadow-[4px_4px_0px_#141414]"
                style={
                  {
                    "--tx": "165px",
                    "--ty": "-78px",
                    "--tx-sm": "85px",
                    "--ty-sm": "-65px",
                    "--rot": "10deg",
                  } as React.CSSProperties
                }
              >
                PyTorch · RAG
              </span>
              <span
                className="pop-chip rounded-full border border-slate-900 dark:border-zinc-700 bg-slate-100 dark:bg-zinc-800 px-3 py-1 font-mono text-[11px] font-semibold text-slate-900 dark:text-zinc-100"
                style={
                  {
                    "--tx": "-150px",
                    "--ty": "62px",
                    "--tx-sm": "-75px",
                    "--ty-sm": "55px",
                    "--rot": "8deg",
                  } as React.CSSProperties
                }
              >
                Docker · AWS
              </span>
              <span
                className="pop-chip rounded-full border border-slate-900 dark:border-zinc-700 bg-amber-600 px-3 py-1 font-mono text-[11px] font-bold text-white"
                style={
                  {
                    "--tx": "165px",
                    "--ty": "60px",
                    "--tx-sm": "85px",
                    "--ty-sm": "55px",
                    "--rot": "-8deg",
                  } as React.CSSProperties
                }
              >
                Open Records
              </span>
            </span>
          </span>

          <span className="block overflow-hidden mt-1">
            <span data-hero-line className="block">
              across{" "}
              <span className="font-serif-display italic font-normal text-[#DC143C] dark:text-[#FF476A]">
                India.
              </span>
            </span>
          </span>
        </h1>

        {/* Subtext */}
        <p
          data-hero-stagger
          className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-zinc-400"
        >
          The official student builder chapter at{" "}
          <span className="font-semibold text-slate-900 dark:text-zinc-100">
            AIKTC, New Panvel
          </span>
          —turning campus curiosity into shipped open-source products and national hackathon wins.
        </p>

        {/* Primary & Secondary CTAs */}
        <div
          data-hero-stagger
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#team"
            className="gap-2.5 rounded-full bg-[#DC143C] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(220,20,60,0.28)] hover:bg-[#be1134]"
          >
            Meet Chapter Team
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </MagneticButton>

          <MagneticButton
            onClick={() => {
              setActiveKeyword(null);
              setAllPopped((prev) => !prev);
            }}
            className="gap-2 rounded-full border border-slate-300 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/80 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-zinc-200 hover:border-[#DC143C] hover:text-[#DC143C] dark:hover:text-[#FF476A] cursor-pointer"
          >
            {allPopped ? "Reset Keywords" : "Pop All Keywords"}
          </MagneticButton>
        </div>

        {/* Bottom Micro Metadata */}
        <div
          data-hero-stagger
          className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-400"
        >
          <span>4 Practice Guilds</span>
          <span className="text-[#DC143C] dark:text-[#FF476A]">•</span>
          <span>{CLUB_META.coordinates}</span>
          <span className="text-[#DC143C] dark:text-[#FF476A]">•</span>
          <span>Build · Share · Learn</span>
        </div>
      </div>
    </section>
  );
};
