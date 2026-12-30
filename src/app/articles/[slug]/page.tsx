import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { ArticleDate, ArticleMeta } from "@/components/articles/ArticleMeta";
import { nativeSizeLimit } from "@/components/articles/image-size";
import { Container } from "@/components/layout/Container";
import { getArticle, getArticles } from "@/lib/articles";
import { getTopic, topicHref } from "@/lib/topics";

type ArticlePageProps = PageProps<"/articles/[slug]">;

// Any address not listed in generateStaticParams is a 404, including drafts.
export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map(({ slug }) => ({ slug }));
}

async function findArticle(params: ArticlePageProps["params"]) {
  return getArticle((await params).slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const article = await findArticle(params);
  return {
    title: article.title,
    description: article.description,
    authors: [{ name: article.author }],
    robots: article.status === "draft" ? { index: false } : undefined,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await findArticle(params);
  const topic = getTopic(article.category);

  return (
    <Container className="py-10 md:py-16">
      <article className="mx-auto max-w-[45rem]">
        <Link
          href="/articles"
          className="inline-block py-2 text-sm font-medium no-underline hover:underline"
        >
          <span aria-hidden="true">←</span> Return to Articles
        </Link>

        <header className="mt-6 md:mt-10">
          <p className="text-eyebrow font-semibold uppercase max-sm:text-xs max-sm:tracking-wider">
            <Link
              href={topicHref(topic)}
              className="no-underline hover:underline"
            >
              {topic.title}
            </Link>
          </p>
          <h1 className="mt-4 text-headline">{article.title}</h1>
          {/* A historical article shows only its original text. */}
          {!article.originalUrl && (
            <p className="mt-5 text-lede">{article.description}</p>
          )}
          <p className="mt-6 text-sm">
            <span className="font-medium">By {article.author}</span>
            {" · "}
            <ArticleMeta article={article} />
          </p>
          {article.updatedDate && (
            <p className="mt-1 text-sm">
              Updated <ArticleDate date={article.updatedDate} />
            </p>
          )}
          {article.originalUrl && (
            <p className="mt-1 text-sm">
              Originally published on the{" "}
              <a href={article.originalUrl}>Wood You Know Engineering blog</a>
            </p>
          )}
        </header>

        {article.image && article.imageSize && (
          <Image
            src={article.image.src}
            alt={article.image.alt}
            width={article.imageSize.width}
            height={article.imageSize.height}
            {...nativeSizeLimit(article.imageSize.width)}
            loading="eager"
            fetchPriority="high"
            className="mt-10 h-auto w-full"
          />
        )}

        <ArticleBody article={article} />
      </article>
    </Container>
  );
}
