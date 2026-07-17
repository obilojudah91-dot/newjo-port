import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line-dark bg-void text-paper">
      <div className="mx-auto max-w-content px-6 py-16 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-signal text-[13px] font-bold text-ink">
                OJ
              </span>
              <span className="font-mono-tag text-[13px] text-paper/60">
                obilo<span className="text-signal">.</span>dev
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/50">
              Building clean, functional, and impactful digital experiences
              from {site.location}.
            </p>
          </div>

          <div className="flex gap-3">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              data-cursor-hover
              className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/15 transition-colors duration-200 hover:border-signal hover:text-signal"
              aria-label="GitHub"
            >
              <Github size={17} />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor-hover
              className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/15 transition-colors duration-200 hover:border-signal hover:text-signal"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
            </a>
            <a
              href={`mailto:${site.email}`}
              data-cursor-hover
              className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/15 transition-colors duration-200 hover:border-signal hover:text-signal"
              aria-label="Email"
            >
              <Mail size={17} />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-4 border-t border-paper/10 pt-6 text-[13px] text-paper/40 md:flex-row md:items-center">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <a
            href={`mailto:${site.email}`}
            data-cursor-hover
            className="group inline-flex items-center gap-1.5 text-paper/70 hover:text-signal"
          >
            {site.email}
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
