import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = "left",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <h2
        className={cn(
          "font-heading text-[length:var(--text-section)] font-semibold tracking-tight leading-[1.15]",
          light ? "text-[var(--color-ink-inverse)]" : "text-[var(--color-ink)]"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-[length:var(--text-lead)] leading-relaxed prose-measure",
            align === "center" ? "mx-auto" : "",
            light ? "text-blue-100" : "text-[var(--color-ink-muted)]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
