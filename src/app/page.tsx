import { Container } from "@/components/layout/Container";

export default function Home() {
  return (
    <Container className="py-section">
      <p className="text-eyebrow font-semibold uppercase text-forest">
        Wood You Know Engineering
      </p>

      <h1 className="mt-6">Beyond the Code.</h1>

      <div aria-hidden="true" className="mt-8 h-0.5 w-16 bg-bronze" />

      <p className="mt-8 max-w-2xl text-lede">
        Lessons from building software, products, teams, and reliable
        engineering organizations.
      </p>

      <p className="mt-12 text-sm font-medium">By Scott Wood</p>
    </Container>
  );
}
