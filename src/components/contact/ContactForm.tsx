"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send, AlertCircle, Loader2, Copy, Check } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

type ScopeOption =
  | "Web Development"
  | "WordPress / UI/UX"
  | "Digital Marketing & SEO"
  | "Meta Ads & Event Communication"
  | "Full-Stack Web + Marketing";

const SCOPE_OPTIONS: ScopeOption[] = [
  "Web Development",
  "WordPress / UI/UX",
  "Digital Marketing & SEO",
  "Meta Ads & Event Communication",
  "Full-Stack Web + Marketing",
];

interface FormState {
  name: string;
  email: string;
  company: string;
  scope: ScopeOption;
  message: string;
  website: string; // Anti-spam honeypot
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  company: "",
  scope: "Web Development",
  message: "",
  website: "",
};

const STATIC_FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMode, setSubmittedMode] = useState<"endpoint" | "mailto" | null>(
    null
  );
  const [snapshot, setSnapshot] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  const buildMailtoHref = (data: FormState) =>
    `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
      `[${data.scope}] Inquiry from ${data.name || "Portfolio Visitor"}`
    )}&body=${encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nOrganization: ${
        data.company || "N/A"
      }\nScope: ${data.scope}\n\n${data.message}`
    )}`;

  const handleCopyBrief = async (data: FormState) => {
    const text = `To: ${SITE_CONFIG.contact.email}\nSubject: [${data.scope}] Inquiry from ${data.name}\nFrom: ${data.name} (${data.email})\nOrganization: ${data.company || "N/A"}\n\n${data.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (form.website.trim().length > 0) {
      return;
    }

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please complete your name, email address, and project message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (form.message.trim().length < 10) {
      setError("Please provide at least 10 characters describing your inquiry.");
      return;
    }

    // If an external static form endpoint (e.g. Formspree) is configured via env, submit directly
    if (STATIC_FORM_ENDPOINT) {
      setIsSending(true);
      try {
        const res = await fetch(STATIC_FORM_ENDPOINT, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            company: form.company,
            scope: form.scope,
            message: form.message,
            _replyto: form.email,
            _subject: `[Portfolio Inquiry] ${form.scope} — ${form.name}`,
          }),
        });

        if (!res.ok) {
          throw new Error("Form endpoint error");
        }

        setSnapshot(form);
        setSubmittedMode("endpoint");
        setForm(INITIAL_STATE);
      } catch {
        setError(
          "Unable to reach the form endpoint right now. You can send your inquiry directly via your email client below."
        );
      } finally {
        setIsSending(false);
      }
      return;
    }

    // Default static GitHub Pages mode: prepare validated mailto + copyable brief
    setSnapshot(form);
    setSubmittedMode("mailto");
  };

  if (submittedMode && snapshot) {
    const mailtoHref = buildMailtoHref(snapshot);

    return (
      <div className="border border-border bg-surface-subtle p-8 sm:p-10">
        <div className="flex items-center gap-3 text-accent">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-[0.16em]">
            {submittedMode === "endpoint" ? "Inquiry Delivered" : "Inquiry Ready to Send"}
          </span>
        </div>

        <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink">
          Thank you, {snapshot.name}.
        </h3>

        {submittedMode === "endpoint" ? (
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Your message has been delivered. Replies will be directed to{" "}
            <strong className="font-medium text-ink">{snapshot.email}</strong>.
          </p>
        ) : (
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            Your project brief is formatted and ready. Click below to open your email app addressed to{" "}
            <strong className="font-medium text-ink">{SITE_CONFIG.contact.email}</strong>, or copy the message summary.
          </p>
        )}

        <div className="mt-6 border border-border bg-white p-4 font-mono text-xs text-ink-secondary">
          <p>
            <strong className="text-ink">Scope:</strong> {snapshot.scope}
          </p>
          <p className="mt-1">
            <strong className="text-ink">Reply Email:</strong> {snapshot.email}
          </p>
          {snapshot.company ? (
            <p className="mt-1">
              <strong className="text-ink">Organization:</strong> {snapshot.company}
            </p>
          ) : null}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {submittedMode === "mailto" ? (
            <>
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 bg-ink px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send via Email App</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopyBrief(snapshot)}
                className="inline-flex items-center gap-2 border border-border-strong bg-white px-5 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </>
          ) : null}
          <button
            type="button"
            onClick={() => {
              setSubmittedMode(null);
              setSnapshot(null);
              setForm(INITIAL_STATE);
            }}
            className="border border-border-strong bg-white px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            New Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-border bg-white p-6 sm:p-8 lg:p-10"
    >
      <div className="border-b border-border pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
          Project Inquiry Form
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
          Tell me about your project or campaign
        </h2>
      </div>

      {/* Anti-spam honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {error ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 border border-red-300 bg-red-50 px-4 py-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      <div className="mt-6 space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
            >
              Full Name <span className="text-accent">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className="mt-2 w-full border border-border-strong bg-surface-subtle px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
            >
              Email Address <span className="text-accent">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@company.com"
              className="mt-2 w-full border border-border-strong bg-surface-subtle px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
          >
            Brand / Organization (Optional)
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Company, event, or brand name"
            className="mt-2 w-full border border-border-strong bg-surface-subtle px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <span className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            Primary Focus Area
          </span>
          <div className="mt-3 flex flex-wrap gap-2">
            {SCOPE_OPTIONS.map((option) => {
              const selected = form.scope === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setForm({ ...form, scope: option })}
                  className={`border px-3.5 py-2 text-xs font-medium transition-colors ${
                    selected
                      ? "border-ink bg-ink text-white"
                      : "border-border bg-white text-ink-secondary hover:border-ink hover:text-ink"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
          >
            Project Details &amp; Goals <span className="text-accent">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Share your website objectives, digital marketing scope, event timeline, or questions..."
            className="mt-2 w-full border border-border-strong bg-surface-subtle px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-ink-muted focus:border-accent focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-muted">
            Directed to{" "}
            <span className="font-medium text-ink">{SITE_CONFIG.contact.email}</span>.
          </p>
          <button
            type="submit"
            disabled={isSending}
            className="inline-flex items-center justify-center gap-2 bg-ink px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Prepare &amp; Send Inquiry</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
