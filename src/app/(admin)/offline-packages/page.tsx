import type { Metadata } from "next";

import { OfflinePackageOverview } from "@/features/offline-packages/components/OfflinePackageOverview";

export const metadata: Metadata = {
  title: "Offline Packages | MANS Admin",
  description: "Monitor automatically generated offline package releases by region and language.",
};

export default function OfflinePackagesPage() {
  return <OfflinePackageOverview />;
}
