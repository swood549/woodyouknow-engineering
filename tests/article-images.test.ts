import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { text } from "node:stream/consumers";
import { test } from "node:test";
import { prerenderToNodeStream } from "react-dom/static";
import { readImageSize } from "@/lib/articles/images";

// Include drafts and test fixtures, as `next dev` does.
Object.assign(process.env, { NODE_ENV: "development", ARTICLE_FIXTURES: "1" });
const { getArticles } = await import("@/lib/articles");
// register.mjs compiles components to CommonJS, so load the page with require.
const { default: ArticlePage } = createRequire(import.meta.url)(
  "@/app/articles/[slug]/page",
) as typeof import("@/app/articles/[slug]/page");

const attribute = (tag: string, name: string) =>
  new RegExp(` ${name}="([^"]*)"`).exec(tag)?.[1] ?? "";

for (const article of getArticles()) {
  test(`shows images at or below their own size: ${article.slug}`, async () => {
    const page = await ArticlePage({
      params: Promise.resolve({ slug: article.slug }),
      searchParams: Promise.resolve({}),
    });
    const { prelude } = await prerenderToNodeStream(page);
    const images = (await text(prelude)).match(/<img[^>]*>/g) ?? [];

    const written = article.body.match(/!\[/g)?.length ?? 0;
    assert.equal(images.length, written + (article.image ? 1 : 0));

    // Only the first image may skip lazy loading.
    for (const image of images.slice(1)) {
      assert.equal(attribute(image, "loading"), "lazy", image);
    }

    for (const image of images) {
      const src = decodeURIComponent(
        /[?&;]url=([^&"]+)/.exec(attribute(image, "src"))?.[1] ?? "",
      );
      const { width, height } = readImageSize(src);
      assert.equal(attribute(image, "width"), String(width), src);
      assert.equal(attribute(image, "height"), String(height), src);
      assert.match(
        attribute(image, "style"),
        new RegExp(`(^|;)max-width:${width}px(;|$)`),
        `${src} is ${width}px wide, but the page lets it grow larger. Pass nativeSizeLimit(width) to the image.`,
      );
      assert.doesNotMatch(attribute(image, "class"), /min-[wh]-|scale-|!/, src);
    }
  });
}

test("has no style that overrides the image size limit", () => {
  for (const file of [
    "src/app/globals.css",
    "src/components/articles/article-body.css",
  ]) {
    const css = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    for (const [, selector, rules] of css.matchAll(/([^{};]+)\{([^{}]*)\}/g)) {
      if (!/\b(img|figure)\b/.test(selector)) continue;
      assert.doesNotMatch(
        rules,
        /!important|min-(width|height|inline-size|block-size)|\b(transform|scale|zoom)\s*:/,
        `${file}: "${selector.trim()}" can enlarge images beyond their own size.`,
      );
    }
  }
});
