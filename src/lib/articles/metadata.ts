import { parseDocument } from "yaml";
import { topics } from "@/lib/topics";
import type { ArticleMetadata, FeaturedPosition } from "./types";

/** Slugs that would collide with other routes under /articles. */
const RESERVED_SLUGS = ["category"];

const FIELDS = [
  "title",
  "slug",
  "description",
  "category",
  "author",
  "publicationDate",
  "updatedDate",
  "status",
  "featured",
  "tags",
  "image",
  "imageAlt",
  "originalUrl",
];

type ParsedSource =
  | { fields: Record<string, unknown>; body: string; bodyLine: number }
  | { error: string };

/** Splits an MDX file into its YAML metadata block and its body. */
export function parseSource(source: string): ParsedSource {
  const match = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m.exec(
    source,
  );
  if (!match || match.index !== 0) {
    return {
      error:
        "The file must start with a metadata block: a line with ---, the metadata fields, then another line with ---.",
    };
  }

  const document = parseDocument(match[1]);
  const [problem] = document.errors;
  if (problem) {
    // The block starts on line 2 of the file.
    const line = (problem.linePos?.[0].line ?? 1) + 1;
    const reason = problem.message.split("\n")[0].replace(/ at line \d+.*$/, "");
    return {
      error: `Line ${line}: the metadata is not valid YAML. ${reason}. If a value contains a colon, put it in quotes.`,
    };
  }

  const fields: unknown = document.toJS() ?? {};
  if (typeof fields !== "object" || fields === null || Array.isArray(fields)) {
    return { error: "The metadata block must be a list of `field: value` lines." };
  }

  return {
    fields: fields as Record<string, unknown>,
    body: source.slice(match[0].length),
    bodyLine: match[0].split("\n").length,
  };
}

function isCalendarDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function isFeaturedPosition(value: unknown): value is FeaturedPosition {
  return value === 1 || value === 2 || value === 3;
}

function isWebAddress(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^https?:\/\/\S+$/.test(value) &&
    URL.canParse(value)
  );
}

/**
 * Checks every field and reports all problems at once.
 * `latestDate` is the last publication date accepted for a published article.
 */
export function validateMetadata(
  fields: Record<string, unknown>,
  latestDate: string,
): { metadata: ArticleMetadata } | { errors: string[] } {
  const errors: string[] = [];
  const show = (value: unknown) => JSON.stringify(value);
  const isMissing = (name: string) =>
    fields[name] === undefined || fields[name] === null || fields[name] === "";

  for (const name of Object.keys(fields)) {
    if (!FIELDS.includes(name)) {
      errors.push(
        `${name}: unknown field. Check the spelling. Allowed fields: ${FIELDS.join(", ")}.`,
      );
    }
  }

  function requiredText(name: string): string {
    const value = fields[name];
    if (isMissing(name)) {
      errors.push(`${name}: required, but missing or empty.`);
    } else if (typeof value !== "string" || !value.trim()) {
      errors.push(`${name}: must be text, but is ${show(value)}. Put it in quotes.`);
    } else {
      return value.trim();
    }
    return "";
  }

  function optionalDate(name: string): string | null {
    const value = fields[name];
    if (isMissing(name)) return null;
    if (isCalendarDate(value)) return value;
    errors.push(
      `${name}: ${show(value)} is not a valid date. Use YYYY-MM-DD, for example 2026-01-31.`,
    );
    return null;
  }

  const title = requiredText("title");
  const slug = requiredText("slug");
  const description = requiredText("description");
  const categoryId = requiredText("category");
  const author = requiredText("author");
  const status = requiredText("status");

  if (slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    errors.push(
      `slug: ${show(slug)} is not valid. Use lowercase letters, numbers and single hyphens, for example my-first-article.`,
    );
  } else if (RESERVED_SLUGS.includes(slug)) {
    errors.push(
      `slug: ${show(slug)} is reserved for the site's own pages. Choose a different slug.`,
    );
  }

  const topic = topics.find(({ id }) => id === categoryId);
  if (categoryId && !topic) {
    errors.push(
      `category: ${show(categoryId)} is not a category ID. Use one of: ${topics.map(({ id }) => id).join(", ")}.`,
    );
  }

  if (status && status !== "draft" && status !== "published") {
    errors.push(`status: ${show(status)} is not valid. Use draft or published.`);
  }

  const publicationDate = optionalDate("publicationDate");
  if (status === "published") {
    if (isMissing("publicationDate")) {
      errors.push(
        "publicationDate: required for a published article. Use YYYY-MM-DD, or set status to draft.",
      );
    } else if (publicationDate && publicationDate > latestDate) {
      errors.push(
        `publicationDate: ${publicationDate} is in the future. Scheduling is not supported, so the article would appear immediately. Keep status as draft until then.`,
      );
    }
  }

  const updatedDate = optionalDate("updatedDate");
  if (updatedDate && publicationDate && updatedDate < publicationDate) {
    errors.push(
      `updatedDate: ${updatedDate} is before publicationDate ${publicationDate}.`,
    );
  }

  let featured: FeaturedPosition | null = null;
  if (!isMissing("featured")) {
    if (isFeaturedPosition(fields.featured)) {
      featured = fields.featured;
    } else {
      errors.push(
        `featured: ${show(fields.featured)} is not a homepage position. Use 1 for the lead article, or 2 or 3. Remove it if the article is not featured.`,
      );
    }
  }

  const tags = fields.tags ?? [];
  const tagsAreValid =
    Array.isArray(tags) &&
    tags.every((tag) => typeof tag === "string" && tag.trim() !== "");
  if (!tagsAreValid) {
    errors.push(
      `tags: must be a list of text values, for example [hiring, culture], but is ${show(tags)}.`,
    );
  }

  let image: ArticleMetadata["image"] = null;
  if (!isMissing("image")) {
    const src = requiredText("image");
    if (isMissing("imageAlt")) {
      errors.push(
        "imageAlt: required when image is set. Describe the image for people who cannot see it.",
      );
    } else {
      image = { src, alt: requiredText("imageAlt") };
    }
  } else if (!isMissing("imageAlt")) {
    errors.push("imageAlt: set, but image is missing. Add image or remove imageAlt.");
  }

  let originalUrl: string | null = null;
  if (!isMissing("originalUrl")) {
    if (isWebAddress(fields.originalUrl)) {
      originalUrl = fields.originalUrl;
    } else {
      errors.push(
        `originalUrl: ${show(fields.originalUrl)} is not a full web address. Start with https://, or remove it if this is not a historical article.`,
      );
    }
  }

  if (errors.length > 0 || !topic) return { errors };

  const shared = {
    title,
    slug,
    description,
    category: topic.id,
    author,
    updatedDate,
    featured,
    tags: tags as string[],
    image,
    originalUrl,
  };
  return {
    metadata:
      status === "published" && publicationDate
        ? { ...shared, status, publicationDate }
        : { ...shared, status: "draft", publicationDate },
  };
}
