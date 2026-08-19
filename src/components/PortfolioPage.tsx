import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SetHtmlLang from "@/components/SetHtmlLang";
import type { Locale } from "@/lib/data";

export default function PortfolioPage({ locale }: { locale: Locale }) {
  return (
    <>
      <SetHtmlLang locale={locale} />
      <Nav locale={locale} />
      <main className="flex-1">
        <Hero locale={locale} />
        <About locale={locale} />
        <Projects locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer />
    </>
  );
}
