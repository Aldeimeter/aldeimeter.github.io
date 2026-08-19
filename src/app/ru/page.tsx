import type { Metadata } from "next";
import PortfolioPage from "@/components/PortfolioPage";
import { translations } from "@/lib/translations";

export const metadata: Metadata = {
  title: translations.ru.metaTitle,
  description: translations.ru.metaDescription,
};

export default function HomeRu() {
  return <PortfolioPage locale="ru" />;
}
