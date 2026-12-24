---
title: "Notes on keeping RAG retrieval under 40ms"
date: "2026-11-18"
summary: "Why most retrieval pipelines feel sluggish, and how hybrid BM25 + quantized vectors with a tight candidate budget cut p95 latency by 4x."
tags: ["AI", "Systems"]
published: true
---

Most retrieval-augmented generation demos look fast on a laptop with 200 chunks and completely fall apart the moment you index a real documentation corpus.

When I built **Vortex Retrieval**, the initial pipeline averaged `190ms` at p95 — before the LLM even emitted its first token. Almost none of that time was spent in vector math. It was death by a thousand round trips.

## Where the latency actually went

Profiling a single query broke the budget down like this:

| Stage | Before | After |
| :--- | :--- | :--- |
| Embedding API round trip | 92 ms | 18 ms (local ONNX) |
| Dense + BM25 search | 38 ms | 11 ms (parallel + int8) |
| Reranker pass (top 40) | 55 ms | 9 ms (top 12 budget) |
| **Total p95** | **185 ms** | **38 ms** |

## Reciprocal Rank Fusion in 15 lines

Running lexical search and dense search concurrently, then merging them with Reciprocal Rank Fusion (RRF), avoids fragile score-normalization heuristics:

```ts
export function fuseRanks<T extends { id: string }>(
  lists: T[][],
  k = 60
): Array<{ item: T; score: number }> {
  const scores = new Map<string, { item: T; score: number }>();

  for (const list of lists) {
    list.forEach((item, rank) => {
      const current = scores.get(item.id)?.score ?? 0;
      scores.set(item.id, { item, score: current + 1 / (k + rank + 1) });
    });
  }

  return [...scores.values()].sort((a, b) => b.score - a.score);
}
```

> Measure the full retrieval budget — including serialization and reranking — before touching your index algorithm.

Cutting the reranker window from 40 candidates down to 12 barely moved recall@5 (`0.91 → 0.90`) while slicing nearly 50ms off the tail. For interactive tools, that tradeoff is an easy yes.
