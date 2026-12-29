import { Container } from "./Container";
import { SiteNavigation } from "./SiteNavigation";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  return (
    <header className="border-b border-sage/40">
      <Container className="py-6 md:py-9">
        {/* Positions the mobile menu button beside the wordmark. */}
        <div className="relative md:flex md:items-center md:justify-between">
          <Wordmark />
          <SiteNavigation />
        </div>
      </Container>
    </header>
  );
}
