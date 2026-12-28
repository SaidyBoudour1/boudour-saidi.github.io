import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { EditorialLinkButton } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ContactCta } from "@/components/home/ContactCta";
import { WEB_DEV_SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Web Development",
  description:
    "Web Development, Frontend Engineering, WordPress Development, and UI/UX Design services by Saidi Boudour using Next.js, React, PHP, and responsive standards.",
};

const ENGINEERING_STANDARDS = [
  {
    label: "Semantic & Accessible",
    detail:
      "Clean HTML5 landmarks, keyboard-navigable interfaces, high-contrast typography, and screen-reader clarity.",
  },
  {
    label: "Performance & SEO Ready",
    detail:
      "Optimized assets, structured heading hierarchy, clean URL architecture, and metadata built into every route.",
  },
  {
    label: "Responsive Across Devices",
    detail:
      "Fluid editorial grids engineered cleanly across mobile screens, tablets, laptops, and high-resolution displays.",
  },
];

export default function WebDevelopmentPage() {
  const webProjects = PROJECTS.filter((p) =>
    p.filterTags.includes("Web Development")
  );

  return (
    <>
      <PageHeader
        index="02"
        eyebrow="Engineering & UI/UX"
        title="Web Development Built for Speed, Clarity, and Scale."
        description="From custom Next.js and React applications to tailored WordPress platforms and UI/UX systems, every website is engineered with clean code and conversion clarity."
        aside={
          <EditorialLinkButton href="/contact" variant="primary">
            Start a Web Project
          </EditorialLinkButton>
        }
      />

      {/* Core Web Development Services */}
      <section className="border-b border-border bg-white py-20 md:py-28">
        <Container>
          <SectionHeader
            index="01"
            eyebrow="Capabilities"
            title="Technical Disciplines"
            description="Focused execution across modern frontend frameworks, WordPress CMS architecture, and minimalist interface design."
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {WEB_DEV_SERVICES.map((service, idx) => (
              <Reveal key={service.title} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between border border-border bg-white p-7 sm:p-9">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em]">
                      <span className="text-accent">Service {service.index}</span>
                      <span className="text-ink-muted">Engineering</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                      {service.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-ink-secondary"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-2 border-t border-border pt-5">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-border bg-surface-subtle px-2.5 py-1 font-mono text-[11px] text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Quality Standards */}
      <section className="border-b border-border bg-surface-subtle py-20 md:py-24">
        <Container>
          <SectionHeader
            index="02"
            eyebrow="Architecture Principles"
            title="Engineering Standards"
          />
          <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
            {ENGINEERING_STANDARDS.map((item) => (
              <div key={item.label} className="bg-white p-8">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {item.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Related Case Studies */}
      <section className="border-b border-border bg-white py-20 md:py-28">
        <Container>
          <SectionHeader
            index="03"
            eyebrow="Selected Work"
            title="Web Development Projects"
            action={
              <EditorialLinkButton href="/projects" variant="secondary">
                View All Projects
              </EditorialLinkButton>
            }
          />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {webProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
