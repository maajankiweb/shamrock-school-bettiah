import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { CourseProgram } from "@/data/courses";

interface CourseCardProps {
  program: CourseProgram;
  showCta?: boolean;
}

export function CourseCard({ program, showCta = true }: CourseCardProps) {
  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7 shadow-[var(--shadow-subtle)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)] sm:p-8">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,var(--color-gold),var(--color-green),var(--color-blue))]"
      />
      <div>
        <p className="inline-flex rounded-full bg-[var(--color-green-soft)] px-3 py-1 text-xs font-bold tracking-wide text-[var(--color-green)] uppercase">
          {program.level}
        </p>

        <h3 className="mt-2 font-heading text-[length:var(--text-title)] font-semibold text-[var(--color-navy)]">
          {program.title}
        </h3>
        <p className="mt-1 text-xs text-[var(--color-ink-subtle)]">
          {program.ageNote}
        </p>

        <p className="mt-4 text-sm sm:text-base text-[var(--color-ink-muted)] leading-relaxed">
          {program.summary}
        </p>

        <p className="mt-4 pt-4 border-t border-[var(--color-border)] text-xs font-semibold text-[var(--color-ink)]">
          Methodology: {program.methodology}
        </p>

        <ul className="mt-4 space-y-2">
          {program.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-[var(--color-ink-muted)]"
            >
              <Check className="h-4 w-4 text-[var(--color-gold)] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {showCta && (
        <div className="mt-6 pt-5 border-t border-[var(--color-border)]">
          <Link
            href="/admission"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-navy)] hover:text-[var(--color-blue)] transition-colors"
          >
            <span>Enquire for {program.title}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </article>
  );
}
