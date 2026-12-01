import { schoolInfo } from "@/data/school";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/MotionPrimitives";

export function ActivitiesSection() {
  return (
    <section
      id="activities"
      className="scroll-mt-24 py-20 sm:py-28 bg-[var(--color-paper-warm)] border-y border-[var(--color-border)]"
    >
      <div className="site-container">
        <SectionHeading
          title="Activities & Events That Build Confidence"
          subtitle="Beyond textbooks, our students grow through creative arts, stage performances, celebrations, yoga, and interactive group play."
          align="left"
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {schoolInfo.activities.map((activity, idx) => (
            <Reveal
              key={activity.title}
              delay={idx * 0.05}
              className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-7 sm:p-8 border border-[var(--color-border)] flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-[var(--color-blue)] mb-2">
                  {activity.category}
                </p>
                <h3 className="font-heading text-[length:var(--text-title)] font-semibold text-[var(--color-navy)]">
                  {activity.title}
                </h3>
                <p className="mt-3 text-base text-[var(--color-ink-muted)] leading-relaxed prose-measure">
                  {activity.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
