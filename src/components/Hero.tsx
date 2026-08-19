"use client";

import { motion } from "motion/react";
import TerminalWindow from "@/components/TerminalWindow";
import type { Locale } from "@/lib/data";
import { translations } from "@/lib/translations";

export default function Hero({ locale }: { locale: Locale }) {
  const t = translations[locale];
  const lines = [
    { prompt: "whoami", output: "artem-zaitsev" },
    { prompt: "cat role.txt", output: t.role },
    { prompt: "cat tagline.txt", output: t.tagline },
  ];

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24"
    >
      <div className="bg-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <TerminalWindow title="artem@portfolio: ~">
            <div className="space-y-3 text-sm sm:text-base">
              {lines.map((line, i) => (
                <motion.div
                  key={line.prompt}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.35 }}
                >
                  <p>
                    <span className="text-accent">➜</span>{" "}
                    <span className="text-cyan">~</span>{" "}
                    <span className="text-foreground/90">{line.prompt}</span>
                  </p>
                  <p className="mt-1 pl-5 text-muted">
                    {line.output}
                    {i === lines.length - 1 && (
                      <span className="cursor" aria-hidden="true" />
                    )}
                  </p>
                </motion.div>
              ))}
            </div>
          </TerminalWindow>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.6 }}
          className="mt-8 flex flex-wrap items-center gap-4 text-sm"
        >
          <a
            href="#projects"
            className="rounded-md bg-accent px-5 py-2.5 font-medium text-accent-contrast transition-transform hover:scale-105"
          >
            ./view-projects.sh
          </a>
          <a
            href="#contact"
            className="rounded-md border border-border px-5 py-2.5 transition-colors hover:border-accent hover:text-accent"
          >
            make contact
          </a>
        </motion.div>
      </div>
    </section>
  );
}
