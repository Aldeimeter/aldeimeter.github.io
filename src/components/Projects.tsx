"use client";

import { motion } from "motion/react";
import TerminalWindow from "@/components/TerminalWindow";
import type { Locale } from "@/lib/data";
import { projectMeta } from "@/lib/data";
import { translations } from "@/lib/translations";

export default function Projects({ locale }: { locale: Locale }) {
  const t = translations[locale];

  return (
    <section id="projects" className="border-t border-border px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <p className="mb-2 text-sm text-accent"># projects</p>
        <h2 className="mb-12 text-3xl font-semibold tracking-tight sm:text-4xl">
          $ docker ps --filter status=shipped
        </h2>

        <div className="space-y-6">
          {projectMeta.map((project, i) => {
            const copy = t.projects[project.slug];
            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: (i % 2) * 0.1 }}
              >
                <TerminalWindow title={`containers/${project.slug}`}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-base font-medium">{project.name}</p>
                    <span className="flex items-center gap-2 text-xs text-accent">
                      <span className="relative inline-flex h-2 w-2">
                        <span className="dot-live absolute h-2 w-2 text-accent" />
                        <span className="relative h-2 w-2 rounded-full bg-accent" />
                      </span>
                      running
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-muted">{copy.blurb}</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                    {copy.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-cyan">
                        --{tag.toLowerCase().replace(/\s+/g, "-")}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4 text-sm">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted transition-colors hover:text-accent"
                      >
                        <span className="text-accent">$</span> open{" "}
                        {link.label.toLowerCase().replace(/\s+/g, "-")}
                      </a>
                    ))}
                  </div>
                </TerminalWindow>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
