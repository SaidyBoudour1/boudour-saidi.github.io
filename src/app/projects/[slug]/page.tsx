import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { CaseStudyLayout } from "@/components/projects/CaseStudyLayout";
import { ContactCta } from "@/components/home/ContactCta";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const prevProject =
    currentIndex > 0 ? PROJECTS[currentIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : PROJECTS[0];

  return (
    <>
      <section className="border-b border-border bg-white py-10 md:py-14">
        <Container>
          <div className="mb-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to All Projects</span>
            </Link>
          </div>

          <CaseStudyLayout project={project} isStandalonePage />

          {/* Prev / Next Navigation */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2">
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex flex-col justify-between border border-border bg-surface-subtle p-6 transition-colors hover:border-ink hover:bg-white"
            >
              <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous Case Study</span>
              </span>
              <span className="mt-2 font-display text-lg font-semibold text-ink group-hover:text-accent">
                {prevProject.title}
              </span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-end justify-between border border-border bg-surface-subtle p-6 text-right transition-colors hover:border-ink hover:bg-white"
            >
              <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                <span>Next Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-2 font-display text-lg font-semibold text-ink group-hover:text-accent">
                {nextProject.title}
              </span>
            </Link>
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
