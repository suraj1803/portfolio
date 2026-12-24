import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionFrame, SectionHeader } from "@/components/frame";
import { PostRow } from "@/components/post-row";
import { formatPostDate, type PostMeta } from "@/lib/posts";

export function WritingSection({ posts }: { posts: PostMeta[] }) {
  const recentPosts = posts.slice(0, 4);

  return (
    <SectionFrame id="writing">
      <SectionHeader
        index="03"
        title="Writing"
        subtitle="Notes on backend systems, desktop apps, and full-stack craft."
        rightSlot={
          <Link
            href="/writing"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            <span>All posts</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="divide-y divide-[var(--border)]">
        {recentPosts.map((post) => (
          <PostRow
            key={post.slug}
            post={{ ...post, formattedDate: formatPostDate(post.date) }}
          />
        ))}
      </div>
    </SectionFrame>
  );
}
