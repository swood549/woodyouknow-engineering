import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { readImageSize } from "./images";
import { parseSource, validateMetadata } from "./metadata";
import { readingMinutes } from "./reading-time";
import type { Article, ImageSize } from "./types";

/**
 * Reads and validates every .mdx file in the given project-relative
 * directories. Throws one error that lists every problem in every file.
 */
export function loadArticles(directories: readonly string[]): Article[] {
  const articles: Article[] = [];
  const problems = new Map<string, string[]>();
  const report = (file: string, ...messages: string[]) =>
    problems.set(file, [...(problems.get(file) ?? []), ...messages]);

  // Allow one day ahead, because the build server's clock is in UTC.
  const latestDate = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);

  for (const file of directories.flatMap(listArticleFiles)) {
    const source = parseSource(readFileSync(resolveFromRoot(file), "utf8"));
    if ("error" in source) {
      report(file, source.error);
      continue;
    }

    const result = validateMetadata(source.fields, latestDate);
    if ("errors" in result) {
      report(file, ...result.errors);
      continue;
    }

    const { metadata } = result;
    if (metadata.status === "published" && !source.body.trim()) {
      report(file, "The article has no content. Write it, or set status to draft.");
    }

    let imageSize: ImageSize | null = null;
    if (metadata.image) {
      try {
        imageSize = readImageSize(metadata.image.src);
      } catch (error) {
        report(file, (error as Error).message);
      }
    }

    const duplicate = articles.find(({ slug }) => slug === metadata.slug);
    if (duplicate) {
      report(
        file,
        `slug: "${metadata.slug}" is already used by ${duplicate.file}. Give each article its own slug.`,
      );
    }

    const rival = articles.find(
      ({ featured }) => featured !== null && featured === metadata.featured,
    );
    if (rival) {
      report(
        file,
        `featured: position ${metadata.featured} is already used by ${rival.file}. Give each featured article its own position.`,
      );
    }

    articles.push({
      ...metadata,
      imageSize,
      readingMinutes: readingMinutes(source.body),
      body: source.body,
      file,
      bodyLine: source.bodyLine,
    });
  }

  if (problems.size > 0) {
    const details = [...problems].map(
      ([file, messages]) =>
        `${file}\n${messages.map((message) => `  - ${message}`).join("\n")}`,
    );
    throw new Error(`Article content needs fixing:\n\n${details.join("\n\n")}\n`);
  }

  return articles;
}

function listArticleFiles(directory: string): string[] {
  let names: string[];
  try {
    names = readdirSync(resolveFromRoot(directory));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
  return names
    .filter((name) => name.endsWith(".mdx"))
    .sort()
    .map((name) => `${directory}/${name}`);
}

function resolveFromRoot(file: string) {
  return path.join(/* turbopackIgnore: true */ process.cwd(), file);
}
