import type { Metadata } from "next";
import { UsersOverview } from "@/features/users/components/UsersOverview";
import { requirePermission } from "@/features/auth/current-user";

export const metadata: Metadata = { title: "User Management" };

export default async function Page() {
  await requirePermission("User Management", "read");
  return <UsersOverview />;
}
