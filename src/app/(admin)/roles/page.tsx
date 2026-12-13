import type { Metadata } from "next";
import { RolesOverview } from "@/features/roles/components/RolesOverview";
import { requirePermission } from "@/features/auth/current-user";

export const metadata: Metadata = { title: "Role-Based Access Control" };

export default async function Page() {
  await requirePermission("User Management", "read");
  return <RolesOverview />;
}
