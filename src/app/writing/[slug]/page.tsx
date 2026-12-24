import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GUTTER, SectionFrame } from "@/components/frame";
import { ArticleActions } from "@/components/article-actions";
import { formatPostDate, getAllPosts, getPostBySlug } from "@/lib/posts";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Not Found" };

  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const allPosts = getAllPosts();
  const currentIdx = allPosts.findIndex((p) => p.slug === slug);
  const newerPost = currentIdx > 0 ? allPosts[currentIdx - 1] : null;
  const olderPost =
    currentIdx >= 0 && currentIdx < allPosts.length - 1
      ? allPosts[currentIdx + 1]
      : null;

  return (
    <SectionFrame noTopBorder showCrosshairs={false}>
      {/* Article Header */}
      <header
        className={`border-b border-[var(--border)] pt-10 pb-8 sm:pt-12 sm:pb-10 ${GUTTER}`}
      >
        <Link
          href="/writing"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All writing</span>
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-2 font-mono text-[13px] text-[var(--text-muted)]">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span aria-hidden="true" className="opacity-50">·</span>
          <span>{post.readingTime}</span>
        </div>

        <h1 className="mt-3 text-[2rem] font-semibold leading-[1.15] tracking-[-0.035em] text-pretty text-[var(--text)] sm:text-[2.5rem] sm:leading-[1.12]">
          {post.title.replace(/-/g, "\u2011")}
        </h1>

        <p className="mt-4 max-w-[640px] text-[17px] leading-relaxed text-[var(--text-secondary)]">
          {post.summary}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs text-[var(--text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <ArticleActions title={post.title} rawMarkdown={post.rawContent} />
        </div>
      </header>

      {/* Rendered Markdown Body */}
      <article
        className={`editorial-prose py-10 sm:py-14 ${GUTTER}`}
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      {/* Previous / Next Navigation */}
      {(olderPost || newerPost) && (
        <nav
          aria-label="More articles"
          className="grid grid-cols-1 border-t border-[var(--border)] sm:grid-cols-2"
        >
          {olderPost ? (
            <Link
              href={`/writing/${olderPost.slug}`}
              className={`group flex flex-col gap-1.5 border-b border-[var(--border)] py-6 transition-colors hover:bg-[var(--surface-hover)] sm:border-r sm:border-b-0 ${GUTTER}`}
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Previous</span>
              </span>
              <span className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                {olderPost.title}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block sm:border-r sm:border-[var(--border)]" />
          )}

          {newerPost ? (
            <Link
              href={`/writing/${newerPost.slug}`}
              className={`group flex flex-col items-end gap-1.5 py-6 text-right transition-colors hover:bg-[var(--surface-hover)] ${GUTTER}`}
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                {newerPost.title}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}
        </nav>
      )}
    </SectionFrame>
  );
}
