import type { TopicId } from "@/lib/topics";

type SharedMetadata = {
  title: string;
  slug: string;
  description: string;
  category: TopicId;
  author: string;
  /** ISO date, e.g. 2026-01-31. */
  updatedDate: string | null;
  featured: boolean;
  tags: readonly string[];
  image: { src: string; alt: string } | null;
  /** Where a historical article first appeared. Null for contemporary articles. */
  originalUrl: string | null;
};

export type ArticleMetadata = SharedMetadata &
  (
    | { status: "published"; publicationDate: string }
    | { status: "draft"; publicationDate: string | null }
  );

export type ImageSize = { width: number; height: number };

export type Article = ArticleMetadata & {
  readingMinutes: number;
  /** Size of `image`, when there is one. */
  imageSize: ImageSize | null;
  /** MDX source without the metadata block. */
  body: string;
  /** Project-relative path, used in error messages. */
  file: string;
  /** Line of `file` on which `body` starts, used in error messages. */
  bodyLine: number;
};
