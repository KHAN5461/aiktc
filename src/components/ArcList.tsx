import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import { OrganizerCard, type OrganizerSocialLinks } from "./OrganizerCard";

export interface ArcListItem {
  title: string;
  image?: string;
  alt?: string;
  subtitle?: string;
  href?: string;
  socials?: OrganizerSocialLinks;
  card?: React.ReactNode;
}

export interface ArcListRef {
  next: () => void;
  previous: () => void;
  goTo: (index: number) => void;
}

export interface ArcListProps {
  items: ArcListItem[];
  startIndex?: number;
  orientation?: "auto" | "vertical" | "horizontal";
  imageSide?: "left" | "right" | "none";
  curve?: number;
  spacing?: number;
  visible?: number;
  fade?: number;
  shrink?: number;
  blur?: number;
  fontSize?: number;
  fontWeight?: number;
  textColor?: string;
  activeColor?: string;
  backgroundColor?: string;
  indicator?: boolean;
  subtitles?: boolean;
  autoplay?: boolean;
  interval?: number;
  pauseOnHover?: boolean;
  loop?: boolean;
  wheel?: boolean;
  draggable?: boolean;
  smoothing?: number;
  inertia?: number;
  imageWidth?: number;
  imageAspect?: number;
  imageRadius?: number;
  gap?: number;
  transition?: "blur" | "fade" | "slide";
  imageBlur?: number;
  renderPreview?: (item: ArcListItem, isActive: boolean) => React.ReactNode;
  onChange?: (index: number, item: ArcListItem) => void;
  onSelect?: (index: number, item: ArcListItem) => void;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

const wrapIndex = (idx: number, len: number) => ((idx % len) + len) % len;
const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));

