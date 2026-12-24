"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Github, Globe } from "lucide-react";
import { GUTTER, SectionFrame, SectionHeader } from "@/components/frame";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from "@/data/projects";

function getDomain(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
}

function ProjectRow({
  project,
  isOpen,
  onToggle,
}: {
  project: Project;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="transition-colors">
      {/* Clickable Header Row */}
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className={`group flex w-full items-start gap-4 py-5 text-left transition-colors hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-border)] focus-visible:ring-inset ${GUTTER}`}
      >
        {/* Rounded-square Project Logo */}
        <div className="mt-0.5 h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[#121210]">
          {project.image ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={project.image}
              alt={`${project.title} logo`}
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-serif text-lg italic text-[var(--accent)]">
              {project.title.charAt(0)}
            </div>
          )}
        </div>

        {/* Title + Summary */}
        <div className="min-w-0 flex-1 pr-2">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
            <h3 className="text-base font-semibold tracking-[-0.015em] text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
              {project.title}
            </h3>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {project.category}
            </span>
          </div>

          <p
            className={`mt-1 text-sm leading-relaxed text-[var(--text-secondary)] ${
              isOpen ? "" : "line-clamp-1"
            }`}
          >
            {project.summary}
          </p>
        </div>

        {/* Right: Year + Circular Chevron */}
        <div className="flex shrink-0 items-center gap-3.5 pt-1">
          <span className="hidden font-mono text-xs text-[var(--text-muted)] sm:inline">
            {project.year}
          </span>
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
              isOpen
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-muted)] group-hover:border-[var(--accent-border)] group-hover:text-[var(--text)]"
            }`}
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </span>
        </div>
      </button>

      {/* Expandable Dropdown Body */}
      {isOpen && (
        <div className={`pb-7 pt-1 ${GUTTER}`}>
          <div className="sm:pl-[60px]">
            {/* Technical Highlights */}
            <ul className="space-y-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {project.highlights.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Tech Stack Pills */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-xs text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Optional Demo Preview Card (e.g. QuillMark GIF) */}
            {project.previewImage && project.previewHref && (
              <div className="mt-5">
                <Link
                  href={project.previewHref}
                  className="group/preview inline-block max-w-xs"
                >
                  <div className="overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[#121210]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.previewImage}
                      alt={`${project.title} preview`}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover/preview:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors group-hover/preview:text-[var(--accent)]">
                    <span className="font-medium text-[var(--text)] group-hover/preview:text-[var(--accent)]">
                      {project.previewLabel ?? "Preview"}
                    </span>
                    <span className="opacity-40">·</span>
                    <span className="text-[var(--text-muted)]">
                      Read architecture notes
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              </div>
            )}

            {/* Links Row */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border)] pt-4">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                >
                  {link.type === "github" ? (
                    <Github className="h-4 w-4 text-[var(--text-muted)]" />
                  ) : (
                    <Globe className="h-4 w-4 text-[var(--text-muted)]" />
                  )}
                  <span>{link.label}</span>
                  <span className="font-mono text-xs font-normal text-[var(--text-muted)]">
                    · {getDomain(link.href)}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const [category, setCategory] = React.useState<ProjectCategory>("All");
  const [openIds, setOpenIds] = React.useState<Set<string>>(
    () => new Set(PROJECTS[0] ? [PROJECTS[0].id] : [])
  );

  const visibleProjects = React.useMemo(() => {
    if (category === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  const toggleProject = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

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

      <div className="divide-y divide-[var(--border)]">
        {visibleProjects.map((project) => (
          <ProjectRow
            key={project.id}
            project={project}
            isOpen={openIds.has(project.id)}
            onToggle={() => toggleProject(project.id)}
          />
        ))}
      </div>
    </SectionFrame>
  );
}
