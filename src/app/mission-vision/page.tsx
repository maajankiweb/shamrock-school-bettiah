import type { Metadata } from "next";
import { schoolInfo } from "@/data/school";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";

export const metadata: Metadata = {
  title: "Mission & Vision",
  description:
    "Discover the mission, vision, educational philosophy, core values, and objectives of Shamrock School Bettiah.",
  alternates: { canonical: "/mission-vision" },
};

export default function MissionVisionPage() {
  const { missionVision } = schoolInfo;

  return (
    <>
      <PageHeader
        breadcrumb="Mission & Vision"
        title="Our Mission, Vision & Core Values"
        subtitle="Guiding every child's early years with purpose, creativity, and holistic care."
      />

      {/* Mission & Vision Statements */}
      <section className="py-20 sm:py-24 bg-[var(--color-surface)]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-[var(--radius-lg)] bg-[var(--color-navy)] p-8 sm:p-12 text-[var(--color-ink-inverse)]">
              <h2 className="font-heading text-[length:var(--text-section)] font-semibold">
                {missionVision.missionTitle}
              </h2>
              <p className="mt-5 text-[length:var(--text-lead)] text-blue-100 leading-relaxed prose-measure">
                {missionVision.missionStatement}
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] bg-[var(--color-paper-warm)] border border-[var(--color-border)] p-8 sm:p-12 text-[var(--color-ink)]">
              <h2 className="font-heading text-[length:var(--text-section)] font-semibold text-[var(--color-navy)]">
                {missionVision.visionTitle}
              </h2>
              <p className="mt-5 text-[length:var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed prose-measure">
                {missionVision.visionStatement}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 sm:py-24 bg-[var(--color-paper-2)] border-y border-[var(--color-border)]">
        <div className="site-container">
          <SectionHeading
            title="Core Values & Educational Philosophy"
            subtitle={schoolInfo.about.philosophy}
            align="left"
          />

          <div className="mt-12 border-t border-[var(--color-border)]">
            {missionVision.coreValues.map((value) => (
              <div
                key={value.title}
                className="grid grid-cols-1 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-3 md:gap-10 py-6 border-b border-[var(--color-border)] items-baseline"
              >
                <h3 className="font-heading text-[length:var(--text-title)] font-semibold text-[var(--color-navy)]">
                  {value.title}
                </h3>
                <p className="text-base text-[var(--color-ink-muted)] leading-relaxed prose-measure">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20 sm:py-24 bg-[var(--color-surface)]">
        <div className="site-container">
          <SectionHeading
            title="Student Development & Academic Excellence"
            subtitle="Every objective is focused on building confident, curious, and well-rounded young learners."
            align="left"
          />

          <ol className="mt-10 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] max-w-4xl">
            {missionVision.objectives.map((objective, idx) => (
              <li
                key={objective}
                className="flex items-baseline gap-5 py-5 text-base text-[var(--color-ink-muted)] leading-relaxed"
              >
                <span className="font-heading text-lg font-semibold text-[var(--color-navy)] shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{objective}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
