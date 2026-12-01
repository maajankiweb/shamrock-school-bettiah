import type { Metadata } from "next";
import Link from "next/link";
import { CreditCard, MessageCircle, Shirt } from "lucide-react";
import { schoolInfo } from "@/data/school";
import { formatWhatsAppUrl } from "@/lib/utils";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";

export const metadata: Metadata = {
  title: "School Uniform & Fee Structure",
  description:
    "School uniform guidelines and fee payment information for Shamrock School Bettiah, Bihar.",
  alternates: { canonical: "/uniform-fee" },
};

export default function UniformFeePage() {
  const whatsappUrl = formatWhatsAppUrl(
    schoolInfo.contact.whatsappNumber,
    "Hello Shamrock School Bettiah, please share the latest fee structure and school uniform details."
  );

  return (
    <>
      <PageHeader
        breadcrumb="Uniform & Fee"
        title="School Uniform & Fee Information"
        subtitle="Clear guidance for parents on uniform standards, fee schedules, and office payment procedures."
      />

      <section className="py-20 sm:py-24 bg-[var(--color-surface)]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* School Uniform */}
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-paper-2)] p-8 sm:p-10 space-y-5">
              <div className="flex items-center gap-3">
                <Shirt className="h-6 w-6 text-[var(--color-navy)] shrink-0" />
                <h2 className="font-heading text-xl font-semibold text-[var(--color-navy)]">
                  School Uniform Guidelines
                </h2>
              </div>
              <p className="text-base text-[var(--color-ink-muted)] leading-relaxed">
                Students are expected to attend school in neat, clean, and
                prescribed school uniform on all regular academic and activity
                days.
              </p>
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-2.5 text-sm text-[var(--color-ink-muted)]">
                <p className="font-semibold text-[var(--color-ink)]">
                  Uniform Schedule (Confirm exact set with campus office):
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Summer Uniform: Prescribed school shirt/tunic, shorts/skirt, belt, and black shoes with socks.</li>
                  <li>Winter Uniform: Prescribed school sweater/blazer and trousers/leggings.</li>
                  <li>Activity / House Days: Designated house or sports attire as notified by class teachers.</li>
                </ul>
              </div>
            </div>

            {/* Payment of Fee */}
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-paper-warm)] p-8 sm:p-10 space-y-5">
              <div className="flex items-center gap-3">
                <CreditCard className="h-6 w-6 text-[var(--color-navy)] shrink-0" />
                <h2 className="font-heading text-xl font-semibold text-[var(--color-navy)]">
                  Payment of Fee
                </h2>
              </div>
              <p className="text-base text-[var(--color-ink-muted)] leading-relaxed">
                Fee schedules vary by class level (Playgroup through Class X).
                Parents can collect the current academic session fee card
                directly from the school office.
              </p>
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 space-y-3 text-sm text-[var(--color-ink-muted)]">
                <p className="font-semibold text-[var(--color-ink)]">
                  Office Verification &amp; Enquiries
                </p>
                <p>
                  Contact our Hanumant Nagar campus office or message us on
                  WhatsApp to receive the class-wise fee breakdown and accepted
                  payment modes.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--color-success)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[var(--color-ink-inverse)] hover:opacity-95 transition-opacity"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Request Fee Details on WhatsApp</span>
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[var(--color-navy)] hover:bg-[var(--color-paper-2)] transition-colors"
                  >
                    Contact School Office
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--color-paper-2)] border-t border-[var(--color-border)]">
        <div className="site-container">
          <SectionHeading
            title="Need Admission Guidance?"
            subtitle="Explore our 4-step admission process and required documents checklist."
            align="left"
          />
          <div className="mt-6">
            <Link
              href="/admission"
              className="inline-flex items-center rounded-full bg-[var(--color-navy)] px-6 py-3 text-sm font-semibold text-[var(--color-ink-inverse)] hover:bg-[var(--color-blue)] transition-colors"
            >
              View Admission Procedure
            </Link>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
