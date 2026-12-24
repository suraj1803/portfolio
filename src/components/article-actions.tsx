"use client";

import * as React from "react";
import { Check, Copy, Link2 } from "lucide-react";
import { toast } from "sonner";

interface ArticleActionsProps {
  title: string;
  rawMarkdown: string;
}

export function ArticleActions({ title, rawMarkdown }: ArticleActionsProps) {
  const [copiedLink, setCopiedLink] = React.useState(false);
  const [copiedMd, setCopiedMd] = React.useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      toast.success("Article link copied");
      setTimeout(() => setCopiedLink(false), 1600);
    } catch {
      toast.error("Could not copy link");
    }
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(`# ${title}\n\n${rawMarkdown}`);
      setCopiedMd(true);
      toast.success("Markdown copied to clipboard");
      setTimeout(() => setCopiedMd(false), 1600);
    } catch {
      toast.error("Could not copy Markdown");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] h-8 px-3 text-[13px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
      >
        {copiedLink ? (
          <Check className="h-3.5 w-3.5 text-[var(--status-green)]" />
        ) : (
          <Link2 className="h-3.5 w-3.5" />
        )}
        <span>Share</span>
      </button>

      <button
        type="button"
        onClick={handleCopyMarkdown}
        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] h-8 px-3 text-[13px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
      >
        {copiedMd ? (
          <Check className="h-3.5 w-3.5 text-[var(--status-green)]" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
        <span>Copy Markdown</span>
      </button>
    </div>
  );
}
