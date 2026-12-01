import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { schoolInfo } from "@/data/school";
import { formatWhatsAppUrl } from "@/lib/utils";
import { PageHeader } from "@/components/common/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Shamrock School Bettiah at Hanumant Nagar, Ward No. 4, Near Uttarwari Pokhra, Bettiah, Bihar. Call, email, or enquire via WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const whatsappUrl = formatWhatsAppUrl(
    schoolInfo.contact.whatsappNumber,
    "Hello Shamrock School Bettiah, I would like to connect with the school office."
  );

  return (
    <>
      <PageHeader
        breadcrumb="Contact Us"
        title="Contact Shamrock School Bettiah"
        subtitle="Have questions about admissions, classes, or campus visits? Reach out to our team directly or send an online enquiry."
      />

      <section className="py-20 sm:py-24 bg-[var(--color-surface)]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Info Column */}
            <div className="lg:col-span-5">
              <div className="rounded-[var(--radius-lg)] bg-[var(--color-paper-2)] border border-[var(--color-border)] p-7 sm:p-8 space-y-6">
                <h2 className="font-heading text-xl font-semibold text-[var(--color-navy)]">
                  School Contact Details
                </h2>

                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-[var(--color-navy)] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-[var(--color-ink)]">
                      Campus Address
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-ink-muted)] leading-relaxed">
                      {schoolInfo.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="h-5 w-5 text-[var(--color-navy)] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-[var(--color-ink)]">
                      Phone Numbers
                    </h3>
                    <div className="mt-1 space-y-1 text-sm text-[var(--color-ink-muted)]">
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
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 text-[var(--color-navy)] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-[var(--color-ink)]">
                      Email
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-ink-muted)] break-all">
                      <a
                        href={`mailto:${schoolInfo.contact.email}`}
                        className="font-medium hover:text-[var(--color-navy)] transition-colors"
                      >
                        {schoolInfo.contact.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 text-[var(--color-navy)] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-[var(--color-ink)]">
                      Office Hours
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                      {schoolInfo.contact.officeHours}
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full h-12 items-center justify-center gap-2 rounded-full bg-[var(--color-success)] px-6 text-sm font-semibold text-[var(--color-ink-inverse)] hover:opacity-95 transition-opacity"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Quick WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>

          {/* Location Map Section */}
          <div className="mt-14 rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-border)] bg-[var(--color-paper-2)]">
            <div className="px-6 py-4 bg-[var(--color-surface)] border-b border-[var(--color-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-heading text-lg font-semibold text-[var(--color-navy)]">
                  School Location in Bettiah, Bihar
                </h2>
                <p className="text-xs text-[var(--color-ink-muted)]">
                  {schoolInfo.address.full}
                </p>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${schoolInfo.mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[var(--color-navy)] hover:underline"
              >
                Open in Google Maps
              </a>
            </div>
            <div className="aspect-[16/7] min-h-[300px] w-full">
              <iframe
                title="Shamrock School Bettiah Location Map"
                src={`https://maps.google.com/maps?q=${schoolInfo.mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
