import { SectionTag } from "@/components/ui/section-tag";
import Reveal from "@/components/motion/Reveal";

const stats = [
  { value: "3+", label: "Years writing production code" },
  { value: "6+", label: "Shipped client & product builds" },
  { value: "1", label: "Startup founded \u2014 Tasquen" },
];

export default function About() {
  return (
    <section id="about" className="bg-paper py-28 lg:py-36">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <Reveal>
          <SectionTag>{"<About />"}</SectionTag>
        </Reveal>

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal delay={0.1} className="lg:col-span-7">
            <h2 className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              I taught myself to build
              <span className="text-signal">.</span> Now I build things
              other developers study.
            </h2>
          </Reveal>

          <Reveal delay={0.2} as="blur" className="lg:col-span-5">
            <div className="space-y-5 text-[17px] leading-relaxed text-muted">
              <p>
                I started with HTML and CSS out of curiosity and worked
                forward, on my own, through JavaScript, React, and a full
                Node.js backend stack \u2014 no bootcamp, no shortcuts, just
                shipped projects and the bugs that came with them.
              </p>
              <p>
                Today that self-taught foundation sits alongside formal
                design training: I&apos;m reading Architecture at the
                University of Nigeria, Nsukka, which shows up in how I think
                about structure, hierarchy, and how someone actually moves
                through a screen \u2014 not just how it looks in a static
                comp.
              </p>
              <p>
                I run <span className="font-semibold text-ink">Tasquen</span>,
                a small technical team building software products, and take
                on select client engagements \u2014 from luxury e-commerce
                storefronts to restaurant platforms \u2014 that keep the
                craft honest. Lately I&apos;ve been layering offensive
                security fundamentals into the stack, because code that
                looks finished and code that holds up under an attacker are
                two different bars.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={0.1 * i} as="scale">
              <div className="rounded-2xl border border-line bg-ivory p-8">
                <div className="text-4xl font-extrabold tracking-tight text-ink">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-muted">{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
