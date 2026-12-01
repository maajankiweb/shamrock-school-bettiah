import type { Metadata } from "next";
import { academicPrograms, teachingApproach } from "@/data/courses";
import { schoolInfo } from "@/data/school";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CourseCard } from "@/components/courses/CourseCard";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";

export const metadata: Metadata = {
  title: "Courses & Academic Programs",
  description:
    "Explore classes offered at Shamrock School Bettiah: Playgroup, Nursery, LKG, UKG, Primary (I-V), Middle (VI-VIII), and High School (IX-X).",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Courses"
        title="Academic Programs: Playgroup to Class X"
        subtitle="Structured early childhood, primary, middle, and high school education built on concept clarity, practical discovery, and caring guidance."
      />

      {/* Programs Grid */}
      <section className="py-20 sm:py-24 bg-[var(--color-surface)]">
        <div className="site-container">
          <SectionHeading
            title="Programs Tailored to Each Stage"
            subtitle="From a child's first playful steps to confident primary learning. Exact age cut-offs and section timings can be confirmed with our campus office."
            align="left"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {academicPrograms.map((program) => (
              <CourseCard key={program.id} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="py-20 sm:py-24 bg-[var(--color-navy)] text-[var(--color-ink-inverse)]">
        <div className="site-container">
          <SectionHeading
            title="Our Teaching Methodology"
            subtitle="We combine specialized concept books, audio-visual smart classrooms, and hands-on activities so children genuinely enjoy learning."
            align="left"
            light
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/15 pt-10">
            {teachingApproach.map((item) => (
              <div key={item.title}>
                <h3 className="font-heading text-lg font-semibold text-[var(--color-gold)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-blue-100 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Activities */}
      <section className="py-20 sm:py-24 bg-[var(--color-paper-2)]">
        <div className="site-container">
          <SectionHeading
            title="Learning Through Activities"
            subtitle="Daily creative, cultural, and physical activities complement classroom academics."
            align="left"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {schoolInfo.activities.map((activity) => (
              <div
                key={activity.title}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] p-7 bg-[var(--color-surface)]"
              >
                <p className="text-xs font-semibold text-[var(--color-blue)]">
                  {activity.category}
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-semibold text-[var(--color-navy)]">
                  {activity.title}
                </h3>
                <p className="mt-2.5 text-base text-[var(--color-ink-muted)] leading-relaxed">
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
