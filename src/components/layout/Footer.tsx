import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Section";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-subtle">
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-border pb-14 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center bg-ink font-mono text-xs font-semibold text-white">
                {SITE_CONFIG.monogram}
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-ink">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-secondary">
              {SITE_CONFIG.role}. {SITE_CONFIG.heroTagline}
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              {SITE_CONFIG.location}
            </p>
          </div>

          {/* Sitemap */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-secondary transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Placeholders */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
              Direct Contact & Socials
            </h3>
            <div className="mt-4 space-y-3">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                <span>{SITE_CONFIG.contact.email}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <p className="font-mono text-[11px] text-ink-muted">
                {SITE_CONFIG.contact.emailNote}
              </p>

              <ul className="flex flex-wrap gap-3 pt-2">
                {SITE_CONFIG.socialLinks.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border border-border bg-white px-3 py-1.5 text-xs text-ink-secondary transition-colors hover:border-ink hover:text-ink"
                    >
                      <span>{social.name}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-[0.14em]">
            Web Development · Digital Marketing · Event Communication
          </p>
        </div>
      </Container>
    </footer>
  );
}
