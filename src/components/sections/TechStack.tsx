"use client";

import { motion } from "framer-motion";
import { techStack } from "@/lib/data";
import { SectionTag } from "@/components/ui/section-tag";
import Reveal from "@/components/motion/Reveal";

export default function TechStack() {
  return (
    <section id="stack" className="bg-ivory py-28 lg:py-36">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <Reveal>
          <SectionTag>{"import { Stack } from '@obilo/skills'"}</SectionTag>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-6 max-w-2xl text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            The tools I reach for by default
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {techStack.map((tech, i) => (
            <Reveal key={tech.name} delay={Math.min(i * 0.03, 0.4)} as="scale">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                data-cursor-hover
                className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-paper p-5 transition-colors duration-300 hover:border-signal"
              >
                <span className="font-mono-tag text-[11px] uppercase tracking-wider text-muted">
                  {tech.category}
                </span>
                <p className="mt-2 text-[15px] font-semibold text-ink">
                  {tech.name}
                </p>
                <span className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-signal/0 blur-xl transition-colors duration-300 group-hover:bg-signal/25" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
