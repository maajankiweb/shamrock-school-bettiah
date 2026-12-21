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
      <div
        aria-hidden="true"
        className={cn(
          "mb-4 flex items-center gap-1.5",
          align === "center" ? "justify-center" : ""
        )}
      >
        <span className="h-1.5 w-10 rounded-full bg-[var(--color-gold)]" />
        <span className="h-1.5 w-4 rounded-full bg-[var(--color-green)]" />
        <span className="h-1.5 w-2 rounded-full bg-[var(--color-coral)]" />
      </div>
      <h2
        className={cn(
          "font-heading text-[length:var(--text-section)] font-semibold tracking-tight leading-[1.15]",
          light ? "text-[var(--color-ink-inverse)]" : "text-[var(--color-navy)]"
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
