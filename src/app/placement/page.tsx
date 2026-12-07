"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Compass,
  FileCheck2,
  Headphones,
  Mic,
  Sparkles,
  Target,
  Timer,
  XCircle,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AudioClipPlayer } from "@/components/audio/AudioClipPlayer";
import { PLACEMENT_LISTENING, PLACEMENT_SPEAKING } from "@/lib/mock-data";
import {
  buildPersonalizedRoadmap,
  convertToToeicScores,
  getEtsSpeakingLevel,
} from "@/lib/toeic-bank";
import { useLearnerStore } from "@/lib/learner-store";
import { createSpeechRecognition, stopSpeaking } from "@/lib/speech";
import { evaluatePronunciationLocal } from "@/lib/pronunciation-engine";
import type { PlacementReviewRecord } from "@/types/toeic";
import { cn, formatTime } from "@/lib/utils";

export default function PlacementPage() {
  const { state, saveRoadmap, toggleRoadmapTask, switchPlanDays, addMistakes } =
    useLearnerStore();
  const roadmap = state.roadmap;

  const [tab, setTab] = useState<"roadmap" | "test" | "review">("roadmap");
  const [stage, setStage] = useState<"intro" | "listening" | "speaking">("intro");
  const [goal, setGoal] = useState<"office" | "toeic">(roadmap.goalType);
  const [planDays, setPlanDays] = useState<30 | 60>(roadmap.planDays);
  const [secondsLeft, setSecondsLeft] = useState<number>(600);

  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, number>>({});
  const [speakingTranscripts, setSpeakingTranscripts] = useState<Record<string, string>>({});
  const [demoUsedMap, setDemoUsedMap] = useState<Record<string, boolean>>({});
  const [recordingKey, setRecordingKey] = useState<string | null>(null);
  const [micNotices, setMicNotices] = useState<Record<string, string>>({});
  const [justUpdatedBanner, setJustUpdatedBanner] = useState<boolean>(false);

  useEffect(() => {
    if (tab !== "test" || (stage !== "listening" && stage !== "speaking")) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [tab, stage]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handleRecordPlacement = (id: string) => {
    setMicNotices((prev) => ({ ...prev, [id]: "" }));
    const rec = createSpeechRecognition("en-US");
    if (!rec) {
      setMicNotices((prev) => ({
        ...prev,
        [id]:
          "Trình duyệt này chưa hỗ trợ nhận diện giọng nói Web Speech API. Bạn hãy gõ câu trả lời tiếng Anh vào ô bên dưới hoặc bấm nút Dùng câu mẫu demo.",
      }));
      return;
    }

    stopSpeaking();
    setActiveAudioId(null);
    setRecordingKey(id);
    let captured = "";
    let hadError = false;
    rec.continuous = false;
    rec.interimResults = true;
    rec.onresult = (e) => {
      let text = "";
      for (let i = 0; i < e.results.length; i++) {
        text += e.results[i][0].transcript + " ";
      }
      captured = text.trim();
      if (captured) {
        setSpeakingTranscripts((prev) => ({ ...prev, [id]: captured }));
        setDemoUsedMap((prev) => ({ ...prev, [id]: false }));
      }
    };
    rec.onerror = (ev) => {
      hadError = true;
      setRecordingKey(null);
      const reason =
        ev.error === "not-allowed"
          ? "Bạn chưa cấp quyền Microphone cho trình duyệt."
          : ev.error === "no-speech"
          ? "Không nghe thấy giọng nói từ micro."
          : "Không thể thu âm từ micro trên thiết bị này.";
      setMicNotices((prev) => ({
        ...prev,
        [id]: `${reason} Bạn có thể nhập câu trả lời vào ô bên dưới hoặc bấm Dùng câu mẫu demo.`,
      }));
    };
    rec.onend = () => {
      setRecordingKey(null);
      if (!captured && !hadError) {
        setMicNotices((prev) => ({
          ...prev,
          [id]:
            "Chưa ghi nhận được lời nói từ micro. Bạn hãy thử nói gần micro hơn, gõ trực tiếp vào ô văn bản hoặc bấm Dùng câu mẫu demo.",
        }));
      }
    };
    try {
      rec.start();
    } catch {
      setRecordingKey(null);
      setMicNotices((prev) => ({
        ...prev,
        [id]:
          "Không thể khởi động micro. Bạn có thể gõ câu trả lời vào ô bên dưới hoặc bấm Dùng câu mẫu demo.",
      }));
    }
  };

  const handleFinishPlacementTest = () => {
    stopSpeaking();
    setActiveAudioId(null);

    const listeningCorrect = PLACEMENT_LISTENING.filter(
      (q) => listeningAnswers[q.id] === q.correctIndex
    ).length;
    const listeningPct = Math.round(
      (listeningCorrect / PLACEMENT_LISTENING.length) * 100
    );

    const speakingReviews = PLACEMENT_SPEAKING.map((item) => {
      const spoken = (speakingTranscripts[item.id] || "").trim();
      const usedDemo = Boolean(demoUsedMap[item.id]);
      if (!spoken) {
        return {
          id: item.id,
          promptVi: item.promptVi,
          transcript: "(Chưa trả lời)",
          score: 50,
          usedDemo: false,
          sampleAnswer: item.sampleAnswer,
          summaryFeedback:
            "Bạn chưa ghi âm hoặc nhập câu trả lời cho câu này. Hãy luyện nói lại ở mục Luyện Nói AI nhé.",
        };
      }
      const evalRes = evaluatePronunciationLocal({
        referenceText: item.targetText,
        transcript: spoken,
        durationSeconds: 12,
        mode: item.type === "read_aloud" ? "scripted" : "auto",
      });
      return {
        id: item.id,
        promptVi: item.promptVi,
        transcript: spoken,
        score: evalRes.overallScore,
        usedDemo,
        sampleAnswer: item.sampleAnswer,
        summaryFeedback: evalRes.summaryFeedback,
      };
    });

    const speakingPct = Math.round(
      speakingReviews.reduce((acc, r) => acc + r.score, 0) /
        Math.max(1, speakingReviews.length)
    );

    const { listening495, speaking200, speakingLevel, cefr } = convertToToeicScores(
      listeningPct,
      speakingPct
    );

    const weaknesses: string[] = [];
    if (listeningPct < 80) {
      weaknesses.push("Nghe bắt từ khóa TOEIC Part 2–4 & đa giọng US/UK/AU/CA");
    }
    if (speakingPct < 80) {
      weaknesses.push("Phát âm âm cuối /θ/, trọng âm từ & độ trôi chảy khi phản xạ");
    }
    if (weaknesses.length === 0) {
      weaknesses.push("Nâng cấp cấu trúc câu chuyên nghiệp chuẩn B2 (Answer Polisher)");
    }

    const nextRoadmap = buildPersonalizedRoadmap({
      sourceLabel: "Bài Test trình độ hiện tại (10 phút)",
      listening495,
      speaking200,
      cefr,
      goalType: goal,
      planDays,
      weaknesses,
      completedTaskIds: state.completedTaskIds,
    });

    const now = new Date();
    const takenAt = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")} • ${String(now.getDate()).padStart(2, "0")}/${String(
      now.getMonth() + 1
    ).padStart(2, "0")}/${now.getFullYear()}`;

    const reviewRecord: PlacementReviewRecord = {
      takenAt,
      listeningCorrect,
      listeningTotal: PLACEMENT_LISTENING.length,
      listeningPct,
      speakingPct,
      listening495,
      speaking200,
      speakingLevel,
      cefr,
      listeningAnswers: { ...listeningAnswers },
      speakingReviews,
    };

    const wrongListening = PLACEMENT_LISTENING.filter(
      (q) => listeningAnswers[q.id] !== q.correctIndex
    ).map((q) => ({
      id: `placement-${q.id}`,
      source: "Bài Test trình độ (Placement)",
      skill: "listening" as const,
      partLabel: q.partLabel,
      topicTag: "Placement Listening",
      audioScript: q.audioScript,
      accent: q.accent,
      question: q.question,
      options: q.options,
      userPickedIndex: listeningAnswers[q.id] ?? null,
      correctIndex: q.correctIndex,
      explanationVi: q.explanationVi,
    }));
    if (wrongListening.length > 0) {
      addMistakes(wrongListening);
    }

    saveRoadmap(nextRoadmap, reviewRecord);
    setJustUpdatedBanner(true);
    setStage("intro");
    setTab("review");
  };

  const totalRoadmapTasks = roadmap.weeks.reduce((sum, w) => sum + w.tasks.length, 0);
  const doneRoadmapTasks = roadmap.weeks.reduce(
    (sum, w) => sum + w.tasks.filter((t) => t.done).length,
    0
  );
  const roadmapCompletionPct = Math.round(
    (doneRoadmapTasks / Math.max(1, totalRoadmapTasks)) * 100
  );
  const etsLevel = getEtsSpeakingLevel(roadmap.estimatedSpeaking200);
  const lastReview = state.lastPlacementReview;

  return (
    <div className="space-y-6">
      {/* Header + Mode Switch */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Badge variant="default">Lộ trình cá nhân hóa theo điểm thực tế</Badge>
            <Badge variant="success">Test 10 phút • Chữa đáp án &amp; Transcript chi tiết</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Lộ trình hiện tại &amp; Test đánh giá trình độ
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Làm bài đánh giá nhanh (5 Nghe đa giọng + 2 Nói) để xem đáp án chi tiết, điểm TOEIC ước tính và tự động điều chỉnh lộ trình 30/60 ngày.
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-2xl bg-muted p-1 self-start gap-1">
          <button
            type="button"
            onClick={() => setTab("roadmap")}
            className={cn(
              "min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
              tab === "roadmap"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Lộ trình ({roadmap.planDays} ngày)
          </button>
          <button
            type="button"
            onClick={() => {
              setJustUpdatedBanner(false);
              setSecondsLeft(600);
              setTab("test");
            }}
            className={cn(
              "min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
              tab === "test"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Test trình độ
          </button>
          {lastReview && (
            <button
              type="button"
              onClick={() => setTab("review")}
              className={cn(
                "min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap inline-flex items-center gap-1.5",
                tab === "review"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <FileCheck2 className="h-3.5 w-3.5 text-emerald-500" />
              Chữa bài test
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: ACTIVE PERSONALIZED ROADMAP */}
      {tab === "roadmap" && (
        <div className="space-y-6">
          {justUpdatedBanner && (
            <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/12 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4.5 w-4.5 shrink-0" />
                <span>
                  Đã cập nhật Lộ trình hiện tại, điểm TOEIC và đồng bộ trực tiếp sang Sidebar &amp; Dashboard!
                </span>
              </div>
              {lastReview && (
                <Button size="sm" variant="outline" onClick={() => setTab("review")}>
                  Xem đáp án &amp; chữa bài
                </Button>
              )}
            </div>
          )}

          {/* Current Level & AI Recommended Study Direction */}
          <Card className="border-primary/25 bg-gradient-to-br from-indigo-500/[0.06] via-card to-emerald-500/[0.05]">
            <CardContent className="p-5 sm:p-6 space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="success">Đang áp dụng • Cập nhật {roadmap.updatedAt}</Badge>
                    <Badge variant="secondary">Nguồn: {roadmap.sourceLabel}</Badge>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold">
                    Trình độ hiện tại: {roadmap.currentCefr}
                  </h2>
                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                    <strong className="text-primary">Hướng học phù hợp nhất: </strong>
                    {roadmap.studyDirectionSummary}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 shrink-0">
                  <div className="rounded-2xl bg-card border border-sky-500/30 px-4 py-3 text-center">
                    <p className="text-[11px] font-bold text-sky-600 dark:text-sky-400">
                      TOEIC Listening
                    </p>
                    <p className="text-2xl font-extrabold mt-0.5">
                      {roadmap.estimatedListening495}
                      <span className="text-xs text-muted-foreground">/495</span>
                    </p>
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      Mục tiêu: {roadmap.targetListening495}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-card border border-indigo-500/30 px-4 py-3 text-center">
                    <p className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                      TOEIC Speaking
                    </p>
                    <p className="text-2xl font-extrabold mt-0.5">
                      {roadmap.estimatedSpeaking200}
                      <span className="text-xs text-muted-foreground">/200</span>
                    </p>
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      ETS Level {etsLevel} • Mục tiêu: {roadmap.targetSpeaking200}
                    </p>
                  </div>
                </div>
              </div>

              {/* AI Time Allocation Bar + Weak Areas */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2 border-t border-border/60">
                <div className="md:col-span-7 space-y-2">
                  <p className="text-xs font-bold text-muted-foreground">
                    Tỷ lệ phân bổ thời gian luyện tập AI đề xuất hàng tuần:
                  </p>
                  <div className="h-3.5 w-full rounded-full overflow-hidden flex bg-muted">
                    <div
                      className="bg-sky-500 h-full"
                      style={{ width: `${roadmap.weeklyFocusRatio.listeningPct}%` }}
                      title="Luyện Nghe Shadowing/Dictation"
                    />
                    <div
                      className="bg-indigo-500 h-full"
                      style={{ width: `${roadmap.weeklyFocusRatio.pronunciationPct}%` }}
                      title="Luyện Nói & Chấm Phát Âm AI"
                    />
                    <div
                      className="bg-emerald-500 h-full"
                      style={{ width: `${roadmap.weeklyFocusRatio.roleplayPct}%` }}
                      title="AI Role-play Hội thoại"
                    />
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs font-semibold">
                    <span className="text-sky-600 dark:text-sky-400">
                      ● Nghe chủ động: {roadmap.weeklyFocusRatio.listeningPct}%
                    </span>
                    <span className="text-indigo-600 dark:text-indigo-400">
                      ● Nói &amp; Sửa IPA: {roadmap.weeklyFocusRatio.pronunciationPct}%
                    </span>
                    <span className="text-emerald-600 dark:text-emerald-400">
                      ● AI Role-play: {roadmap.weeklyFocusRatio.roleplayPct}%
                    </span>
                  </div>
                </div>

                <div className="md:col-span-5 space-y-2">
                  <p className="text-xs font-bold text-muted-foreground">
                    Điểm yếu cần ưu tiên khắc phục:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {roadmap.weaknesses.map((w, idx) => (
                      <Badge key={idx} variant="warning">
                        {w}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2">
                  <Button
                    size="default"
                    variant={roadmap.planDays === 30 ? "default" : "outline"}
                    onClick={() => switchPlanDays(30)}
                    className="text-xs"
                  >
                    Lộ trình 30 ngày
                  </Button>
                  <Button
                    size="default"
                    variant={roadmap.planDays === 60 ? "default" : "outline"}
                    onClick={() => switchPlanDays(60)}
                    className="text-xs"
                  >
                    Lộ trình 60 ngày
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    size="default"
                    variant="outline"
                    className="text-xs"
                    onClick={() => {
                      setStage("intro");
                      setTab("test");
                    }}
                  >
                    <Compass className="h-4 w-4 text-primary" />
                    Test lại trình độ
                  </Button>
                  <Link
                    href="/toeic-test"
                    className={cn(
                      buttonVariants({ size: "default", variant: "secondary" }),
                      "text-xs"
                    )}
                  >
                    <ClipboardCheck className="h-4 w-4" />
                    Thi thử TOEIC L&amp;S mới nhất
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Interactive Weekly Roadmap Checklist */}
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Calendar className="h-5 w-5 text-primary" />
                    Chi tiết Lộ trình {roadmap.planDays} ngày (Tick hoàn thành từng chặng)
                  </CardTitle>
                  <CardDescription>
                    Đã hoàn thành {doneRoadmapTasks}/{totalRoadmapTasks} mốc học ({roadmapCompletionPct}%) • Trạng thái được giữ nguyên khi đổi giữa 30 và 60 ngày
                  </CardDescription>
                </div>
                <div className="w-40 space-y-1">
                  <Progress value={roadmapCompletionPct} indicatorClassName="bg-emerald-500" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {roadmap.weeks.map((week) => (
                <div
                  key={week.id}
                  className="rounded-2xl border border-border/80 bg-muted/20 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-primary">{week.phase}</span>
                    <Badge variant="secondary">{week.priorityTag}</Badge>
                  </div>
                  <h3 className="text-sm font-bold text-foreground">{week.focus}</h3>
                  <div className="space-y-2">
                    {week.tasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-card p-2"
                      >
                        <button
                          type="button"
                          onClick={() => toggleRoadmapTask(week.id, task.id)}
                          className="flex items-center gap-2.5 text-left flex-1 min-h-[38px] px-1 rounded-lg hover:bg-accent/50 transition-colors"
                        >
                          {task.done ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                          ) : (
                            <Circle className="h-5 w-5 text-muted-foreground shrink-0" />
                          )}
                          <span
                            className={cn(
                              "text-xs font-medium leading-snug",
                              task.done && "line-through text-muted-foreground"
                            )}
                          >
                            {task.label}
                          </span>
                        </button>
                        <Link
                          href={task.href}
                          className="text-xs font-bold text-primary hover:underline shrink-0 px-2 py-1.5"
                        >
                          Học →
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* TAB 2: PLACEMENT TEST FLOW */}
      {tab === "test" && (
        <div className="space-y-5">
          {(stage === "listening" || stage === "speaking") && (
            <div className="flex justify-end">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-extrabold text-primary">
                <Timer className="h-4 w-4" />
                Thời gian còn lại: {formatTime(secondsLeft)}
              </div>
            </div>
          )}

          {stage === "intro" && (
            <Card className="border-primary/25">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Đánh giá trình độ hiện tại (5 câu Nghe đa giọng + 2 câu Nói)
                </CardTitle>
                <CardDescription>
                  Sau khi hoàn tất, AI sẽ chấm điểm TOEIC Listening (/495) &amp; Speaking (/200, ETS Level 1–8), mở phần chữa đáp án + transcript từng câu và thiết kế lộ trình cá nhân hóa.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setGoal("office")}
                    className={cn(
                      "p-4 rounded-2xl border text-left transition-all space-y-1",
                      goal === "office"
                        ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                        : "border-border hover:bg-accent/50"
                    )}
                  >
                    <p className="font-bold text-sm">Giao tiếp công sở &amp; đời sống (B1 → B2)</p>
                    <p className="text-xs text-muted-foreground">
                      Ưu tiên phỏng vấn, họp nhóm, gọi điện, đặt lịch và AI Role-play hàng ngày.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setGoal("toeic")}
                    className={cn(
                      "p-4 rounded-2xl border text-left transition-all space-y-1",
                      goal === "toeic"
                        ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                        : "border-border hover:bg-accent/50"
                    )}
                  >
                    <p className="font-bold text-sm">Chứng chỉ TOEIC Listening &amp; Speaking</p>
                    <p className="text-xs text-muted-foreground">
                      Bám sát đề thi TOEIC Part 1–4 Listening và đủ dạng thi TOEIC Speaking Q1–Q11.
                    </p>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-bold text-muted-foreground">
                    Thời lượng lộ trình mục tiêu:
                  </span>
                  {([30, 60] as const).map((days) => (
                    <button
                      type="button"
                      key={days}
                      onClick={() => setPlanDays(days)}
                      className={cn(
                        "min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold border transition-all",
                        planDays === days
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border text-muted-foreground hover:text-foreground"
                      )}
                    >
                      Lộ trình {days} ngày ({days === 30 ? "Tăng tốc 20p/ngày" : "Bền vững 15p/ngày"})
                    </button>
                  ))}
                </div>

                <Button
                  size="lg"
                  onClick={() => {
                    setListeningAnswers({});
                    setSpeakingTranscripts({});
                    setDemoUsedMap({});
                    setMicNotices({});
                    setSecondsLeft(600);
                    setStage("listening");
                  }}
                  className="rounded-full px-8"
                >
                  <Compass className="h-4.5 w-4.5" />
                  Bắt đầu Test trình độ (10 phút)
                </Button>
              </CardContent>
            </Card>
          )}

          {stage === "listening" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <h2 className="text-base font-extrabold flex items-center gap-2">
                  <Headphones className="h-5 w-5 text-primary" />
                  Phần 1/2: Nghe hiểu chọn đáp án ({Object.keys(listeningAnswers).length}/{PLACEMENT_LISTENING.length} câu)
                </h2>
                <Progress
                  value={(Object.keys(listeningAnswers).length / PLACEMENT_LISTENING.length) * 100}
                  className="w-36"
                />
              </div>

              {PLACEMENT_LISTENING.map((q) => (
                <Card key={q.id}>
                  <CardContent className="p-5 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="secondary">{q.partLabel}</Badge>
                    </div>

                    {q.imageUrl && (
                      <div className="max-w-md overflow-hidden rounded-2xl border border-border bg-muted/20">
                        <img
                          src={q.imageUrl}
                          alt="Hình minh họa TOEIC Part 1"
                          className="w-full h-auto"
                        />
                      </div>
                    )}

                    <AudioClipPlayer
                      clipId={q.id}
                      text={q.audioScript}
                      accent={q.accent}
                      activeClipId={activeAudioId}
                      onActiveChange={setActiveAudioId}
                      compact
                    />

                    <p className="text-sm font-bold">{q.question}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, idx) => {
                        const selected = listeningAnswers[q.id] === idx;
                        return (
                          <button
                            type="button"
                            key={idx}
                            onClick={() =>
                              setListeningAnswers((prev) => ({ ...prev, [q.id]: idx }))
                            }
                            className={cn(
                              "min-h-[44px] text-left px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-all",
                              selected
                                ? "border-primary bg-primary/10 text-primary font-bold"
                                : "border-border hover:bg-accent/50"
                            )}
                          >
                            {String.fromCharCode(65 + idx)}. {opt}
                          </button>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              ))}

              <div className="flex justify-end">
                <Button
                  size="lg"
                  onClick={() => {
                    stopSpeaking();
                    setActiveAudioId(null);
                    setStage("speaking");
                  }}
                  className="rounded-full px-8"
                >
                  Tiếp tục sang Phần 2: Thu âm Nói (2 câu)
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {stage === "speaking" && (
            <div className="space-y-4">
              <h2 className="text-base font-extrabold flex items-center gap-2">
                <Mic className="h-5 w-5 text-primary" />
                Phần 2/2: Thu âm đánh giá phát âm &amp; phản xạ (2 câu)
              </h2>

              {PLACEMENT_SPEAKING.map((item) => {
                const spoken = speakingTranscripts[item.id] || "";
                const isRec = recordingKey === item.id;
                const notice = micNotices[item.id];
                const isDemo = Boolean(demoUsedMap[item.id]);

                return (
                  <Card key={item.id}>
                    <CardContent className="p-5 space-y-3.5">
                      <p className="text-sm font-bold text-primary">{item.promptVi}</p>
                      {item.type === "read_aloud" && (
                        <div className="rounded-2xl bg-muted/50 border border-border p-4 text-sm font-medium leading-relaxed">
                          {item.targetText}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          variant={isRec ? "destructive" : "default"}
                          onClick={() => handleRecordPlacement(item.id)}
                        >
                          <Mic className="h-4 w-4" />
                          {isRec ? "Đang thu âm..." : "Thu âm trả lời"}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setMicNotices((prev) => ({ ...prev, [item.id]: "" }));
                            setSpeakingTranscripts((prev) => ({
                              ...prev,
                              [item.id]: item.sampleAnswer,
                            }));
                            setDemoUsedMap((prev) => ({ ...prev, [item.id]: true }));
                          }}
                        >
                          Điền câu mẫu demo nhanh
                        </Button>
                      </div>

                      {notice && (
                        <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
                          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-500" />
                          <span>{notice}</span>
                        </div>
                      )}

                      <div className="space-y-1">
                        <label
                          htmlFor={`placement-spk-${item.id}`}
                          className="text-xs font-semibold text-muted-foreground flex items-center justify-between gap-2"
                        >
                          <span>Bản ghi câu nói của bạn (có thể gõ/chỉnh lại nếu mic bị nhiễu):</span>
                          {isDemo && (
                            <Badge variant="warning">Đang dùng câu mẫu demo</Badge>
                          )}
                        </label>
                        <textarea
                          id={`placement-spk-${item.id}`}
                          rows={2}
                          value={spoken}
                          onChange={(e) => {
                            setSpeakingTranscripts((prev) => ({
                              ...prev,
                              [item.id]: e.target.value,
                            }));
                            setDemoUsedMap((prev) => ({ ...prev, [item.id]: false }));
                          }}
                          placeholder="Bấm Thu âm trả lời hoặc nhập câu tiếng Anh của bạn tại đây..."
                          className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}

              <div className="flex flex-wrap justify-between gap-3">
                <Button variant="outline" onClick={() => setStage("listening")}>
                  Quay lại phần Nghe
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={handleFinishPlacementTest}
                  className="rounded-full px-8"
                >
                  <Sparkles className="h-4 w-4" />
                  Chấm trình độ, Xem đáp án &amp; Lưu Lộ trình
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: DETAILED POST-TEST REVIEW & ANSWER KEY */}
      {tab === "review" && lastReview && (
        <div className="space-y-6">
          <Card className="border-emerald-500/35 bg-gradient-to-br from-indigo-500/[0.06] via-card to-emerald-500/[0.07]">
            <CardContent className="p-5 sm:p-6 space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <Badge variant="success">
                    Hoàn thành lúc {lastReview.takenAt} • Đã đồng bộ sang Lộ trình &amp; Dashboard
                  </Badge>
                  <h2 className="text-xl sm:text-2xl font-extrabold">
                    Kết quả Test trình độ: {lastReview.cefr}
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Nghe đúng {lastReview.listeningCorrect}/{lastReview.listeningTotal} câu ({lastReview.listeningPct}%) • Trung bình Nói {lastReview.speakingPct}/100.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 shrink-0">
                  <div className="rounded-2xl bg-card border border-sky-500/30 px-4 py-3 text-center">
                    <p className="text-[11px] font-bold text-sky-600 dark:text-sky-400">
                      TOEIC Listening
                    </p>
                    <p className="text-2xl font-extrabold mt-0.5">
                      {lastReview.listening495}
                      <span className="text-xs text-muted-foreground">/495</span>
                    </p>
                  </div>
                  <div className="rounded-2xl bg-card border border-indigo-500/30 px-4 py-3 text-center">
                    <p className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                      TOEIC Speaking
                    </p>
                    <p className="text-2xl font-extrabold mt-0.5">
                      {lastReview.speaking200}
                      <span className="text-xs text-muted-foreground">/200</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground font-semibold">
                      ETS Level {lastReview.speakingLevel}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button onClick={() => setTab("roadmap")}>
                  Xem Lộ trình cá nhân hóa đã cập nhật
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setStage("intro");
                    setTab("test");
                  }}
                >
                  Làm lại bài Test
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Listening Answer Key + Transcript */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Chữa chi tiết Phần 1: Listening ({lastReview.listeningCorrect}/{lastReview.listeningTotal} câu đúng)
              </CardTitle>
              <CardDescription>
                Nghe lại audio, đối chiếu transcript tiếng Anh và giải thích từ khóa bẫy chuẩn TOEIC
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {PLACEMENT_LISTENING.map((q) => {
                const picked = lastReview.listeningAnswers[q.id];
                const isRight = picked === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className={cn(
                      "rounded-2xl border p-4 space-y-2.5",
                      isRight
                        ? "border-emerald-500/30 bg-emerald-500/[0.04]"
                        : "border-rose-500/30 bg-rose-500/[0.04]"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{q.partLabel}</Badge>
                        {isRight ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" /> Trả lời đúng
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400">
                            <XCircle className="h-4 w-4" />{" "}
                            {picked === undefined
                              ? "Chưa chọn đáp án"
                              : `Bạn chọn ${String.fromCharCode(65 + picked)}`}
                          </span>
                        )}
                      </div>
                    </div>

                    <AudioClipPlayer
                      clipId={`rev-${q.id}`}
                      text={q.audioScript}
                      accent={q.accent}
                      activeClipId={activeAudioId}
                      onActiveChange={setActiveAudioId}
                      compact
                    />

                    <p className="text-sm font-bold">{q.question}</p>
                    <p className="text-xs text-muted-foreground rounded-xl bg-background/80 border border-border/70 p-3 italic">
                      <strong className="not-italic text-foreground">Transcript: </strong>
                      &ldquo;{q.audioScript}&rdquo;
                    </p>
                    <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      Đáp án đúng: {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                    </p>
                    <p className="text-xs text-foreground/90">
                      <strong>Giải thích:</strong> {q.explanationVi}
                    </p>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Speaking Review */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Đánh giá chi tiết Phần 2: Speaking (Trung bình {lastReview.speakingPct}/100)
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lastReview.speakingReviews.map((sr) => (
                <div
                  key={sr.id}
                  className="rounded-2xl border border-border/80 bg-muted/25 p-4 space-y-2.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={sr.score >= 80 ? "success" : "warning"}>
                      Điểm AI: {sr.score}/100
                    </Badge>
                    {sr.usedDemo && <Badge variant="secondary">Dùng mẫu demo</Badge>}
                  </div>
                  <p className="font-bold text-foreground">{sr.promptVi}</p>
                  <p className="text-foreground/90">
                    <strong>Bạn đã nói:</strong> &ldquo;{sr.transcript}&rdquo;
                  </p>
                  <p className="text-muted-foreground">
                    <strong>Nhận xét:</strong> {sr.summaryFeedback}
                  </p>
                  <p className="text-indigo-700 dark:text-indigo-300 bg-indigo-500/10 rounded-xl p-2.5">
                    <strong>Mẫu chuẩn tham khảo:</strong> {sr.sampleAnswer}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
