"use client";

import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import { services } from "@/lib/data";
import { SectionTag } from "@/components/ui/section-tag";
import Reveal from "@/components/motion/Reveal";

export default function Services() {
  return (
    <section id="services" className="bg-paper py-28 lg:py-36">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <Reveal>
          <SectionTag>{"function services()"}</SectionTag>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-6 max-w-2xl text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Where I can plug into your project
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = Icons[
              service.icon as keyof typeof Icons
            ] as Icons.LucideIcon;
            return (
              <Reveal key={service.title} delay={0.08 * i}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  data-cursor-hover
                  className="group relative h-full rounded-2xl p-[1px] transition-all duration-300 hover:shadow-[0_20px_50px_-20px_rgba(17,17,17,0.15)]"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,193,7,0) 0%, rgba(255,193,7,0) 100%)",
                  }}
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-signal/0 via-signal/0 to-signal/0 opacity-0 transition-opacity duration-300 group-hover:from-signal/60 group-hover:via-signal/10 group-hover:to-transparent group-hover:opacity-100" />
                  <div className="relative h-full rounded-2xl border border-line bg-paper p-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-signal transition-transform duration-300 group-hover:scale-105">
                      <Icon size={22} />
                    </div>
                    <h3 className="mt-6 text-lg font-semibold text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
