import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionFrame, SectionHeader } from "@/components/frame";
import { formatPostDate, type PostMeta } from "@/lib/posts";

export function WritingSection({ posts }: { posts: PostMeta[] }) {
  const recentPosts = posts.slice(0, 4);

  return (
    <SectionFrame id="writing">
      <SectionHeader
        index="03"
        title="Writing"
        subtitle="Field notes on backend systems, concurrency, and full-stack craft."
        rightSlot={
          <Link
            href="/writing"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            <span>All posts ({posts.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />

      <div className="divide-y divide-[var(--border)]">
        {recentPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/writing/${post.slug}`}
            className="group grid grid-cols-1 gap-2 px-6 py-5 transition-colors hover:bg-[var(--surface-hover)] sm:grid-cols-[120px_1fr_auto] sm:items-baseline sm:gap-6 sm:px-9"
          >
            <time
              dateTime={post.date}
              className="font-mono text-xs text-[var(--text-muted)]"
            >
              {formatPostDate(post.date)}
            </time>

            <div className="min-w-0">
              <h3 className="font-serif text-[1.35rem] leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                {post.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-sm text-[var(--text-muted)]">
                {post.summary}
              </p>
            </div>

            <div className="mt-1 flex items-center gap-3 sm:mt-0">
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {post.readingTime}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
            </div>
          </Link>
        ))}
      </div>
    </SectionFrame>
  );
}