export const ArcList = forwardRef<ArcListRef, ArcListProps>(function ArcList(
  {
    items,
    startIndex = 0,
    orientation = "auto",
    imageSide = "left",
    curve = 0.5,
    spacing = 76,
    visible = 3,
    fade = 0.35,
    shrink = 0.1,
    blur = 0,
    fontSize = 30,
    fontWeight = 600,
    textColor = "#737373",
    activeColor = "#B19EEF",
    backgroundColor = "transparent",
    indicator = true,
    subtitles = true,
    autoplay = true,
    interval = 3.5,
    pauseOnHover = true,
    loop = true,
    wheel = true,
    draggable = true,
    smoothing = 0.45,
    inertia = 0.6,
    imageWidth = 340,
    imageAspect = 0.78,
    imageRadius = 14,
    gap = 64,
    transition = "blur",
    imageBlur = 18,
    renderPreview,
    onChange,
    onSelect,
    ariaLabel = "Projects",
    className = "",
    style,
  },
  ref
) {
  const count = items.length;
  const safeStart = count > 0 ? clamp(startIndex, 0, count - 1) : 0;

  const rootRef = useRef<HTMLDivElement>(null);
  const listAreaRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(1024);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Continuous virtual position for smooth scrubbing & inertia
  const currentPosRef = useRef(safeStart);
  const targetPosRef = useRef(safeStart);
  const [renderPos, setRenderPos] = useState(safeStart);
  const [activeIndex, setActiveIndex] = useState(safeStart);
  const lastReportedIndexRef = useRef(safeStart);

  // Autoplay timer state (0..1)
  const [autoplayProgress, setAutoplayProgress] = useState(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartCoordRef = useRef(0);
  const dragStartPosRef = useRef(0);
  const lastDragCoordRef = useRef(0);
  const lastDragTimeRef = useRef(0);
  const velocityRef = useRef(0);

  // Responsive container observation
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      if (entries[0]) setContainerWidth(entries[0].contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const resolvedOrientation = useMemo<"vertical" | "horizontal">(() => {
    if (orientation === "auto") return containerWidth < 640 ? "horizontal" : "vertical";
    return orientation;
  }, [orientation, containerWidth]);

  const isHorizontal = resolvedOrientation === "horizontal";
  const effectiveFontSize = containerWidth < 480 ? Math.max(18, fontSize * 0.72) : fontSize;
  const effectiveImageWidth = isHorizontal ? Math.min(imageWidth, containerWidth - 32) : imageWidth;
  const effectiveAutoplay = autoplay && !prefersReducedMotion && count > 1;

  const setTarget = useCallback(
    (nextTarget: number) => {
      if (count === 0) return;
      targetPosRef.current = loop ? nextTarget : clamp(nextTarget, 0, count - 1);
      setAutoplayProgress(0);
    },
    [count, loop]
  );

  const goTo = useCallback(
    (index: number) => {
      if (count === 0) return;
      const targetIdx = wrapIndex(index, count);
      if (!loop) {
        setTarget(targetIdx);
        return;
      }
      const cur = targetPosRef.current;
      const curWrapped = wrapIndex(Math.round(cur), count);
      let delta = targetIdx - curWrapped;
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;
      setTarget(Math.round(cur) + delta);
    },
    [count, loop, setTarget]
  );

  const next = useCallback(() => {
    setTarget(Math.round(targetPosRef.current) + 1);
  }, [setTarget]);

  const previous = useCallback(() => {
    setTarget(Math.round(targetPosRef.current) - 1);
  }, [setTarget]);

  useImperativeHandle(ref, () => ({ next, previous, goTo }), [next, previous, goTo]);

  // Animation loop for smoothing + autoplay
  useEffect(() => {
    if (count === 0) return;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsedAutoplay = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDraggingRef.current) {
        const diff = targetPosRef.current - currentPosRef.current;
        if (Math.abs(diff) > 0.0005) {
          const factor = prefersReducedMotion
            ? 1
            : 1 - Math.exp(-dt / Math.max(0.04, smoothing * 0.25));
          currentPosRef.current += diff * factor;
        } else {
          currentPosRef.current = targetPosRef.current;
        }
      }

      const pos = currentPosRef.current;
      setRenderPos(pos);

      const nearest = loop
        ? wrapIndex(Math.round(pos), count)
        : clamp(Math.round(pos), 0, count - 1);

      if (nearest !== lastReportedIndexRef.current) {
        lastReportedIndexRef.current = nearest;
        setActiveIndex(nearest);
        onChange?.(nearest, items[nearest]);
      }

      // Autoplay progression
      const paused = (pauseOnHover && isHoveredRef.current) || isDraggingRef.current;
      if (effectiveAutoplay && !paused && Math.abs(targetPosRef.current - pos) < 0.05) {
        elapsedAutoplay += dt;
        const p = clamp(elapsedAutoplay / Math.max(0.5, interval), 0, 1);
        setAutoplayProgress(p);
        if (elapsedAutoplay >= interval) {
          elapsedAutoplay = 0;
          setAutoplayProgress(0);
          if (loop || nearest < count - 1) {
            targetPosRef.current = Math.round(targetPosRef.current) + 1;
          }
        }
      } else if (isDraggingRef.current || Math.abs(targetPosRef.current - pos) >= 0.05) {
        elapsedAutoplay = 0;
        setAutoplayProgress(0);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    count,
    effectiveAutoplay,
    interval,
    items,
    loop,
    onChange,
    pauseOnHover,
    prefersReducedMotion,
    smoothing,
  ]);

  // Wheel handler
  useEffect(() => {
    const el = listAreaRef.current;
    if (!el || !wheel || count === 0) return;

    let wheelLock = false;
    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 4) return;

      const dir = delta > 0 ? 1 : -1;
      const curRounded = Math.round(targetPosRef.current);

      // Let page scroll naturally when bounded at ends
      if (!loop && ((curRounded <= 0 && dir < 0) || (curRounded >= count - 1 && dir > 0))) {
        return;
      }

      e.preventDefault();
      if (wheelLock) return;
      wheelLock = true;
      setTarget(curRounded + dir);
      setTimeout(() => {
        wheelLock = false;
      }, 120);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [count, loop, setTarget, wheel]);

  // Pointer drag handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    if (!draggable || count === 0) return;
    isDraggingRef.current = true;
    const coord = isHorizontal ? e.clientX : e.clientY;
    dragStartCoordRef.current = coord;
    lastDragCoordRef.current = coord;
    dragStartPosRef.current = currentPosRef.current;
    lastDragTimeRef.current = performance.now();
    velocityRef.current = 0;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const coord = isHorizontal ? e.clientX : e.clientY;
    const stepPx = isHorizontal ? spacing * 1.8 : spacing;
    const deltaItems = (dragStartCoordRef.current - coord) / Math.max(24, stepPx);
    const nextPos = dragStartPosRef.current + deltaItems;

    currentPosRef.current = loop ? nextPos : clamp(nextPos, -0.35, count - 0.65);

    const now = performance.now();
    const dt = Math.max(1, now - lastDragTimeRef.current) / 1000;
    velocityRef.current = ((lastDragCoordRef.current - coord) / Math.max(24, stepPx)) / dt;
    lastDragCoordRef.current = coord;
    lastDragTimeRef.current = now;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore if not captured
    }
    const throwItems = velocityRef.current * inertia * 0.25;
    setTarget(Math.round(currentPosRef.current + throwItems));
  };

  const handleItemAction = (idx: number) => {
    const item = items[idx];
    if (idx === activeIndex) {
      onSelect?.(idx, item);
      if (item.href) window.open(item.href, "_blank", "noopener,noreferrer");
    } else {
      goTo(idx);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      previous();
    } else if (e.key === "Enter" && items[activeIndex]) {
      e.preventDefault();
      handleItemAction(activeIndex);
    }
  };

  // Image / Card transition scrubbing math
  const floorIdx = Math.floor(renderPos);
  const frac = renderPos - floorIdx;
  const fromIdx = count > 0 ? wrapIndex(floorIdx, count) : 0;
  const toIdx = count > 0 ? wrapIndex(floorIdx + 1, count) : 0;
  const midBlur = Math.sin(frac * Math.PI) * imageBlur;

  const renderPreviewContent = (item: ArcListItem, isActiveLayer: boolean) => {
    if (renderPreview) {
      return renderPreview(item, isActiveLayer);
    }
    if (item.card) {
      return item.card;
    }
    if (item.socials && item.image) {
      return (
        <OrganizerCard
          name={item.title}
          role={item.subtitle ?? ""}
          image={item.image}
          alt={item.alt ?? item.title}
          socials={item.socials}
          className="h-full max-w-none"
        />
      );
    }
    if (item.image) {
      return (
        <img
          src={item.image}
          alt={item.alt ?? item.title}
          className="h-full w-full object-cover"
          draggable={false}
        />
      );
    }
    return null;
  };

  const hasCardItems = items.some((it) => Boolean(it.card || it.socials || renderPreview));

  const renderImageFrame = () => {
    if (!isHorizontal && imageSide === "none") return null;
    if (count === 0) return null;

    const fromItem = items[fromIdx];
    const toItem = items[toIdx];

    const getLayerStyle = (isNext: boolean): React.CSSProperties => {
      const progress = isNext ? frac : 1 - frac;
      const isPrimary = isNext ? frac >= 0.5 : frac < 0.5;
      const basePointer: React.CSSProperties = {
        pointerEvents: isPrimary ? "auto" : "none",
      };

      if (transition === "fade") {
        return { ...basePointer, opacity: progress };
      }
      if (transition === "slide") {
        const offset = isNext ? (1 - frac) * 100 : -frac * 100;
        return {
          ...basePointer,
          transform: isHorizontal
            ? `translate3d(${offset}%, 0, 0)`
            : `translate3d(0, ${offset}%, 0)`,
        };
      }
      // "blur" transition
      return {
        ...basePointer,
        opacity: progress,
        filter: `blur(${midBlur.toFixed(2)}px)`,
        transform: `scale(${1 + Math.sin(frac * Math.PI) * 0.03})`,
      };
    };

    return (
      <div
        className={`relative shrink-0 ${
          hasCardItems ? "overflow-visible" : "overflow-hidden bg-neutral-900/50"
        }`}
        style={{
          width: `${effectiveImageWidth}px`,
          aspectRatio: String(imageAspect),
          borderRadius: `${hasCardItems ? 22 : imageRadius}px`,
        }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center will-change-transform"
          style={getLayerStyle(false)}
        >
          {renderPreviewContent(fromItem, fromIdx === activeIndex)}
        </div>
        {toIdx !== fromIdx && frac > 0.001 && (
          <div
            className="absolute inset-0 flex items-center justify-center will-change-transform"
            style={getLayerStyle(true)}
          >
            {renderPreviewContent(toItem, toIdx === activeIndex)}
          </div>
        )}
      </div>
    );
  };

  // Compute visible virtual slots around renderPos
  const slots = useMemo(() => {
    if (count === 0) return [];
    const range = Math.ceil(visible) + 1;
    const base = Math.round(renderPos);
    const result: { virtualIndex: number; itemIndex: number; offset: number }[] = [];

    for (let v = base - range; v <= base + range; v++) {
      if (!loop && (v < 0 || v >= count)) continue;
      const itemIndex = wrapIndex(v, count);
      result.push({
        virtualIndex: v,
        itemIndex,
        offset: v - renderPos,
      });
    }
    return result;
  }, [count, loop, renderPos, visible]);

  const layoutDirection = isHorizontal
    ? "flex-col items-center"
    : imageSide === "right"
    ? "flex-row-reverse items-center justify-center"
    : "flex-row items-center justify-center";

  return (
    <div
      ref={rootRef}
      role="region"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className={`relative flex min-h-[360px] w-full select-none outline-none ${layoutDirection} ${className}`}
      style={{
        backgroundColor,
        gap: `${isHorizontal ? Math.min(gap, 32) : gap}px`,
        ...style,
      }}
    >
      {renderImageFrame()}

      {/* Arc List Track */}
      <div
        ref={listAreaRef}
        role="listbox"
        aria-label={ariaLabel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative flex items-center ${
          isHorizontal
            ? "justify-center overflow-x-hidden overflow-y-visible"
            : imageSide === "right"
            ? "justify-end overflow-visible sm:-translate-x-[97px] translate-y-[2px]"
            : "justify-start overflow-visible sm:translate-x-[97px] translate-y-[2px]"
        } ${
          draggable ? "cursor-grab active:cursor-grabbing" : ""
        }`}
        style={{
          width: isHorizontal ? "100%" : "min(400px, 100%)",
          height: isHorizontal
            ? `${effectiveFontSize * 3.4 + curve * 90}px`
            : `${Math.max(320, (visible * 2 + 1) * spacing)}px`,
          touchAction: isHorizontal ? "pan-y" : "none",
        }}
      >
        {slots.map(({ virtualIndex, itemIndex, offset }) => {
          const item = items[itemIndex];
          const absOffset = Math.abs(offset);
          const isActive = itemIndex === activeIndex && absOffset < 0.5;

          // Edge fade beyond `visible`
          const edgeFade =
            absOffset > visible ? Math.max(0, 1 - (absOffset - visible) * 1.4) : 1;
          const opacity = Math.max(0, 1 - absOffset * fade) * edgeFade;
          const scale = Math.max(0.45, 1 - absOffset * shrink);
          const itemBlur = blur > 0 ? Math.min(blur, (absOffset / Math.max(1, visible)) * blur) : 0;

          let tx = 0;
          let ty = 0;
          let rot = 0;

          if (isHorizontal) {
            const horizStep = Math.max(150, spacing * 2.2);
            const stepRad = curve * 0.48;
            if (stepRad > 0.001) {
              const radius = horizStep / stepRad;
              const theta = offset * stepRad;
              tx = radius * Math.sin(theta);
              ty = radius * (1 - Math.cos(theta));
              rot = (theta * 180) / Math.PI;
            } else {
              tx = offset * horizStep;
            }
          } else {
            const stepRad = curve * 0.42;
            const sign = imageSide === "right" ? -1 : 1;
            const baseIndent = 24;
            if (stepRad > 0.001) {
              const radius = spacing / stepRad;
              const theta = offset * stepRad;
              // Wheel center sits on the image side so titles radiate outward like spokes
              const arcX = radius * (Math.cos(theta) - 1);
              tx = sign * (baseIndent + arcX);
              ty = radius * Math.sin(theta);
              rot = sign * ((theta * 180) / Math.PI);
            } else {
              tx = sign * baseIndent;
              ty = offset * spacing;
            }
          }

          return (
            <button
              key={virtualIndex}
              type="button"
              role="option"
              aria-selected={isActive}
              onClick={() => handleItemAction(itemIndex)}
              className={`group absolute flex items-center focus:outline-none ${
                isHorizontal ? "justify-center text-center" : "text-left"
              }`}
              style={{
                transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale})`,
                opacity,
                filter: itemBlur > 0.05 ? `blur(${itemBlur.toFixed(2)}px)` : undefined,
                transformOrigin: isHorizontal
                  ? "center center"
                  : imageSide === "right"
                  ? "right center"
                  : "left center",
                pointerEvents: opacity < 0.05 ? "none" : "auto",
              }}
            >
              {indicator && !isHorizontal && (
                <span
                  aria-hidden="true"
                  className="mr-3 inline-block transition-opacity duration-200"
                  style={{
                    color: isActive ? activeColor : textColor,
                    opacity: isActive ? 1 : 0,
                    fontSize: `${effectiveFontSize * 0.65}px`,
                  }}
                >
                  &gt;
                </span>
              )}

              <div className={`flex flex-col ${isHorizontal ? "items-center" : ""}`}>
                <span
                  className="relative whitespace-nowrap leading-tight tracking-tight"
                  style={{
                    fontSize: `${effectiveFontSize}px`,
                    fontWeight,
                    color: textColor,
                  }}
                >
                  {item.title}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 whitespace-nowrap"
                      style={{
                        color: activeColor,
                        clipPath: effectiveAutoplay
                          ? `inset(0 ${(1 - autoplayProgress) * 100}% 0 0)`
                          : "inset(0 0% 0 0)",
                      }}
                    >
                      {item.title}
                    </span>
                  )}
                </span>

                {subtitles && item.subtitle && (
                  <span
                    className="mt-1 text-sm transition-opacity duration-200"
                    style={{
                      color: textColor,
                      opacity: isActive ? 0.85 : 0,
                      height: isActive ? "auto" : 0,
                      overflow: "hidden",
                    }}
                  >
                    {item.subtitle}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
});
