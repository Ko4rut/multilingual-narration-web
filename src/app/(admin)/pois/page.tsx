import type { Metadata } from "next";
import { PoisOverview } from "@/features/pois/components/PoisOverview";
import { requirePermission } from "@/features/auth/current-user";

export const metadata: Metadata = { title: "POI Management" };

export default async function Page() {
  await requirePermission("POI Management", "read");
  return <PoisOverview />;
}
