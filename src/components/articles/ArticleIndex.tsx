import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { getArticles, type Article } from "@/lib/articles";
import { getTopic, type Topic } from "@/lib/topics";
import { ArticleMeta } from "./ArticleMeta";
import { CategoryFilter } from "./CategoryFilter";

type ArticleIndexProps = {
  heading: string;
  introduction: string;
  /** Limits the list to one category. */
  topic?: Topic;
};

export function ArticleIndex({
  heading,
  introduction,
  topic,
}: ArticleIndexProps) {
  const articles = getArticles(topic?.id);

  return (
    <Container className="py-12 md:py-20">
      <p className="text-eyebrow font-semibold uppercase text-forest max-sm:text-xs max-sm:tracking-wider">
        The publication
      </p>
      <h1 className="mt-4 text-headline">{heading}</h1>
      <p className="mt-4 max-w-2xl text-lede">{introduction}</p>

      <div className="mt-8 md:mt-10">
        <CategoryFilter current={topic?.id} />
      </div>

      {articles.length > 0 ? (
        <ol role="list" className="mt-6">
          {articles.map((article) => (
            <ArticleRow key={article.slug} article={article} />
          ))}
        </ol>
      ) : (
        <p className="mt-6 border-t border-sage/40 pt-8">
          {topic
            ? `No articles have been published in ${topic.title} yet.`
            : "No articles have been published yet."}
        </p>
      )}
    </Container>
  );
}

function ArticleRow({ article }: { article: Article }) {
  return (
    <li className="grid gap-y-2 border-t border-sage/40 py-7 lg:grid-cols-[13rem_1fr_13rem] lg:items-baseline lg:gap-x-8 lg:py-9">
      <p className="text-sm font-medium text-forest">
        {getTopic(article.category).title}
      </p>
      <div>
        <h2 className="text-title">
          <Link
            href={`/articles/${article.slug}`}
            className="no-underline hover:underline"
          >
            {article.title}
          </Link>
        </h2>
        <p className="mt-2 max-w-2xl">{article.description}</p>
      </div>
      <p className="text-sm text-charcoal/80 lg:text-right">
        <ArticleMeta article={article} />
      </p>
    </li>
  );
}
