import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { schoolInfo } from "@/data/school";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { LeadershipSection } from "@/components/home/LeadershipSection";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Shamrock School Bettiah: our educational philosophy, learning environment, campus infrastructure, and messages from our Principal and Director.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const pillars = [
    {
      title: "Concept-First Learning",
      desc: "Play-way and activity-based curriculum with specialized concept books.",
    },
    {
      title: "Child-Safe Infrastructure",
      desc: "Smart audio-visual classrooms, play zones, and a dedicated mini-auditorium.",
    },
    {
      title: "Caring Faculty",
      desc: "Passionate teachers who offer warm, personalized attention to every child.",
    },
    {
      title: "Holistic Development",
      desc: "Balanced focus on academics, creative arts, yoga, cultural events, and social growth.",
    },
  ];

  return (
    <>
      <PageHeader
        breadcrumb="About Us"
        title="About Shamrock School Bettiah"
        subtitle="Dedicated to Academic Research & Development, nurturing curious, confident, and happy young learners in Bettiah, Bihar."
      />

      {/* Introduction & Philosophy */}
      <section className="py-20 sm:py-24 bg-[var(--color-surface)]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] gap-12 lg:gap-16 items-center">
            <div className="min-w-0 space-y-5">
              <SectionHeading
                title="Our Caring & Happy Little World"
                align="left"
              />
              <p className="text-base text-[var(--color-ink-muted)] leading-relaxed prose-measure">
                {schoolInfo.about.overview}
              </p>
              <p className="text-base text-[var(--color-ink-muted)] leading-relaxed prose-measure">
                {schoolInfo.about.philosophy}
              </p>
              <div className="pt-4 border-t border-[var(--color-border)]">
                <h3 className="font-heading text-lg font-semibold text-[var(--color-navy)]">
                  Our Heritage and Community
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[var(--color-ink-muted)] leading-relaxed prose-measure">
                  {schoolInfo.about.historyNote}
                </p>
              </div>
            </div>

            <div className="min-w-0">
              <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-paper-2)] shadow-[var(--shadow-card)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/campus/about-campus.jpg"
                    alt="Shamrock School Bettiah Campus"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Environment & Infrastructure */}
      <section className="py-20 sm:py-24 bg-[var(--color-paper-warm)] border-t border-[var(--color-border)]">
        <div className="site-container">
          <SectionHeading
            title="Designed for Joyful Discovery"
            subtitle={schoolInfo.about.learningEnvironment}
            align="left"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {pillars.map((item) => (
              <div
                key={item.title}
                className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-7 border border-[var(--color-border)]"
              >
                <h3 className="font-heading text-[length:var(--text-title)] font-semibold text-[var(--color-navy)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-base text-[var(--color-ink-muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/facilities"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-navy)] px-6 py-3 text-sm font-semibold text-[var(--color-ink-inverse)] hover:bg-[var(--color-blue)] transition-colors"
            >
              <span>Explore School Infrastructure</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <LeadershipSection />
      <AdmissionCTA />
    </>
  );
}
