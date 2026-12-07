import React, { useEffect, useRef, useState } from "react";

interface CursorFollowerProps {
  prefersReducedMotion: boolean;
}

export const CursorFollower: React.FC<CursorFollowerProps> = ({ prefersReducedMotion }) => {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;
    setEnabled(true);

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = mx;
    let cy = my;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest("a, button, input, [role='button']"));
      setHovered(isInteractive);
    };

    const tick = () => {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${
          hovered ? 1.65 : 1
        })`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, [hovered, prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[90] h-7 w-7 rounded-full border transition-[border-color,background-color] duration-200 will-change-transform ${
        hovered
          ? "border-[#FF476A] bg-[#DC143C]/10"
          : "border-[#DC143C]/45 bg-transparent"
      }`}
    />
  );
};
