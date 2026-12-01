import type { Metadata } from "next";
import { Check, FileText, MessageCircle } from "lucide-react";
import { schoolInfo } from "@/data/school";
import { formatWhatsAppUrl } from "@/lib/utils";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Admission procedure, required documents, and online admission enquiry for Shamrock School Bettiah, Bihar.",
  alternates: { canonical: "/admission" },
};

export default function AdmissionPage() {
  const whatsappUrl = formatWhatsAppUrl(
    schoolInfo.contact.whatsappNumber,
    "Hello Shamrock School Bettiah, I would like to enquire about admission for the upcoming session."
  );

  return (
    <>
      <PageHeader
        breadcrumb="Admission"
        title="Admissions at Shamrock School Bettiah"
        subtitle={schoolInfo.admissions.overview}
      />

      {/* Admission Steps */}
      <section className="py-20 sm:py-24 bg-[var(--color-surface)]">
        <div className="site-container">
          <SectionHeading
            title="Simple and Transparent Admission Process"
            subtitle="Admissions are handled on a first-come, first-serve basis subject to seat availability and age eligibility."
            align="left"
          />

          <ol className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[var(--color-border)] pt-10">
            {schoolInfo.admissions.steps.map((item) => (
              <li
                key={item.step}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-paper-2)] p-6"
              >
                <span className="font-heading text-2xl font-semibold text-[var(--color-navy)]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-heading text-lg font-semibold text-[var(--color-ink)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-ink-muted)] leading-relaxed">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Documents & Enquiry Form */}
      <section className="py-20 sm:py-24 bg-[var(--color-paper-2)] border-t border-[var(--color-border)]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <div className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-7 sm:p-8 border border-[var(--color-border)] space-y-5">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-[var(--color-navy)] shrink-0" />
                  <h2 className="font-heading text-xl font-semibold text-[var(--color-navy)]">
                    Documents Required
                  </h2>
                </div>

                <ul className="space-y-3">
                  {schoolInfo.admissions.documentsRequired.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-3 text-sm text-[var(--color-ink-muted)] leading-relaxed"
                    >
                      <Check className="h-4 w-4 text-[var(--color-gold)] shrink-0 mt-1" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[var(--color-border)]">
                  <p className="text-xs text-[var(--color-ink-subtle)] mb-3">
                    Prefer speaking directly with our admission desk?
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full h-12 items-center justify-center gap-2 rounded-full bg-[var(--color-success)] px-5 text-sm font-semibold text-[var(--color-ink-inverse)] hover:opacity-95 transition-opacity"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
