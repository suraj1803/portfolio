import { SectionFrame, SectionHeader } from "@/components/frame";
import { STACK_GROUPS } from "@/data/stack";

export function StackSection() {
  return (
    <SectionFrame id="stack">
      <SectionHeader
        index="02"
        title="Stack & Craft"
        subtitle="Tools I reach for to ship fast, maintainable software."
      />

      <div className="grid grid-cols-1 md:grid-cols-2">
        {STACK_GROUPS.map((group, idx) => {
          const isLeft = idx % 2 === 0;
          const isTop = idx < 2;

          return (
            <div
              key={group.code}
              className={`p-6 transition-colors hover:bg-[var(--surface-hover)] sm:p-8 ${
                isLeft ? "md:border-r md:border-[var(--border)]" : ""
              } ${
                isTop
                  ? "border-b border-[var(--border)]"
                  : idx === 2
                    ? "border-b border-[var(--border)] md:border-b-0"
                    : ""
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold tracking-tight text-[var(--text)]">
                  {group.label}
                </h3>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--accent)]">
                  {group.code}
                </span>
              </div>

              <p className="mb-4 text-xs text-[var(--text-muted)]">
                {group.note}
              </p>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </SectionFrame>
  );
}
