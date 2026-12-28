import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Globe } from "lucide-react";
import { type ProjectCaseStudy } from "@/data/projects";
import { ProjectGallery } from "./ProjectGallery";
import { EditableResults } from "./EditableResults";

interface CaseStudyLayoutProps {
  project: ProjectCaseStudy;
  isStandalonePage?: boolean;
}

export function CaseStudyLayout({
  project,
  isStandalonePage = false,
}: CaseStudyLayoutProps) {
  return (
    <article
      id={project.slug}
      className="border border-border bg-white"
    >
      {/* Top Case Study Banner */}
      <div className="flex flex-col justify-between gap-6 border-b border-border bg-surface-subtle p-6 sm:p-8 lg:flex-row lg:items-end lg:p-10">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            <span className="text-accent">Case Study {project.index}</span>
            <span aria-hidden="true" className="h-px w-5 bg-border-strong" />
            <span>{project.category}</span>
          </div>

          {isStandalonePage ? (
            <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
          ) : (
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl lg:text-4xl">
              {project.title}
            </h2>
          )}

          <p className="mt-4 text-base leading-relaxed text-ink-secondary md:text-lg">
            {project.shortDescription}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border border-border-strong bg-white px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              <Globe className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Visit Live Website</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ) : null}

          {!isStandalonePage ? (
            <Link
              href={`/projects/${project.slug}`}
              className="group inline-flex items-center gap-2 border border-ink bg-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:border-accent hover:bg-accent"
            >
              <span>Open Case Study</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          ) : null}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="space-y-12 p-6 sm:p-8 lg:p-10">
        {/* Overview & Responsibilities */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
              01 / Project Overview
            </h3>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              {project.overview}
            </p>

            <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
              03 / Technologies & Tools
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologiesAndTools.map((tech) => (
                <li
                  key={tech}
                  className="border border-border bg-surface-subtle px-3 py-1.5 font-mono text-xs text-ink"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
              02 / My Responsibilities
            </h3>
            <ul className="mt-4 divide-y divide-border border border-border">
              {project.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 px-5 py-4 text-sm leading-relaxed text-ink-secondary sm:text-base"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Gallery */}
        <div>
          <div className="mb-4 flex items-center justify-between gap-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
              04 / Visual Gallery Placeholders
            </h3>
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              3 Showcase Frames
            </span>
          </div>
          <ProjectGallery items={project.gallery} />
        </div>

        {/* Results with Editable Data Fields */}
        <div>
          <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            05 / Results & Editable Data Fields
          </h3>
          <EditableResults
            projectSlug={project.slug}
            projectTitle={project.title}
            initialFields={project.resultFields}
          />
        </div>
      </div>
    </article>
  );
}
