import type { Metadata } from "next";
import { PoiCategoryOverview } from "@/features/poi-categories/components/PoiCategoryOverview";
import { requirePermission } from "@/features/auth/current-user";

export const metadata: Metadata = {
  title: "POI Categories | MANS Admin",
  description: "Manage categories used to classify POIs and build offline packages.",
};

export default async function PoiCategoriesPage() {
  await requirePermission("POI Management", "read");
  return <PoiCategoryOverview />;
}
