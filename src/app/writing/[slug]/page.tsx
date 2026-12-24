import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SectionFrame } from "@/components/frame";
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
      <header className="border-b border-[var(--border)] px-6 py-10 sm:px-9 sm:py-12">
        <Link
          href="/writing"
          className="mb-7 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All writing</span>
        </Link>

        <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime}</span>
        </div>

        <h1 className="font-serif text-[2.3rem] leading-[1.12] tracking-[-0.015em] text-[var(--text)] sm:text-[3rem]">
          {post.title}
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          {post.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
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
        className="editorial-prose px-6 py-10 sm:px-9 sm:py-12"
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
              className="group flex flex-col gap-1 border-b border-[var(--border)] px-6 py-6 transition-colors hover:bg-[var(--surface-hover)] sm:border-r sm:border-b-0 sm:px-9"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                <ArrowLeft className="h-3 w-3" />
                <span>Previous</span>
              </span>
              <span className="font-serif text-lg text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                {olderPost.title}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block sm:border-r sm:border-[var(--border)]" />
          )}

          {newerPost ? (
            <Link
              href={`/writing/${newerPost.slug}`}
              className="group flex flex-col items-end gap-1 px-6 py-6 text-right transition-colors hover:bg-[var(--surface-hover)] sm:px-9"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                <span>Next</span>
                <ArrowRight className="h-3 w-3" />
              </span>
              <span className="font-serif text-lg text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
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
