"use client";

import { useState } from "react";
import { usePreferences } from "@/features/preferences/hooks/use-preferences";
import type { DashboardOverviewProps } from "../types";

export function useDashboardOverview({ data, period }: DashboardOverviewProps) {
  const { t, locale } = usePreferences();
  const [replay, setReplay] = useState(0);

  function replayAnimation() {
    setReplay(function incrementReplay(previousReplay) {
      return previousReplay + 1;
    });
  }

  const chartKey = `${period}-${replay}`;
  const totalDurationSec = data.listening_duration_trend.total_duration_sec;
  const totalMinutes = totalDurationSec / 60;
  const formattedMinutes = totalMinutes.toLocaleString(locale, {
    maximumFractionDigits: 2,
  });
  const minutesLabel = `${formattedMinutes} ${t("minutes")}`;

  return {
    t,
    chartKey,
    minutesLabel,
    replayAnimation,
  };
}
