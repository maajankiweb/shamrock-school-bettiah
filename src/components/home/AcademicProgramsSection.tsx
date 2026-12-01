import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { academicPrograms, teachingApproach } from "@/data/courses";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/MotionPrimitives";
import { CourseCard } from "@/components/courses/CourseCard";

export function AcademicProgramsSection() {
  return (
    <section className="py-20 sm:py-28 bg-[var(--color-paper-2)] border-y border-[var(--color-border)]">
      <div className="site-container">
        <SectionHeading
          title="Academic Programs: Playgroup to Class X"
          subtitle="From Playgroup through Middle and High School (Class X), each stage nurtures curiosity, conceptual clarity, and academic confidence."
          align="left"
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {academicPrograms.map((program, idx) => (
            <Reveal key={program.id} delay={idx * 0.04}>
              <CourseCard program={program} />
            </Reveal>
          ))}
        </div>

        {/* Teaching & Learning Approach Band */}
        <div className="mt-16 rounded-[var(--radius-lg)] bg-[var(--color-navy)] p-8 sm:p-12 text-[var(--color-ink-inverse)]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[var(--color-gold)]">
                Teaching and Learning Approach
              </p>
              <h3 className="mt-2 font-heading text-2xl sm:text-3xl font-semibold">
                How We Make Learning Joyful and Effective
              </h3>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[var(--color-gold)] px-6 py-3 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-gold-hover)] transition-colors shrink-0"
            >
              <span>Explore Full Curriculum</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teachingApproach.map((item) => (
              <div key={item.title}>
                <h4 className="font-heading text-lg font-semibold text-[var(--color-gold)]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm text-blue-100 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
