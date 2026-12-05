"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Headphones,
  Mic,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useLearnerStore } from "@/lib/learner-store";
import {
  buildPersonalizedRoadmap,
  convertToToeicScores,
} from "@/lib/toeic-bank";
import { evaluatePronunciationLocal } from "@/lib/pronunciation-engine";
import { createSpeechRecognition, speakText, stopSpeaking } from "@/lib/speech";
import type { ToeicAttemptRecord, ToeicMockExam } from "@/types/toeic";
import { cn, formatTime } from "@/lib/utils";

const TOPIC_OPTIONS = [
  "Họp nhóm & Dự án công sở",
  "Khách hàng, Đặt lịch & Công tác",
  "Phỏng vấn, Nhân sự & Đào tạo",
];

export default function ToeicTestPage() {
  const { state, allExams, addGeneratedExam, recordToeicAttempt } = useLearnerStore();

  const [view, setView] = useState<"hub" | "exam" | "result">("hub");
  const [activeExam, setActiveExam] = useState<ToeicMockExam | null>(null);
  const [examStep, setExamStep] = useState<"listening" | "speaking">("listening");
  const [secondsLeft, setSecondsLeft] = useState<number>(720);

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [selectedTopic, setSelectedTopic] = useState<string>(TOPIC_OPTIONS[0]);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  // User answers in current exam
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, number>>({});
  const [speakingTranscripts, setSpeakingTranscripts] = useState<Record<string, string>>({});
  const [recordingTaskId, setRecordingTaskId] = useState<string | null>(null);

  // Latest submitted result
  const [latestAttempt, setLatestAttempt] = useState<ToeicAttemptRecord | null>(null);
  const [speakingTaskScores, setSpeakingTaskScores] = useState<Record<string, number>>({});

  useEffect(() => {
    if (view !== "exam") return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [view]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handleGenerateNewExam = async () => {
    setIsGenerating(true);
    setSyncNotice(null);
    try {
      const res = await fetch("/api/toeic/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sequenceNum: state.customExams.length + 1,
          topicFocus: selectedTopic,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.exam) {
          addGeneratedExam(data.exam);
          setSyncNotice(
            `Đã cập nhật thành công đề mới "${data.exam.code}" (${
              data.generator === "gemini" ? "Sinh trực tiếp bằng Gemini AI" : "Tổng hợp tự động từ ngân hàng chuẩn ETS"
            }). Bạn có thể bấm "Làm đề ngay"!`
          );
        }
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStartExam = (exam: ToeicMockExam) => {
    stopSpeaking();
    setActiveExam(exam);
    setExamStep("listening");
    setListeningAnswers({});
    setSpeakingTranscripts({});
    setSpeakingTaskScores({});
    setSecondsLeft(exam.durationMinutes * 60);
    setLatestAttempt(null);
    setView("exam");
  };

  const handleRecordSpeaking = (taskId: string, fallbackSample: string) => {
    const rec = createSpeechRecognition("en-US");
    if (!rec) {
      setSpeakingTranscripts((prev) => ({ ...prev, [taskId]: fallbackSample }));
      return;
    }

    stopSpeaking();
    setRecordingTaskId(taskId);
    let captured = "";
    rec.continuous = false;
    rec.onresult = (e) => {
      captured = e.results[0][0].transcript;
    };
    rec.onend = () => {
      setRecordingTaskId(null);
      setSpeakingTranscripts((prev) => ({
        ...prev,
        [taskId]: captured.trim() || fallbackSample,
      }));
    };
    rec.onerror = () => setRecordingTaskId(null);
    rec.start();
  };

  const handleSubmitExam = () => {
    if (!activeExam) return;
    stopSpeaking();

    // 1. Grade Listening overall & per TOEIC Part 1-4
    const calcPartPct = (part: 1 | 2 | 3 | 4) => {
      const qs = activeExam.listeningQuestions.filter((q) => q.part === part);
      if (!qs.length) return 0;
      const right = qs.filter((q) => listeningAnswers[q.id] === q.correctIndex).length;
      return Math.round((right / qs.length) * 100);
    };

    const partBreakdown = {
      part1: calcPartPct(1),
      part2: calcPartPct(2),
      part3: calcPartPct(3),
      part4: calcPartPct(4),
    };

    const totalListeningRight = activeExam.listeningQuestions.filter(
      (q) => listeningAnswers[q.id] === q.correctIndex
    ).length;
    const listeningAccuracyPct = Math.round(
      (totalListeningRight / Math.max(1, activeExam.listeningQuestions.length)) * 100
    );

    // 2. Grade Speaking tasks with our phonetic engine
    const taskScoreMap: Record<string, number> = {};
    const taskScoresArr = activeExam.speakingTasks.map((task) => {
      const spoken = (speakingTranscripts[task.id] || "").trim();
      if (!spoken) {
        taskScoreMap[task.id] = 45;
        return 45;
      }
      const res = evaluatePronunciationLocal({
        referenceText: task.targetSample,
        transcript: spoken,
        durationSeconds: 14,
        mode: task.type === "read_aloud" ? "scripted" : "auto",
      });
      taskScoreMap[task.id] = res.overallScore;
      return res.overallScore;
    });
    setSpeakingTaskScores(taskScoreMap);

    const speakingAvgPct = Math.round(
      taskScoresArr.reduce((a, b) => a + b, 0) / Math.max(1, taskScoresArr.length)
    );

    // 3. Convert to official ETS TOEIC Listening (5-495) + Speaking (0-200, Level 1-8)
    const { listening495, speaking200, speakingLevel, cefr } = convertToToeicScores(
      listeningAccuracyPct,
      speakingAvgPct
    );

    // 4. Identify specific weaknesses
    const weakAreas: string[] = [];
    if (partBreakdown.part1 < 75) weakAreas.push("TOEIC Part 1: Từ vựng hành động & mô tả tranh");
    if (partBreakdown.part2 < 75) weakAreas.push("TOEIC Part 2: Câu hỏi gián tiếp & phản xạ nhanh");
    if (partBreakdown.part3 < 75) weakAreas.push("TOEIC Part 3: Hội thoại công sở nhiều lượt");
    if (partBreakdown.part4 < 75) weakAreas.push("TOEIC Part 4: Nghe bài thông báo dài bắt ý chính");
    if (speakingAvgPct < 75) weakAreas.push("TOEIC Speaking: Độ chính xác âm cuối, trọng âm & trôi chảy");
    if (weakAreas.length === 0) {
      weakAreas.push("Nâng cấp vốn cụm từ B2 & tốc độ phản xạ 135+ WPM");
    }

    const updatedRoadmap = buildPersonalizedRoadmap({
      sourceLabel: `Thi thử ${activeExam.code}`,
      listening495,
      speaking200,
      cefr,
      goalType: state.roadmap.goalType,
      planDays: state.roadmap.planDays,
      weaknesses: weakAreas,
    });

    const now = new Date();
    const takenAt = `${String(now.getDate()).padStart(2, "0")}/${String(
      now.getMonth() + 1
    ).padStart(2, "0")}/${now.getFullYear()}`;

    const attempt: ToeicAttemptRecord = {
      id: `att-${Date.now()}`,
      examCode: activeExam.code,
      examTitle: activeExam.title,
      takenAt,
      listeningScore495: listening495,
      speakingScore200: speaking200,
      speakingLevel,
      listeningAccuracyPct,
      speakingAvgPct,
      partBreakdown,
      weakAreas,
      recommendedDirection: updatedRoadmap.studyDirectionSummary,
    };

    recordToeicAttempt(attempt, updatedRoadmap);
    setLatestAttempt(attempt);
    setView("result");
  };

  const chartData = state.toeicHistory.map((h, i) => ({
    name: `Lần ${i + 1} (${h.takenAt.slice(0, 5)})`,
    listening: h.listeningScore495,
    speakingScaled: Math.round((h.speakingScore200 / 200) * 495),
    speakingRaw: h.speakingScore200,
  }));

  const latestHist = state.toeicHistory[state.toeicHistory.length - 1];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Badge variant="default">Auto-Updating TOEIC L&S</Badge>
            <Badge variant="success">Chấm điểm chuẩn 495 Listening + 200 Speaking</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Thi thử TOEIC Nghe & Nói (Cập nhật đề tự động)
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Làm bài kiểm tra mô phỏng chuẩn ETS để biết chính xác điểm TOEIC hiện tại của bạn và tự động điều chỉnh Lộ trình học phù hợp.
          </p>
        </div>

        {view === "exam" && (
          <div className="inline-flex items-center gap-2 rounded-2xl border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-extrabold text-primary">
            <Clock className="h-4 w-4" />
            Thời gian còn lại: {formatTime(secondsLeft)}
          </div>
        )}
      </div>

      {/* HUB VIEW: Exam Feed + Auto-Generate + Score History */}
      {view === "hub" && (
        <div className="space-y-6">
          {/* Auto-Sync & AI Exam Generator Card */}
          <Card className="border-primary/25 bg-gradient-to-br from-indigo-500/[0.06] via-card to-emerald-500/[0.05]">
            <CardContent className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Trạng thái đồng bộ đề: {state.lastAutoSyncAt}</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold">
                    Tự động cập nhật & sinh đề TOEIC Listening & Speaking mới
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
                    Hệ thống tự động cập nhật đề mới hàng tuần theo chuẩn ETS (Part 1–4 Listening + 3 dạng TOEIC Speaking). Bạn cũng có thể bấm nút bên dưới để AI sinh ngay một bộ đề mới theo chủ đề bạn muốn luyện!
                  </p>
                </div>

                <Button
                  size="lg"
                  onClick={handleGenerateNewExam}
                  disabled={isGenerating}
                  className="rounded-2xl shrink-0 shadow-md shadow-primary/20"
                >
                  <RefreshCw className={cn("h-4.5 w-4.5", isGenerating && "animate-spin")} />
                  {isGenerating ? "Đang tạo đề TOEIC mới..." : "Cập nhật & Tạo đề mới ngay"}
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-bold text-muted-foreground">Chủ đề ưu tiên khi tạo đề mới:</span>
                {TOPIC_OPTIONS.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTopic(t)}
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-semibold border transition-all",
                      selectedTopic === t
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {syncNotice && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>{syncNotice}</span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Latest Estimated Score + History Trend Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-5">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Award className="h-5 w-5 text-amber-500" />
                  Điểm TOEIC hiện tại ước tính của bạn
                </CardTitle>
                <CardDescription>
                  Cập nhật tự động sau mỗi bài kiểm tra ({latestHist?.examCode})
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-sky-500/25 bg-sky-500/10 p-4 text-center">
                    <p className="text-xs font-bold text-sky-700 dark:text-sky-300">
                      TOEIC Listening
                    </p>
                    <p className="text-3xl font-extrabold text-sky-600 dark:text-sky-400 mt-1">
                      {state.roadmap.estimatedListening495}
                      <span className="text-sm font-semibold text-muted-foreground">/495</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-1">
                      Mục tiêu: {state.roadmap.targetListening495}/495
                    </p>
                  </div>

                  <div className="rounded-2xl border border-indigo-500/25 bg-indigo-500/10 p-4 text-center">
                    <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                      TOEIC Speaking
                    </p>
                    <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">
                      {state.roadmap.estimatedSpeaking200}
                      <span className="text-sm font-semibold text-muted-foreground">/200</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-1">
                      Level {latestHist?.speakingLevel || 6} • Mục tiêu: {state.roadmap.targetSpeaking200}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-border/80 bg-muted/35 p-3.5 space-y-1.5">
                  <p className="text-xs font-bold text-primary">
                    🧭 Trình độ: {state.roadmap.currentCefr}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {state.roadmap.studyDirectionSummary}
                  </p>
                </div>

                <Link href="/placement" className="block">
                  <Button variant="outline" className="w-full justify-between">
                    <span>Xem chi tiết Lộ trình hiện tại ({state.roadmap.planDays} ngày)</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="lg:col-span-7">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-emerald-500" />
                  Biểu đồ tăng trưởng điểm TOEIC qua các lần thi thử
                </CardTitle>
                <CardDescription>
                  Theo dõi điểm Listening (/495) và Speaking (/200) sau mỗi lần kiểm tra
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.6} />
                      <XAxis
                        dataKey="name"
                        tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                      />
                      <YAxis
                        domain={[100, 495]}
                        tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          borderColor: "hsl(var(--border))",
                          borderRadius: "12px",
                          fontSize: "12px",
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: "12px" }} />
                      <Line
                        type="monotone"
                        dataKey="listening"
                        name="TOEIC Listening (/495)"
                        stroke="#0ea5e9"
                        strokeWidth={2.5}
                        dot={{ r: 4 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="speakingRaw"
                        name="TOEIC Speaking (/200)"
                        stroke="#6366f1"
                        strokeWidth={2.5}
                        dot={{ r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Available Auto-Updated Exams List */}
          <div className="space-y-3">
            <h2 className="text-lg font-extrabold flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-primary" />
              Kho đề thi thử TOEIC L&S hiện có ({allExams.length} bộ đề)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allExams.map((exam) => (
                <Card
                  key={exam.id}
                  className="hover:border-primary/45 transition-all flex flex-col justify-between"
                >
                  <CardContent className="p-5 space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge
                            variant={exam.source === "ai-generated" ? "success" : "default"}
                          >
                            {exam.source === "ai-generated" ? "✨ AI Mới sinh" : "Đề tuần mới"}
                          </Badge>
                          <span className="font-mono text-xs font-bold text-muted-foreground">
                            {exam.code}
                          </span>
                        </div>
                        <h3 className="font-bold text-base leading-snug pt-0.5">
                          {exam.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                      <span className="rounded-lg bg-muted px-2.5 py-1 font-medium">
                        🎧 {exam.listeningQuestions.length} câu Nghe (Part 1–4)
                      </span>
                      <span className="rounded-lg bg-muted px-2.5 py-1 font-medium">
                        🎙️ {exam.speakingTasks.length} câu Nói AI chấm
                      </span>
                      <span className="rounded-lg bg-muted px-2.5 py-1 font-medium">
                        ⏱️ {exam.durationMinutes} phút • {exam.difficulty}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-border/60">
                      <span className="text-xs text-muted-foreground">
                        Cập nhật: {exam.updatedAt}
                      </span>
                      <Button onClick={() => handleStartExam(exam)}>
                        Làm đề thi ngay
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* EXAM TAKING VIEW */}
      {view === "exam" && activeExam && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
            <div>
              <p className="text-xs font-bold text-primary">{activeExam.code}</p>
              <p className="font-bold text-sm sm:text-base">{activeExam.title}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={examStep === "listening" ? "default" : "outline"}
                onClick={() => setExamStep("listening")}
              >
                <Headphones className="h-4 w-4" />
                Phần 1: Listening ({Object.keys(listeningAnswers).length}/{activeExam.listeningQuestions.length})
              </Button>
              <Button
                size="sm"
                variant={examStep === "speaking" ? "default" : "outline"}
                onClick={() => setExamStep("speaking")}
              >
                <Mic className="h-4 w-4" />
                Phần 2: Speaking ({Object.keys(speakingTranscripts).length}/{activeExam.speakingTasks.length})
              </Button>
            </div>
          </div>

          {examStep === "listening" ? (
            <div className="space-y-4">
              <Progress
                value={
                  (Object.keys(listeningAnswers).length /
                    activeExam.listeningQuestions.length) *
                  100
                }
              />

              {activeExam.listeningQuestions.map((q, idx) => (
                <Card key={q.id}>
                  <CardContent className="p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="default">Câu {idx + 1}</Badge>
                        <Badge variant="secondary">{q.partLabel}</Badge>
                        <span className="text-xs text-muted-foreground">• {q.topic}</span>
                      </div>
                      <Button
                        size="sm"
                        variant="soft"
                        onClick={() =>
                          speakText({ text: q.audioScript, accent: q.accent, rate: 0.96 })
                        }
                      >
                        <Volume2 className="h-4 w-4" />
                        Nghe Audio ({q.accent === "en-GB" ? "UK" : "US"})
                      </Button>
                    </div>

                    <p className="text-sm font-bold text-foreground">{q.question}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const selected = listeningAnswers[q.id] === oIdx;
                        return (
                          <button
                            key={oIdx}
                            onClick={() =>
                              setListeningAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                            }
                            className={cn(
                              "text-left px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-all",
                              selected
                                ? "border-primary bg-primary/10 text-primary font-bold"
                                : "border-border hover:bg-accent/50"
                            )}
                          >
                            {String.fromCharCode(65 + oIdx)}. {opt}
                          </button>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              ))}

              <div className="flex justify-between pt-2">
                <Button variant="outline" onClick={() => setView("hub")}>
                  Thoát đề thi
                </Button>
                <Button size="lg" onClick={() => setExamStep("speaking")} className="rounded-full px-8">
                  Sang Phần 2: TOEIC Speaking
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {activeExam.speakingTasks.map((task) => {
                const spoken = speakingTranscripts[task.id] || "";
                const isRec = recordingTaskId === task.id;
                return (
                  <Card key={task.id}>
                    <CardContent className="p-5 space-y-3.5">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <Badge variant="default">{task.partLabel}</Badge>
                        <span className="text-xs font-semibold text-muted-foreground">
                          Thời gian nói chuẩn: {task.speakSeconds}s
                        </span>
                      </div>

                      {task.imageUrl && (
                        <div className="max-w-md overflow-hidden rounded-2xl border border-border">
                          <img src={task.imageUrl} alt="TOEIC Speaking Scene" className="w-full h-auto" />
                        </div>
                      )}

                      <div className="rounded-2xl bg-muted/45 border border-border p-3.5 space-y-1">
                        <p className="text-sm font-semibold text-foreground leading-relaxed">
                          {task.promptEn}
                        </p>
                        <p className="text-xs text-muted-foreground">💡 {task.promptVi}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          variant={isRec ? "destructive" : "default"}
                          onClick={() => handleRecordSpeaking(task.id, task.targetSample)}
                        >
                          <Mic className="h-4 w-4" />
                          {isRec ? "Đang thu âm..." : "Thu âm trả lời"}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            setSpeakingTranscripts((prev) => ({
                              ...prev,
                              [task.id]: task.targetSample,
                            }))
                          }
                        >
                          Điền mẫu demo nhanh
                        </Button>
                      </div>

                      {spoken && (
                        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs">
                          <strong className="text-emerald-700 dark:text-emerald-300">
                            Câu bạn đã nói:{" "}
                          </strong>
                          {spoken}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}

              <div className="flex justify-between pt-2">
                <Button variant="outline" onClick={() => setExamStep("listening")}>
                  Quay lại Phần Listening
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={handleSubmitExam}
                  className="rounded-full px-8"
                >
                  <Sparkles className="h-4.5 w-4.5" />
                  Nộp bài & Chấm điểm TOEIC + Cập nhật Lộ trình
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* RESULT VIEW */}
      {view === "result" && latestAttempt && activeExam && (
        <div className="space-y-6">
          {/* Official Scoreboard */}
          <Card className="border-emerald-500/35 bg-gradient-to-br from-indigo-500/[0.06] via-card to-emerald-500/[0.07]">
            <CardContent className="p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <Badge variant="success" className="mb-2">
                    Đã tự động lưu & cập nhật Lộ trình hiện tại!
                  </Badge>
                  <h2 className="text-2xl font-extrabold">
                    Kết quả Thi thử {latestAttempt.examCode}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Trình độ quy đổi hiện tại:{" "}
                    <strong className="text-primary">{state.roadmap.currentCefr}</strong>
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <div className="rounded-2xl bg-card border border-sky-500/30 px-5 py-3 text-center">
                    <p className="text-xs font-bold text-sky-600 dark:text-sky-400">
                      TOEIC Listening
                    </p>
                    <p className="text-3xl font-extrabold">
                      {latestAttempt.listeningScore495}
                      <span className="text-xs text-muted-foreground">/495</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Đúng {latestAttempt.listeningAccuracyPct}%
                    </p>
                  </div>

                  <div className="rounded-2xl bg-card border border-indigo-500/30 px-5 py-3 text-center">
                    <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      TOEIC Speaking
                    </p>
                    <p className="text-3xl font-extrabold">
                      {latestAttempt.speakingScore200}
                      <span className="text-xs text-muted-foreground">/200</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      ETS Level {latestAttempt.speakingLevel} ({latestAttempt.speakingAvgPct}%)
                    </p>
                  </div>
                </div>
              </div>

              {/* Part 1 - Part 4 Breakdown */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: "Part 1 (Tranh)", val: latestAttempt.partBreakdown.part1 },
                  { label: "Part 2 (Hỏi–Đáp)", val: latestAttempt.partBreakdown.part2 },
                  { label: "Part 3 (Hội thoại)", val: latestAttempt.partBreakdown.part3 },
                  { label: "Part 4 (Thông báo)", val: latestAttempt.partBreakdown.part4 },
                ].map((p) => (
                  <div
                    key={p.label}
                    className="rounded-xl border border-border/80 bg-card p-3 space-y-1.5"
                  >
                    <div className="flex justify-between text-xs font-bold">
                      <span>{p.label}</span>
                      <span
                        className={
                          p.val >= 75
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-amber-600 dark:text-amber-400"
                        }
                      >
                        {p.val}%
                      </span>
                    </div>
                    <Progress
                      value={p.val}
                      indicatorClassName={p.val >= 75 ? "bg-emerald-500" : "bg-amber-500"}
                    />
                  </div>
                ))}
              </div>

              {/* AI Study Direction Recommendation */}
              <div className="rounded-2xl border border-primary/25 bg-card p-4 space-y-2">
                <p className="text-sm font-extrabold text-primary flex items-center gap-2">
                  <Compass className="h-4.5 w-4.5" />
                  Hướng học phù hợp AI vừa thiết lập cho Lộ trình hiện tại:
                </p>
                <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                  {latestAttempt.recommendedDirection}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {latestAttempt.weakAreas.map((w, i) => (
                    <Badge key={i} variant="warning">
                      Cần ưu tiên: {w}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link href="/placement">
                  <Button size="lg">
                    Xem Lộ trình hiện tại đã cập nhật
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" onClick={() => setView("hub")}>
                  Quay lại Kho đề TOEIC
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Answer Key & Detailed Listening Explanations */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Đáp án & Giải thích chi tiết Phần Listening</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeExam.listeningQuestions.map((q, idx) => {
                const userPick = listeningAnswers[q.id];
                const isRight = userPick === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-border/80 bg-muted/25 p-4 space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-foreground">
                        Câu {idx + 1} ({q.partLabel}): {q.question}
                      </span>
                      {isRight ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                      )}
                    </div>
                    <p className="text-muted-foreground italic">
                      Audio: &ldquo;{q.audioScript}&rdquo;
                    </p>
                    <p className="text-emerald-700 dark:text-emerald-300 font-semibold">
                      Đáp án đúng: {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                    </p>
                    <p className="text-foreground/85">{q.explanationVi}</p>
                  </div>
                );
              })}

              <div className="pt-2 space-y-2">
                <p className="text-sm font-bold">Điểm AI Phần Speaking:</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {activeExam.speakingTasks.map((t) => (
                    <div key={t.id} className="rounded-xl border border-border bg-card p-3 text-xs space-y-1">
                      <p className="font-bold text-primary">{t.partLabel}</p>
                      <p className="text-lg font-extrabold">{speakingTaskScores[t.id] ?? 65}/100</p>
                      <p className="text-muted-foreground line-clamp-2">
                        Mẫu chuẩn: {t.targetSample}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
