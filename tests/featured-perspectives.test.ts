import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { loadArticles } from "@/lib/articles/load";
import { selectFeatured } from "@/lib/articles/selection";
import type { Article } from "@/lib/articles/types";

// register.mjs compiles components to CommonJS, so load this one with require.
const { FeaturedPerspectives } = createRequire(import.meta.url)(
  "@/components/home/FeaturedPerspectives",
) as typeof import("@/components/home/FeaturedPerspectives");

const template = loadArticles(["tests/fixtures/articles"]).find(
  ({ slug }) => slug === "test-newest",
)!;

function article(slug: string, changes: Partial<Article>) {
  return { ...template, slug, title: `Title ${slug}`, ...changes } as Article;
}

const slugs = (articles: readonly Article[]) =>
  articles.map(({ slug }) => slug);

const render = (articles: readonly Article[]) =>
  renderToStaticMarkup(createElement(FeaturedPerspectives, { articles }));

const titleLinks = (html: string) =>
  [...html.matchAll(/<h3[^>]*><a[^>]*href="([^"]*)"/g)].map(([, href]) => href);

test("orders featured articles by position, not by date or file order", () => {
  const articles = [
    article("third", { featured: 3, publicationDate: "2026-03-01" }),
    article("unfeatured", { featured: null }),
    article("first", { featured: 1, publicationDate: "2020-01-01" }),
    article("second", { featured: 2, publicationDate: "2026-06-01" }),
  ];
  assert.deepEqual(slugs(selectFeatured(articles)), ["first", "second", "third"]);
});

test("never features a draft, and moves the next article up", () => {
  const draft = article("draft", { featured: 1, status: "draft" });
  const second = article("second", { featured: 2 });
  const third = article("third", { featured: 3 });
  assert.deepEqual(slugs(selectFeatured([third, draft, second])), ["second", "third"]);
  assert.deepEqual(selectFeatured([draft]), []);
});

test("renders the site's own featured articles in order", () => {
  const featured = selectFeatured(loadArticles(["content/articles"]));
  assert.deepEqual(
    titleLinks(render(featured)),
    slugs(featured).map((slug) => `/articles/${slug}`),
  );
});

test("shows nothing when no article is featured", () => {
  assert.equal(render([]), "");
});

test("shows one, two or three articles in order, with their details", () => {
  const all = ["a", "b", "c"].map((slug) => article(slug, {}));
  for (const count of [1, 2, 3]) {
    const html = render(all.slice(0, count));
    const times = (value: string) => html.split(value).length - 1;

    assert.deepEqual(
      titleLinks(html),
      ["/articles/a", "/articles/b", "/articles/c"].slice(0, count),
    );
    assert.equal(times("Engineering Leadership"), count);
    assert.equal(times(template.description), count);
    assert.equal(times("June 20, 2026"), count);
    assert.equal(times("1 min read"), count);
    assert.match(html, /href="\/articles"[^>]*>Explore all articles/);
    // Columns only when there is something beside the lead.
    assert.equal(html.includes("lg:grid-cols"), count > 1);
  }
});
