import * as React from "react";

interface SectionFrameProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  noTopBorder?: boolean;
  showCrosshairs?: boolean;
}

/**
 * Architectural 860px centered column bounded by 1px vertical hairline rails
 * and optional corner registration crosshairs (+) at section intersections.
 */
export function SectionFrame({
  id,
  children,
  className = "",
  noTopBorder = false,
  showCrosshairs = true,
}: SectionFrameProps) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-[860px] border-x border-[var(--border)] bg-[var(--bg)] ${
        noTopBorder ? "" : "border-t"
      } ${className}`}
    >
      {showCrosshairs && !noTopBorder && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[9px] -left-[6px] z-10 select-none font-mono text-[12px] leading-none text-[var(--text-muted)] opacity-60"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[9px] -right-[6px] z-10 select-none font-mono text-[12px] leading-none text-[var(--text-muted)] opacity-60"
          >
            +
          </span>
        </>
      )}
      {children}
    </section>
  );
}

interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
}

export function SectionHeader({
  index,
  title,
  subtitle,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] px-6 py-7 sm:px-9">
      <div>
        <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
          <span>{index}</span>
          <span className="h-[1px] w-4 bg-[var(--accent-border)]" />
          <span>Section</span>
        </div>
        <h2 className="font-serif text-[2rem] leading-none tracking-[-0.01em] text-[var(--text)] sm:text-[2.25rem]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">
            {subtitle}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
