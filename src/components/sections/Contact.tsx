import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { site } from "@/lib/data";
import { SectionTag } from "@/components/ui/section-tag";
import Reveal from "@/components/motion/Reveal";
import ContactForm from "@/components/sections/ContactForm";

const details = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Linkedin, label: "LinkedIn", value: "obilo-judah", href: site.linkedin },
  { icon: Github, label: "GitHub", value: "Obilojudah91-dot", href: site.github },
  { icon: MapPin, label: "Location", value: site.location, href: undefined },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-paper py-28 lg:py-36">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <Reveal>
          <SectionTag>{"POST /contact"}</SectionTag>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-6 max-w-2xl text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Have a project in mind? Let&apos;s build something worth
            remembering.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal delay={0.15} className="lg:col-span-5">
            <div className="h-full rounded-3xl bg-ink p-9 text-paper">
              <p className="text-[15px] leading-relaxed text-paper/60">
                Currently open to remote frontend and full-stack roles, plus
                select freelance builds. If it involves React, Next.js, or a
                product that needs to feel considered, I want to hear about
                it.
              </p>
              <div className="mt-9 space-y-5">
                {details.map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-paper/10">
                      <item.icon size={16} className="text-signal" />
                    </span>
                    <div>
                      <p className="font-mono-tag text-[11px] uppercase tracking-wider text-paper/40">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel="noreferrer"
                          data-cursor-hover
                          className="text-[15px] font-medium text-paper hover:text-signal"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-[15px] font-medium text-paper">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-7">
            <div className="rounded-3xl border border-line bg-ivory p-9">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
