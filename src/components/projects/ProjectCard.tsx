"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { type ProjectCaseStudy } from "@/data/projects";
import { assetPath } from "@/lib/assets";

interface ProjectCardProps {
  project: ProjectCaseStudy;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const prefersReduced = useReducedMotion();
  const previewImage = project.gallery[0];

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { y: -5 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group relative flex h-full flex-col overflow-hidden border border-border bg-white transition-all duration-300 hover:border-ink hover:shadow-[0_18px_40px_-28px_rgba(37,70,255,0.28)]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-subtle">
          <Image
            src={assetPath(previewImage.src)}
            alt={previewImage.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              {project.index} · {project.category}
            </p>
            <div className="mt-2.5 flex items-start justify-between gap-4">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
                {project.title}
              </h3>
              <ArrowUpRight
                className="mt-1 h-5 w-5 shrink-0 text-ink-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {project.shortDescription}
            </p>
          </div>

          <div className="mt-6 space-y-3 border-t border-border pt-4">
            {project.liveUrl ? (
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Live: <span className="text-ink">{project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
              </p>
            ) : null}
            <div className="flex flex-wrap gap-1.5">
              {project.technologiesAndTools.slice(0, 5).map((tool) => (
                <span
                  key={tool}
                  className="border border-border bg-surface-subtle px-2.5 py-1 font-mono text-[11px] text-ink-secondary transition-colors group-hover:border-border-strong"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-violet transition-transform duration-300 ease-out group-hover:scale-x-100"
        />
      </Link>
    </motion.div>
  );
}
