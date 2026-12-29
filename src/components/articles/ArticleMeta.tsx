import type { Article } from "@/lib/articles";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function ArticleDate({ date }: { date: string }) {
  return <time dateTime={date}>{dateFormat.format(new Date(date))}</time>;
}

/** Publication date and reading time. Marks drafts, which only show in development. */
export function ArticleMeta({ article }: { article: Article }) {
  return (
    <>
      {article.status === "draft" && <strong>Draft · </strong>}
      {article.publicationDate && (
        <>
          <ArticleDate date={article.publicationDate} />
          {" · "}
        </>
      )}
      <span className="whitespace-nowrap">
        {article.readingMinutes} min read
      </span>
    </>
  );
}
