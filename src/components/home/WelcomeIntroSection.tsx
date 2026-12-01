import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { schoolInfo } from "@/data/school";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/MotionPrimitives";

export function WelcomeIntroSection() {
  return (
    <section className="py-20 sm:py-28 bg-[var(--color-surface)]">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12 lg:gap-16 items-center">
          <Reveal className="min-w-0 space-y-6">
            <SectionHeading
              title={schoolInfo.introduction.heading}
              subtitle={schoolInfo.introduction.subheading}
              align="left"
            />

            <div className="space-y-4 text-[var(--color-ink-muted)] leading-relaxed prose-measure">
              {schoolInfo.introduction.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-[var(--color-border)]">
              {[
                "Activity-based and play-way approach",
                "Smart audio-visual classrooms",
                "Personalized tender care",
                "Strong parent-teacher partnership",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[var(--color-ink)]"
                >
                  <Check className="h-4 w-4 text-[var(--color-gold)] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-navy)] px-6 py-3 text-sm font-semibold text-[var(--color-ink-inverse)] hover:bg-[var(--color-blue)] transition-colors"
              >
                <span>Read About Our School</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/mission-vision"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 py-3 text-sm font-semibold text-[var(--color-navy)] hover:bg-[var(--color-paper-2)] transition-colors"
              >
                <span>Mission &amp; Vision</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0">
            <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-paper-2)] shadow-[var(--shadow-card)]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/students/classroom-learning.jpg"
                  alt="Young learners engaging in creative classroom activities at Shamrock School Bettiah"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-[var(--color-border)] bg-[var(--color-paper-warm)] px-5 py-3.5 text-sm text-[var(--color-ink)]">
                Rich formative experiences for physical, intellectual,
                emotional, and social growth.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
