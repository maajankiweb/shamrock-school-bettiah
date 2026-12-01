import type { Metadata } from "next";
import Link from "next/link";
import { Bell, BookOpenCheck, MessageCircle, Smartphone } from "lucide-react";
import { schoolInfo } from "@/data/school";
import { formatWhatsAppUrl } from "@/lib/utils";
import { PageHeader } from "@/components/common/PageHeader";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";

export const metadata: Metadata = {
  title: "Notices, Homework & Parent Portal",
  description:
    "School notices, homework updates, and parent mobile app information for Shamrock School Bettiah.",
  alternates: { canonical: "/notices" },
};

export default function NoticesPage() {
  const whatsappUrl = formatWhatsAppUrl(
    schoolInfo.contact.whatsappNumber,
    "Hello Shamrock School Bettiah, please share the Parent App download link and login details for notices/homework."
  );

  const notices = [
    {
      title: "Admissions Open for Upcoming Academic Session",
      detail:
        "Enquiries and registrations are open for Playgroup, Nursery, LKG, UKG, Primary (I-V), Middle (VI-VIII), and High School (IX-X).",
      tag: "Admission",
    },
    {
      title: "Daily Homework & Attendance Updates",
      detail:
        "Parents can stay updated with daily homework, attendance, and school circulars via the official Shamrock School Parent App or class teacher updates.",
      tag: "Parents",
    },
    {
      title: "Campus Visit Hours",
      detail:
        "Parents wishing to tour the campus or meet the admission counselor may contact the school office by phone or WhatsApp prior to visiting.",
      tag: "Campus",
    },
  ];

  return (
    <>
      <PageHeader
        breadcrumb="Notices & Portal"
        title="Notices, Homework & Parent Portal"
        subtitle="Stay connected with school announcements, daily homework updates, and parent communication."
      />

      <section className="py-20 sm:py-24 bg-[var(--color-surface)]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Notice Board */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2.5 text-[var(--color-navy)]">
                <Bell className="h-5 w-5 text-[var(--color-gold)]" />
                <h2 className="font-heading text-xl font-semibold">
                  Latest School Notices
                </h2>
              </div>

              <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {notices.map((notice) => (
                  <div key={notice.title} className="py-5 space-y-1.5">
                    <p className="text-xs font-semibold text-[var(--color-blue)]">
                      {notice.tag}
                    </p>
                    <h3 className="font-heading text-lg font-semibold text-[var(--color-navy)]">
                      {notice.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--color-ink-muted)] leading-relaxed">
                      {notice.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Parent App & Homework */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-paper-2)] p-7 sm:p-8 space-y-5">
                <div className="flex items-center gap-3">
                  <Smartphone className="h-6 w-6 text-[var(--color-navy)] shrink-0" />
                  <h2 className="font-heading text-xl font-semibold text-[var(--color-navy)]">
                    Parent Mobile App &amp; Homework
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-[var(--color-ink-muted)] leading-relaxed">
                  Shamrock School Bettiah provides a dedicated parent mobile
                  application on Google Play for tracking daily notices,
                  attendance, and homework updates.
                </p>

                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 flex items-start gap-3">
                  <BookOpenCheck className="h-5 w-5 text-[var(--color-gold)] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[var(--color-ink-muted)]">
                    New parents can request the app link and student login
                    credentials directly from the school office.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--color-success)] px-5 text-sm font-semibold text-[var(--color-ink-inverse)] hover:opacity-95 transition-opacity"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Request Parent App Link</span>
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 text-sm font-semibold text-[var(--color-navy)] hover:bg-[var(--color-paper)] transition-colors"
                  >
                    Contact School Office
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
