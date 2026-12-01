import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { schoolInfo } from "@/data/school";

export function AnnouncementBar() {
  return (
    <div className="bg-[var(--color-navy-deep)] text-[var(--color-ink-inverse)] text-sm border-b border-white/10">
      <div className="site-container py-2 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <p className="text-blue-100 text-xs sm:text-sm line-clamp-1">
            {schoolInfo.announcement}
          </p>
          <Link
            href="/admission"
            className="hidden md:inline-flex items-center rounded-full bg-[var(--color-gold)] px-3 py-0.5 text-xs font-semibold text-[var(--color-ink)] hover:bg-[var(--color-gold-hover)] transition-colors shrink-0"
          >
            Apply now
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-5 text-xs text-blue-100 shrink-0">
          <a
            href={`tel:${schoolInfo.contact.primaryPhone.replace(/[^+0-9]/g, "")}`}
            className="inline-flex items-center gap-1.5 hover:text-[var(--color-gold)] transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--color-gold)]" />
            <span>{schoolInfo.contact.primaryPhone}</span>
          </a>
          <a
            href={`mailto:${schoolInfo.contact.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[var(--color-gold)] transition-colors"
          >
            <Mail className="h-3.5 w-3.5 text-[var(--color-gold)]" />
            <span>{schoolInfo.contact.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
