import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { EditorialLinkButton } from "@/components/ui/Button";
import { ContactCta } from "@/components/home/ContactCta";
import { METHODOLOGY_PHASES, SKILL_CATEGORIES } from "@/data/skills";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Professional profile, technical development expertise, digital marketing skills, and working methodology of Saidi Boudour.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        index="01"
        eyebrow="About Me"
        title="Bridging Web Engineering and Digital Growth."
        description={`${SITE_CONFIG.name} — ${SITE_CONFIG.role}. Designing and building digital platforms while leading strategic campaigns that connect brands and live events with their audiences.`}
        aside={
          <EditorialLinkButton href="/projects" variant="secondary">
            Explore Case Studies
          </EditorialLinkButton>
        }
      />

      {/* Profile & Professional Approach */}
      <section className="border-b border-border bg-white py-20 md:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Professional Profile
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
                One dual-discipline perspective.
              </h2>
            </div>

            <div className="space-y-6 text-base leading-relaxed text-ink-secondary lg:col-span-8 lg:text-lg">
              <p>
                Modern digital projects often suffer from a disconnect between how a website is engineered and how it is marketed. Code gets written without search intent, analytics, or campaign funnels in mind—while marketing campaigns send traffic to slow or unoptimized experiences.
              </p>
              <p>
                My work brings both sides together. On the technical side, I build responsive, accessible, and structured websites using HTML, CSS, JavaScript, React, Next.js, WordPress, and PHP with refined UI/UX attention. On the strategic side, I manage digital marketing, SEO optimization, Meta Ads, content strategy, web analytics, and event digital communication.
              </p>
              <p>
                The goal is straightforward: deliver digital products that look intentional, load quickly, measure user behavior accurately, and support measurable business or event visibility.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Skills Matrix */}
      <section className="border-b border-border bg-surface-subtle py-20 md:py-28">
        <Container>
          <SectionHeader
            index="02"
            eyebrow="Capabilities"
            title="Core Skills & Technical Stack"
            description="Structured across two complementary disciplines—frontend & CMS engineering and strategic digital marketing."
          />

          <div className="space-y-12">
            {SKILL_CATEGORIES.map((category) => (
              <Reveal key={category.id}>
                <div className="border border-border bg-white">
                  <div className="flex flex-col justify-between gap-4 border-b border-border bg-surface-subtle px-6 py-6 sm:px-8 lg:flex-row lg:items-end">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                        Category {category.index}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                        {category.title}
                      </h3>
                    </div>
                    <p className="max-w-xl text-sm leading-relaxed text-ink-secondary">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-6 transition-colors hover:bg-surface-subtle"
                      >
                        <h4 className="font-display text-lg font-semibold text-ink">
                          {skill.name}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {skill.focus}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Working Methodology */}
      <section className="border-b border-border bg-white py-20 md:py-28">
        <Container>
          <SectionHeader
            index="03"
            eyebrow="Process"
            title="Working Methodology"
            description="A transparent, four-stage framework connecting discovery, design and development, tracking, and campaign execution."
          />

          <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_PHASES.map((phase, idx) => (
              <Reveal key={phase.step} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between bg-white p-7">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em]">
                      <span className="text-accent">Step {phase.step}</span>
                      <span className="text-ink-muted">{phase.discipline}</span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">
                      {phase.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {phase.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-1.5 border-t border-border pt-4 font-mono text-[11px] text-ink-secondary">
                    {phase.outputs.map((out) => (
                      <li key={out}>· {out}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
