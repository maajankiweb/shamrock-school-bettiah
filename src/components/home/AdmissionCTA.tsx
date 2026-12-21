import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { schoolInfo } from "@/data/school";
import { formatWhatsAppUrl } from "@/lib/utils";

export function AdmissionCTA() {
  const whatsappUrl = formatWhatsAppUrl(
    schoolInfo.contact.whatsappNumber,
    "Hello Shamrock School Bettiah, I would like to enquire about admission for my child."
  );

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(120deg,var(--color-navy-deep)_0%,var(--color-navy)_55%,var(--color-green)_130%)] py-16 text-[var(--color-ink-inverse)] sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-10 h-64 w-64 rounded-full bg-[var(--color-gold)] opacity-15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-[var(--color-green)] opacity-25 blur-3xl"
      />
      <div className="site-container relative">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 items-center">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[var(--color-gold)]">
              Admissions Open
            </p>
            <h2 className="mt-3 font-heading text-[length:var(--text-section)] font-semibold tracking-tight leading-[1.15]">
              Begin Your Child&apos;s Happy Learning Journey in Bettiah
            </h2>
            <p className="mt-4 text-[length:var(--text-lead)] text-blue-100 leading-relaxed prose-measure">
              Visit our Hanumant Nagar campus to explore our smart classrooms
              and play zones, or connect with our admission counselor directly
              online or on WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-wrap lg:justify-end gap-4">
            <Link
              href="/admission"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[var(--color-gold)] px-7 py-3.5 text-sm sm:text-base font-semibold text-[var(--color-navy-deep)] shadow-sm hover:bg-[var(--color-gold-hover)] transition-colors"
            >
              <span>Apply for Admission</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[var(--color-surface)] px-7 py-3.5 text-sm sm:text-base font-semibold text-[var(--color-navy)] shadow-sm hover:bg-[var(--color-paper-2)] transition-colors"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[var(--color-success)]" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
