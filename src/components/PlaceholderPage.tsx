import { Container } from "./layout/Container";

type PlaceholderPageProps = {
  title: string;
  message: string;
};

/** Temporary content for sections that have not been published yet. */
export function PlaceholderPage({ title, message }: PlaceholderPageProps) {
  return (
    <Container className="py-section">
      <h1 className="text-headline">{title}</h1>
      <div aria-hidden="true" className="mt-6 h-0.5 w-16 bg-bronze" />
      <p className="mt-6 max-w-2xl text-lede">{message}</p>
    </Container>
  );
}
