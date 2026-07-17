"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionTag } from "@/components/ui/section-tag";
import Reveal from "@/components/motion/Reveal";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  const go = (dir: 1 | -1) => {
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative overflow-hidden bg-void py-28 text-paper lg:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-signal/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-content px-6 lg:px-10">
        <Reveal>
          <SectionTag>{"<Testimonials from=\"clients\" />"}</SectionTag>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-6 max-w-2xl text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            What it&apos;s like to work together
          </h2>
        </Reveal>

        <div className="mt-14 flex justify-center">
          <div className="w-full max-w-2xl rounded-3xl border border-paper/10 bg-paper/5 p-10 backdrop-blur-xl sm:p-14">
            <Quote className="text-signal" size={32} />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mt-6 text-balance text-xl leading-relaxed text-paper/85 sm:text-2xl">
                  &ldquo;{active.quote}&rdquo;
                </p>
                <div className="mt-8">
                  <p className="font-semibold text-paper">{active.name}</p>
                  <p className="font-mono-tag text-[13px] text-paper/45">
                    {active.role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-between">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    data-cursor-hover
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === index ? "w-6 bg-signal" : "w-1.5 bg-paper/25"
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => go(-1)}
                  aria-label="Previous testimonial"
                  data-cursor-hover
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/15 hover:border-signal hover:text-signal"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="Next testimonial"
                  data-cursor-hover
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/15 hover:border-signal hover:text-signal"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
