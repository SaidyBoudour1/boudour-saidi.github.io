"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type ReactNode } from "react";
import { Container } from "./Section";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface PageHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
}

export function PageHeader({
  index,
  eyebrow,
  title,
  description,
  aside,
}: PageHeaderProps) {
  const prefersReduced = useReducedMotion();

  const anim = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: EASE },
        };

  return (
    <section className="relative overflow-hidden border-b border-border bg-white">
      <div
        aria-hidden="true"
        className="editorial-grid-bg accent-subtle-aura pointer-events-none absolute inset-0 opacity-70"
      />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <motion.div
              {...anim(0)}
              className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted"
            >
              <span className="text-accent">{index}</span>
              <span aria-hidden="true" className="h-px w-6 bg-border-strong" />
              <span>{eyebrow}</span>
            </motion.div>

            <motion.h1
              {...anim(0.08)}
              className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
            >
              {title}
            </motion.h1>

            <motion.p
              {...anim(0.16)}
              className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg"
            >
              {description}
            </motion.p>
          </div>

          {aside ? (
            <motion.div {...anim(0.22)} className="shrink-0">
              {aside}
            </motion.div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
