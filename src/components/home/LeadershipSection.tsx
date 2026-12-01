import Image from "next/image";
import { schoolInfo } from "@/data/school";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/MotionPrimitives";

export function LeadershipSection() {
  const desks = [
    { id: "principal-desk", data: schoolInfo.leadership.principal },
    { id: "director-desk", data: schoolInfo.leadership.director },
  ] as const;

  return (
    <section className="py-20 sm:py-28 bg-[var(--color-paper-2)] border-y border-[var(--color-border)]">
      <div className="site-container">
        <SectionHeading
          title="Messages from School Leadership"
          subtitle="Guiding Shamrock School Bettiah with dedication, warmth, and a commitment to joyful foundational learning."
          align="left"
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {desks.map(({ id, data }, idx) => (
            <Reveal
              key={id}
              delay={idx * 0.08}
              className="flex flex-col justify-between rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-8 sm:p-10 border border-[var(--color-border)] shadow-[var(--shadow-subtle)]"
            >
              <div id={id} className="scroll-mt-24">
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-[var(--color-border)]">
                  <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-paper-2)]">
                    <Image
                      src={data.image}
                      alt={data.imageAlt}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--color-blue)]">
                      {data.role}
                    </p>
                    <p className="mt-1 font-heading text-lg font-semibold text-[var(--color-ink)]">
                      {data.name}
                    </p>
                    <p className="text-xs text-[var(--color-ink-subtle)] mt-0.5">
                      {data.nameNote}
                    </p>
                  </div>
                </div>

                <blockquote className="font-heading text-xl sm:text-2xl font-semibold text-[var(--color-navy)] leading-snug mb-5">
                  &ldquo;{data.quote}&rdquo;
                </blockquote>

                <div className="space-y-3.5 text-base text-[var(--color-ink-muted)] leading-relaxed prose-measure">
                  {data.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
