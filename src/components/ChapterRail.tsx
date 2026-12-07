import React, { useEffect, useState } from "react";

const DOCK_ITEMS = [
  { id: "hero", label: "Hero" },
  { id: "team", label: "Team" },
  { id: "ledger", label: "FAQ" },
];

export const ChapterRail: React.FC = () => {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.25 }
    );

    DOCK_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Chapter quick navigation"
      className="fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-slate-200/80 dark:border-zinc-800 bg-white/85 dark:bg-zinc-900/85 px-2 py-1.5 shadow-xl backdrop-blur-xl sm:flex"
    >
      {DOCK_ITEMS.map((item) => {
        const isActive = active === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
              isActive
                ? "bg-[#DC143C] font-semibold text-white"
                : "text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-white"
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
};
