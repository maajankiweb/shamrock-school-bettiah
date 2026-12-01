import { schoolInfo } from "@/data/school";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/MotionPrimitives";

export function WhyChooseSection() {
  return (
    <section className="py-20 sm:py-28 bg-[var(--color-surface)]">
      <div className="site-container">
        <SectionHeading
          title="Why Parents Trust Shamrock School"
          subtitle="A harmonious blend of research-backed academics, caring teachers, smart classrooms, and joyful play."
          align="left"
        />

        <div className="mt-12 border-t border-[var(--color-border)]">
          {schoolInfo.whyChooseUs.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={idx * 0.04}
              className="grid grid-cols-1 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-3 md:gap-10 py-6 sm:py-7 border-b border-[var(--color-border)] items-baseline"
            >
              <h3 className="font-heading text-[length:var(--text-title)] font-semibold text-[var(--color-navy)]">
                {item.title}
              </h3>
              <p className="text-base text-[var(--color-ink-muted)] leading-relaxed prose-measure">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
