import type { Metadata } from "next";
import { ArticleIndex } from "@/components/articles/ArticleIndex";
import { listingRobots } from "@/lib/articles";

const introduction =
  "Perspectives on building software, teams and engineering organizations.";

export function generateMetadata(): Metadata {
  return {
    title: "Articles",
    description: introduction,
    robots: listingRobots(),
  };
}

export default function ArticlesPage() {
  return <ArticleIndex heading="Articles." introduction={introduction} />;
}
