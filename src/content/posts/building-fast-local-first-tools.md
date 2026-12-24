---
title: "Building fast local-first tools in the browser"
date: "2026-07-12"
summary: "Lessons from moving state into IndexedDB so every keystroke feels instantaneous, even on flaky Wi-Fi."
tags: ["Frontend", "Systems"]
published: true
---

Waiting 300ms for a spinner every time you rename a note or toggle a filter quietly drains the joy out of a web app.

With **Slate Local**, the core rule was simple: **no user interaction is allowed to wait on the network**.

## Write locally first, sync in the background

Every mutation commits to an in-memory store and flushes asynchronously to `IndexedDB`. When the network is available, a background worker reconciles operations with a lightweight CRDT log.

```ts
export async function saveDocumentLocally(
  db: IDBDatabase,
  doc: { id: string; body: string; updatedAt: number }
): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("documents", "readwrite");
    tx.objectStore("documents").put(doc);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
```

Once you build one app where every click resolves in under 16 milliseconds, it is very hard to go back to loading spinners.
