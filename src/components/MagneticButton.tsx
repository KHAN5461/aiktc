import React, { useRef } from "react";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  strength?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  href,
  strength = 0.28,
  className = "",
  children,
  onMouseMove,
  onMouseLeave,
  ...rest
}) => {
  const elRef = useRef<HTMLElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = elRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    onMouseMove?.(e as React.MouseEvent<HTMLButtonElement>);
  };

  const handleLeave = (e: React.MouseEvent<HTMLElement>) => {
    if (elRef.current) {
      elRef.current.style.transform = "translate3d(0, 0, 0)";
    }
    onMouseLeave?.(e as React.MouseEvent<HTMLButtonElement>);
  };

  const baseClass = `inline-flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${className}`;

  if (href) {
    return (
      <a
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={baseClass}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type={rest.type ?? "button"}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={baseClass}
      {...rest}
    >
      {children}
    </button>
  );
};
