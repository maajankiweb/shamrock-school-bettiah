import Link from "next/link";
import { cn } from "@/lib/utils";

interface SchoolLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

export function SchoolLogo({
  variant = "dark",
  compact = false,
  className,
}: SchoolLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-3 group", className)}
      aria-label="Shamrock School Bettiah Home"
    >
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-navy)] text-[var(--color-ink-inverse)] ring-1 ring-[var(--color-gold)] transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 40 40"
          className="h-6 w-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="20" cy="12" r="5" fill="#E59A0D" />
          <circle cx="13.5" cy="18.5" r="5" fill="#E59A0D" opacity="0.9" />
          <circle cx="26.5" cy="18.5" r="5" fill="#E59A0D" opacity="0.9" />
          <path
            d="M9 28.5C13 26.5 17 26.8 20 29C23 26.8 27 26.5 31 28.5V32C27 30.2 23 30.5 20 32.5C17 30.5 13 30.2 9 32V28.5Z"
            fill="#FCFCFD"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "font-heading font-semibold tracking-tight",
            compact ? "text-base sm:text-lg" : "text-lg sm:text-xl",
            isLight ? "text-[var(--color-ink-inverse)]" : "text-[var(--color-navy)]"
          )}
        >
          Shamrock School
        </span>
        <span
          className={cn(
            "text-xs font-medium",
            isLight ? "text-[var(--color-gold)]" : "text-[var(--color-ink-muted)]"
          )}
        >
          Bettiah, Bihar
        </span>
      </span>
    </Link>
  );
}
