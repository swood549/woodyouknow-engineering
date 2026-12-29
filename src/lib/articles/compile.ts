import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { readImageSize } from "./images";
import type { Article } from "./types";

/**
 * Compiles an article's MDX to a component.
 *
 * SECURITY: MDX is executable code, and this runs it on the server. Only pass
 * articles read from this repository. Never compile text from a request, a
 * database, an API or any other outside source.
 */
export async function compileArticle({ body, bodyLine, file }: Article) {
  try {
    const { default: Content } = await evaluate(
      // Leading blank lines keep line numbers in errors true to the file.
      { path: file, value: "\n".repeat(bodyLine - 1) + body },
      { ...runtime, remarkPlugins: [remarkGfm, checkStructure] },
    );
    return Content;
  } catch (error) {
    const { reason, message, line, column } = error as Error & {
      reason?: string;
      line?: number;
      column?: number;
    };
    const position = line ? `:${line}:${column ?? 1}` : "";
    throw new Error(`${file}${position}\n  - ${reason ?? message}`, {
      cause: error,
    });
  }
}

/** The parts of a Markdown syntax tree that `checkStructure` uses. */
type MarkdownNode = {
  type: string;
  depth?: number;
  url?: string;
  alt?: string | null;
  data?: { hProperties?: Record<string, unknown> };
  children?: MarkdownNode[];
};

type MarkdownFile = {
  fail(reason: string, node: MarkdownNode): never;
};

/** Remark plugin: enforces article rules and prepares images. */
function checkStructure() {
  return (tree: MarkdownNode, file: MarkdownFile) => {
    function visit(node: MarkdownNode) {
      if (node.type === "heading" && node.depth === 1) {
        file.fail(
          "The article title is already the page's main heading. Start headings in the article at ## instead of #.",
          node,
        );
      }

      if (node.type === "image") {
        if (!node.alt?.trim()) {
          file.fail(
            "Image needs alternative text. Write it between the square brackets: ![Description](/images/articles/name.webp).",
            node,
          );
        }
        try {
          node.data = { hProperties: { ...readImageSize(node.url ?? "") } };
        } catch (error) {
          file.fail((error as Error).message, node);
        }
      }

      // A figure is not allowed inside a paragraph, so unwrap lone images.
      node.children = node.children?.map((child) =>
        child.type === "paragraph" &&
        child.children?.length === 1 &&
        child.children[0].type === "image"
          ? child.children[0]
          : child,
      );
      node.children?.forEach(visit);
    }

    visit(tree);
  };
}
