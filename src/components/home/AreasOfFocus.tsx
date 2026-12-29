import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { topicHref, topics, type Topic } from "@/lib/topics";

export function AreasOfFocus() {
  return (
    <section
      aria-labelledby="areas-of-focus"
      className="border-t border-sage/40"
    >
      <Container className="py-12 md:py-20">
        <p className="text-eyebrow font-semibold uppercase text-forest max-sm:text-xs max-sm:tracking-wider">
          Explore the publication
        </p>
        <h2 id="areas-of-focus" className="mt-4">
          Areas of focus.
        </h2>
        <p className="mt-4 max-w-2xl text-lede">
          Perspectives on the disciplines that shape successful engineering
          organizations.
        </p>

        {/* Safari drops list semantics from unstyled lists without the role. */}
        <ol role="list" className="mt-10 md:mt-14">
          {topics.map((topic) => (
            <TopicRow key={topic.id} topic={topic} />
          ))}
        </ol>
      </Container>
    </section>
  );
}

function TopicRow({ topic }: { topic: Topic }) {
  return (
    <li className="grid grid-cols-[2rem_1fr] items-baseline gap-y-1.5 border-t border-sage/40 py-5 md:grid-cols-[2.5rem_1fr_1fr] md:gap-x-6 md:py-7 lg:grid-cols-[4rem_2fr_3fr]">
      <span
        aria-hidden="true"
        className="text-sm tabular-nums text-charcoal/70"
      >
        {String(topic.order).padStart(2, "0")}
      </span>
      <h3 className="text-forest max-sm:text-xl">
        <Link href={topicHref(topic)} className="no-underline hover:underline">
          {topic.title}
        </Link>
      </h3>
      <p className="max-md:col-start-2">{topic.description}</p>
    </li>
  );
}
