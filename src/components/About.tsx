import TerminalWindow from "@/components/TerminalWindow";
import type { Locale } from "@/lib/data";
import { skills } from "@/lib/data";
import { translations } from "@/lib/translations";

export default function About({ locale }: { locale: Locale }) {
  const t = translations[locale];

  return (
    <section id="about" className="border-t border-border px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <p className="mb-6 text-sm text-accent">## about</p>

        <TerminalWindow title="about.yaml">
          <div className="text-sm leading-relaxed sm:text-base">
            <p>
              <span className="text-cyan">summary</span>
              <span className="text-muted">: |</span>
            </p>
            <p className="whitespace-pre-wrap pl-4 text-foreground/90">
              {t.aboutSummary}
            </p>
            <p className="mt-4">
              <span className="text-cyan">stack</span>
              <span className="text-muted">:</span>
            </p>
            <ul>
              {skills.map((skill) => (
                <li key={skill} className="pl-4">
                  <span className="text-muted">-</span>{" "}
                  <span className="text-amber">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </TerminalWindow>
      </div>
    </section>
  );
}
