"use client";

import { usePreferences } from "@/features/preferences/hooks/use-preferences";
import type { DashboardSummary, StatCardProps } from "../types";

export function useDashboardStats(summary: DashboardSummary): StatCardProps[] {
  const { t, locale } = usePreferences();

  const totalSessions = summary.total_listening_sessions.toLocaleString(locale);
  const activePois = summary.total_active_pois.toLocaleString(locale);

  let completionRate = "—";

  if (summary.completion_rate !== null) {
    const formattedRate = summary.completion_rate.toLocaleString(locale, {
      maximumFractionDigits: 2,
    });
    completionRate = `${formattedRate}%`;
  }

  let averageDuration = "—";

  if (summary.average_listening_duration_sec !== null) {
    const totalSeconds = Math.round(summary.average_listening_duration_sec);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const minutesLabel = minutes.toLocaleString(locale);
    const secondsLabel = seconds.toLocaleString(locale);
    averageDuration = `${minutesLabel} ${t("minutes")} ${secondsLabel} ${t("seconds")}`;
  }

  const stats: StatCardProps[] = [
    {
      label: t("Total Listening Sessions"),
      value: totalSessions,
    },
    {
      label: t("Total Active POIs"),
      value: activePois,
    },
    {
      label: t("Completion Rate"),
      value: completionRate,
    },
    {
      label: t("Average Listening Duration"),
      value: averageDuration,
    },
  ];

  return stats;
}
