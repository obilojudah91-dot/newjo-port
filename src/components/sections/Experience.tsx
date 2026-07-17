import { timeline } from "@/lib/data";
import { SectionTag } from "@/components/ui/section-tag";
import Reveal from "@/components/motion/Reveal";

export default function Experience() {
  return (
    <section className="bg-paper py-28 lg:py-36">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <Reveal>
          <SectionTag>{"git log --author=obilo"}</SectionTag>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-6 max-w-2xl text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            The path so far
          </h2>
        </Reveal>

        <div className="relative mt-16 pl-8 sm:pl-12">
          <div className="absolute bottom-2 left-0 top-2 w-px bg-line sm:left-1" />
          {timeline.map((item, i) => (
            <Reveal key={item.title} delay={0.08 * i} className="relative pb-14 last:pb-0">
              <span className="absolute -left-8 top-1.5 flex h-3 w-3 -translate-x-1/2 items-center justify-center sm:-left-12">
                <span className="h-2.5 w-2.5 rounded-full border-2 border-signal bg-paper" />
              </span>
              <span className="font-mono-tag text-[13px] text-signal">
                {item.period}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
