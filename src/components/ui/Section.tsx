import { type ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[1360px] px-6 md:px-10 lg:px-14 ${className}`}>
      {children}
    </div>
  );
}

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 flex flex-col justify-between gap-6 border-b border-border pb-8 md:mb-16 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
          <span className="text-accent">{index}</span>
          <span aria-hidden="true" className="h-px w-6 bg-border-strong" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 text-base leading-relaxed text-ink-secondary md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
