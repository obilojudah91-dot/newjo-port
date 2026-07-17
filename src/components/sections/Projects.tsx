"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionTag } from "@/components/ui/section-tag";
import { Badge } from "@/components/ui/card";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

// Deterministic cover pattern per project index so covers stay visually
// distinct without relying on stock imagery.
const patterns = [
  "radial-gradient(circle at 20% 20%, rgba(255,193,7,0.35), transparent 55%)",
  "linear-gradient(120deg, rgba(255,193,7,0.28) 0%, transparent 60%)",
  "radial-gradient(circle at 80% 30%, rgba(255,193,7,0.32), transparent 50%)",
  "linear-gradient(200deg, rgba(255,193,7,0.3) 0%, transparent 65%)",
];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const visible = useMemo(
    () =>
      filter === "All" ? projects : projects.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <section id="work" className="bg-void py-28 text-paper lg:py-36">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <Reveal>
          <SectionTag>{"<Projects featured />"}</SectionTag>
        </Reveal>

        <div className="mt-6 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal delay={0.1}>
            <h2 className="max-w-2xl text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Selected work, shipped and live
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  data-cursor-hover
                  className={cn(
                    "rounded-full border px-4 py-2 text-[13px] font-medium transition-colors duration-200",
                    filter === cat
                      ? "border-signal bg-signal text-ink"
                      : "border-paper/15 text-paper/60 hover:border-paper/40 hover:text-paper"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group overflow-hidden rounded-2xl border border-paper/10 bg-[#0F0F0F]"
              >
                <div
                  className="relative flex h-52 items-end p-7"
                  style={{ backgroundImage: patterns[i % patterns.length] }}
                >
                  <span className="font-mono-tag text-[12px] text-paper/40">
                    {project.year}
                  </span>
                  <h3 className="absolute left-7 top-7 text-2xl font-bold tracking-tight text-paper transition-transform duration-300 group-hover:-translate-y-1">
                    {project.title}
                  </h3>
                </div>

                <div className="p-7">
                  <p className="text-[15px] leading-relaxed text-paper/60">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <Badge
                        key={t}
                        className="border-paper/10 bg-paper/5 text-paper/60"
                      >
                        {t}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-7 flex items-center gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor-hover
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-paper/70 hover:text-signal"
                    >
                      <Github size={16} />
                      Code
                    </a>
                    {project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor-hover
                        className="inline-flex items-center gap-1.5 text-[14px] font-medium text-signal"
                      >
                        Live Demo
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
