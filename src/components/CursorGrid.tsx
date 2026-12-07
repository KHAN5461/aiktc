import React, { useEffect, useRef } from "react";

export interface CursorGridProps {
  cellSize?: number;
  color?: string;
  highlight?: "cell" | "area";
  gridStyle?: "lines" | "dots";
  radius?: number;
  holdTime?: number;
  fadeDuration?: number;
  fillOpacity?: number;
  gridOpacity?: number;
  spotlight?: number;
  clickPulse?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return [r, g, b];
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return [r, g, b];
  }
  return [24, 24, 27];
}

interface CellTrail {
  col: number;
  row: number;
  activatedAt: number;
  strength: number;
}

interface PulseWave {
  x: number;
  y: number;
  startedAt: number;
}

export const CursorGrid: React.FC<CursorGridProps> = ({
  cellSize = 60,
  color = "#18181b",
  highlight = "area",
  gridStyle = "lines",
  radius = 140,
  holdTime = 400,
  fadeDuration = 800,
  fillOpacity = 0.06,
  gridOpacity = 0.08,
  spotlight = 0.6,
  clickPulse = true,
  className = "",
  style,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const [r, g, b] = hexToRgb(color);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    let pointerX = -9999;
    let pointerY = -9999;
    let pointerActive = false;

    const trails = new Map<string, CellTrail>();
    const pulses: PulseWave[] = [];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const activateCells = (lx: number, ly: number, now: number) => {
      if (highlight === "cell") {
        const col = Math.floor(lx / cellSize);
        const row = Math.floor(ly / cellSize);
        trails.set(`${col}:${row}`, { col, row, activatedAt: now, strength: 1 });
        return;
      }

      const minCol = Math.floor((lx - radius) / cellSize);
      const maxCol = Math.floor((lx + radius) / cellSize);
      const minRow = Math.floor((ly - radius) / cellSize);
      const maxRow = Math.floor((ly + radius) / cellSize);

      for (let row = minRow; row <= maxRow; row++) {
        for (let col = minCol; col <= maxCol; col++) {
          const cx = (col + 0.5) * cellSize;
          const cy = (row + 0.5) * cellSize;
          const dist = Math.hypot(cx - lx, cy - ly);
          if (dist <= radius) {
            const strength = 1 - dist / radius;
            const key = `${col}:${row}`;
            const existing = trails.get(key);
            if (!existing || strength >= existing.strength * 0.85) {
              trails.set(key, {
                col,
                row,
                activatedAt: now,
                strength: Math.max(strength, existing?.strength ?? 0),
              });
            }
          }
        }
      }
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      pointerActive =
        pointerX >= 0 && pointerX <= rect.width && pointerY >= 0 && pointerY <= rect.height;
      if (pointerActive && !reducedMotion) {
        activateCells(pointerX, pointerY, performance.now());
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      if (!clickPulse || reducedMotion) return;
      const rect = container.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      if (lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height) {
        pulses.push({ x: lx, y: ly, startedAt: performance.now() });
      }
    };

    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });

    let rafId = 0;

    const render = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / cellSize) + 1;
      const rows = Math.ceil(height / cellSize) + 1;

      // 1. Base grid lines or dots
      if (gridStyle === "lines") {
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${gridOpacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const x = c * cellSize + 0.5;
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
        }
        for (let rw = 0; rw <= rows; rw++) {
          const y = rw * cellSize + 0.5;
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
        }
        ctx.stroke();
      } else {
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${gridOpacity * 1.6})`;
        for (let rw = 0; rw <= rows; rw++) {
          for (let c = 0; c <= cols; c++) {
            ctx.beginPath();
            ctx.arc(c * cellSize, rw * cellSize, 1.25, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!reducedMotion) {
        // 2. Highlighted cell trails
        const totalLife = holdTime + fadeDuration;
        for (const [key, cell] of trails.entries()) {
          const age = now - cell.activatedAt;
          if (age > totalLife) {
            trails.delete(key);
            continue;
          }
          const fade =
            age <= holdTime ? 1 : Math.max(0, 1 - (age - holdTime) / Math.max(1, fadeDuration));
          const alpha = fillOpacity * cell.strength * fade;
          if (alpha > 0.002) {
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(4)})`;
            ctx.fillRect(cell.col * cellSize, cell.row * cellSize, cellSize, cellSize);
          }
        }

        // 3. Cursor spotlight glow
        if (pointerActive && spotlight > 0) {
          const grad = ctx.createRadialGradient(
            pointerX,
            pointerY,
            0,
            pointerX,
            pointerY,
            radius * 1.4
          );
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(fillOpacity * spotlight * 2.2).toFixed(4)})`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(pointerX, pointerY, radius * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }

        // 4. Click pulse waves
        for (let i = pulses.length - 1; i >= 0; i--) {
          const p = pulses[i];
          const age = now - p.startedAt;
          const duration = 700;
          if (age >= duration) {
            pulses.splice(i, 1);
            continue;
          }
          const t = age / duration;
          const eased = 1 - Math.pow(1 - t, 3);
          const pulseRadius = radius * (0.35 + eased * 1.65);
          const pulseAlpha = (1 - t) * Math.min(0.45, fillOpacity * 5);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${pulseAlpha.toFixed(4)})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, pulseRadius, 0, Math.PI * 2);
          ctx.stroke();
        }

        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("mousedown", onMouseDown);
    };
  }, [
    cellSize,
    clickPulse,
    color,
    fadeDuration,
    fillOpacity,
    gridOpacity,
    gridStyle,
    highlight,
    holdTime,
    radius,
    spotlight,
  ]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full ${className}`}
      style={style}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      {children}
    </div>
  );
};

export default CursorGrid;
