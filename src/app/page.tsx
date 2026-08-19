import type { Metadata } from "next";
import PortfolioPage from "@/components/PortfolioPage";
import { translations } from "@/lib/translations";

export const metadata: Metadata = {
  title: translations.en.metaTitle,
  description: translations.en.metaDescription,
};

export default function Home() {
  return <PortfolioPage locale="en" />;
}
