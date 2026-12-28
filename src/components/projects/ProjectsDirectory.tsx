"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  PROJECT_FILTER_TABS,
  PROJECTS,
  type ProjectFilterTag,
} from "@/data/projects";
import { CaseStudyLayout } from "./CaseStudyLayout";

export function ProjectsDirectory() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterTag>("All");

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterTags.includes(activeFilter));

  return (
    <div className="space-y-12">
      {/* Filter Controls & Quick Index */}
      <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-center">
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap gap-2"
        >
          {PROJECT_FILTER_TABS.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveFilter(tab)}
                className={`relative border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                  active
                    ? "border-ink text-white"
                    : "border-border bg-white text-ink-secondary hover:border-ink hover:text-ink"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-0 bg-ink"
                  />
                ) : null}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
          Showing {filteredProjects.length} of {PROJECTS.length} Case Studies
        </p>
      </div>

      {/* Quick Anchor Navigation */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <motion.a
            key={project.slug}
            href={`#${project.slug}`}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className="flex items-center justify-between border border-border bg-surface-subtle px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:bg-white hover:text-accent"
          >
            <span className="truncate">{project.title}</span>
            <span className="ml-3 shrink-0 font-mono text-xs text-ink-muted">
              {project.index}
            </span>
          </motion.a>
        ))}
      </div>

      {/* Full Case Study Stack */}
      <AnimatePresence mode="popLayout">
        <div className="space-y-14">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <CaseStudyLayout project={project} />
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
    </div>
  );
}
