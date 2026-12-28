"use client";

import { useEffect, useState } from "react";
import { Pencil, Check, RotateCcw, Copy } from "lucide-react";
import { type EditableResultField } from "@/data/projects";

interface EditableResultsProps {
  projectSlug: string;
  projectTitle: string;
  initialFields: EditableResultField[];
}

export function EditableResults({
  projectSlug,
  projectTitle,
  initialFields,
}: EditableResultsProps) {
  const storageKey = `saidi-portfolio-results:${projectSlug}`;
  const [fields, setFields] = useState<EditableResultField[]>(initialFields);
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<
          string,
          { value?: string; notes?: string }
        >;
        setFields(
          initialFields.map((field) => ({
            ...field,
            value: parsed[field.id]?.value ?? field.value,
            notes: parsed[field.id]?.notes ?? field.notes,
          }))
        );
      }
    } catch {
      // Ignore storage parsing errors
    }
  }, [storageKey, initialFields]);

  const persistFields = (next: EditableResultField[]) => {
    setFields(next);
    try {
      const payload = Object.fromEntries(
        next.map((f) => [f.id, { value: f.value, notes: f.notes }])
      );
      window.localStorage.setItem(storageKey, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleValueChange = (id: string, value: string) => {
    const next = fields.map((f) => (f.id === id ? { ...f, value } : f));
    persistFields(next);
  };

  const handleNotesChange = (id: string, notes: string) => {
    const next = fields.map((f) => (f.id === id ? { ...f, notes } : f));
    persistFields(next);
  };

  const handleReset = () => {
    persistFields(initialFields);
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopySummary = async () => {
    const lines = fields.map(
      (f) => `- ${f.label}: ${f.value.trim() ? `${f.value} (${f.unit})` : "Pending verified data"}`
    );
    const text = `${projectTitle} — Results\n${lines.join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const hasCustomValues = fields.some((f) => f.value.trim().length > 0);

  return (
    <div className="border border-border bg-white">
      {/* Header Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-border bg-surface-subtle px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            Results & Verified Metrics
          </p>
          <p className="mt-1 text-xs text-ink-secondary">
            Editable data fields — enter verified analytics or campaign outcomes (saved locally in browser).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
              isEditing
                ? "border-accent bg-accent text-white"
                : "border-ink bg-ink text-white hover:border-accent hover:bg-accent"
            }`}
          >
            {isEditing ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Done Editing</span>
              </>
            ) : (
              <>
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Edit Fields</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 border border-border-strong bg-white px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:border-ink"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>

          {hasCustomValues ? (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 border border-border bg-white px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-ink-secondary transition-colors hover:border-ink hover:text-ink"
              title="Reset to empty placeholder fields"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Editable Grid */}
      <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
        {fields.map((field, index) => {
          const borderTopClass = index >= 2 ? "md:border-t md:border-border" : "";
          const hasValue = field.value.trim().length > 0;

          return (
            <div key={field.id} className={`p-5 sm:p-6 ${borderTopClass}`}>
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor={`result-${field.id}`}
                  className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted"
                >
                  {field.label}
                </label>
                <span className="border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                  {field.unit}
                </span>
              </div>

              {isEditing ? (
                <div className="mt-3 space-y-2.5">
                  <input
                    id={`result-${field.id}`}
                    type="text"
                    value={field.value}
                    onChange={(e) => handleValueChange(field.id, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full border border-border-strong bg-surface-subtle px-3 py-2 font-display text-lg font-medium text-ink placeholder:text-ink-muted/70 focus:border-accent focus:bg-white focus:outline-none"
                  />
                  <input
                    type="text"
                    value={field.notes}
                    onChange={(e) => handleNotesChange(field.id, e.target.value)}
                    aria-label={`${field.label} notes`}
                    placeholder="Source or context note"
                    className="w-full border border-border bg-white px-3 py-1.5 text-xs text-ink-secondary placeholder:text-ink-muted/70 focus:border-accent focus:outline-none"
                  />
                </div>
              ) : (
                <div
                  onClick={() => setIsEditing(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setIsEditing(true);
                    }
                  }}
                  className="group mt-3 cursor-pointer"
                >
                  <p
                    className={`font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-2xl ${
                      hasValue ? "text-ink" : "text-ink-muted/80"
                    }`}
                  >
                    {hasValue ? field.value : `[ ${field.placeholder} ]`}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    {field.notes}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
