import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Rss } from "lucide-react";
import { GUTTER, SectionFrame } from "@/components/frame";
import { WritingIndex } from "@/components/writing-index";
import { formatPostDate, getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on backend systems, desktop apps, and full-stack engineering.",
};

export default function WritingPage() {
  const posts = getAllPosts().map((post) => ({
    ...post,
    formattedDate: formatPostDate(post.date),
  }));

  return (
    <SectionFrame noTopBorder showCrosshairs={false}>
      <div
        className={`border-b border-[var(--border)] pt-10 pb-10 sm:pt-12 sm:pb-12 ${GUTTER}`}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Home</span>
        </Link>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[2.25rem] font-semibold leading-tight tracking-[-0.035em] text-[var(--text)] sm:text-[2.75rem]">
              Writing
            </h1>
            <p className="mt-2 max-w-[520px] text-[15px] leading-relaxed text-[var(--text-muted)]">
              Engineering write-ups on how I design and build software —{" "}
              {posts.length} {posts.length === 1 ? "post" : "posts"} so far.
            </p>
          </div>

          <Link
            href="/rss.xml"
            target="_blank"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-[13px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
          >
            <Rss className="h-4 w-4" />
            <span>RSS</span>
          </Link>
        </div>
      </div>

      <WritingIndex posts={posts} />
    </SectionFrame>
  );
}
