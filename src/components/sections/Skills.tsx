"use client";

import { motion } from "framer-motion";
import { skills, skillsRadial } from "@/lib/data";
import { SectionTag } from "@/components/ui/section-tag";
import Reveal from "@/components/motion/Reveal";

function RadialGauge({ name, level }: { name: string; level: number }) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (level / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3">
      <svg width="112" height="112" viewBox="0 0 112 112" className="-rotate-90">
        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="#E7E7E7"
          strokeWidth="8"
        />
        <motion.circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="#FFC107"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="-mt-[76px] text-lg font-bold text-ink">{level}%</div>
      <div className="mt-6 text-[13px] font-medium text-muted">{name}</div>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="bg-ivory py-28 lg:py-36">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <Reveal>
          <SectionTag>{"const skills = evaluate(experience)"}</SectionTag>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-6 max-w-2xl text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            What I&apos;m confident shipping
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:grid-cols-12">
          <Reveal delay={0.15} className="lg:col-span-7">
            <div className="space-y-7">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-2 flex items-center justify-between text-[14px]">
                    <span className="font-medium text-ink">{skill.name}</span>
                    <span className="font-mono-tag text-muted">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-paper">
                    <motion.div
                      className="h-full rounded-full bg-signal"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-y-10 rounded-2xl border border-line bg-paper p-8 sm:grid-cols-2">
              {skillsRadial.map((s) => (
                <RadialGauge key={s.name} name={s.name} level={s.level} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
