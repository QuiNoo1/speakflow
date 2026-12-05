"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Compass,
  Headphones,
  Mic,
  Sparkles,
  Target,
  Timer,
  Volume2,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PLACEMENT_LISTENING, PLACEMENT_SPEAKING } from "@/lib/mock-data";
import {
  buildPersonalizedRoadmap,
  convertToToeicScores,
} from "@/lib/toeic-bank";
import { useLearnerStore } from "@/lib/learner-store";
import { createSpeechRecognition, speakText, stopSpeaking } from "@/lib/speech";
import { evaluatePronunciationLocal } from "@/lib/pronunciation-engine";
import { cn, formatTime } from "@/lib/utils";

export default function PlacementPage() {
  const { state, saveRoadmap, toggleRoadmapTask, switchPlanDays } = useLearnerStore();
  const roadmap = state.roadmap;

  const [tab, setTab] = useState<"roadmap" | "test">("roadmap");
  const [stage, setStage] = useState<"intro" | "listening" | "speaking">("intro");
  const [goal, setGoal] = useState<"office" | "toeic">(roadmap.goalType);
  const [planDays, setPlanDays] = useState<30 | 60>(roadmap.planDays);
  const [secondsLeft, setSecondsLeft] = useState<number>(600);

  const [listeningAnswers, setListeningAnswers] = useState<Record<string, number>>({});
  const [speakingTranscripts, setSpeakingTranscripts] = useState<Record<string, string>>({});
  const [recordingKey, setRecordingKey] = useState<string | null>(null);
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

  const handleRecordPlacement = (id: string, fallbackText: string) => {
    const rec = createSpeechRecognition("en-US");
    if (!rec) {
      setSpeakingTranscripts((prev) => ({ ...prev, [id]: fallbackText }));
      return;
    }
    stopSpeaking();
    setRecordingKey(id);
    let captured = "";
    rec.continuous = false;
    rec.onresult = (e) => {
      captured = e.results[0][0].transcript;
    };
    rec.onend = () => {
      setRecordingKey(null);
      setSpeakingTranscripts((prev) => ({
        ...prev,
        [id]: captured.trim() || fallbackText,
      }));
    };
    rec.onerror = () => setRecordingKey(null);
    rec.start();
  };

  const handleFinishPlacementTest = () => {
    stopSpeaking();
    const listeningCorrect = PLACEMENT_LISTENING.filter(
      (q) => listeningAnswers[q.id] === q.correctIndex
    ).length;
    const listeningPct = Math.round(
      (listeningCorrect / PLACEMENT_LISTENING.length) * 100
    );

    const speakingScores = PLACEMENT_SPEAKING.map((item) => {
      const spoken = (speakingTranscripts[item.id] || "").trim();
      if (!spoken) return 58;
      return evaluatePronunciationLocal({
        referenceText: item.targetText,
        transcript: spoken,
        durationSeconds: 12,
        mode: item.type === "read_aloud" ? "scripted" : "auto",
      }).overallScore;
    });
    const speakingPct = Math.round(
      speakingScores.reduce((a, b) => a + b, 0) / speakingScores.length
    );

    const { listening495, speaking200, cefr } = convertToToeicScores(
      listeningPct,
      speakingPct
    );

    const weaknesses: string[] = [];
    if (listeningPct < 80) {
      weaknesses.push("Nghe bắt từ khóa TOEIC Part 2–4 & thông tin chi tiết");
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
    });

    saveRoadmap(nextRoadmap);
    setJustUpdatedBanner(true);
    setStage("intro");
    setTab("roadmap");
  };

  const totalRoadmapTasks = roadmap.weeks.reduce((sum, w) => sum + w.tasks.length, 0);
  const doneRoadmapTasks = roadmap.weeks.reduce(
    (sum, w) => sum + w.tasks.filter((t) => t.done).length,
    0
  );
  const roadmapCompletionPct = Math.round(
    (doneRoadmapTasks / Math.max(1, totalRoadmapTasks)) * 100
  );

  return (
    <div className="space-y-6">
      {/* Header + Mode Switch */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Badge variant="default">Lộ trình hiện tại cá nhân hóa</Badge>
            <Badge variant="success">Test trình độ 10 phút → Hướng học AI</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Lộ trình hiện tại & Test đánh giá trình độ
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Xem trình độ thực tế, hướng học phù hợp nhất và làm bài test nhanh (5 Nghe + 2 Nói) bất kỳ lúc nào để AI cập nhật lại lộ trình 30/60 ngày.
          </p>
        </div>

        <div className="inline-flex rounded-2xl bg-muted p-1 self-start">
          <button
            onClick={() => setTab("roadmap")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all",
              tab === "roadmap"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            🗺️ Lộ trình hiện tại ({roadmap.planDays} ngày)
          </button>
          <button
            onClick={() => {
              setJustUpdatedBanner(false);
              setSecondsLeft(600);
              setTab("test");
            }}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all",
              tab === "test"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            🧪 Test trình độ hiện tại
          </button>
        </div>
      </div>

      {/* TAB 1: ACTIVE PERSONALIZED ROADMAP */}
      {tab === "roadmap" && (
        <div className="space-y-6">
          {justUpdatedBanner && (
            <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/12 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 shrink-0" />
              <span>
                AI đã hoàn tất phân tích bài test và cập nhật Lộ trình hiện tại cùng điểm TOEIC ước tính cho bạn (đã đồng bộ lên Trang chủ Dashboard)!
              </span>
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
                    <strong className="text-primary">🧭 Hướng học phù hợp nhất: </strong>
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
                      Mục tiêu: {roadmap.targetSpeaking200}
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
                      ● Nói & Sửa IPA: {roadmap.weeklyFocusRatio.pronunciationPct}%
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
                    size="sm"
                    variant={roadmap.planDays === 30 ? "default" : "outline"}
                    onClick={() => switchPlanDays(30)}
                  >
                    Lộ trình 30 ngày
                  </Button>
                  <Button
                    size="sm"
                    variant={roadmap.planDays === 60 ? "default" : "outline"}
                    onClick={() => switchPlanDays(60)}
                  >
                    Lộ trình 60 ngày
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setStage("intro");
                      setTab("test");
                    }}
                  >
                    <Compass className="h-4 w-4 text-primary" />
                    Test lại trình độ hiện tại
                  </Button>
                  <Link href="/toeic-test">
                    <Button size="sm" variant="secondary">
                      <ClipboardCheck className="h-4 w-4" />
                      Thi thử TOEIC L&S mới nhất
                    </Button>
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
                    Đã hoàn thành {doneRoadmapTasks}/{totalRoadmapTasks} mốc học ({roadmapCompletionPct}%)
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
                  <p className="text-sm font-bold text-foreground">{week.focus}</p>
                  <div className="space-y-2">
                    {week.tasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex items-start justify-between gap-2 rounded-xl border border-border/70 bg-card p-2.5"
                      >
                        <button
                          onClick={() => toggleRoadmapTask(week.id, task.id)}
                          className="flex items-start gap-2 text-left flex-1"
                        >
                          {task.done ? (
                            <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="h-4.5 w-4.5 text-muted-foreground shrink-0 mt-0.5" />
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
                          className="text-[11px] font-bold text-primary hover:underline shrink-0 ml-1"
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
                  Đánh giá trình độ hiện tại (5 câu Nghe + 2 câu Nói thu âm)
                </CardTitle>
                <CardDescription>
                  Sau khi hoàn tất, AI sẽ tính điểm TOEIC Listening (/495) & Speaking (/200), chỉ ra điểm yếu và tự động cập nhật Lộ trình hiện tại cho bạn.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => setGoal("office")}
                    className={cn(
                      "p-4 rounded-2xl border text-left transition-all space-y-1",
                      goal === "office"
                        ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                        : "border-border hover:bg-accent/50"
                    )}
                  >
                    <p className="font-bold text-sm">💼 Giao tiếp công sở & đời sống (B1 → B2)</p>
                    <p className="text-xs text-muted-foreground">
                      Ưu tiên phỏng vấn, họp nhóm, gọi điện, đặt lịch và AI Role-play hàng ngày.
                    </p>
                  </button>
                  <button
                    onClick={() => setGoal("toeic")}
                    className={cn(
                      "p-4 rounded-2xl border text-left transition-all space-y-1",
                      goal === "toeic"
                        ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                        : "border-border hover:bg-accent/50"
                    )}
                  >
                    <p className="font-bold text-sm">🎯 Chứng chỉ TOEIC Listening & Speaking</p>
                    <p className="text-xs text-muted-foreground">
                      Bám sát đề thi TOEIC Part 1–4 Listening và các dạng thi TOEIC Speaking.
                    </p>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-bold text-muted-foreground">
                    Thời lượng lộ trình mục tiêu:
                  </span>
                  {([30, 60] as const).map((days) => (
                    <button
                      key={days}
                      onClick={() => setPlanDays(days)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-xs font-bold border transition-all",
                        planDays === days
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border text-muted-foreground"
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
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold flex items-center gap-2">
                  <Headphones className="h-5 w-5 text-primary" />
                  Phần 1/2: Nghe hiểu chọn đáp án (5 câu)
                </h2>
                <Progress
                  value={(Object.keys(listeningAnswers).length / PLACEMENT_LISTENING.length) * 100}
                  className="w-36"
                />
              </div>

              {PLACEMENT_LISTENING.map((q) => (
                <Card key={q.id}>
                  <CardContent className="p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="secondary">{q.partLabel}</Badge>
                      <Button
                        size="sm"
                        variant="soft"
                        onClick={() =>
                          speakText({ text: q.audioScript, accent: "en-US", rate: 0.96 })
                        }
                      >
                        <Volume2 className="h-4 w-4" />
                        Phát đoạn audio câu này
                      </Button>
                    </div>
                    <p className="text-sm font-bold">{q.question}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, idx) => {
                        const selected = listeningAnswers[q.id] === idx;
                        return (
                          <button
                            key={idx}
                            onClick={() =>
                              setListeningAnswers((prev) => ({ ...prev, [q.id]: idx }))
                            }
                            className={cn(
                              "text-left px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-all",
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
                <Button size="lg" onClick={() => setStage("speaking")} className="rounded-full px-8">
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
                Phần 2/2: Thu âm đánh giá phát âm & phản xạ (2 câu)
              </h2>

              {PLACEMENT_SPEAKING.map((item) => {
                const spoken = speakingTranscripts[item.id] || "";
                const isRec = recordingKey === item.id;
                return (
                  <Card key={item.id}>
                    <CardContent className="p-5 space-y-3">
                      <p className="text-sm font-bold text-primary">{item.promptVi}</p>
                      {item.type === "read_aloud" && (
                        <div className="rounded-2xl bg-muted/50 border border-border p-4 text-sm font-medium leading-relaxed">
                          {item.targetText}
                        </div>
                      )}
                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          variant={isRec ? "destructive" : "default"}
                          onClick={() => handleRecordPlacement(item.id, item.sampleAnswer)}
                        >
                          <Mic className="h-4 w-4" />
                          {isRec ? "Đang thu âm..." : "Thu âm trả lời"}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setSpeakingTranscripts((prev) => ({
                              ...prev,
                              [item.id]: item.sampleAnswer,
                            }))
                          }
                        >
                          Điền câu mẫu demo nhanh
                        </Button>
                      </div>
                      {spoken && (
                        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-3 text-xs text-foreground">
                          <strong className="text-emerald-700 dark:text-emerald-300">
                            Bản ghi giọng nói của bạn:{" "}
                          </strong>
                          {spoken}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}

              <div className="flex justify-between">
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
                  Chấm trình độ & Lưu Lộ trình {planDays} ngày
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
