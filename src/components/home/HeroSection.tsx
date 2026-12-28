"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Section";
import { EditorialLinkButton } from "@/components/ui/Button";
import { InteractiveVisual } from "@/components/ui/InteractiveVisual";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: EASE },
        };

  return (
    <section className="relative overflow-hidden border-b border-border bg-white">
      <div
        aria-hidden="true"
        className="editorial-grid-bg accent-subtle-aura pointer-events-none absolute inset-0"
      />

      {/* Ambient floating editorial gradient accents */}
      {!prefersReduced ? (
        <>
          <motion.div
            aria-hidden="true"
            animate={{
              x: [0, 24, -12, 0],
              y: [0, -18, 14, 0],
              scale: [1, 1.06, 0.97, 1],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -top-24 right-[12%] h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(37,70,255,0.42) 0%, rgba(109,40,217,0.18) 55%, transparent 100%)",
            }}
          />
          <motion.div
            aria-hidden="true"
            animate={{
              x: [0, -18, 10, 0],
              y: [0, 16, -12, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute bottom-0 left-[5%] h-64 w-64 rounded-full opacity-15 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(109,40,217,0.3) 0%, rgba(37,70,255,0.12) 60%, transparent 100%)",
            }}
          />
        </>
      ) : null}

      <Container className="relative py-16 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-7">
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2.5 border border-border bg-white/90 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>{SITE_CONFIG.availability}</span>
            </motion.div>

            <motion.p
              {...fadeUp(0.06)}
              className="mt-8 font-display text-xl font-medium tracking-tight text-ink-secondary sm:text-2xl"
            >
              {SITE_CONFIG.heroGreeting}
            </motion.p>

            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.85rem] lg:leading-[1.03]">
              <span className="block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
                >
                  Web Developer &amp;{" "}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="inline-block bg-gradient-to-r from-accent via-accent-violet to-accent bg-[length:200%_auto] bg-clip-text text-transparent"
                  initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                  animate={{
                    y: 0,
                    opacity: 1,
                    backgroundPosition: ["0% center", "100% center", "0% center"],
                  }}
                  transition={{
                    y: { duration: 0.65, delay: 0.18, ease: EASE },
                    opacity: { duration: 0.5, delay: 0.18 },
                    backgroundPosition: {
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear",
                    },
                  }}
                >
                  Digital Marketing
                </motion.span>{" "}
                <motion.span
                  className="inline-block"
                  initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
                >
                  Manager
                </motion.span>
              </span>
            </h1>

            <motion.p
              {...fadeUp(0.28)}
              className="mt-6 font-display text-xl font-medium tracking-tight text-ink sm:text-2xl"
            >
              {SITE_CONFIG.heroTagline}
            </motion.p>

            <motion.p
              {...fadeUp(0.34)}
              className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg"
            >
              {SITE_CONFIG.heroIntro}
            </motion.p>

            <motion.div
              {...fadeUp(0.4)}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.div whileHover={prefersReduced ? undefined : { y: -2 }} whileTap={{ scale: 0.98 }}>
                <EditorialLinkButton href="/projects" variant="primary">
                  Explore My Work
                </EditorialLinkButton>
              </motion.div>
              <motion.div whileHover={prefersReduced ? undefined : { y: -2 }} whileTap={{ scale: 0.98 }}>
                <EditorialLinkButton href="/contact" variant="secondary">
                  Let&apos;s Talk
                </EditorialLinkButton>
              </motion.div>
            </motion.div>

            {/* Editorial Metadata Strip */}
            <motion.div
              {...fadeUp(0.46)}
              className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-7 sm:grid-cols-3"
            >
              <div className="transition-transform duration-300 hover:translate-x-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Engineering
                </p>
                <p className="mt-1.5 text-sm font-medium text-ink">
                  Next.js · React · WordPress
                </p>
              </div>
              <div className="transition-transform duration-300 hover:translate-x-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Growth &amp; Ads
                </p>
                <p className="mt-1.5 text-sm font-medium text-ink">
                  SEO · Meta Ads · Analytics
                </p>
              </div>
              <div className="col-span-2 transition-transform duration-300 hover:translate-x-1 sm:col-span-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Specialization
                </p>
                <p className="mt-1.5 text-sm font-medium text-ink">
                  Event Digital Communication
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Creative Interactive Visual */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.22, ease: EASE }}
            className="lg:col-span-5 lg:pt-4"
          >
            <InteractiveVisual />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
