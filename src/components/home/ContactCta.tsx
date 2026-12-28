"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Section";
import { EditorialLinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/data/site";

export function ContactCta() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                scale: [1, 1.15, 0.96, 1],
                opacity: [0.22, 0.34, 0.22],
              }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, #2546FF 0%, #6D28D9 60%, transparent 100%)",
        }}
      />

      <Container className="relative">
        <Reveal>
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/60">
                04 / Start a Conversation
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:leading-[1.08]">
                Ready to build a sharper digital presence or launch your next campaign?
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                Whether you need a custom Next.js or WordPress platform, SEO &amp; Meta Ads growth, or full event digital communication, let&apos;s align on your goals.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:shrink-0">
              <EditorialLinkButton
                href="/contact"
                className="!bg-accent !text-white hover:!bg-white hover:!text-ink"
              >
                Let&apos;s Talk
              </EditorialLinkButton>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                {SITE_CONFIG.contact.email}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
