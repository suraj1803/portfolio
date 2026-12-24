export type ProjectCategory = "All" | "AI / ML" | "Systems" | "Web / Tools";

export interface ProjectLink {
  label: string;
  href: string;
  type: "github" | "live" | "demo";
}

export interface Project {
  id: string;
  title: string;
  year: string;
  category: Exclude<ProjectCategory, "All">;
  featured: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  /** Visual motif for featured spotlight preview card */
  motif?: "waveform" | "grid";
  metric?: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "AI / ML",
  "Systems",
  "Web / Tools",
];

export const PROJECTS: Project[] = [
  {
    id: "vortex-rag",
    title: "Vortex Retrieval",
    year: "2026",
    category: "AI / ML",
    featured: true,
    summary:
      "Hybrid BM25 + dense vector retrieval engine with sub-40ms p95 query latency and deterministic citation spans.",
    highlights: [
      "Combines reciprocal rank fusion with lightweight cross-encoder reranking over chunked technical docs.",
      "Built an evaluation harness tracking recall@5, groundedness, and tail latency across 10k synthetic queries.",
      "Exposes a streaming HTTP API and drop-in CLI for indexing local repositories offline.",
    ],
    stack: ["TypeScript", "Python", "Qdrant", "FastAPI", "Next.js"],
    links: [
      { label: "GitHub", href: "https://github.com", type: "github" },
      { label: "Live Demo", href: "https://example.com", type: "live" },
    ],
    motif: "waveform",
    metric: "38ms p95",
  },
  {
    id: "slate-notes",
    title: "Slate Local",
    year: "2026",
    category: "Web / Tools",
    featured: true,
    summary:
      "Keyboard-first local-first Markdown studio with instant full-text search, CRDT sync, and zero-latency cold start.",
    highlights: [
      "Persists every keystroke to IndexedDB with background conflict-free sync across tabs and devices.",
      "Custom command palette, Vim-friendly navigation, and distraction-free split preview.",
      "Ships under 65 KB gzipped with zero runtime layout shift.",
    ],
    stack: ["React", "TypeScript", "IndexedDB", "Tailwind CSS", "CRDT"],
    links: [
      { label: "GitHub", href: "https://github.com", type: "github" },
      { label: "Try Live", href: "https://example.com", type: "live" },
    ],
    motif: "grid",
    metric: "62 KB gz",
  },
  {
    id: "pulse-proxy",
    title: "Pulse Edge Proxy",
    year: "2025",
    category: "Systems",
    featured: false,
    summary:
      "Lightweight HTTP reverse proxy with token-bucket rate limiting, live latency histograms, and hot-reloadable routes.",
    highlights: [
      "Implemented lock-free sliding-window rate limits per API key and IP subnet.",
      "Streams structured request logs and p50/p95/p99 metrics to a minimal terminal dashboard.",
      "Benchmarked at 45k req/s on a single 4-core VM with <12 MB resident memory.",
    ],
    stack: ["Go", "Linux", "Prometheus", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com", type: "github" }],
  },
  {
    id: "diff-lens",
    title: "DiffLens CLI",
    year: "2025",
    category: "AI / ML",
    featured: false,
    summary:
      "Terminal code-review assistant that summarizes staged git diffs, flags risky edge cases, and drafts crisp commit messages.",
    highlights: [
      "Parses AST-aware hunks to keep prompt context tight and avoid noisy whole-file dumps.",
      "Supports both local Ollama models and cloud providers through a unified provider adapter.",
    ],
    stack: ["TypeScript", "Node.js", "Tree-sitter", "Git"],
    links: [{ label: "GitHub", href: "https://github.com", type: "github" }],
  },
  {
    id: "chronicle-kv",
    title: "Chronicle KV",
    year: "2025",
    category: "Systems",
    featured: false,
    summary:
      "Append-only log-structured key-value store with crash recovery, background compaction, and Bloom filter lookups.",
    highlights: [
      "Write-ahead log with CRC32 checksums guarantees durability across abrupt process kills.",
      "Background segment compaction reclaims stale keys without blocking concurrent readers.",
    ],
    stack: ["Rust", "Systems", "Storage"],
    links: [{ label: "GitHub", href: "https://github.com", type: "github" }],
  },
  {
    id: "typecraft-grid",
    title: "Typecraft Specimen",
    year: "2024",
    category: "Web / Tools",
    featured: false,
    summary:
      "Interactive typography scale & contrast lab for testing serif/sans/mono pairings and exporting ready-to-paste CSS tokens.",
    highlights: [
      "Computes WCAG AA/AAA contrast ratios in real time across light and dark surface tokens.",
      "Exports clean Tailwind v4 `@theme` blocks and CSS custom properties in one click.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    links: [
      { label: "GitHub", href: "https://github.com", type: "github" },
      { label: "Live", href: "https://example.com", type: "live" },
    ],
  },
];
