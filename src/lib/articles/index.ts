import "server-only";
import { cache } from "react";
import type { TopicId } from "@/lib/topics";
import { loadArticles } from "./load";
import {
  selectCategory,
  selectFeatured,
  selectPublished,
  sortNewestFirst,
} from "./selection";

export type { Article } from "./types";

/**
 * The only source of articles for pages. Drafts and test fixtures exist only in
 * `next dev`. Every build, including Vercel previews, runs with NODE_ENV set to
 * "production", so it never returns them.
 */
const getAllArticles = cache(() => {
  const isDevelopment = process.env.NODE_ENV === "development";
  const directories = ["content/articles"];
  if (isDevelopment && process.env.ARTICLE_FIXTURES === "1") {
    directories.push("tests/fixtures/articles");
  }

  // Drafts are validated in every environment, then dropped outside development.
  const articles = loadArticles(directories);
  return sortNewestFirst(isDevelopment ? articles : selectPublished(articles));
});

export function getArticles(category?: TopicId) {
  const articles = getAllArticles();
  return category ? selectCategory(articles, category) : articles;
}

/** Articles for Featured Perspectives, in order. Never includes drafts. */
export function getFeaturedArticles() {
  return selectFeatured(getAllArticles());
}

export function getArticle(slug: string) {
  return getAllArticles().find((article) => article.slug === slug);
}

/** Keeps a listing out of search engines until it has a published article. */
export function listingRobots(category?: TopicId) {
  const isEmpty = selectPublished(getArticles(category)).length === 0;
  return isEmpty ? { index: false } : undefined;
}
