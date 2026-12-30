import { AreasOfFocus } from "@/components/home/AreasOfFocus";
import { FeaturedPerspectives } from "@/components/home/FeaturedPerspectives";
import { Hero } from "@/components/home/Hero";
import { getFeaturedArticles } from "@/lib/articles";

export default function Home() {
  return (
    <>
      <Hero />
      <AreasOfFocus />
      <FeaturedPerspectives articles={getFeaturedArticles()} />
    </>
  );
}
