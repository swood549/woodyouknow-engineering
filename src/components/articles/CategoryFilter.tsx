import Link from "next/link";
import { topicHref, topics, type TopicId } from "@/lib/topics";

type CategoryFilterProps = {
  /** The category being shown, or undefined for all articles. */
  current?: TopicId;
};

export function CategoryFilter({ current }: CategoryFilterProps) {
  const filters = [
    { href: "/articles", label: "All Articles", isCurrent: !current },
    ...topics.map((topic) => ({
      href: topicHref(topic),
      label: topic.title,
      isCurrent: topic.id === current,
    })),
  ];

  return (
    <nav aria-label="Article categories">
      <ul className="flex flex-wrap gap-x-7">
        {filters.map(({ href, label, isCurrent }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={isCurrent ? "page" : undefined}
              className={`block py-3 text-sm font-medium underline-offset-8 hover:text-forest hover:underline ${
                isCurrent
                  ? "text-forest underline decoration-2"
                  : "text-charcoal no-underline"
              }`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
