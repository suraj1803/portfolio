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
          const isLast = idx === STACK_GROUPS.length - 1;
          const inLastRow = idx >= STACK_GROUPS.length - 2;

          return (
            <div
              key={group.code}
              className={`border-[var(--border)] p-6 sm:p-8 ${
                isLeft ? "md:border-r" : ""
              } ${!isLast ? "border-b" : ""} ${
                inLastRow && !isLast ? "md:border-b-0" : ""
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--text)]">
                  {group.label}
                </h3>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {group.code}
                </span>
              </div>

              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {group.note}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[13px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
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
