"use client";

import React, { useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { DashboardMetrics } from "@/types";
import { cn } from "@/lib/utils";

interface ProgressChartsProps {
  metrics: DashboardMetrics;
}

export function ProgressCharts({ metrics }: ProgressChartsProps) {
  const [chartView, setChartView] = useState<"trend" | "radar">("trend");

  const radarData = [
    { skill: "Phát âm", score: metrics.scores.pronunciation, fullMark: 100 },
    { skill: "Độ trôi chảy", score: metrics.scores.fluency, fullMark: 100 },
    { skill: "Nghe hiểu", score: metrics.scores.listening, fullMark: 100 },
    { skill: "Từ vựng", score: metrics.scores.vocabulary, fullMark: 100 },
  ];

  const skillMeta = [
    {
      label: "Phát âm (Pronunciation)",
      value: metrics.scores.pronunciation,
      delta: "+8%",
      color: "bg-indigo-500",
      text: "text-indigo-600 dark:text-indigo-400",
    },
    {
      label: "Độ trôi chảy (Fluency)",
      value: metrics.scores.fluency,
      delta: "+8%",
      color: "bg-emerald-500",
      text: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Nghe hiểu (Listening)",
      value: metrics.scores.listening,
      delta: "+8%",
      color: "bg-sky-500",
      text: "text-sky-600 dark:text-sky-400",
    },
    {
      label: "Từ vựng giao tiếp (Vocab)",
      value: metrics.scores.vocabulary,
      delta: "+6%",
      color: "bg-amber-500",
      text: "text-amber-600 dark:text-amber-400",
    },
  ];

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-lg">Biểu đồ tiến bộ 4 chỉ số cốt lõi</CardTitle>
          <CardDescription>
            Theo dõi sát tiến trình Phát âm, Trôi chảy, Nghe hiểu và Từ vựng (7 ngày gần nhất)
          </CardDescription>
        </div>
        <div className="inline-flex rounded-xl bg-muted p-1 self-start shrink-0">
          <button
            type="button"
            onClick={() => setChartView("trend")}
            className={cn(
              "px-3 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap",
              chartView === "trend"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Xu hướng tuần
          </button>
          <button
            type="button"
            onClick={() => setChartView("radar")}
            className={cn(
              "px-3 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap",
              chartView === "radar"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Biểu đồ Radar
          </button>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="h-64 w-full">
          {chartView === "trend" ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={metrics.weeklyProgress}
                margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.6} />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[55, 100]}
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    borderColor: "hsl(var(--border))",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
                <Line
                  type="monotone"
                  dataKey="pronunciation"
                  name="Phát âm"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  dot={{ r: 3.5 }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="fluency"
                  name="Độ trôi chảy"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  dot={{ r: 3.5 }}
                />
                <Line
                  type="monotone"
                  dataKey="listening"
                  name="Nghe hiểu"
                  stroke="#0ea5e9"
                  strokeWidth={2.5}
                  dot={{ r: 3.5 }}
                />
                <Line
                  type="monotone"
                  dataKey="vocabulary"
                  name="Từ vựng"
                  stroke="#f59e0b"
                  strokeWidth={2.5}
                  dot={{ r: 3.5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="74%" data={radarData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis
                  dataKey="skill"
                  tick={{ fontSize: 12, fill: "hsl(var(--foreground))", fontWeight: 600 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                />
                <Radar
                  name="Điểm hiện tại"
                  dataKey="score"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.28}
                  strokeWidth={2.5}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* 4 Metric Breakdown Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {skillMeta.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-border/70 bg-muted/35 p-3 space-y-2"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">{item.label}</span>
                <span className={cn("font-bold", item.text)}>
                  {item.value}/100{" "}
                  <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    ({item.delta})
                  </span>
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className={cn("h-full rounded-full transition-all duration-500", item.color)}
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
