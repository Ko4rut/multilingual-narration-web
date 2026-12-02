"use client";

import { useDashboardStats } from "../hooks/use-dashboard-stats";
import type { StatsGridProps } from "../types";
import { StatCard } from "./StatCard";

export function StatsGrid({ summary }: StatsGridProps) {
  const stats = useDashboardStats(summary);

  return (
    <div className="stats-grid">
      {stats.map(function renderStat(stat) {
        return (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
          />
        );
      })}
    </div>
  );
}
