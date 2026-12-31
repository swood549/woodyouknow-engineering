import Link from "next/link";
import { ArticleMeta } from "@/components/articles/ArticleMeta";
import { Container } from "@/components/layout/Container";
import type { Article } from "@/lib/articles";
import { getTopic } from "@/lib/topics";

type FeaturedPerspectivesProps = {
  /** In display order. The first is the lead. With none, nothing is shown. */
  articles: readonly Article[];
};

export function FeaturedPerspectives({ articles }: FeaturedPerspectivesProps) {
  const [lead, ...supporting] = articles;
  if (!lead) return null;

  // Two columns, 55% and 45%, once there is something to put beside the lead.
  const hasColumns = supporting.length > 0;

  return (
    <section
      aria-labelledby="featured-perspectives"
      className="border-t border-sage/40"
    >
      <Container className="py-12 md:py-20">
        <p className="text-eyebrow font-semibold uppercase text-forest max-sm:text-xs max-sm:tracking-wider">
          Selected writing
        </p>
        <h2 id="featured-perspectives" className="mt-4">
          Featured perspectives.
        </h2>
        <p className="mt-4 max-w-2xl text-lede">
          Ideas, lessons and observations from a career in engineering.
        </p>

        {/* Safari drops list semantics from unstyled lists without the role. */}
        <ol
          role="list"
          className={`mt-10 border-y border-sage/40 md:mt-14 ${
            hasColumns
              ? "lg:grid lg:grid-cols-[55fr_45fr] lg:grid-rows-[auto_1fr]"
              : ""
          }`}
        >
          <LeadArticle article={lead} hasColumns={hasColumns} />
          {supporting.map((article) => (
            <SupportingArticle key={article.slug} article={article} />
          ))}
        </ol>

        <Link
          href="/articles"
          className="mt-8 inline-block py-3 font-medium md:mt-10"
        >
          Explore all articles <span aria-hidden="true">→</span>
        </Link>
      </Container>
    </section>
  );
}

type LeadArticleProps = { article: Article; hasColumns: boolean };

function LeadArticle({ article, hasColumns }: LeadArticleProps) {
  return (
    <li
      className={`py-8 lg:py-12 ${
        hasColumns
          ? "lg:row-span-2 lg:border-r lg:border-sage/40 lg:pr-12"
          : ""
      }`}
    >
      <ArticleCategory article={article} />
      <h3 className="mt-3 text-[2rem] leading-tight lg:text-[2.5rem]">
        <ArticleTitleLink article={article} />
      </h3>
      <p className="mt-5 max-w-2xl text-lede">{article.description}</p>
      <ArticleDetails article={article} />
      <Link
        href={`/articles/${article.slug}`}
        className="mt-4 inline-block py-3 font-medium"
      >
        Read the article
        <span className="sr-only">: {article.title}</span>{" "}
        <span aria-hidden="true">→</span>
      </Link>
    </li>
  );
}

function SupportingArticle({ article }: { article: Article }) {
  return (
    <li className="border-t border-sage/40 py-8 lg:col-start-2 lg:ml-12 lg:py-12 lg:nth-2:border-t-0">
      <ArticleCategory article={article} />
      <h3 className="mt-2">
        <ArticleTitleLink article={article} />
      </h3>
      <p className="mt-3 max-w-2xl">{article.description}</p>
      <ArticleDetails article={article} />
    </li>
  );
}

function ArticleCategory({ article }: { article: Article }) {
  return (
    <p className="text-sm font-medium text-forest">
      {getTopic(article.category).title}
    </p>
  );
}

function ArticleTitleLink({ article }: { article: Article }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="no-underline hover:underline"
    >
      {article.title}
    </Link>
  );
}

function ArticleDetails({ article }: { article: Article }) {
  return (
    <p className="mt-4 text-sm text-charcoal/80">
      <ArticleMeta article={article} />
    </p>
  );
}
