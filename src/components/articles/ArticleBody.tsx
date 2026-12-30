import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";
import type { Article } from "@/lib/articles";
import { compileArticle } from "@/lib/articles/compile";
import { nativeSizeLimit } from "./image-size";
import "./article-body.css";

/** Renders an article's MDX. Element styles are in article-body.css. */
export async function ArticleBody({ article }: { article: Article }) {
  const renderContent = await compileArticle(article);

  return (
    <div className="article-body mt-10 border-t border-sage/40 pt-10">
      {renderContent({ components })}
    </div>
  );
}

const components = {
  a: ArticleLink,
  img: ArticleImage,
  pre: CodeBlock,
  table: ScrollableTable,
};

function ArticleLink({ href = "", ...props }: ComponentProps<"a">) {
  return href.startsWith("/") ? (
    <Link href={href} {...props} />
  ) : (
    <a href={href} {...props} />
  );
}

/** The Markdown image title becomes the caption: ![Alt](/images/a.webp "Caption") */
function ArticleImage({
  src,
  alt = "",
  title,
  width,
  height,
  loading,
  fetchPriority,
}: ComponentProps<"img">) {
  return (
    <figure>
      <Image
        src={src as string}
        alt={alt}
        width={Number(width)}
        height={Number(height)}
        loading={loading}
        fetchPriority={fetchPriority}
        {...nativeSizeLimit(Number(width))}
      />
      {title && <figcaption>{title}</figcaption>}
    </figure>
  );
}

// Wide code and tables scroll on their own, so they must be reachable by keyboard.

function CodeBlock(props: ComponentProps<"pre">) {
  return <pre tabIndex={0} {...props} />;
}

function ScrollableTable(props: ComponentProps<"table">) {
  return (
    <div role="group" aria-label="Table" tabIndex={0} className="table-scroll">
      <table {...props} />
    </div>
  );
}
