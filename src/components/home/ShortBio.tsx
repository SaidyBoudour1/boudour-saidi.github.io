import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Section";
import { EditorialLinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function ShortBio() {
  return (
    <section className="border-b border-border bg-white py-20 md:py-28">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                <span className="text-accent">03</span>
                <span aria-hidden="true" className="h-px w-6 bg-border-strong" />
                <span>Profile</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Built for craft. Driven by clarity.
              </h2>
            </div>

            <div className="lg:col-span-8 lg:pl-8">
              <p className="text-lg leading-relaxed text-ink-secondary sm:text-xl sm:leading-relaxed">
                {SITE_CONFIG.shortBio}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-y border-border py-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    Technical Stack
                  </p>
                  <p className="mt-2 text-sm text-ink">
                    HTML, CSS, JavaScript, React, Next.js, WordPress, PHP, Responsive Development
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    Growth Stack
                  </p>
                  <p className="mt-2 text-sm text-ink">
                    SEO, Meta Ads, Google Analytics, Google Tag Manager, Social Media Management, Content Strategy
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <EditorialLinkButton href="/about" variant="ghost">
                  Read Full Biography &amp; Methodology
                </EditorialLinkButton>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
