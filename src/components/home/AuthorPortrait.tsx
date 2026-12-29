import Image from "next/image";

export function AuthorPortrait() {
  return (
    <figure className="w-full max-w-72 md:max-w-none">
      {/* The source is already 3:4, so it is shown whole, without cropping. */}
      <Image
        src="/images/scott-wood.webp"
        alt="Scott Wood standing beside a window, wearing a navy blazer over a navy T-shirt, with a bookshelf behind"
        width={1086}
        height={1448}
        sizes="(min-width: 72rem) 24rem, (min-width: 48rem) 34vw, 18rem"
        loading="eager"
        fetchPriority="high"
        className="h-auto w-full"
      />
      <figcaption className="mt-5">
        <p className="font-serif text-title font-semibold">Scott Wood</p>
        <p className="mt-1 text-sm">Engineering &amp; Technology Leader</p>
      </figcaption>
    </figure>
  );
}
