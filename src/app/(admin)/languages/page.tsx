import type { Metadata } from "next";
import { LanguageOverview } from "@/features/languages/components/LanguagesOverview";
import { requirePermission } from "@/features/auth/current-user";

export const metadata: Metadata = {
  title: "Language Management | MANS Admin",
  description: "Manage system languages and translation progress.",
};

export default async function LanguagePage() {
  await requirePermission("Language Management", "read");
  return <LanguageOverview />;
}
