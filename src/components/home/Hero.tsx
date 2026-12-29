import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { AuthorPortrait } from "./AuthorPortrait";

export function Hero() {
  return (
    <Container className="grid items-center gap-14 py-12 md:grid-cols-[3fr_2fr] md:gap-10 md:py-16 lg:gap-16">
      <div>
        <p className="text-eyebrow font-semibold uppercase text-forest max-sm:text-xs max-sm:tracking-wider">
          Engineering · Leadership · Perspective
        </p>

        <h1 className="mt-5">
          <span className="block">Beyond</span>{" "}
          <em className="block text-forest">the Code.</em>
        </h1>

        <div aria-hidden="true" className="mt-7 h-0.5 w-16 bg-bronze" />

        <p className="mt-7 max-w-xl text-lede font-medium">
          Building software is one thing. Building organizations that
          consistently deliver great software is another.
        </p>

        <div className="mt-6 max-w-xl space-y-4">
          <p>
            I began my career building software. Over the years, my focus
            expanded to building teams, products, and engineering
            organizations.
          </p>
          <p>
            Wood You Know Engineering is where I share what I&rsquo;ve learned,
            challenge conventional thinking, and explore what comes next.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link
            href="/articles"
            className="bg-forest px-6 py-3 font-medium text-ivory no-underline transition-colors hover:bg-charcoal"
          >
            Explore my writing
          </Link>
          <Link href="/about" className="py-3 font-medium">
            About me <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <AuthorPortrait />
    </Container>
  );
}
