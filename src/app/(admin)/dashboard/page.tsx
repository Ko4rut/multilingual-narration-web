import type { Metadata } from "next";
import { DashboardOverview } from "@/features/dashboard/components/DashboardOverview";
import { getDashboard } from "@/features/dashboard/services/dashboard.service";
import { parsePeriod } from "@/features/dashboard/utils/parsePeriod";
import type { DashboardPageProps } from "@/features/dashboard/types";
import { requirePermission } from "@/features/auth/current-user";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage({
    searchParams,
}: DashboardPageProps) {

    await requirePermission("Listening Analytics", "read");

    const params = await searchParams;

    const period = parsePeriod(params.period);

    const data = await getDashboard(period);

    return (
        <DashboardOverview
            data={data}
            period={period}
        />
    );
}
