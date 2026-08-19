import type { Locale } from "@/lib/data";

const links = [
  { label: "cd ./projects", href: "#projects" },
  { label: "cat about.yaml", href: "#about" },
  { label: "make contact", href: "#contact" },
];

export default function Nav({ locale }: { locale: Locale }) {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4 text-sm">
        <a href="#top" className="text-foreground">
          <span className="text-accent">➜</span> ~/artem-zaitsev
        </a>
        <nav className="flex items-center gap-5 text-muted">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden transition-colors hover:text-accent sm:inline"
            >
              {link.label}
            </a>
          ))}
          <span className="flex items-center gap-1 border-l border-border pl-4 text-xs">
            <a
              href="/"
              className={`rounded px-1.5 py-0.5 transition-colors ${
                locale === "en" ? "text-accent" : "hover:text-accent"
              }`}
            >
              en
            </a>
            <span className="text-border">/</span>
            <a
              href="/ru"
              className={`rounded px-1.5 py-0.5 transition-colors ${
                locale === "ru" ? "text-accent" : "hover:text-accent"
              }`}
            >
              ru
            </a>
          </span>
        </nav>
      </div>
    </header>
  );
}
