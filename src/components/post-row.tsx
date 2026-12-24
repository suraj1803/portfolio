import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GUTTER } from "@/components/frame";

export interface PostRowData {
  slug: string;
  title: string;
  summary: string;
  date: string;
  formattedDate: string;
  readingTime: string;
  tags?: string[];
}

export function PostRow({
  post,
  showTags = false,
}: {
  post: PostRowData;
  showTags?: boolean;
}) {
  return (
    <Link
      href={`/writing/${post.slug}`}
      className={`group grid grid-cols-1 gap-1.5 py-6 transition-colors hover:bg-[var(--surface-hover)] sm:grid-cols-[128px_1fr_auto] sm:gap-8 ${GUTTER}`}
    >
      <time
        dateTime={post.date}
        className="pt-0.5 font-mono text-[13px] text-[var(--text-muted)]"
      >
        {post.formattedDate}
      </time>

      <div className="min-w-0">
        <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.015em] text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
          {post.title.replace(/-/g, "\u2011")}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)]">
          {post.summary}
        </p>
        {showTags && post.tags && post.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-xs text-[var(--text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-1 flex items-center gap-3 sm:mt-0 sm:self-start sm:pt-1">
        <span className="font-mono text-xs whitespace-nowrap text-[var(--text-muted)]">
          {post.readingTime}
        </span>
        <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
      </div>
    </Link>
  );
}
