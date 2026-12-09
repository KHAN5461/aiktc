import React, { useEffect, useRef, useState } from "react";

interface IntroLoaderProps {
  prefersReducedMotion: boolean;
  replayKey?: number;
  onComplete?: () => void;
}

const REVEAL_END = 3.85;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutCubic = (x: number) => {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
const easeOutBack = (x: number) => {
  const t = clamp01(x);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const seg = (t: number, start: number, end: number) => clamp01((t - start) / (end - start));

export const IntroLoader: React.FC<IntroLoaderProps> = ({
  prefersReducedMotion,
  replayKey = 0,
  onComplete,
}) => {
  const [hidden, setHidden] = useState(prefersReducedMotion);
  const [phaseLabel, setPhaseLabel] = useState("0.00s · HI! INTRO");

  const overlayRef = useRef<HTMLDivElement>(null);
  const boxTraceRef = useRef<SVGPathElement>(null);
  const expandRectRef = useRef<SVGRectElement>(null);
  const logoGroupRef = useRef<SVGGElement>(null);
  const letterHRef = useRef<SVGGElement>(null);
  const letterWRef = useRef<SVGGElement>(null);
  const letterIRef = useRef<SVGGElement>(null);
  const letterBangRef = useRef<SVGGElement>(null);
  const bangStemRef = useRef<SVGRectElement>(null);
  const bangDotRef = useRef<SVGCircleElement>(null);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (prefersReducedMotion) {
      setHidden(true);
      onCompleteRef.current?.();
      return;
    }
    setHidden(false);
  }, [prefersReducedMotion, replayKey]);

  useEffect(() => {
    if (prefersReducedMotion || hidden) return;

    const boxTraceEl = boxTraceRef.current;
    if (!boxTraceEl) return;

    const boxTraceLen = boxTraceEl.getTotalLength();
    boxTraceEl.style.strokeDasharray = String(boxTraceLen);

    let introTime = 0;
    let lastTs: number | null = null;
    let rafId = 0;
    let finished = false;

    const renderFrame = (t: number) => {
      const hiOp = easeOutCubic(seg(t, 0.05, 0.35));
      const hiY = (1 - hiOp) * 10;

      const splitP = easeInOutCubic(seg(t, 1.25, 1.65));
      const shiftH = (1 - splitP) * 28;
      const shiftI = (1 - splitP) * -26;

      if (letterHRef.current) {
        letterHRef.current.style.opacity = String(hiOp);
        letterHRef.current.setAttribute("transform", `translate(${shiftH} ${hiY})`);
      }

      if (letterIRef.current) {
        letterIRef.current.style.opacity = String(hiOp);
        letterIRef.current.setAttribute("transform", `translate(${shiftI} ${hiY})`);
      }

      const wP = easeOutBack(seg(t, 1.35, 1.75));
      if (letterWRef.current) {
        letterWRef.current.style.opacity = t >= 1.35 ? String(clamp01(wP)) : "0";
        letterWRef.current.setAttribute("transform", `translate(0 ${(1 - clamp01(wP)) * 12})`);
      }

      const logoFadeOut = 1 - easeInOutCubic(seg(t, 2.9, 3.25));
      const logoLift = easeInOutCubic(seg(t, 2.9, 3.25)) * -18;
      if (logoGroupRef.current) {
        logoGroupRef.current.setAttribute("transform", `translate(0 ${logoLift})`);
        logoGroupRef.current.style.opacity = String(logoFadeOut);
      }

      const stemRetract = 1 - easeInOutCubic(seg(t, 1.8, 1.98));
      if (bangStemRef.current) {
        bangStemRef.current.style.opacity = String(hiOp * stemRetract);
        bangStemRef.current.setAttribute("height", String(35 * stemRetract));
        bangStemRef.current.setAttribute("y", String(155 + 35 * (1 - stemRetract)));
      }
      if (letterBangRef.current) {
        letterBangRef.current.setAttribute("transform", `translate(${shiftI} ${hiY})`);
      }

      const dotEl = bangDotRef.current;
      const dotPop = easeOutBack(seg(t, 0.12, 0.36));
      const dotGlide = easeInOutCubic(seg(t, 1.8, 1.98));
      const traceP = easeInOutCubic(seg(t, 1.98, 2.82));

      if (dotEl) {
        if (t < 0.12) {
          dotEl.style.opacity = "0";
        } else if (t < 1.98) {
          dotEl.style.opacity = "1";
          dotEl.setAttribute("cx", String(386.25 + (404 - 386.25) * dotGlide));
          dotEl.setAttribute("cy", String(199.5 + (224 - 199.5) * dotGlide));
          dotEl.setAttribute("r", String(5 * clamp01(dotPop)));
        } else if (t <= 2.85) {
          letterBangRef.current?.setAttribute("transform", "translate(0 0)");
          const pt = boxTraceEl.getPointAtLength(boxTraceLen * traceP);
          dotEl.setAttribute("cx", String(pt.x));
          dotEl.setAttribute("cy", String(pt.y));
          dotEl.setAttribute("r", "5");
          dotEl.style.opacity = String(1 - easeOutCubic(seg(t, 2.75, 2.85)));
        } else {
          dotEl.style.opacity = "0";
        }
      }

      boxTraceEl.style.strokeDashoffset = String(boxTraceLen * (1 - clamp01(traceP)));
      boxTraceEl.style.opacity = t >= 1.98 && t < 2.88 ? "1" : "0";

      const expandRect = expandRectRef.current;
      const expandP = easeInOutCubic(seg(t, 2.88, 3.6));
      const rectFade = 1 - easeOutCubic(seg(t, 3.45, 3.85));
      if (expandRect) {
        if (t >= 2.88 && t < 3.85) {
          expandRect.style.opacity = String(rectFade);
          expandRect.setAttribute("x", String(224 + (0 - 224) * expandP));
          expandRect.setAttribute("y", String(132 + (0 - 132) * expandP));
          expandRect.setAttribute("width", String(180 + (640 - 180) * expandP));
          expandRect.setAttribute("height", String(92 + (360 - 92) * expandP));
          expandRect.setAttribute("rx", String(6 + 10 * expandP));
        } else {
          expandRect.style.opacity = "0";
        }
      }

      if (overlayRef.current) {
        const bgFade = 1 - easeOutCubic(seg(t, 3.2, 3.85));
        overlayRef.current.style.opacity = String(bgFade);
      }

      if (t < 0.45) setPhaseLabel(`${t.toFixed(2)}s · HI! APPEARS`);
      else if (t < 1.25) setPhaseLabel(`${t.toFixed(2)}s · HOLD`);
      else if (t < 1.8) setPhaseLabel(`${t.toFixed(2)}s · W INSERTS`);
      else if (t < 2.88) setPhaseLabel(`${t.toFixed(2)}s · ! BOX TRACE`);
      else setPhaseLabel(`${t.toFixed(2)}s · REVEAL`);
    };

    const tick = (ts: number) => {
      if (lastTs === null) lastTs = ts;
      const dt = (ts - lastTs) / 1000;
      lastTs = ts;

      introTime += dt;
      if (introTime >= REVEAL_END) {
        introTime = REVEAL_END;
        renderFrame(REVEAL_END);
        if (!finished) {
          finished = true;
          setHidden(true);
          onCompleteRef.current?.();
        }
        return;
      }

      renderFrame(introTime);
      rafId = requestAnimationFrame(tick);
    };

    renderFrame(0);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [hidden, prefersReducedMotion, replayKey]);

  const handleSkip = () => {
    setHidden(true);
    onCompleteRef.current?.();
  };

  if (hidden) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050507] text-white"
    >
      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="h-full w-full pointer-events-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          ref={boxTraceRef}
          d="M 404 224 L 404 132 L 224 132 L 224 224 Z"
          stroke="#e11d48"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          ref={expandRectRef}
          x="224"
          y="132"
          width="180"
          height="92"
          rx="6"
          stroke="#e11d48"
          strokeWidth="3"
          fill="rgba(225, 29, 72, 0.05)"
        />

        <g
          ref={logoGroupRef}
          fontFamily="'Plus Jakarta Sans', Inter, system-ui, -apple-system, sans-serif"
          fontWeight="700"
          fontSize="68"
          letterSpacing="-0.03em"
        >
          <g ref={letterHRef}>
            <text x="264" y="204" textAnchor="middle" fill="#ffffff">
              H
            </text>
          </g>
          <g ref={letterWRef}>
            <text x="320" y="204" textAnchor="middle" fill="#ffffff">
              W
            </text>
          </g>
          <g ref={letterIRef}>
            <text x="364" y="204" textAnchor="middle" fill="#ffffff">
              I
            </text>
          </g>
          <g ref={letterBangRef}>
            <rect ref={bangStemRef} x="382" y="155" width="8.5" height="35" rx="2" fill="#e11d48" />
            <circle ref={bangDotRef} cx="386.25" cy="199.5" r="5" fill="#e11d48" />
          </g>
        </g>
      </svg>

      {/* Telemetry Phase Badge & Skip Button */}
      <div className="fixed bottom-6 left-6 right-6 flex items-center justify-between pointer-events-auto sm:left-10 sm:right-10">
        <span className="rounded-full border border-rose-500/30 bg-zinc-950/90 px-3 py-1 font-mono text-[11px] font-semibold text-rose-300">
          {phaseLabel}
        </span>
        <button
          type="button"
          onClick={handleSkip}
          className="min-h-[40px] rounded-full border border-white/15 bg-zinc-900/90 px-4 py-1.5 font-mono text-xs font-semibold text-zinc-200 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
        >
          Skip Intro →
        </button>
      </div>
    </div>
  );
};
