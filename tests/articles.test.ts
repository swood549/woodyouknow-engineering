import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { nativeSizeLimit } from "@/components/articles/image-size";
import { compileArticle } from "@/lib/articles/compile";
import { readImageSize } from "@/lib/articles/images";
import { loadArticles } from "@/lib/articles/load";
import { parseSource, validateMetadata } from "@/lib/articles/metadata";
import { readingMinutes } from "@/lib/articles/reading-time";
import {
  selectCategory,
  selectPublished,
  sortNewestFirst,
} from "@/lib/articles/selection";

const TODAY = "2026-07-01";
const valid = {
  title: "Test",
  slug: "test",
  description: "Test",
  category: "leadership",
  author: "Test Fixture",
  publicationDate: "2026-01-31",
  status: "published",
};

function errorsFor(changes: Record<string, unknown>) {
  const result = validateMetadata({ ...valid, ...changes }, TODAY);
  return "errors" in result ? result.errors : [];
}

function assertOneError(changes: Record<string, unknown>, pattern: RegExp) {
  const errors = errorsFor(changes);
  assert.equal(errors.length, 1, JSON.stringify(errors));
  assert.match(errors[0], pattern);
}

const fixtures = loadArticles(["tests/fixtures/articles"]);
const slugs = (articles: readonly { slug: string }[]) =>
  articles.map(({ slug }) => slug);

test("accepts valid metadata and fills in defaults", () => {
  const result = validateMetadata(valid, TODAY);
  assert.ok("metadata" in result);
  assert.equal(result.metadata.featured, null);
  assert.deepEqual(result.metadata.tags, []);
  assert.equal(result.metadata.image, null);
  assert.equal(result.metadata.originalUrl, null);
});

test("requires each required field", () => {
  for (const field of ["title", "slug", "description", "category", "author", "status"]) {
    assertOneError({ [field]: undefined }, new RegExp(`^${field}: required`));
  }
});

test("validates slugs", () => {
  for (const slug of ["Has-Capitals", "has space", "double--hyphen", "-edge", "../up"]) {
    assertOneError({ slug }, /^slug: .* is not valid/);
  }
  assertOneError({ slug: "category" }, /reserved/);
});

test("validates category IDs", () => {
  assertOneError(
    { category: "engineering-leadership" },
    /Use one of: leadership, excellence, reliability, ai, product/,
  );
});

test("validates dates against status", () => {
  assert.deepEqual(errorsFor({ status: "draft", publicationDate: null }), []);
  assertOneError({ publicationDate: null }, /^publicationDate: required for a published/);
  assertOneError({ publicationDate: "2026-02-30" }, /not a valid date/);
  assertOneError({ publicationDate: "31/01/2026" }, /not a valid date/);
  assertOneError({ publicationDate: "2026-07-02" }, /in the future/);
  assertOneError({ updatedDate: "2026-01-30" }, /before publicationDate/);
});

test("validates the remaining fields", () => {
  assertOneError({ status: "live" }, /Use draft or published/);
  assert.deepEqual([1, 2, 3].flatMap((featured) => errorsFor({ featured })), []);
  for (const featured of [0, 4, 1.5, "1", true]) {
    assertOneError({ featured }, /^featured: .* is not a homepage position/);
  }
  assertOneError({ tags: "hiring" }, /must be a list/);
  assertOneError({ image: "/images/a.webp" }, /^imageAlt: required/);
  assertOneError({ imageAlt: "Text" }, /image is missing/);
  assertOneError({ autor: "typo" }, /^autor: unknown field/);
});

test("accepts only a full web address as the original URL", () => {
  const originalUrl = "https://example.com/post/original";
  const result = validateMetadata({ ...valid, originalUrl }, TODAY);
  assert.ok("metadata" in result);
  assert.equal(result.metadata.originalUrl, originalUrl);
  for (const value of ["example.com/post", "/post", "javascript:alert(1)", "https://", 2020]) {
    assertOneError({ originalUrl: value }, /^originalUrl: .* is not a full web address/);
  }
});

test("reports problems in every file at once, with file names", () => {
  assert.throws(
    () => loadArticles(["tests/fixtures/invalid"]),
    ({ message }: Error) => {
      assert.match(message, /bad-yaml\.mdx\n {2}- Line 2: .*not valid YAML/);
      assert.match(message, /no-metadata\.mdx\n {2}- The file must start with/);
      assert.match(message, /bad-fields\.mdx\n(?: {2}- .*\n){9}/);
      assert.match(
        message,
        /duplicate-b\.mdx\n {2}- slug: "test-duplicate" is already used by tests\/fixtures\/invalid\/duplicate-a\.mdx/,
      );
      assert.match(message, /featured: position 1 is already used by .*duplicate-a\.mdx/);
      return true;
    },
  );
});

