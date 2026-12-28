import { PROJECTS } from "@/data/projects";
import { Container, SectionHeader } from "@/components/ui/Section";
import { EditorialLinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function FeaturedProjects() {
  const featured = PROJECTS.slice(0, 4);

  return (
    <section className="border-b border-border bg-surface-subtle py-20 md:py-28">
      <Container>
        <SectionHeader
          index="02"
          eyebrow="Selected Case Studies"
          title="Featured Projects"
          description="A curated selection of WordPress web builds, corporate digital ecosystems, social media management, and event communication campaigns."
          action={
            <EditorialLinkButton href="/projects" variant="secondary">
              View All {PROJECTS.length} Case Studies
            </EditorialLinkButton>
          }
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {featured.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
