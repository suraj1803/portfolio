import { PROFILE } from "@/data/profile";

/**
 * Architectural outer-margin backdrop visible outside the centered 860px frame:
 * - Fine drafting grid across the full viewport
 * - Warm terracotta-amber studio glow along the top outer edges
 * - Quiet vertical colophon in the left gutter on xl+ viewports
 */
export function OuterBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Fine drafting grid */}
      <div className="bg-drafting-grid absolute inset-0" />

      {/* Warm ambient studio light in upper outer corners */}
      <div
        className="absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--outer-glow) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-32 -right-28 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--outer-glow) 0%, transparent 70%)",
        }}
      />

      {/* Quiet vertical colophon in left gutter (balances right SectionRail) */}
      <div className="fixed top-1/2 left-6 hidden -translate-y-1/2 xl:flex xl:flex-col xl:items-center xl:gap-4">
        <span className="h-10 w-[1px] bg-[var(--border-strong)]" />
        <span
          className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)] opacity-55"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {PROFILE.name} · 23.4°N 88.5°E
        </span>
        <span className="h-10 w-[1px] bg-[var(--border-strong)]" />
      </div>
    </div>
  );
}
