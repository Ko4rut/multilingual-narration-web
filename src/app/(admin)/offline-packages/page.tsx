import type { Metadata } from "next";

import { OfflinePackageOverview } from "@/features/offline-packages/components/OfflinePackageOverview";
import { requirePermission } from "@/features/auth/current-user";

export const metadata: Metadata = {
  title: "Offline Packages | MANS Admin",
  description: "Monitor automatically generated offline package releases by region and language.",
};

export default async function OfflinePackagesPage() {
  await requirePermission("Offline Package Management", "read");
  return <OfflinePackageOverview />;
}
