// Logical groupings of chapters shown on the homepage and side nav.
// Parts are UI-only - they are not clickable and do not have pages.
// To re-order, rename, add, or remove a part, edit this list.

export type Part = {
  title: string;
  // Inclusive chapter-number range matched against the `chapter` frontmatter.
  range: [number, number];
};

export const parts: readonly Part[] = [
  { title: "Part 1: Foundations", range: [1, 4] },
  { title: "Part 2: One-time signatures", range: [5, 9] },
  { title: "Part 3: From one signature to many", range: [10, 14] },
  { title: "Part 4: Stateful signatures in practice", range: [15, 18] },
  { title: "Part 5: Few-time signatures", range: [19, 20] },
  { title: "Part 6: Stateless signatures", range: [21, 26] },
  { title: "Part 7: Shipping it", range: [27, 28] },
];

export type ChapterLike = { chapter: string | number };

export type GroupedChapters<T extends ChapterLike> = {
  title: string | null; // null = ungrouped bucket (e.g. the demo chapter)
  items: T[];
}[];

export function groupChaptersByPart<T extends ChapterLike>(
  chapters: readonly T[],
): GroupedChapters<T> {
  const buckets = parts.map((p) => ({ title: p.title, items: [] as T[] }));
  const ungrouped: T[] = [];

  for (const ch of chapters) {
    const n =
      typeof ch.chapter === "string" ? parseInt(ch.chapter, 10) : ch.chapter;
    const idx = parts.findIndex((p) => n >= p.range[0] && n <= p.range[1]);
    if (idx >= 0) buckets[idx].items.push(ch);
    else ungrouped.push(ch);
  }

  const byNumber = (a: T, b: T) =>
    parseInt(String(a.chapter), 10) - parseInt(String(b.chapter), 10);

  buckets.forEach((b) => b.items.sort(byNumber));
  ungrouped.sort(byNumber);

  const result: GroupedChapters<T> = buckets.filter((b) => b.items.length > 0);
  if (ungrouped.length > 0) result.push({ title: null, items: ungrouped });
  return result;
}
