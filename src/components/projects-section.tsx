"use client";

import * as React from "react";
import { ArrowUpRight, ChevronDown, Github, Globe } from "lucide-react";
import { GUTTER, SectionFrame, SectionHeader } from "@/components/frame";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from "@/data/projects";

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs text-[var(--text-secondary)]">
      {children}
    </span>
  );
}

function ProjectCover({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <div
      className={`relative w-full overflow-hidden border-b border-[var(--border)] bg-[#121210] ${
        wide ? "aspect-[16/9] sm:aspect-[5/2]" : "aspect-[16/9]"
      }`}
    >
      {project.image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={`${project.title} artwork`}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
          />
        </>
      ) : (
        <div className="bg-dot-matrix flex h-full w-full items-center justify-center">
          <span className="font-serif text-6xl italic text-[var(--accent)]">
            {project.title.charAt(0)}
          </span>
        </div>
      )}

      {project.metric && (
        <span className="absolute top-3 right-3 rounded-md border border-white/15 bg-[#121210]/80 px-2 py-1 font-mono text-[11px] leading-none text-[#e5894b] backdrop-blur-sm">
          {project.metric}
        </span>
      )}
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {project.links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
        >
          {link.type === "github" ? (
            <Github className="h-4 w-4" />
          ) : (
            <Globe className="h-4 w-4" />
          )}
          <span>{link.label}</span>
          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
        </a>
      ))}
    </div>
  );
}

export function ProjectsSection() {
  const [category, setCategory] = React.useState<ProjectCategory>("All");
  const [expandedId, setExpandedId] = React.useState<string | null>(null);

  const visibleProjects = React.useMemo(() => {
    if (category === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  const featured = visibleProjects.filter((p) => p.featured);
  const archive = visibleProjects.filter((p) => !p.featured);
  const lastRowStart =
    featured.length % 2 === 0 ? featured.length - 2 : featured.length - 1;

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
                  className={`rounded-md border px-3 py-1.5 text-[13px] transition-colors ${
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

      {featured.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2">
          {featured.map((project, idx) => {
            const isWide =
              featured.length === 1 ||
              (featured.length % 2 === 1 && idx === featured.length - 1);
            const isLeftCol = !isWide && idx % 2 === 0;
            const isLastOverall = idx === featured.length - 1;
            const inLastRow = idx >= lastRowStart;

            return (
              <article
                key={project.id}
                className={`group flex flex-col border-[var(--border)] transition-colors hover:bg-[var(--surface)] ${
                  isWide ? "md:col-span-2" : ""
                } ${isLeftCol ? "md:border-r" : ""} ${
                  !isLastOverall ? "border-b" : ""
                } ${inLastRow && !isLastOverall ? "md:border-b-0" : ""}`}
              >
                <ProjectCover project={project} wide={isWide} />

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3 font-mono text-xs text-[var(--text-muted)]">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[var(--text)]">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  <ul
                    className={`mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-muted)] ${
                      isWide ? "sm:grid sm:grid-cols-3 sm:gap-6 sm:space-y-0" : ""
                    }`}
                  >
                    {project.highlights
                      .slice(0, isWide ? 3 : 2)
                      .map((point) => (
                        <li key={point} className="flex gap-2.5">
                          <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{point}</span>
                        </li>
                      ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <Pill key={tech}>{tech}</Pill>
                      ))}
                    </div>

                    <div className="mt-5 border-t border-[var(--border)] pt-4">
                      <ProjectLinks project={project} />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {archive.length > 0 && (
        <div className="border-t border-[var(--border)]">
          <div
            className={`border-b border-[var(--border)] bg-[var(--bg-subtle)] py-3 font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-muted)] ${GUTTER}`}
          >
            More builds ({archive.length})
          </div>

          <div className="divide-y divide-[var(--border)]">
            {archive.map((project) => {
              const isOpen = expandedId === project.id;
              return (
                <div key={project.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? null : project.id)}
                    className={`flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:bg-[var(--surface-hover)] ${GUTTER}`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="text-[15px] font-medium text-[var(--text)]">
                          {project.title}
                        </span>
                        <span className="font-mono text-xs text-[var(--accent)]">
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
                      <ChevronDown
                        className={`h-4 w-4 text-[var(--text-muted)] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[var(--accent)]" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      className={`border-t border-dashed border-[var(--border)] bg-[var(--surface)] py-6 ${GUTTER}`}
                    >
                      <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex gap-2.5">
                            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <Pill key={tech}>{tech}</Pill>
                          ))}
                        </div>
                        <ProjectLinks project={project} />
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
