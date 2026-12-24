"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PostMeta } from "@/lib/posts";

interface WritingIndexProps {
  posts: Array<PostMeta & { formattedDate: string }>;
}

export function WritingIndex({ posts }: WritingIndexProps) {
  const [selectedTag, setSelectedTag] = React.useState<string>("All");

  const tags = React.useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set).sort()];
  }, [posts]);

  const filtered = React.useMemo(() => {
    if (selectedTag === "All") return posts;
    return posts.filter((p) => p.tags.includes(selectedTag));
  }, [posts, selectedTag]);

  return (
    <div>
      {/* Tag filter bar */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-6 py-3 sm:px-9">
        {tags.map((tag) => {
          const active = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                active
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "border-transparent text-[var(--text-muted)] hover:border-[var(--border)] hover:text-[var(--text)]"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Posts list */}
      <div className="divide-y divide-[var(--border)]">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/writing/${post.slug}`}
            className="group grid grid-cols-1 gap-2 px-6 py-6 transition-colors hover:bg-[var(--surface-hover)] sm:grid-cols-[120px_1fr_auto] sm:items-baseline sm:gap-6 sm:px-9"
          >
            <time
              dateTime={post.date}
              className="font-mono text-xs text-[var(--text-muted)]"
            >
              {post.formattedDate}
            </time>

            <div className="min-w-0">
              <h2 className="font-serif text-[1.5rem] leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                {post.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {post.summary}
              </p>
              {post.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-2 flex items-center gap-3 sm:mt-0">
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {post.readingTime}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
