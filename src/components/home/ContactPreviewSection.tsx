import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { schoolInfo } from "@/data/school";
import { SectionHeading } from "@/components/common/SectionHeading";

export function ContactPreviewSection() {
  return (
    <section className="py-20 sm:py-24 bg-[var(--color-paper-2)] border-t border-[var(--color-border)]">
      <div className="site-container">
        <SectionHeading
          title="Visit or Contact Shamrock School Bettiah"
          subtitle="We welcome parents to visit our campus, meet our faculty, and learn more about our programs."
          align="left"
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <div className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-7 border border-[var(--color-border)]">
            <div className="flex items-center gap-2.5 text-[var(--color-navy)] mb-3">
              <MapPin className="h-5 w-5 text-[var(--color-gold)] shrink-0" />
              <h3 className="font-heading text-lg font-semibold">
                Campus Address
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[var(--color-ink-muted)] leading-relaxed">
              {schoolInfo.address.full}
            </p>
          </div>

          <div className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-7 border border-[var(--color-border)]">
            <div className="flex items-center gap-2.5 text-[var(--color-navy)] mb-3">
              <Phone className="h-5 w-5 text-[var(--color-gold)] shrink-0" />
              <h3 className="font-heading text-lg font-semibold">
                Phone Numbers
              </h3>
            </div>
            <div className="space-y-1.5 text-sm sm:text-base text-[var(--color-ink-muted)]">
              {schoolInfo.contact.phones.map((phone) => (
                <p key={phone}>
                  <a
                    href={`tel:${phone.replace(/[^+0-9]/g, "")}`}
                    className="font-medium hover:text-[var(--color-navy)] transition-colors"
                  >
                    {phone}
                  </a>
                </p>
              ))}
            </div>
          </div>

          <div className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-7 border border-[var(--color-border)]">
            <div className="flex items-center gap-2.5 text-[var(--color-navy)] mb-3">
              <Mail className="h-5 w-5 text-[var(--color-gold)] shrink-0" />
              <h3 className="font-heading text-lg font-semibold">
                Email &amp; Online Enquiry
              </h3>
            </div>
            <p className="text-sm sm:text-base text-[var(--color-ink-muted)] break-all">
              <a
                href={`mailto:${schoolInfo.contact.email}`}
                className="font-medium hover:text-[var(--color-navy)] transition-colors"
              >
                {schoolInfo.contact.email}
              </a>
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-navy)] hover:text-[var(--color-blue)] transition-colors"
            >
              <span>Send a Message</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
