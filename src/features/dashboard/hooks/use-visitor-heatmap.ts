"use client";

import { usePreferences } from "@/features/preferences/hooks/use-preferences";
import { HEAT_LEVELS, HEATMAP_HOURS, WEEKDAYS } from "../constants";
import type { ListeningHeatmapCell } from "../types";

export function useVisitorHeatmap(cells: ListeningHeatmapCell[]) {
  const { t, locale } = usePreferences();

  const counts = new Map<string, number>();
  let maximumPlays = 0;

  for (const cell of cells) {
    const key = `${cell.day_of_week}-${cell.hour}`;
    counts.set(key, cell.total_plays);
    maximumPlays = Math.max(maximumPlays, cell.total_plays);
  }

  const rows = WEEKDAYS.map(function prepareDay(day, dayIndex) {
    const dayLabel = t(day);
    const dayOfWeek = dayIndex + 1;

    const rowCells = Array.from({ length: 24 }, function prepareCell(_, hour) {
      const key = `${dayOfWeek}-${hour}`;
      const totalPlays = counts.get(key) ?? 0;
      let level = 0;

      if (totalPlays > 0 && maximumPlays > 0) {
        level = Math.ceil(totalPlays / maximumPlays * 4);
      }

      const hourLabel = String(hour).padStart(2, "0");
      const playsLabel = totalPlays.toLocaleString(locale);

      return {
        hour,
        className: `heat-cell level-${level}`,
        title: `${dayLabel}, ${hourLabel}:00 — ${playsLabel} ${t("plays")}`,
      };
    });

    return {
      dayIndex,
      dayLabel,
      cells: rowCells,
    };
  });

  const legend = HEAT_LEVELS.map(function prepareLegend(level) {
    return {
      level,
      className: `heat-cell level-${level}`,
    };
  });

  return {
    rows,
    legend,
    hours: HEATMAP_HOURS,
    lessLabel: t("Less"),
    moreLabel: t("More"),
  };
}
