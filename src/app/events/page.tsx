import type { Metadata } from "next";
import Link from "next/link";
import { Award, CalendarHeart, PlayCircle } from "lucide-react";
import { schoolInfo } from "@/data/school";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";

export const metadata: Metadata = {
  title: "Events, Celebrations & Video Gallery",
  description:
    "Explore cultural celebrations, festival events, awards, and video gallery highlights at Shamrock School Bettiah.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  const celebrations = [
    "Republic Day & Independence Day",
    "Children's Day & Teacher's Day",
    "Monthly Student Birthday Celebrations",
    "Diwali, Dussehra & Janmashtami",
    "Holi, Rakhi & Basant Panchami",
    "Christmas, Lohri, Baisakhi, Gurpurab & Eid",
  ];

  return (
    <>
      <PageHeader
        breadcrumb="Events & Celebrations"
        title="Celebrations, Awards & Video Gallery"
        subtitle="Building cultural appreciation, stage confidence, and joyful memories throughout the academic year."
      />

      {/* Celebrations */}
      <section className="py-20 sm:py-24 bg-[var(--color-surface)]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] gap-10 items-start">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-[var(--color-navy)]">
                <CalendarHeart className="h-5 w-5 text-[var(--color-gold)]" />
                <h2 className="font-heading text-xl font-semibold">
                  Celebrations at Shamrock School
                </h2>
              </div>
              <p className="text-base text-[var(--color-ink-muted)] leading-relaxed prose-measure">
                The school celebrates national days, special student milestones,
                and diverse Indian festivals to give children an authentic
                appreciation of our rich cultural heritage. Student birthdays are
                also celebrated together once every month.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                {celebrations.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-[var(--color-border)] bg-[var(--color-paper-2)] px-4 py-3 text-sm font-medium text-[var(--color-ink)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Awards & Recognition */}
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-paper-warm)] p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-[var(--color-navy)]">
                <Award className="h-5 w-5 text-[var(--color-gold)]" />
                <h2 className="font-heading text-xl font-semibold">
                  Awards &amp; Student Recognition
                </h2>
              </div>
              <p className="text-base text-[var(--color-ink-muted)] leading-relaxed">
                Students are regularly encouraged and recognized for
                participation in fancy dress competitions, rhymes, creative
                arts, sports, and annual cultural programs in our 100-seater
                mini-auditorium.
              </p>
              <p className="text-xs text-[var(--color-ink-subtle)]">
                (Specific annual award winners and certificates can be added
                here as verified by the school office.)
              </p>
              <div className="pt-2">
                <Link
                  href="/gallery"
                  className="inline-flex items-center rounded-full bg-[var(--color-navy)] px-5 py-2.5 text-sm font-semibold text-[var(--color-ink-inverse)] hover:bg-[var(--color-blue)] transition-colors"
                >
                  View Event Photos
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Gallery */}
      <section className="py-20 sm:py-24 bg-[var(--color-paper-2)] border-t border-[var(--color-border)]">
        <div className="site-container">
          <SectionHeading
            title="Official School Video Gallery"
            subtitle="Watch student performances, classroom moments, and school celebrations on our official YouTube channel."
            align="left"
          />

          <div className="mt-10 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <PlayCircle className="h-10 w-10 text-[var(--color-navy)] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading text-xl font-semibold text-[var(--color-navy)]">
                  Shamrock School Bettiah on YouTube
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[var(--color-ink-muted)] leading-relaxed">
                  Visit our official channel for cultural program recordings,
                  annual function highlights, and student activities.
                </p>
              </div>
            </div>

            <a
              href={schoolInfo.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 self-start md:self-auto rounded-full bg-[var(--color-gold)] px-6 py-3 text-sm font-semibold text-[var(--color-navy-deep)] hover:bg-[var(--color-gold-hover)] transition-colors shrink-0"
            >
              <PlayCircle className="h-4 w-4" />
              <span>Watch on YouTube</span>
            </a>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
