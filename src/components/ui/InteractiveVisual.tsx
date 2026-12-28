"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, LineChart, Layers, Sparkles } from "lucide-react";

type Mode = "engineering" | "marketing";

const MODES: Record<
  Mode,
  {
    code: string;
    label: string;
    heading: string;
    accentColor: string;
    pillars: { title: string; detail: string }[];
    coordinates: string;
  }
> = {
  engineering: {
    code: "DISC // 01",
    label: "Web & Frontend",
    heading: "Clean Code. Editorial Precision.",
    accentColor: "text-accent",
    coordinates: "NEXT.JS · REACT · WORDPRESS · UI/UX",
    pillars: [
      { title: "Architecture", detail: "App Router, Semantic HTML, Responsive Grid" },
      { title: "CMS & Backend", detail: "WordPress Custom Themes & PHP Workflows" },
      { title: "Experience", detail: "Minimalist UI/UX & Purposeful Motion" },
    ],
  },
  marketing: {
    code: "DISC // 02",
    label: "Digital Marketing",
    heading: "Strategic Growth. Measurable Impact.",
    accentColor: "text-accent-violet",
    coordinates: "SEO · META ADS · GA4 / GTM · EVENTS",
    pillars: [
      { title: "Acquisition", detail: "SEO Structure & Meta Ads Funnels" },
      { title: "Communication", detail: "Content Strategy & Event Campaigns" },
      { title: "Analytics", detail: "Google Analytics & Tag Manager Layer" },
    ],
  },
};

export function InteractiveVisual() {
  const [activeMode, setActiveMode] = useState<Mode>("engineering");
  const current = MODES[activeMode];

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative border border-border bg-white shadow-[0_18px_45px_-28px_rgba(10,10,12,0.18)]"
      aria-label="Interactive dual-discipline overview"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-border bg-surface-subtle px-5 py-3.5">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          <span className="relative flex h-2 w-2">
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                activeMode === "engineering" ? "bg-accent" : "bg-accent-violet"
              }`}
            />
            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${
                activeMode === "engineering" ? "bg-accent" : "bg-accent-violet"
              }`}
            />
          </span>
          <span>{current.code}</span>
        </div>

        <div className="relative flex items-center gap-1 border border-border bg-white p-0.5">
          {(["engineering", "marketing"] as Mode[]).map((mode) => {
            const isSelected = activeMode === mode;
            const Icon = mode === "engineering" ? Code2 : LineChart;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setActiveMode(mode)}
                className={`relative z-10 flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  isSelected
                    ? "text-white"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="visual-mode-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 bg-ink"
                  />
                ) : null}
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{mode === "engineering" ? "Code" : "Growth"}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Architectural Stage */}
      <div className="relative overflow-hidden p-6 sm:p-8">
        <motion.div
          aria-hidden="true"
          animate={{
            backgroundColor: activeMode === "engineering" ? "#2546FF" : "#6D28D9",
            scale: [1, 1.12, 1],
          }}
          transition={{
            backgroundColor: { duration: 0.4 },
            scale: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          }}
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-20 blur-3xl"
        />

        <div className="relative">
          <div className="flex items-center justify-between gap-4">
            <span className={`font-mono text-xs uppercase tracking-[0.16em] ${current.accentColor}`}>
              {current.label}
            </span>
            {activeMode === "engineering" ? (
              <Layers className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            ) : (
              <Sparkles className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem]">
                {current.heading}
              </h3>

              {/* 3-Layer Stack Matrix */}
              <div className="mt-6 divide-y divide-border border border-border bg-white">
                {current.pillars.map((pillar, index) => (
                  <motion.div
                    key={`${activeMode}-${pillar.title}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: index * 0.06 }}
                    whileHover={{ x: 4 }}
                    className="flex items-start justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-surface-subtle"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink">
                        {pillar.title}
                      </p>
                      <p className="mt-0.5 text-sm text-ink-secondary">{pillar.detail}</p>
                    </div>
                    <span className="font-mono text-xs text-ink-muted">0{index + 1}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Coordinate Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            <span>{current.coordinates}</span>
            <span className="text-ink">2026 SYSTEM</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
