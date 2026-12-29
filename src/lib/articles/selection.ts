import type { TopicId } from "@/lib/topics";
import type { Article } from "./types";

/** Newest first. Undated drafts come before everything else. */
export function sortNewestFirst<T extends Article>(articles: readonly T[]): T[] {
  const key = (article: T) => article.publicationDate ?? "9999";

  return [...articles].sort(
    (a, b) =>
      key(b).localeCompare(key(a)) || a.title.localeCompare(b.title, "en"),
  );
}

export function selectPublished(articles: readonly Article[]) {
  return articles.filter((article) => article.status === "published");
}

export function selectCategory(articles: readonly Article[], id: TopicId) {
  return articles.filter((article) => article.category === id);
}

export function selectFeatured(articles: readonly Article[]) {
  return articles.filter((article) => article.featured);
}
