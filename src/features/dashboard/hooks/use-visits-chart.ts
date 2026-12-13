"use client";

import { useState } from "react";
import { usePreferences } from "@/features/preferences/hooks/use-preferences";
import type { HourlyListeningActivity } from "../types";

export function useVisitsChart(activities: HourlyListeningActivity[]) {
  const { t, locale } = usePreferences();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const counts = new Map<number, number>();
  let maximumValue = 1;

  for (const activity of activities) {
    counts.set(activity.hour, activity.total_plays);
    maximumValue = Math.max(maximumValue, activity.total_plays);
  }

  const bars = Array.from({ length: 24 }, function prepareBar(_, hour) {
    const value = counts.get(hour) ?? 0;
    const formattedHour = String(hour).padStart(2, "0");
    const hourLabel = `${formattedHour}:00`;
    const label = `${hourLabel} — ${value.toLocaleString(locale)} ${t("plays")}`;
    const height = value / maximumValue * 100;

    function activate() {
      setActiveIndex(hour);
    }

    return {
      index: hour,
      hourLabel,
      label,
      style: {
        height: `${height}%`,
        animationDelay: `${hour * 35}ms`,
      },
      activate,
    };
  });

  const hourLabels = bars.filter(function showHourLabel(bar) {
    return bar.index % 6 === 0 || bar.index === 23;
  });

  let readout = t("Hourly listening activity");

  if (activeIndex !== null && bars[activeIndex] !== undefined) {
    readout = bars[activeIndex].label;
  }

  return { bars, hourLabels, readout };
}
