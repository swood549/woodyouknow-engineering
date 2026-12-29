import Link from "next/link";

/** Typographic brand identity, linked to the homepage. */
export function Wordmark() {
  return (
    <Link href="/" className="inline-block uppercase text-forest no-underline">
      <span className="block font-serif text-xl font-bold sm:text-2xl leading-none tracking-wide">
        Wood You Know.
      </span>{" "}
      <span className="mt-2 block text-xs font-medium leading-none tracking-[0.42em]">
        Engineering
      </span>
    </Link>
  );
}
