"use client";

import React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Compass,
  FileText,
  Flame,
  GraduationCap,
  Headphones,
  MessageSquareText,
  Mic,
  Sparkles,
  Target,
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
import { TOEIC_GRAMMAR_LESSONS } from "@/lib/toeic-reading-bank";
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
  const { state, switchPlanDays, toggleRoadmapTask } = useLearnerStore();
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

  const etsLevel = getEtsSpeakingLevel(roadmap.estimatedSpeaking200);
  const totalLR990 = roadmap.estimatedListening495 + roadmap.estimatedReading495;
  const targetLR990 = roadmap.targetListening495 + roadmap.targetReading495;
  const masteredVocabCount = Object.values(state.vocabMastery).filter(
    (s) => s === "mastered"
  ).length;
  const unresolvedMistakes = state.mistakes.filter((m) => !m.resolved).length;
  const grammarDone = state.completedGrammarIds.length;

  return (
    <div className="space-y-6">
      {/* Hero Banner — Unified TOEIC 990 L&R + Speaking 200 */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-700 text-white p-6 sm:p-8 shadow-lg shadow-indigo-500/20">
        <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute right-20 -bottom-16 h-44 w-44 rounded-full bg-emerald-400/20 blur-2xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-3 py-1 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-amber-300 shrink-0" />
              <span>
                TOEIC L&amp;R {totalLR990}/990 (Mục tiêu {targetLR990}) • Speaking{" "}
                {roadmap.estimatedSpeaking200}/200 (Lv.{etsLevel})
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Chào {state.profile.displayName}! Hôm nay bạn muốn tăng tốc kỹ năng TOEIC nào?
            </h1>
            <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
              {roadmap.studyDirectionSummary}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/toeic-test"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-white text-indigo-700 hover:bg-indigo-50 font-bold shadow-md"
                )}
              >
                <ClipboardCheck className="h-4.5 w-4.5" />
                Thi thử TOEIC 990
              </Link>
              <Link
                href="/reading"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                )}
              >
                <FileText className="h-4.5 w-4.5" />
                Luyện Đọc Part 5–7
              </Link>
              <Link
                href="/listening"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                )}
              >
                <Headphones className="h-4.5 w-4.5" />
                Nghe 40 MP3 bản xứ
              </Link>
            </div>
          </div>

          {/* Daily Goal Ring Card */}
          <div className="lg:w-72 rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 p-4 space-y-3 shrink-0">
            <div className="flex items-center justify-between text-xs font-semibold text-indigo-100">
              <span>Mục tiêu học hôm nay</span>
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

      {/* 3-Step Guided Beginner Learning Path (Anhngu24h + Prep easy-to-learn UX) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/grammar"
          className="group rounded-2xl border border-indigo-500/25 bg-card p-4 hover:border-indigo-500 hover:shadow-sm transition-all flex items-start gap-3.5"
        >
          <div className="h-10 w-10 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-extrabold text-sm flex items-center justify-center shrink-0">
            B1
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-primary">
                Bước 1 • Nắm chắc nền tảng
              </p>
              <Badge variant="secondary">
                {grammarDone}/{TOEIC_GRAMMAR_LESSONS.length} bài
              </Badge>
            </div>
            <p className="text-sm font-bold mt-0.5 group-hover:text-primary transition-colors">
              Học 6 chuyên đề Ngữ pháp &amp; Mẹo 5 giây
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Ăn điểm 80% câu Part 5–6 bằng công thức ngắn gọn.
            </p>
          </div>
        </Link>

        <Link
          href="/reading"
          className="group rounded-2xl border border-emerald-500/25 bg-card p-4 hover:border-emerald-500 hover:shadow-sm transition-all flex items-start gap-3.5"
        >
          <div className="h-10 w-10 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm flex items-center justify-center shrink-0">
            B2
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                Bước 2 • Luyện sâu từng Part
              </p>
              <Badge variant="success">Part 1–7</Badge>
            </div>
            <p className="text-sm font-bold mt-0.5 group-hover:text-emerald-600 transition-colors">
              Luyện Đọc Part 5–7 &amp; 40 MP3 bản xứ
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Chia đôi màn hình, lặp A–B, gạch loại trừ đáp án chuẩn STUDY4.
            </p>
          </div>
        </Link>

        <Link
          href="/mistakes"
          className="group rounded-2xl border border-amber-500/30 bg-card p-4 hover:border-amber-500 hover:shadow-sm transition-all flex items-start gap-3.5"
        >
          <div className="h-10 w-10 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 font-extrabold text-sm flex items-center justify-center shrink-0">
            B3
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-amber-600 dark:text-amber-400">
                Bước 3 • Xóa sạch lỗ hổng
              </p>
              <Badge variant="warning">{unresolvedMistakes} câu sai</Badge>
            </div>
            <p className="text-sm font-bold mt-0.5 group-hover:text-amber-600 transition-colors">
              Ôn lại Sổ tay câu sai (+15 XP/câu)
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Mọi câu làm sai tự động gom về để luyện lại đến khi chắc chắn.
            </p>
          </div>
        </Link>
      </section>

      {/* Top 4 KPI Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 sm:p-5 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-muted-foreground">
                Tổng TOEIC L&amp;R
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold mt-1 text-sky-600 dark:text-sky-400 whitespace-nowrap">
                {totalLR990}
                <span className="text-sm font-semibold text-muted-foreground">/990</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1 whitespace-nowrap">
                L {roadmap.estimatedListening495} • R {roadmap.estimatedReading495}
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
                TOEIC Speaking AI
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold mt-1 text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                {roadmap.estimatedSpeaking200}
                <span className="text-sm font-semibold text-muted-foreground">/200</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1 truncate">
                ETS Level {etsLevel} • {roadmap.currentCefr}
              </p>
            </div>
            <div className="h-10 w-10 rounded-2xl bg-indigo-500/15 flex items-center justify-center text-indigo-500 shrink-0">
              <Mic className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 sm:p-5 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-muted-foreground">
                Chuỗi học &amp; SRS
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold mt-1 text-amber-600 dark:text-amber-400 whitespace-nowrap">
                {liveMetrics.streakDays} ngày
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {masteredVocabCount}/{VOCAB_PHRASES.length} cụm SRS •{" "}
                {liveMetrics.xpPoints.toLocaleString()} XP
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
            <div className="h-10 w-10 rounded-2xl bg-emerald-500/15 flex items-center justify-center text-emerald-500 shrink-0">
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
          <Card className="flex-1">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-lg">
                  Study Plan ({currentWeek.phase})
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
                    Thi thử TOEIC 990
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Complete 8-Module TOEIC Hub */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold tracking-tight">
            Hệ sinh thái luyện thi TOEIC toàn diện (L&amp;R 990 + Speaking 200)
          </h2>
          <span className="text-xs text-muted-foreground hidden sm:inline">
            Kết hợp ưu điểm của Prep, STUDY4 và Anhngu24h
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              href: "/grammar",
              icon: GraduationCap,
              iconClass: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
              badge: "6 chuyên đề + Mini-Quiz",
              badgeVariant: "default" as const,
              title: "Ngữ pháp & Mẹo TOEIC",
              desc: "Công thức 1 dòng + mẹo nhận diện 5 giây cho 80% câu hỏi Part 5–6.",
            },
            {
              href: "/reading",
              icon: FileText,
              iconClass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
              badge: "30 câu Part 5–6–7",
              badgeVariant: "success" as const,
              title: "Luyện Đọc (Part 5–7)",
              desc: "Chọn luyện từng Part, chia đôi màn hình, gắn cờ & gạch bỏ đáp án sai.",
            },
            {
              href: "/listening",
              icon: Headphones,
              iconClass: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
              badge: "40 MP3 thật + 4 bài AI",
              badgeVariant: "secondary" as const,
              title: "Luyện Nghe chủ động",
              desc: "40 track TOEIC Starter giọng bản xứ, lặp A–B theo giây & Shadowing.",
            },
            {
              href: "/toeic-test",
              icon: ClipboardCheck,
              iconClass: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
              badge: "L&R 990 + Speaking 200",
              badgeVariant: "warning" as const,
              title: "Thi thử TOEIC chuẩn ETS",
              desc: "Đủ Part 1–7, tranh Part 1, 4 giọng US/UK/AU/CA & chế độ nghe 1 lần.",
            },
            {
              href: "/speaking",
              icon: Mic,
              iconClass: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
              badge: "Đủ Q1–Q11 ETS",
              badgeVariant: "default" as const,
              title: "Luyện Nói AI chấm IPA",
              desc: "7 dạng từ Read Aloud, Mô tả tranh, Bảng lịch trình tới Nêu quan điểm.",
            },
            {
              href: "/roleplay",
              icon: MessageSquareText,
              iconClass: "bg-teal-500/15 text-teal-600 dark:text-teal-400",
              badge: "5 kịch bản công sở",
              badgeVariant: "success" as const,
              title: "AI Hội thoại đóng vai",
              desc: "Phỏng vấn, báo cáo sếp, xử lý khiếu nại & đàm phán + Nâng cấp B2.",
            },
            {
              href: "/vocabulary",
              icon: BookOpenCheck,
              iconClass: "bg-purple-500/15 text-purple-600 dark:text-purple-400",
              badge: "18 cụm • SRS + Quiz",
              badgeVariant: "secondary" as const,
              title: "Từ vựng & Flashcard SRS",
              desc: "Theo dõi trạng thái Đã thuộc/Cần ôn, giọng US/UK/AU & Quiz nghe.",
            },
            {
              href: "/mistakes",
              icon: AlertCircle,
              iconClass: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
              badge: `${unresolvedMistakes} câu cần ôn`,
              badgeVariant: "warning" as const,
              title: "Sổ tay câu sai",
              desc: "Tự động lưu mọi câu làm sai Nghe & Đọc để làm lại đến khi khắc phục.",
            },
          ].map((hub) => {
            const Icon = hub.icon;
            return (
              <Link key={hub.href} href={hub.href} className="group">
                <Card className="h-full hover:border-primary/50 hover:shadow-md transition-all">
                  <CardContent className="p-5 space-y-3">
                    <div
                      className={cn(
                        "h-11 w-11 rounded-2xl flex items-center justify-center",
                        hub.iconClass
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <Badge variant={hub.badgeVariant} className="mb-2">
                        {hub.badge}
                      </Badge>
                      <h3 className="font-bold text-base group-hover:text-primary transition-colors">
                        {hub.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        {hub.desc}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