test("treats a missing directory as having no articles", () => {
  assert.deepEqual(loadArticles(["tests/does-not-exist"]), []);
});

test("sorts and filters articles", () => {
  const published = sortNewestFirst(selectPublished(fixtures));
  assert.deepEqual(slugs(published), ["test-newest", "test-typography", "test-older"]);
  assert.deepEqual(slugs(selectCategory(published, "leadership")), ["test-newest", "test-older"]);
  assert.equal(sortNewestFirst(fixtures)[0].slug, "test-draft");
});

test("calculates reading time from prose only", () => {
  const words = (count: number) => Array(count).fill("word").join(" ");
  assert.equal(readingMinutes(""), 1);
  assert.equal(readingMinutes(words(225)), 1);
  assert.equal(readingMinutes(words(226)), 2);
  assert.equal(readingMinutes(`${words(225)}\n\n\`\`\`ts\n${words(500)}\n\`\`\`\n`), 1);
  assert.equal(readingMinutes(`${words(224)} [word](https://example.com/a/b/c)`), 1);
});

test("reads image sizes and explains image problems", () => {
  assert.deepEqual(readImageSize("/images/scott-wood.webp"), { width: 1086, height: 1448 });
  assert.throws(() => readImageSize("/images/articles/missing.webp"), /Add the file at public/);
  assert.throws(() => readImageSize("https://example.com/a.png"), /not supported/);
  assert.throws(() => readImageSize("/images/../../secret.png"), /not supported/);
});

test("never enlarges an image beyond its own width", () => {
  assert.deepEqual(nativeSizeLimit(167), {
    sizes: "(min-width: 50rem) 167px, 92vw",
    style: { maxWidth: 167 },
  });
  assert.equal(nativeSizeLimit(1086).sizes, "(min-width: 50rem) 720px, 92vw");
});

test("keeps a metadata-like divider inside the body", () => {
  const source = parseSource("---\ntitle: A\n---\n\nOne\n\n---\n\nTwo\n");
  assert.ok("body" in source);
  assert.equal(source.body, "\nOne\n\n---\n\nTwo\n");
  assert.equal(source.bodyLine, 4);
});

test("compiles every element and reports content errors by line", async () => {
  const typography = fixtures.find(({ slug }) => slug === "test-typography")!;
  const html = renderToStaticMarkup(createElement(await compileArticle(typography)));
  for (const tag of ["h2", "h3", "h4", "ul", "ol", "blockquote", "table", "pre", "code", "hr", "img"]) {
    assert.match(html, new RegExp(`<${tag}[ >/]`));
  }
  assert.match(html, /<img[^>]*width="1086"/);

  const compile = (body: string) => compileArticle({ ...typography, body, bodyLine: 10 });
  await assert.rejects(compile("Text\n\n# Title"), /typography\.mdx:12:1\n.*Start headings/);
  await assert.rejects(compile("![](/images/scott-wood.webp)"), /:10:1\n.*alternative text/);
  await assert.rejects(compile("Text <Unclosed>"), /typography\.mdx:10:/);
});

test("loads only a first image near the top immediately", async () => {
  const typography = fixtures.find(({ slug }) => slug === "test-typography")!;
  const image = "![Test](/images/scott-wood.webp)";
  const words = (count: number) => Array(count).fill("word").join(" ");
  const loading = async (body: string, cover: typeof typography.image = null) => {
    const article = { ...typography, image: cover, body };
    const html = renderToStaticMarkup(createElement(await compileArticle(article)));
    return (html.match(/<img[^>]*>/g) ?? []).map((tag) =>
      /loading="eager"/.test(tag) && /fetchPriority="high"/i.test(tag) ? "now" : "lazy",
    );
  };

  assert.deepEqual(await loading(`${words(99)}\n\n${image}\n\n${image}`), ["now", "lazy"]);
  assert.deepEqual(await loading(`${words(100)}\n\n${image}`), ["lazy"]);
  assert.deepEqual(await loading(`- ${words(60)}\n- **${words(60)}**\n\n${image}`), ["lazy"]);
  assert.deepEqual(await loading(image, typography.image), ["lazy"]);
});
