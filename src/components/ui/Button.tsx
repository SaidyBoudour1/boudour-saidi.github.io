import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type ReactNode } from "react";

interface EditorialLinkButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  showArrow?: boolean;
}

export function EditorialLinkButton({
  href,
  children,
  variant = "primary",
  className = "",
  showArrow = true,
}: EditorialLinkButtonProps) {
  const baseStyles =
    "group inline-flex items-center justify-center gap-2.5 text-sm font-medium tracking-tight transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  const variants = {
    primary:
      "bg-ink px-6 py-3.5 text-white hover:bg-accent active:translate-y-px",
    secondary:
      "border border-border-strong bg-white px-6 py-3.5 text-ink hover:border-ink hover:bg-surface-subtle active:translate-y-px",
    ghost:
      "border-b border-ink pb-1 text-ink hover:border-accent hover:text-accent",
  };

  return (
    <Link href={href} className={`${baseStyles} ${variants[variant]} ${className}`}>
      <span>{children}</span>
      {showArrow ? (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      ) : null}
    </Link>
  );
}
