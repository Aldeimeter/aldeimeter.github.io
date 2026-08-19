import TerminalWindow from "@/components/TerminalWindow";
import type { Locale } from "@/lib/data";
import { socials } from "@/lib/data";
import { translations } from "@/lib/translations";

const targets = [
  { name: "contact-github", cmd: `open ${socials.github}`, href: socials.github },
  { name: "contact-telegram", cmd: `open ${socials.telegram}`, href: socials.telegram },
  { name: "contact-email", cmd: `open mailto:${socials.email}`, href: `mailto:${socials.email}` },
];

export default function Contact({ locale }: { locale: Locale }) {
  const t = translations[locale];

  return (
    <section id="contact" className="border-t border-border px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <p className="mb-2 text-sm text-accent"># contact</p>
        <h2 className="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          $ make contact
        </h2>
        <p className="mb-10 text-sm text-muted">{t.contactSubtitle}</p>

        <TerminalWindow title="Makefile">
          <pre className="overflow-x-auto text-sm leading-relaxed sm:text-base">
            <code>
              <span className="text-muted">.PHONY: contact</span>
              {"\n\n"}
              {targets.map((target) => (
                <a
                  key={target.name}
                  href={target.href}
                  target={target.name === "contact-email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <span className="text-cyan group-hover:text-accent">
                    {target.name}
                  </span>
                  <span className="text-muted">:</span>
                  {"\n"}
                  <span className="text-foreground/70 group-hover:text-accent">
                    {"\t"}@{target.cmd}
                  </span>
                  {"\n\n"}
                </a>
              ))}
            </code>
          </pre>
        </TerminalWindow>
      </div>
    </section>
  );
}
