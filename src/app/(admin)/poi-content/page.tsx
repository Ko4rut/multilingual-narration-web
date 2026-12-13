import type { Metadata } from "next";
import { PoiContentOverview } from "@/features/poi-contents/components/PoiContentOverview";
import { requirePermission } from "@/features/auth/current-user";

export const metadata: Metadata = { title: "POIs Content Management" };

export default async function Page() {
  await requirePermission("Narration Content Management", "read");
  return <PoiContentOverview />;
}
