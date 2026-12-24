"use client";

import * as React from "react";
import { ArrowUpRight, ChevronDown, Github, Globe } from "lucide-react";
import { SectionFrame, SectionHeader } from "@/components/frame";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from "@/data/projects";

function SpotlightVisual({
  project,
  wide = false,
}: {
  project: Project;
  wide?: boolean;
}) {
  if (project.image) {
    return (
      <div
        className={`relative w-full overflow-hidden border-b border-[var(--border)] bg-[#121210] ${
          wide ? "h-48 sm:h-56" : "h-44 sm:h-48"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={`${project.title} project artwork`}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
        />
        {project.metric && (
          <span className="absolute top-3 right-3 z-20 rounded border border-white/15 bg-[#121210]/85 px-2 py-0.5 font-mono text-[10px] text-[#e5894b] backdrop-blur-xs">
            {project.metric}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="relative h-32 w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)]">
      <div className="bg-dot-matrix absolute inset-0 opacity-80" />

      {project.motif === "waveform" ? (
        <svg
          viewBox="0 0 360 110"
          fill="none"
          aria-hidden="true"
          className="relative z-10 h-full w-full"
        >
          <path
            d="M 16 74 Q 55 34, 92 60 T 168 48 T 244 64 T 344 36"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M 16 86 Q 70 62, 118 76 T 212 62 T 344 54"
            stroke="var(--text-muted)"
            strokeWidth="1"
            strokeDasharray="3 4"
            opacity="0.45"
          />
          <circle cx="92" cy="60" r="3" fill="var(--accent)" />
          <circle cx="168" cy="48" r="3" fill="var(--accent)" />
          <circle cx="244" cy="64" r="3" fill="var(--accent)" />
        </svg>
      ) : project.motif === "bars" ? (
        <svg
          viewBox="0 0 360 110"
          fill="none"
          aria-hidden="true"
          className="relative z-10 h-full w-full"
        >
          <line
            x1="28"
            y1="88"
            x2="332"
            y2="88"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          {[
            { x: 42, h: 32, active: false },
            { x: 84, h: 48, active: false },
            { x: 126, h: 40, active: false },
            { x: 168, h: 60, active: true },
            { x: 210, h: 52, active: false },
            { x: 252, h: 66, active: true },
            { x: 294, h: 58, active: true },
          ].map((bar) => (
            <rect
              key={bar.x}
              x={bar.x}
              y={88 - bar.h}
              width="24"
              height={bar.h}
              rx="3"
              fill={bar.active ? "var(--accent)" : "var(--surface)"}
              fillOpacity={bar.active ? 0.85 : 1}
              stroke={bar.active ? "var(--accent)" : "var(--border-strong)"}
              strokeWidth="1"
            />
          ))}
        </svg>
      ) : (
        <svg
          viewBox="0 0 360 110"
          fill="none"
          aria-hidden="true"
          className="relative z-10 h-full w-full"
        >
          <rect
            x="24"
            y="20"
            width="130"
            height="70"
            rx="6"
            stroke="var(--border-strong)"
            fill="var(--surface)"
          />
          <line
            x1="38"
            y1="38"
            x2="96"
            y2="38"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="38"
            y1="52"
            x2="132"
            y2="52"
            stroke="var(--text-muted)"
            strokeWidth="1.5"
            opacity="0.45"
            strokeLinecap="round"
          />
          <line
            x1="38"
            y1="64"
            x2="116"
            y2="64"
            stroke="var(--text-muted)"
            strokeWidth="1.5"
            opacity="0.3"
            strokeLinecap="round"
          />
          <rect
            x="174"
            y="20"
            width="162"
            height="70"
            rx="6"
            stroke="var(--accent-border)"
            strokeDasharray="3 3"
          />
          <line
            x1="190"
            y1="40"
            x2="275"
            y2="40"
            stroke="var(--text)"
            strokeWidth="1.5"
            opacity="0.6"
            strokeLinecap="round"
          />
          <line
            x1="190"
            y1="55"
            x2="315"
            y2="55"
            stroke="var(--text-muted)"
            strokeWidth="1.5"
            opacity="0.35"
            strokeLinecap="round"
          />
          <line
            x1="190"
            y1="69"
            x2="255"
            y2="69"
            stroke="var(--accent)"
            strokeWidth="1.5"
            opacity="0.7"
            strokeLinecap="round"
          />
        </svg>
      )}

      {/* Top-right metric badge */}
      {project.metric && (
        <span className="absolute top-3 right-3 z-20 rounded border border-[var(--border-strong)] bg-[var(--surface)]/90 px-2 py-0.5 font-mono text-[10px] text-[var(--accent)] backdrop-blur-xs">
          {project.metric}
        </span>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const [category, setCategory] = React.useState<ProjectCategory>("All");
  const [expandedId, setExpandedId] = React.useState<string | null>(
    PROJECTS.find((p) => !p.featured)?.id ?? null
  );

  const visibleProjects = React.useMemo(() => {
    if (category === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  const featured = visibleProjects.filter((p) => p.featured);
  const archive = visibleProjects.filter((p) => !p.featured);

  return (
    <SectionFrame id="work">
      <SectionHeader
        index="01"
        title="Selected Work"
        subtitle="Backend systems, desktop apps, and full-stack software built from scratch."
        rightSlot={
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    active
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "border-transparent text-[var(--text-muted)] hover:border-[var(--border)] hover:text-[var(--text)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        }
      />

      {/* Featured 2-Column Spotlight */}
      {featured.length > 0 && (
        <div
          className={`grid grid-cols-1 border-b border-[var(--border)] ${
            featured.length > 1 ? "md:grid-cols-2" : ""
          }`}
        >
          {featured.map((project, idx) => {
            const isFullWidthTail =
              featured.length > 1 &&
              featured.length % 2 === 1 &&
              idx === featured.length - 1;
            const isLeftCol = !isFullWidthTail && idx % 2 === 0;
            const hasRowBelow =
              idx < featured.length - (isFullWidthTail ? 1 : featured.length % 2 === 0 ? 2 : 1);

            return (
              <article
                key={project.id}
                className={`group flex flex-col bg-[var(--bg)] transition-colors hover:bg-[var(--surface)] ${
                  isFullWidthTail ? "md:col-span-2" : ""
                } ${
                  isLeftCol && featured.length > 1
                    ? "md:border-r md:border-[var(--border)]"
                    : ""
                } ${
                  idx < featured.length - 1 ? "border-b border-[var(--border)]" : ""
                } ${!hasRowBelow && !isFullWidthTail ? "md:border-b-0" : ""}`}
              >
              <SpotlightVisual project={project} wide={isFullWidthTail} />

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="font-serif text-2xl leading-snug text-[var(--text)]">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                {/* Highlights */}
                <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {project.highlights.slice(0, 2).map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Stack Pills + Links */}
                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-4 border-t border-[var(--border)] pt-3.5 font-mono text-xs">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                      >
                        {link.type === "github" ? (
                          <Github className="h-3.5 w-3.5" />
                        ) : (
                          <Globe className="h-3.5 w-3.5" />
                        )}
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-60" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
            );
          })}
        </div>
      )}

      {/* Expandable Archive Table */}
      {archive.length > 0 && (
        <div>
          <div className="border-b border-[var(--border)] bg-[var(--bg-subtle)] px-6 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] sm:px-9">
            More Builds ({archive.length})
          </div>

          <div className="divide-y divide-[var(--border)]">
            {archive.map((project) => {
              const isOpen = expandedId === project.id;
              return (
                <div
                  key={project.id}
                  className="transition-colors hover:bg-[var(--surface-hover)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setExpandedId(isOpen ? null : project.id)
                    }
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left sm:px-9"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-medium text-[var(--text)]">
                          {project.title}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--accent)]">
                          {project.category}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-sm text-[var(--text-muted)]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-4">
                      <span className="hidden font-mono text-xs text-[var(--text-muted)] sm:inline">
                        {project.year}
                      </span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-muted)]">
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[var(--accent)]" : ""
                          }`}
                        />
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-dashed border-[var(--border)] bg-[var(--surface)] px-6 py-5 sm:px-9">
                      <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-4 font-mono text-xs">
                          {project.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                            >
                              <span>{link.label}</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </SectionFrame>
  );
}
