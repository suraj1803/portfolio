import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Rss } from "lucide-react";
import { SectionFrame } from "@/components/frame";
import { WritingIndex } from "@/components/writing-index";
import { formatPostDate, getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Field notes on engineering systems, AI retrieval, and calm developer interfaces.",
};

export default function WritingPage() {
  const posts = getAllPosts().map((post) => ({
    ...post,
    formattedDate: formatPostDate(post.date),
  }));

  return (
    <SectionFrame noTopBorder showCrosshairs={false}>
      <div className="border-b border-[var(--border)] px-6 py-10 sm:px-9 sm:py-12">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back home</span>
        </Link>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
              Archive · {posts.length} {posts.length === 1 ? "essay" : "essays"}
            </p>
            <h1 className="font-serif text-[2.5rem] leading-none tracking-[-0.015em] text-[var(--text)] sm:text-[3rem]">
              Writing
            </h1>
            <p className="mt-3 max-w-xl text-sm text-[var(--text-muted)]">
              Short engineering essays, benchmarks, and notes on building fast
              software.
            </p>
          </div>

          <Link
            href="/rss.xml"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
          >
            <Rss className="h-3.5 w-3.5" />
            <span>RSS Feed</span>
          </Link>
        </div>
      </div>

      <WritingIndex posts={posts} />
    </SectionFrame>
  );
}
