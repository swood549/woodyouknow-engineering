type TopicDefinition = {
  /** Permanent key for referencing a topic. Never change it, even if the slug or title changes. */
  id: string;
  /** URL segment. */
  slug: string;
  title: string;
  description: string;
  /** Display position, starting at 1. */
  order: number;
};

const definitions = [
  {
    id: "leadership",
    slug: "engineering-leadership",
    title: "Engineering Leadership",
    description:
      "Building teams, developing leaders and creating accountability.",
    order: 1,
  },
  {
    id: "excellence",
    slug: "engineering-excellence",
    title: "Engineering Excellence",
    description: "Architecture, engineering practices and software delivery.",
    order: 2,
  },
  {
    id: "reliability",
    slug: "reliability-operations",
    title: "Reliability & Operations",
    description: "DevOps, security, resilience and production readiness.",
    order: 3,
  },
  {
    id: "ai",
    slug: "ai-innovation",
    title: "AI & Innovation",
    description:
      "Human expertise and the evolving discipline of AI-native engineering.",
    order: 4,
  },
  {
    id: "product",
    slug: "product-business",
    title: "Product & Business",
    description:
      "Connecting engineering decisions to meaningful business outcomes.",
    order: 5,
  },
] as const satisfies readonly TopicDefinition[];

export type Topic = (typeof definitions)[number];
export type TopicId = Topic["id"];
export type TopicSlug = Topic["slug"];

/** The publication's permanent editorial categories, in display order. */
export const topics: readonly Topic[] = [...definitions].sort(
  (a, b) => a.order - b.order,
);

export function getTopic(id: TopicId): Topic {
  return topics.find((topic) => topic.id === id)!;
}

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((topic) => topic.slug === slug);
}

/** Path of a topic's article listing. */
export function topicHref(topic: Topic) {
  return `/articles/category/${topic.slug}` as const;
}
