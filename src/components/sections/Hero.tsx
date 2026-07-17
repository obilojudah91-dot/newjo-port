"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { SectionTag } from "@/components/ui/section-tag";
import Magnetic from "@/components/motion/Magnetic";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-void text-paper"
    >
      {/* Ambient cursor-tracked glow */}
      <div className="pointer-events-none absolute inset-0 bg-signal-glow" />
      {/* Fine grain texture for depth */}
      <div className="pointer-events-none absolute inset-0 bg-grain" />

      {/* Floating geometric shapes */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[8%] top-[18%] h-24 w-24 animate-float-slow rounded-full border border-signal/25"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-[6%] top-[62%] h-16 w-16 animate-float-slow rounded-lg border border-paper/10"
        style={{ animationDelay: "1.4s" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[18%] bottom-[16%] h-10 w-10 animate-float-slow rotate-45 bg-signal/90"
        style={{ animationDelay: "2.6s" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-content px-6 pt-28 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionTag>$ whoami</SectionTag>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-balance text-[13vw] font-extrabold leading-[0.92] tracking-tight sm:text-[9vw] lg:text-[6.4vw]"
        >
          OBILO
          <br />
          <span className="text-signal">JUDAH</span>
        </motion.h1>

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="max-w-lg text-lg leading-relaxed text-paper/65 sm:text-xl"
          >
            Frontend Engineer, creative developer, and problem solver. I
            build clean, functional, and impactful digital experiences that
            solve real-world problems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex flex-shrink-0 flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Button
                size="lg"
                onClick={() =>
                  document
                    .getElementById("work")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                data-cursor-hover
              >
                View Projects
                <ArrowUpRight size={18} />
              </Button>
            </Magnetic>
            <Magnetic>
              <Button
                size="lg"
                variant="outline"
                className="border-paper/20 text-paper hover:border-signal hover:text-signal"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                data-cursor-hover
              >
                Hire Me
              </Button>
            </Magnetic>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        data-cursor-hover
        className="absolute bottom-9 left-1/2 z-10 -translate-x-1/2 text-paper/40 transition-colors hover:text-signal"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        aria-label="Scroll to About section"
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
