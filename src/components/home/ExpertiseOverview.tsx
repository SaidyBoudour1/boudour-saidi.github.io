"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Code2, Megaphone } from "lucide-react";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const EXPERTISE_PILLARS = [
  {
    index: "01",
    title: "Web Development & UI/UX",
    href: "/web-development",
    icon: Code2,
    accent: "text-accent",
    barClass: "bg-accent",
    description:
      "Architecting responsive, fast, and visually refined digital platforms—from React & Next.js applications to custom WordPress ecosystems.",
    capabilities: [
      "Web Development",
      "Frontend Development",
      "WordPress Development",
      "UI/UX Design",
    ],
  },
  {
    index: "02",
    title: "Digital Marketing & Event Communication",
    href: "/digital-marketing",
    icon: Megaphone,
    accent: "text-accent-violet",
    barClass: "bg-accent-violet",
    description:
      "Designing cohesive growth systems combining SEO, Meta Ads, social media direction, analytics instrumentation, and live event communication.",
    capabilities: [
      "Digital Marketing Strategy",
      "SEO Optimization & Web Analytics",
      "Meta Ads & Content Strategy",
      "Event Digital Communication",
    ],
  },
];

export function ExpertiseOverview() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="border-b border-border bg-white py-20 md:py-28">
      <Container>
        <SectionHeader
          index="01"
          eyebrow="Dual Expertise"
          title="Engineering Meets Digital Strategy"
          description="Instead of separating website architecture from brand growth, I unify technical execution and marketing performance into one continuous workflow."
        />

        <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
          {EXPERTISE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 0.1}>
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  transition={{ duration: 0.25 }}
                  className="h-full"
                >
                  <Link
                    href={pillar.href}
                    className="group relative flex h-full flex-col justify-between bg-white p-8 transition-colors hover:bg-surface-subtle sm:p-10 lg:p-12"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${pillar.barClass}`}
                    />

                    <div>
                      <div className="flex items-center justify-between">
                        <span className={`font-mono text-xs uppercase tracking-[0.16em] ${pillar.accent}`}>
                          Pillar {pillar.index}
                        </span>
                        <Icon
                          className="h-5 w-5 text-ink-muted transition-all duration-300 group-hover:scale-110 group-hover:text-ink"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                        {pillar.title}
                      </h3>

                      <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                        {pillar.description}
                      </p>

                      <ul className="mt-8 space-y-2.5 border-t border-border pt-6">
                        {pillar.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-center gap-3 text-sm font-medium text-ink transition-transform duration-200 group-hover:translate-x-1"
                          >
                            <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-10 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink group-hover:text-accent">
                      <span>Explore {pillar.title.split("&")[0].trim()}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
