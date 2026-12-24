"use client";

import * as React from "react";
import { GUTTER } from "@/components/frame";
import { PostRow, type PostRowData } from "@/components/post-row";

export function WritingIndex({ posts }: { posts: PostRowData[] }) {
  const [selectedTag, setSelectedTag] = React.useState<string>("All");

  const tags = React.useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags?.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set).sort()];
  }, [posts]);

  const filtered = React.useMemo(() => {
    if (selectedTag === "All") return posts;
    return posts.filter((p) => p.tags?.includes(selectedTag));
  }, [posts, selectedTag]);

  return (
    <div>
      {tags.length > 2 && (
        <div
          className={`flex flex-wrap items-center gap-1 border-b border-[var(--border)] bg-[var(--bg-subtle)] py-3 ${GUTTER}`}
        >
          {tags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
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
      )}

      <div className="divide-y divide-[var(--border)]">
        {filtered.map((post) => (
          <PostRow key={post.slug} post={post} showTags />
        ))}
      </div>
    </div>
  );
}
