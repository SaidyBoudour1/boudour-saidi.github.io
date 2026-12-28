import { Container } from "@/components/ui/Section";
import { EditorialLinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-white py-28 md:py-36">
      <Container>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
          404 // Route Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          This page does not exist.
        </h1>
        <p className="mt-4 max-w-lg text-base text-ink-secondary">
          The page you are looking for may have moved or the URL may be incorrect. Return to the portfolio home or explore selected case studies.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <EditorialLinkButton href="/" variant="primary">
            Return Home
          </EditorialLinkButton>
          <EditorialLinkButton href="/projects" variant="secondary">
            View Projects
          </EditorialLinkButton>
        </div>
      </Container>
    </section>
  );
}
