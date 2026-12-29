import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleIndex } from "@/components/articles/ArticleIndex";
import { listingRobots } from "@/lib/articles";
import { getTopicBySlug, topics } from "@/lib/topics";

type CategoryPageProps = PageProps<"/articles/category/[slug]">;

// Any address not listed in generateStaticParams is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map(({ slug }) => ({ slug }));
}

async function findTopic(params: CategoryPageProps["params"]) {
  return getTopicBySlug((await params).slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const topic = await findTopic(params);
  return {
    title: `${topic.title} Articles`,
    description: topic.description,
    robots: listingRobots(topic.id),
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const topic = await findTopic(params);
  return (
    <ArticleIndex
      heading={`${topic.title}.`}
      introduction={topic.description}
      topic={topic}
    />
  );
}
