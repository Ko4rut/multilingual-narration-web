import type { Metadata } from "next";
import { AudioOverview } from "@/features/audios/components/AudioOverview";
import { requirePermission } from "@/features/auth/current-user";

export const metadata: Metadata = { title: "Audio Management" };

export default async function Page() {
  await requirePermission("Narration Content Management", "read");
  return <AudioOverview />;
}
