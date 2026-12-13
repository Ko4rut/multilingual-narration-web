"use client";

import { usePreferences } from "@/features/preferences/hooks/use-preferences";
import type { PopularPoi } from "../types";

export function usePopularPois(pois: PopularPoi[]) {
  const { t, locale } = usePreferences();
  let maximumPlays = 1;

  for (const poi of pois) {
    maximumPlays = Math.max(maximumPlays, poi.total_plays);
  }

  const items = pois.map(function preparePoi(poi, index) {
    const playsLabel = `${poi.total_plays.toLocaleString(locale)} ${t("plays")}`;

    const progress = poi.total_plays / maximumPlays * 100;

    return {
      id: poi.poi_id,
      name: poi.poi_name,
      rank: String(index + 1).padStart(2, "0"),
      playsLabel,
      progress: progress,
      progressLabel: `${poi.poi_name}: ${playsLabel}`,
    };
  });

  return { items, emptyLabel: t("No listening data for this period.") };
}
