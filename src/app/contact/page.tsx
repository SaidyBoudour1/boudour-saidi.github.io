import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Saidi Boudour for Web Development, WordPress, UI/UX Design, Digital Marketing, SEO, Meta Ads, and Event Digital Communication.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        index="05"
        eyebrow="Contact"
        title="Let’s Build Something Meaningful Together."
        description="Available for web development builds, digital marketing strategy, SEO & analytics setups, and event digital communication."
      />

      <section className="bg-white py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Sidebar: Direct Placeholders & CTA */}
            <div className="space-y-8 lg:col-span-5">
              <div className="border border-border bg-surface-subtle p-7 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                  Direct Channels
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink">
                  Reach Out Directly
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  Share your timeline, goals, or technical brief via the form, or use the direct contact channels below.
                </p>

                {/* Email */}
                <div className="mt-7 border-t border-border pt-6">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>Email Contact</span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="font-display text-lg font-medium text-ink transition-colors hover:text-accent"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                    <CopyEmailButton email={SITE_CONFIG.contact.email} />
                  </div>
                  <p className="mt-1.5 font-mono text-[11px] text-ink-muted">
                    {SITE_CONFIG.contact.emailNote}
                  </p>
                </div>

                {/* LinkedIn */}
                <div className="mt-6 border-t border-border pt-6">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    LinkedIn Profile
                  </p>
                  <a
                    href={SITE_CONFIG.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-2 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
                  >
                    <span>{SITE_CONFIG.contact.linkedinLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                {/* Location & Availability */}
                <div className="mt-6 border-t border-border pt-6">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>Location &amp; Availability</span>
                  </div>
                  <p className="mt-2 text-sm text-ink">{SITE_CONFIG.location}</p>
                  <p className="mt-1 text-xs text-ink-secondary">
                    {SITE_CONFIG.availability}
                  </p>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="border border-border bg-white p-7 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                  Social Media Links
                </p>
                <ul className="mt-4 divide-y divide-border border-t border-border">
                  {SITE_CONFIG.socialLinks.map((social) => (
                    <li key={social.name}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between py-3.5 text-sm transition-colors hover:text-accent"
                      >
                        <div>
                          <span className="font-medium text-ink group-hover:text-accent">
                            {social.name}
                          </span>
                          <span className="ml-3 font-mono text-xs text-ink-muted">
                            {social.handle}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
