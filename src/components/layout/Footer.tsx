import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { schoolInfo } from "@/data/school";
import { footerCampusLinks, footerQuickLinks } from "@/data/navigation";
import { SchoolLogo } from "@/components/common/SchoolLogo";
import { formatWhatsAppUrl } from "@/lib/utils";

export function Footer() {
  const whatsappUrl = formatWhatsAppUrl(
    schoolInfo.contact.whatsappNumber,
    "Hello Shamrock School Bettiah, I would like to know more about admissions and programs."
  );

  return (
    <footer className="bg-[var(--color-navy-deep)] text-blue-100 border-t border-white/10 pb-16 lg:pb-0">
      <div className="site-container py-16 lg:py-20">
        {/* Mast Statement */}
        <div className="pb-12 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <SchoolLogo variant="light" />
            <p className="font-heading text-xl sm:text-2xl font-medium text-[var(--color-ink-inverse)] leading-snug">
              Our Caring &amp; Happy Little World, dedicated to Academic
              Research &amp; Development in Bettiah.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 self-start shrink-0">
            <a
              href={schoolInfo.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-[var(--color-ink-inverse)] hover:bg-white/10 transition-colors"
            >
              Facebook
            </a>
            <a
              href={schoolInfo.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-[var(--color-ink-inverse)] hover:bg-white/10 transition-colors"
            >
              Instagram
            </a>
            <a
              href={schoolInfo.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-[var(--color-ink-inverse)] hover:bg-white/10 transition-colors"
            >
              YouTube
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-gold)] px-6 py-3 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-gold-hover)] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="py-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="font-sans text-sm font-semibold text-[var(--color-ink-inverse)] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--color-ink-inverse)] hover:text-[var(--color-gold)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-sm font-semibold text-[var(--color-ink-inverse)] mb-4">
              Campus Life
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerCampusLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--color-ink-inverse)] hover:text-[var(--color-gold)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-sm font-semibold text-[var(--color-ink-inverse)] mb-4">
              Campus Address &amp; Contact
            </h3>
            <ul className="space-y-3.5 text-sm text-[var(--color-ink-inverse)]">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[var(--color-gold)] shrink-0 mt-1" />
                <span>{schoolInfo.address.full}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[var(--color-gold)] shrink-0 mt-1" />
                <div className="flex flex-col gap-1">
                  {schoolInfo.contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^+0-9]/g, "")}`}
                      className="hover:text-[var(--color-gold)] transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[var(--color-gold)] shrink-0" />
                <a
                  href={`mailto:${schoolInfo.contact.email}`}
                  className="hover:text-[var(--color-gold)] transition-colors break-all"
                >
                  {schoolInfo.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-ink-inverse)]">
          <p>
            &copy; 2026 {schoolInfo.name}. All rights reserved.
          </p>
          <p>
            Developed by{" "}
            <a
              href="https://maajankiwebtech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--color-gold)] hover:underline"
            >
              Maajanki Web Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
