type FaqLike = { category: string | null };

/**
 * The home page shows a short, balanced set: the first questions of each category in the
 * admin's sort order. Everything else lives on /faq.
 */
export const HOME_FAQ_QUOTA: Record<string, number> = {
  "Booking & payment": 2,
  Cancellation: 2,
  "What's included": 1,
  "On the trip": 1,
};

export function pickHomeFaqs<T extends FaqLike>(faqs: T[]): T[] {
  const taken: Record<string, number> = {};
  return faqs.filter((f) => {
    const c = f.category ?? "";
    const quota = HOME_FAQ_QUOTA[c] ?? 0;
    if ((taken[c] ?? 0) >= quota) return false;
    taken[c] = (taken[c] ?? 0) + 1;
    return true;
  });
}

/** Categories in first-seen order, each with its questions, for the full FAQ page. */
export function groupFaqs<T extends FaqLike>(faqs: T[]) {
  const groups = new Map<string, T[]>();
  for (const f of faqs) {
    const c = f.category ?? "More questions";
    groups.set(c, [...(groups.get(c) ?? []), f]);
  }
  return [...groups].map(([category, items]) => ({ category, items, id: category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") }));
}
