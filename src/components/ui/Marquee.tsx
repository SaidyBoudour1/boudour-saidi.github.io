import { MARQUEE_ITEMS } from "@/data/site";

export function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="relative overflow-hidden border-y border-border bg-surface-subtle py-4"
      aria-label="Core capabilities"
    >
      <div className="animate-marquee flex items-center">
        {items.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center">
            <span className="whitespace-nowrap px-6 font-mono text-xs uppercase tracking-[0.18em] text-ink-secondary">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent/70"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
