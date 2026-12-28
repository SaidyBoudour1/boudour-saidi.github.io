import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { EditorialLinkButton } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ContactCta } from "@/components/home/ContactCta";
import { MARKETING_SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Digital Marketing",
  description:
    "Digital Marketing Strategy, Social Media Management, SEO Optimization, Meta Ads, Content Strategy, Web Analytics, and Event Digital Communication by Saidi Boudour.",
};

const MEASUREMENT_STACK = [
  {
    layer: "01 / Acquisition & Search",
    title: "SEO & Meta Ads Architecture",
    detail:
      "Aligning organic search intent with segmented paid campaigns so every click lands on a structured, conversion-ready page.",
  },
  {
    layer: "02 / Instrumentation",
    title: "Google Tag Manager & GA4",
    detail:
      "Clean event schemas, UTM discipline, and Meta Pixel verification so campaign decisions rely on accurate behavioral telemetry.",
  },
  {
    layer: "03 / Live Momentum",
    title: "Event Digital Communication",
    detail:
      "Synchronized pre-event anticipation, reveal milestones, paid amplification, and real-time social coverage for live shows.",
  },
];

const MANAGED_SOCIAL_BRANDS = [
  {
    name: "Nadas Events",
    slug: "nadas-events",
    focus: "Social Media Management · Event Digital Communication · Meta Ads",
  },
  {
    name: "Nadas Group",
    slug: "nadas-group",
    focus: "Social Media Management · Corporate Brand Content · Digital Strategy",
  },
  {
    name: "Tunisia Go Travel",
    slug: "tunisia-go-travel",
    focus: "Social Media Management · Destination Storytelling · Meta Ads",
  },
  {
    name: "Carthage Event Shows Tunisia 2026",
    slug: "carthage-event-shows-tunisia-2026",
    focus: "Social Media Management · Event Campaigns · Audience Growth",
  },
  {
    name: "Balloons Event Show Tunisia 2025",
    slug: "balloons-event-show-tunisia",
    focus: "Social Media Management · Paid Media · Live Event Coverage",
  },
];

export default function DigitalMarketingPage() {
  const marketingProjects = PROJECTS.filter((p) =>
    p.filterTags.includes("Digital Marketing")
  );

  return (
    <>
      <PageHeader
        index="03"
        eyebrow="Growth & Communication"
        title="Digital Marketing Strategy & Event Communication."
        description="Structured campaigns combining SEO optimization, Meta Ads, social media direction, content strategy, and web analytics to grow brands and energize live events."
        aside={
          <EditorialLinkButton href="/contact" variant="primary">
            Plan a Campaign
          </EditorialLinkButton>
        }
      />

      {/* Marketing Services */}
      <section className="border-b border-border bg-white py-20 md:py-28">
        <Container>
          <SectionHeader
            index="01"
            eyebrow="Capabilities"
            title="Marketing & Communication Pillars"
            description="Every channel is planned as part of a connected acquisition and storytelling system."
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {MARKETING_SERVICES.map((service, idx) => (
              <Reveal key={service.title} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between border border-border bg-white p-7">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em]">
                      <span className="text-accent-violet">
                        Pillar {service.index}
                      </span>
                      <span className="text-ink-muted">Growth</span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {service.summary}
                    </p>

                    <ul className="mt-6 space-y-2 border-t border-border pt-5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-ink-secondary"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent-violet"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-1.5 border-t border-border pt-4">
                    {service.stack.map((item) => (
                      <span
                        key={item}
                        className="border border-border bg-surface-subtle px-2.5 py-1 font-mono text-[11px] text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Managed Social Media Brands */}
      <section className="border-b border-border bg-white py-16 md:py-20">
        <Container>
          <SectionHeader
            index="02"
            eyebrow="Social Media Management"
            title="Brands & Events I Manage"
            description="Ongoing social media management, editorial direction, community engagement, and campaign promotion across corporate and live-event brands."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MANAGED_SOCIAL_BRANDS.map((brand, idx) => (
              <Link
                key={brand.slug}
                href={`/projects/${brand.slug}`}
                className="group flex flex-col justify-between border border-border bg-surface-subtle p-6 transition-colors hover:border-ink hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-accent-violet">
                    <span>0{idx + 1}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-ink group-hover:text-accent">
                    {brand.name}
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ink-secondary">
                  {brand.focus}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Strategic Framework */}
      <section className="border-b border-border bg-surface-subtle py-20 md:py-24">
        <Container>
          <SectionHeader
            index="03"
            eyebrow="Execution Model"
            title="Strategy Connected to Measurement"
          />

          <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
            {MEASUREMENT_STACK.map((item) => (
              <div key={item.title} className="bg-white p-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  {item.layer}
                </p>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Marketing & Event Case Studies */}
      <section className="border-b border-border bg-white py-20 md:py-28">
        <Container>
          <SectionHeader
            index="04"
            eyebrow="Selected Campaigns"
            title="Marketing & Event Case Studies"
            action={
              <EditorialLinkButton href="/projects" variant="secondary">
                Explore All Case Studies
              </EditorialLinkButton>
            }
          />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {marketingProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
