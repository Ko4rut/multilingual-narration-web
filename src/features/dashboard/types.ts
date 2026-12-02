import type { ReactNode } from "react";

export type Period = "7" | "30" | "90";

// Refactor
export type DashboardSummary = {
    total_listening_sessions: number;
    total_active_pois: number;
    completion_rate: number | null;
    average_listening_duration_sec: number | null;
};

export type ListeningDurationPoint = {
    date: string;
    duration_sec: number;
};

export type ListeningDurationTrend = {
    total_duration_sec: number;
    points: ListeningDurationPoint[];
};

export type PopularPoi = {
    poi_id: string;
    poi_name: string;
    total_plays: number;
};

export type ListeningHeatmapCell = {
    day_of_week: number;
    hour: number;
    total_plays: number;
};

export type HourlyListeningActivity = {
    hour: number;
    total_plays: number;
};

export type DashboardData = {
    summary: DashboardSummary;
    listening_duration_trend: ListeningDurationTrend;
    popular_pois: PopularPoi[];
    listening_heatmap: ListeningHeatmapCell[];
    hourly_listening_activity: HourlyListeningActivity[];
};

// Page Props
export type DashboardPageProps = {
    searchParams: Promise<{
        period?: string | string[];
    }>;
};

// Component Props
export type DashboardOverviewProps = {
    data: DashboardData;
    period: Period;
};