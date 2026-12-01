import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export function PageHeader({ title, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <section className="bg-[var(--color-navy)] py-14 sm:py-20 text-[var(--color-ink-inverse)] border-b border-[var(--color-navy-deep)]">
      <div className="site-container">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-sm text-blue-200"
        >
          <Link href="/" className="hover:text-[var(--color-gold)] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 opacity-70" />
          <span className="text-[var(--color-gold)] font-medium">{breadcrumb}</span>
        </nav>

        <h1 className="font-heading text-[length:var(--text-display-s)] font-semibold tracking-tight leading-[1.12] max-w-3xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-[length:var(--text-lead)] text-blue-100 leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
