
"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PageLayout,
  PageLayoutContent,
  PageLayoutHeader,
} from "@/components/shared/PageLayout";

import { useDashboardOverview } from "../hooks/use-dashboard-overview";
import type { DashboardOverviewProps } from "../types";

import { DashboardPanel } from "./DashboardPanel";
import { PeriodFilter } from "./PeriodFilter";
import { PopularPois } from "./PopularPois";
import { StatsGrid } from "./StatsGrid";
import { TrendChart } from "./TrendChart";
import { VisitorHeatmap } from "./VisitorHeatmap";
import { VisitsChart } from "./VisitsChart";

export function DashboardOverview(props: DashboardOverviewProps) {
  const { data, period } = props;

  const {
    t,
    chartKey,
    minutesLabel,
    replayAnimation,
  } = useDashboardOverview(props);

  return (
    <PageLayout>
      <PageLayoutHeader
        title="Dashboard Overview"
        description="System health and global visitor activities"
      >
        <div className="dashboard-actions">
          <Button
            type="button"
            variant="outline"
            onClick={replayAnimation}
          >
            <RotateCcw aria-hidden="true" />
            {t("Replay animation")}
          </Button>

          <PeriodFilter period={period} />
        </div>
      </PageLayoutHeader>

      <PageLayoutContent>
        <StatsGrid summary={data.summary} />

        <div className="dashboard-grid">
          <DashboardPanel
            title="Listening Duration Trends"
            description="Total listening time in minutes"
            action={
              <strong className="accent metric">
                {minutesLabel}
              </strong>
            }
          >
            <TrendChart
              key={chartKey}
              points={data.listening_duration_trend.points}
            />
          </DashboardPanel>

          <PopularPois pois={data.popular_pois} />
        </div>

        <div className="dashboard-bottom">
          <VisitorHeatmap cells={data.listening_heatmap} />

          <DashboardPanel
            title="Peak Visiting Time"
            description="Hourly visitor volume distribution"
          >
            <VisitsChart
              key={chartKey}
              activities={data.hourly_listening_activity}
            />
          </DashboardPanel>
        </div>
      </PageLayoutContent>
    </PageLayout>
  );
}
