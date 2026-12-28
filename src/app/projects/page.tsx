import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Section";
import { ProjectsDirectory } from "@/components/projects/ProjectsDirectory";
import { ContactCta } from "@/components/home/ContactCta";
import { EditorialLinkButton } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore selected web development, digital marketing, and event communication case studies by Saidi Boudour: Carthage Event Shows Tunisia 2026, Nadas Group, Balloons Event Show Tunisia, and Tunisia Go Travel.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        index="04"
        eyebrow="Portfolio & Case Studies"
        title="Selected Web & Digital Marketing Case Studies."
        description="Structured breakdowns of responsibilities, technologies, visual placeholder frames, and editable result fields across web platforms, corporate positioning, and live event communication."
        aside={
          <EditorialLinkButton href="/contact" variant="primary">
            Discuss a Project
          </EditorialLinkButton>
        }
      />

      <section className="bg-white py-16 md:py-24">
        <Container>
          <ProjectsDirectory />
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
