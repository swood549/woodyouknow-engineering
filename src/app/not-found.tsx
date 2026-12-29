import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <Container className="py-section">
      <h1 className="text-headline">Page not found</h1>
      <p className="mt-6 max-w-2xl text-lede">
        This page does not exist. <Link href="/">Return to the homepage</Link>.
      </p>
    </Container>
  );
}
