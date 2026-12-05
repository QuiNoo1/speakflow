"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Clock,
  Compass,
  Flame,
  Headphones,
  MessageSquareText,
  Mic,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ProgressCharts } from "@/components/dashboard/ProgressCharts";
import { INITIAL_DASHBOARD_METRICS, VOCAB_PHRASES } from "@/lib/mock-data";
import { useLearnerStore } from "@/lib/learner-store";
import { getEtsSpeakingLevel } from "@/lib/toeic-bank";
import { cn } from "@/lib/utils";

const WEEK_DAYS = [
  { label: "T2", done: true },
  { label: "T3", done: true },
  { label: "T4", done: true },
  { label: "T5", done: true },
  { label: "T6", done: true },
  { label: "T7", done: true },
  { label: "CN", done: true },
];

export default function DashboardPage() {
  const { state, allExams, switchPlanDays, toggleRoadmapTask } = useLearnerStore();
  const roadmap = state.roadmap;

  const liveMetrics = {
    ...INITIAL_DASHBOARD_METRICS,
    streakDays: state.stats.streakDays,
    bestStreakDays: state.stats.bestStreakDays,
    dailyGoalMinutes: state.profile.dailyGoalMinutes,
    todaySpeakingMinutes: state.stats.todaySpeakingMinutes,
    weeklySpeakingMinutes: state.stats.weeklySpeakingMinutes,
    xpPoints: state.stats.xpPoints,
    weeklyProgress: state.stats.weeklyProgress,
    scores: state.dashboardScores,
  };

  const dailyPct = Math.min(
    100,
    Math.round(
      (liveMetrics.todaySpeakingMinutes / Math.max(1, liveMetrics.dailyGoalMinutes)) * 100
    )
  );

  const totalTasks = roadmap.weeks.reduce((sum, w) => sum + w.tasks.length, 0);
  const completedTasks = roadmap.weeks.reduce(
    (sum, w) => sum + w.tasks.filter((t) => t.done).length,
    0
  );
  const roadmapPct = Math.round((completedTasks / Math.max(1, totalTasks)) * 100);
  const currentWeek =
    roadmap.weeks.find((w) => w.tasks.some((t) => !t.done)) || roadmap.weeks[0];
  const latestExam = allExams[0];
  const etsLevel = getEtsSpeakingLevel(roadmap.estimatedSpeaking200);
  const masteredVocabCount = Object.values(state.vocabMastery).filter(
    (s) => s === "mastered"
  ).length;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-700 text-white p-6 sm:p-8 shadow-lg shadow-indigo-500/20">
        <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute right-20 -bottom-16 h-44 w-44 rounded-full bg-emerald-400/20 blur-2xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-3 py-1 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-amber-300 shrink-0" />
              <span>
                Lộ trình {roadmap.planDays} ngày • {roadmap.currentCefr} • L{" "}
                {roadmap.estimatedListening495}/495 | S {roadmap.estimatedSpeaking200}/200 (Lv.{etsLevel})
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Chào {state.profile.displayName}! Đề TOEIC mới ({latestExam?.code}) đã sẵn sàng cho bạn thử sức
            </h1>
            <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
              {roadmap.studyDirectionSummary}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/toeic-test"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-white text-indigo-700 hover:bg-indigo-50 font-bold shadow-md"
                )}
              >
                <ClipboardCheck className="h-4.5 w-4.5" />
                Thi thử TOEIC L&amp;S mới nhất
              </Link>
              <Link
                href="/speaking"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                )}
              >
                <Mic className="h-4.5 w-4.5" />
                Luyện Nói &amp; Chấm Phát Âm AI
              </Link>
            </div>
          </div>

          {/* Daily Goal Ring Card */}
          <div className="lg:w-72 rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 p-4 space-y-3 shrink-0">
            <div className="flex items-center justify-between text-xs font-semibold text-indigo-100">
              <span>Mục tiêu nói hôm nay</span>
              <span className="text-emerald-300 font-bold">{dailyPct}%</span>
            </div>
            <div className="flex items-end gap-1.5">
              <span className="text-3xl font-extrabold">
                {liveMetrics.todaySpeakingMinutes}
              </span>
              <span className="text-sm text-indigo-200 mb-1">
                / {liveMetrics.dailyGoalMinutes} phút
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-300 to-teal-300 transition-all duration-500"
                style={{ width: `${dailyPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between pt-1">
              {WEEK_DAYS.map((d) => (
                <div key={d.label} className="flex flex-col items-center gap-1">
                  <div
                    className={cn(
                      "h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold",
                      d.done
                        ? "bg-amber-400 text-amber-950 shadow-sm"
                        : "bg-white/15 text-indigo-200"
                    )}
                  >
                    {d.done ? "✓" : ""}
                  </div>
                  <span className="text-[10px] text-indigo-100">{d.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top 4 KPI Cards (Live-synced with LearnerStore) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 sm:p-5 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-muted-foreground">
                Điểm TOEIC ước tính
              </p>
              <p className="text-lg sm:text-xl font-extrabold mt-1 text-sky-600 dark:text-sky-400 whitespace-nowrap">
                L {roadmap.estimatedListening495} • S {roadmap.estimatedSpeaking200}
              </p>
              <p className="text-xs text-muted-foreground mt-1 truncate">
                {roadmap.currentCefr} • Lv.{etsLevel}
              </p>
            </div>
            <div className="h-10 w-10 rounded-2xl bg-sky-500/15 flex items-center justify-center text-sky-500 shrink-0">
              <Award className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 sm:p-5 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-muted-foreground">
                Chuỗi ngày học
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold mt-1 text-amber-600 dark:text-amber-400 whitespace-nowrap">
                {liveMetrics.streakDays} ngày
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Kỷ lục: {liveMetrics.bestStreakDays} ngày • {masteredVocabCount}/{VOCAB_PHRASES.length} cụm SRS
              </p>
            </div>
            <div className="h-10 w-10 rounded-2xl bg-amber-500/15 flex items-center justify-center text-amber-500 shrink-0">
              <Flame className="h-5 w-5 fill-amber-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 sm:p-5 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-muted-foreground">
                Thời lượng đã nói
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold mt-1 text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                {liveMetrics.weeklySpeakingMinutes} phút
              </p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5 shrink-0" />
                <span>{liveMetrics.xpPoints.toLocaleString()} XP tích lũy</span>
              </p>
            </div>
            <div className="h-10 w-10 rounded-2xl bg-emerald-500/15 flex items-center justify-center text-emerald-500 shrink-0">
              <Clock className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 sm:p-5 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-muted-foreground">
                Lộ trình hiện tại
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold mt-1">
                {roadmapPct}%
              </p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <button
                  type="button"
                  onClick={() => switchPlanDays(30)}
                  className={cn(
                    "min-h-[32px] text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-colors",
                    roadmap.planDays === 30
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:text-foreground"
                  )}
                >
                  30 ngày
                </button>
                <button
                  type="button"
                  onClick={() => switchPlanDays(60)}
                  className={cn(
                    "min-h-[32px] text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-colors",
                    roadmap.planDays === 60
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:text-foreground"
                  )}
                >
                  60 ngày
                </button>
              </div>
            </div>
            <div className="h-10 w-10 rounded-2xl bg-indigo-500/15 flex items-center justify-center text-indigo-500 shrink-0">
              <Target className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Main Analytics + Live Active Roadmap Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <ProgressCharts metrics={liveMetrics} />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Active Personalized Roadmap Card */}
          <Card className="flex-1">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-lg">
                  Lộ trình hiện tại ({currentWeek.phase})
                </CardTitle>
                <Badge variant="success">
                  {completedTasks}/{totalTasks} mốc
                </Badge>
              </div>
              <CardDescription>{currentWeek.focus}</CardDescription>

              <div className="pt-2 space-y-1.5">
                <div className="flex justify-between text-xs font-medium text-muted-foreground">
                  <span>Tiến độ lộ trình {roadmap.planDays} ngày</span>
                  <span className="font-bold text-foreground">{roadmapPct}%</span>
                </div>
                <Progress value={roadmapPct} indicatorClassName="bg-emerald-500" />
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              {/* Weak areas focus badge */}
              <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3 py-2 text-xs text-amber-800 dark:text-amber-200">
                <strong>Ưu tiên hiện tại:</strong> {roadmap.weaknesses[0]}
              </div>

              {currentWeek.tasks.map((task) => (
                <div
                  key={task.id}
                  className="group flex items-center gap-2 p-2.5 rounded-2xl border border-border/80 bg-muted/25 hover:bg-accent/60 hover:border-primary/40 transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleRoadmapTask(currentWeek.id, task.id)}
                    aria-label={
                      task.done
                        ? `Bỏ đánh dấu hoàn thành: ${task.label}`
                        : `Đánh dấu hoàn thành: ${task.label}`
                    }
                    className="h-9 w-9 rounded-xl inline-flex items-center justify-center shrink-0 hover:bg-primary/10 transition-colors"
                  >
                    {task.done ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
                    )}
                  </button>
                  <Link
                    href={task.href}
                    className="flex-1 min-w-0 flex items-center justify-between gap-2 py-1 pr-1"
                  >
                    <p
                      className={cn(
                        "text-xs sm:text-sm font-bold leading-snug",
                        task.done && "line-through text-muted-foreground"
                      )}
                    >
                      {task.label}
                    </p>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0" />
                  </Link>
                </div>
              ))}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <Link
                  href="/placement"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "default" }),
                    "w-full justify-between text-xs"
                  )}
                >
                  <span className="flex items-center gap-1.5">
                    <Compass className="h-3.5 w-3.5 text-primary" />
                    Test &amp; Lộ trình
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/toeic-test"
                  className={cn(
                    buttonVariants({ variant: "soft", size: "default" }),
                    "w-full justify-between text-xs"
                  )}
                >
                  <span className="flex items-center gap-1.5">
                    <ClipboardCheck className="h-3.5 w-3.5" />
                    Thi thử TOEIC mới
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick Access Feature Hub */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold tracking-tight">
            Khu vực luyện tập chuyên sâu (Chuẩn TOEIC L&amp;S)
          </h2>
          <span className="text-xs text-muted-foreground hidden sm:inline">
            Đủ Part 1–4 Listening, Speaking Q1–Q11, SRS Từ vựng &amp; AI Role-play
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Link href="/toeic-test" className="group">
            <Card className="h-full border-amber-500/35 hover:border-amber-500 hover:shadow-md transition-all">
              <CardContent className="p-5 space-y-3">
                <div className="h-11 w-11 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <ClipboardCheck className="h-5 w-5" />
                </div>
                <div>
                  <Badge variant="warning" className="mb-2">
                    Mini &amp; Mở rộng ETS
                  </Badge>
                  <h3 className="font-bold text-base group-hover:text-amber-600 transition-colors">
                    Thi thử TOEIC L&amp;S
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Có tranh Part 1, 4 giọng US/UK/AU/CA, chế độ nghe 1 lần &amp; biểu đồ 2 trục.
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/speaking" className="group">
            <Card className="h-full hover:border-indigo-500/50 hover:shadow-md transition-all">
              <CardContent className="p-5 space-y-3">
                <div className="h-11 w-11 rounded-2xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <Mic className="h-5 w-5" />
                </div>
                <div>
                  <Badge variant="default" className="mb-2">
                    Đủ Q1–Q11 ETS
                  </Badge>
                  <h3 className="font-bold text-base group-hover:text-primary transition-colors">
                    Luyện Nói có hướng dẫn
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    7 bài từ Read Aloud, Mô tả tranh, Bảng lịch trình Q8–10 tới Quan điểm Q11.
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/listening" className="group">
            <Card className="h-full hover:border-sky-500/50 hover:shadow-md transition-all">
              <CardContent className="p-5 space-y-3">
                <div className="h-11 w-11 rounded-2xl bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                  <Headphones className="h-5 w-5" />
                </div>
                <div>
                  <Badge variant="secondary" className="mb-2">
                    40 Track Audio thật + 4 bài AI
                  </Badge>
                  <h3 className="font-bold text-base group-hover:text-sky-600 transition-colors">
                    Luyện Nghe chủ động
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    40 file MP3 TOEIC Starter Unit 1–10 giọng bản xứ, lặp A-B theo giây &amp; Shadowing/Dictation.
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/roleplay" className="group">
            <Card className="h-full hover:border-emerald-500/50 hover:shadow-md transition-all">
              <CardContent className="p-5 space-y-3">
                <div className="h-11 w-11 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <MessageSquareText className="h-5 w-5" />
                </div>
                <div>
                  <Badge variant="success" className="mb-2">
                    5 kịch bản công sở
                  </Badge>
                  <h3 className="font-bold text-base group-hover:text-emerald-600 transition-colors">
                    AI Hội thoại đóng vai
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Phỏng vấn, báo cáo sếp, xử lý khiếu nại &amp; đàm phán + Nâng cấp B2.
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/vocabulary" className="group">
            <Card className="h-full hover:border-violet-500/50 hover:shadow-md transition-all">
              <CardContent className="p-5 space-y-3">
                <div className="h-11 w-11 rounded-2xl bg-violet-500/15 text-violet-600 dark:text-violet-400 flex items-center justify-center">
                  <BookOpenCheck className="h-5 w-5" />
                </div>
                <div>
                  <Badge variant="secondary" className="mb-2">
                    18 cụm • SRS + Quiz
                  </Badge>
                  <h3 className="font-bold text-base group-hover:text-violet-600 transition-colors">
                    Mẫu câu &amp; Flashcard
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Đánh dấu đã thuộc/cần ôn, phát âm 3 giọng US/UK/AU và làm Quiz nghe nhanh.
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>
    </div>
  );
}
