import {
  BookOpenCheck,
  HeartHandshake,
  MonitorSmartphone,
  Palette,
  Shapes,
  Users,
} from "lucide-react";
import { schoolInfo } from "@/data/school";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/MotionPrimitives";

const cardStyles = [
  { icon: BookOpenCheck, chip: "bg-[var(--color-blue-soft)] text-[var(--color-blue)]", bar: "bg-[var(--color-blue)]" },
  { icon: MonitorSmartphone, chip: "bg-[var(--color-gold-soft)] text-[var(--color-gold-hover)]", bar: "bg-[var(--color-gold)]" },
  { icon: HeartHandshake, chip: "bg-[var(--color-coral-soft)] text-[var(--color-coral)]", bar: "bg-[var(--color-coral)]" },
  { icon: Shapes, chip: "bg-[var(--color-green-soft)] text-[var(--color-green)]", bar: "bg-[var(--color-green)]" },
  { icon: Palette, chip: "bg-[var(--color-gold-soft)] text-[var(--color-gold-hover)]", bar: "bg-[var(--color-gold)]" },
  { icon: Users, chip: "bg-[var(--color-blue-soft)] text-[var(--color-blue)]", bar: "bg-[var(--color-blue)]" },
];

export function WhyChooseSection() {
  return (
    <section className="bg-[var(--color-surface)] py-20 sm:py-28">
      <div className="site-container">
        <SectionHeading
          title="Why Parents Trust Shamrock School"
          subtitle="A harmonious blend of research-backed academics, caring teachers, smart classrooms, and joyful play."
          align="left"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {schoolInfo.whyChooseUs.map((item, idx) => {
            const style = cardStyles[idx % cardStyles.length];
            const Icon = style.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.04} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-paper)] p-7 shadow-[var(--shadow-subtle)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1.5 ${style.bar}`}
                  />
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${style.chip} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-heading text-[length:var(--text-title)] font-semibold text-[var(--color-navy)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[var(--color-ink-muted)]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
