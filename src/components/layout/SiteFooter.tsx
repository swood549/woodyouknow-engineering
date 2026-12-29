import Link from "next/link";
import { sectionLinks } from "@/lib/navigation";
import { Container } from "./Container";
import { Wordmark } from "./Wordmark";

const linkClassName =
  "inline-block py-2 text-sm font-medium no-underline underline-offset-4 hover:underline";

export function SiteFooter() {
  return (
    <footer className="border-t border-sage/40">
      <Container className="py-12 md:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <Wordmark />
            <p className="mt-6 max-w-sm text-sm">
              Lessons from building software, products, teams, and reliable
              engineering organizations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 md:flex md:gap-x-16">
            <nav aria-label="Footer">
              <ul>
                {sectionLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={linkClassName}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <a href="https://github.com/swood549" className={linkClassName}>
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-sage/40 pt-6 text-sm md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Scott Wood</p>
          <p>An independent engineering publication.</p>
        </div>
      </Container>
    </footer>
  );
}
