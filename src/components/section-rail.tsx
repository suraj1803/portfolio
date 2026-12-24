"use client";

import * as React from "react";

const SECTIONS = [
  { id: "intro", code: "00", label: "Intro" },
  { id: "work", code: "01", label: "Work" },
  { id: "stack", code: "02", label: "Stack" },
  { id: "writing", code: "03", label: "Writing" },
  { id: "contact", code: "04", label: "Contact" },
];

export function SectionRail() {
  const [active, setActive] = React.useState("intro");

  React.useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Page sections"
      className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 xl:block"
    >
      <div className="flex flex-col gap-2 border-l border-[var(--border)] pl-3">
        {SECTIONS.map((s) => {
          const isCurrent = active === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`group flex items-center gap-2 font-mono text-[11px] transition-colors ${
                isCurrent
                  ? "text-[var(--accent)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <span
                className={`h-[1px] transition-all ${
                  isCurrent
                    ? "w-4 bg-[var(--accent)]"
                    : "w-2 bg-[var(--border-strong)] group-hover:w-3"
                }`}
              />
              <span>{s.code}</span>
              <span className="opacity-80">{s.label}</span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}
