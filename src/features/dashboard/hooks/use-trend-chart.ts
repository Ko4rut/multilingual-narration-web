"use client";

import { useId, useState } from "react";
import type { KeyboardEvent } from "react";
import { usePreferences } from "@/features/preferences/hooks/use-preferences";
import { TREND_GRID_LINES } from "../constants";
import type { ListeningDurationPoint } from "../types";

export function useTrendChart(durationPoints: ListeningDurationPoint[]) {
  const { t, locale } = usePreferences();
  const gradientId = useId();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  let maximumValue = 1;

  for (const point of durationPoints) {
    const minutes = point.duration_sec / 60;
    maximumValue = Math.max(maximumValue, minutes);
  }

  // Giữ khoảng cách theo ngày thực tế, kể cả ngày không có bản ghi.
  let firstDay = 0;
  let daySpan = 1;

  if (durationPoints.length > 0) {
    firstDay = Date.parse(durationPoints[0].date);
    const lastDay = Date.parse(durationPoints[durationPoints.length - 1].date);
    daySpan = Math.max(1, lastDay - firstDay);
  }

  const dateFormatter = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  const points = durationPoints.map(function preparePoint(point, index) {
    const value = point.duration_sec / 60;
    const day = Date.parse(point.date);
    const x = 20 + (day - firstDay) / daySpan * 448;
    const y = 170 - value / maximumValue * 135;
    const dateLabel = dateFormatter.format(day);
    const minutesLabel = value.toLocaleString(locale, {
      maximumFractionDigits: 2,
    });
    const label = `${dateLabel}: ${minutesLabel} ${t("minutes")}`;
    let radius = 3;

    if (activeIndex === index) {
      radius = 6;
    }

    function activate() {
      setActiveIndex(index);
    }

    function activateWithKeyboard(event: KeyboardEvent<SVGCircleElement>) {
      if (event.key !== "Enter" && event.key !== " ") {
        return;
      }

      event.preventDefault();
      activate();
    }

    return { index, x, y, label, dateLabel, radius, activate, activateWithKeyboard };
  });

  const coordinates = points.map(function getCoordinates(point) {
    return `${point.x},${point.y}`;
  });

  const linePoints = coordinates.join(" ");

  let areaPoints = "";
  let startLabel = "";
  let endLabel = "";
  let readout = t("No listening data for this period.");

  if (points.length > 0) {
    const lastPoint = points[points.length - 1];
    areaPoints = `20,190 ${linePoints} ${lastPoint.x},190`;
    startLabel = points[0].dateLabel;
    endLabel = lastPoint.dateLabel;
    readout = t("Total listening time in minutes");
  }

  if (activeIndex !== null && points[activeIndex] !== undefined) {
    readout = points[activeIndex].label;
  }

  return {
    points,
    linePoints,
    areaPoints,
    gradientId,
    gradientFill: `url(#${gradientId})`,
    gridLines: TREND_GRID_LINES,
    readout,
    title: t("Listening Duration Trends"),
    startLabel,
    endLabel,
  };
}
