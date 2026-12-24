import * as React from "react";

/** Shared horizontal gutter used by every block inside the frame. */
export const GUTTER = "px-6 sm:px-10";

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
      className={`relative mx-auto w-full max-w-[860px] scroll-mt-14 border-x border-[var(--border)] bg-[var(--bg)] ${
        noTopBorder ? "" : "border-t"
      } ${className}`}
    >
      {showCrosshairs && !noTopBorder && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[9px] -left-[6px] z-10 select-none font-mono text-xs leading-none text-[var(--text-muted)] opacity-60"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[9px] -right-[6px] z-10 select-none font-mono text-xs leading-none text-[var(--text-muted)] opacity-60"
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
    <div
      className={`flex flex-col gap-5 border-b border-[var(--border)] py-8 sm:flex-row sm:items-end sm:justify-between sm:py-10 ${GUTTER}`}
    >
      <div className="min-w-0">
        <h2 className="flex items-baseline gap-3 text-2xl font-semibold tracking-[-0.025em] text-[var(--text)]">
          <span className="font-mono text-[13px] font-normal tracking-normal text-[var(--accent)]">
            {index}
          </span>
          <span>{title}</span>
        </h2>
        {subtitle && (
          <p className="mt-2 max-w-[520px] text-[15px] leading-relaxed text-[var(--text-muted)]">
            {subtitle}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
