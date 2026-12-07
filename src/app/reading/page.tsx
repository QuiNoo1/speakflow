"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  EyeOff,
  FileText,
  Flag,
  GraduationCap,
  RotateCcw,
  Sparkles,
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
import {
  convertReadingPctTo495,
  TOEIC_READING_PASSAGES,
  TOEIC_READING_QUESTIONS,
} from "@/lib/toeic-reading-bank";
import { useLearnerStore } from "@/lib/learner-store";
import { cn, formatTime } from "@/lib/utils";

type PartChoice = "all" | 5 | 6 | 7;
type PracticeMode = "instant" | "timed";

const TIME_OPTIONS = [10, 20, 30];

export default function ReadingPage() {
  const { state, recordReadingSession, addMistakes } = useLearnerStore();

  const [selectedPart, setSelectedPart] = useState<PartChoice>("all");
  const [practiceMode, setPracticeMode] = useState<PracticeMode>("instant");
  const [timeMinutes, setTimeMinutes] = useState<number>(20);
  const [stage, setStage] = useState<"setup" | "active" | "result">("setup");

  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [eliminatedMap, setEliminatedMap] = useState<Record<string, number[]>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(1200);
  const [savedMistakeCount, setSavedMistakeCount] = useState<number>(0);

  const activeQuestions = useMemo(() => {
    if (selectedPart === "all") return TOEIC_READING_QUESTIONS;
    return TOEIC_READING_QUESTIONS.filter((q) => q.part === selectedPart);
  }, [selectedPart]);

  const currentQuestion = activeQuestions[currentIdx] || activeQuestions[0];
  const currentPassage = currentQuestion?.passageId
    ? TOEIC_READING_PASSAGES.find((p) => p.id === currentQuestion.passageId) || null
    : null;

  useEffect(() => {
    if (stage !== "active" || practiceMode !== "timed") return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [stage, practiceMode]);

  const handleStart = () => {
    setAnswers({});
    setFlaggedIds({});
    setEliminatedMap({});
    setCurrentIdx(0);
    setSavedMistakeCount(0);
    setSecondsLeft(timeMinutes * 60);
    setStage("active");
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const toggleEliminate = (qId: string, optIdx: number) => {
    setEliminatedMap((prev) => {
      const curr = prev[qId] || [];
      const next = curr.includes(optIdx)
        ? curr.filter((i) => i !== optIdx)
        : [...curr, optIdx];
      return { ...prev, [qId]: next };
    });
  };

  const handleSubmit = () => {
    const rightCount = activeQuestions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const accuracyPct = Math.round(
      (rightCount / Math.max(1, activeQuestions.length)) * 100
    );

    const wrongItems = activeQuestions
      .filter((q) => answers[q.id] !== q.correctIndex)
      .map((q) => {
        const passage = q.passageId
          ? TOEIC_READING_PASSAGES.find((p) => p.id === q.passageId)
          : undefined;
        return {
          id: `reading-${q.id}`,
          source: `Luyện Đọc ${selectedPart === "all" ? "Part 5–7" : `Part ${selectedPart}`}`,
          skill: "reading" as const,
          partLabel: q.partLabel,
          topicTag: q.grammarTag,
          question: q.question,
          passageSnippet: passage
            ? `${passage.title}: ${passage.body.slice(0, 260)}...`
            : undefined,
          options: q.options,
          userPickedIndex: answers[q.id] ?? null,
          correctIndex: q.correctIndex,
          explanationVi: q.explanationVi,
        };
      });

    if (wrongItems.length > 0) {
      addMistakes(wrongItems);
    }
    setSavedMistakeCount(wrongItems.length);

    recordReadingSession({
      accuracyPct,
      answeredIds: activeQuestions.map((q) => q.id),
      xp: Math.max(30, rightCount * 5),
    });

    setStage("result");
  };

  const answeredCount = activeQuestions.filter(
    (q) => answers[q.id] !== undefined
  ).length;

  const resultStats = useMemo(() => {
    const rightCount = activeQuestions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const accuracyPct = Math.round(
      (rightCount / Math.max(1, activeQuestions.length)) * 100
    );
    const est495 = convertReadingPctTo495(accuracyPct);

    const byTag = new Map<string, { right: number; total: number }>();
    activeQuestions.forEach((q) => {
      const entry = byTag.get(q.grammarTag) || { right: 0, total: 0 };
      entry.total += 1;
      if (answers[q.id] === q.correctIndex) entry.right += 1;
      byTag.set(q.grammarTag, entry);
    });

    return {
      rightCount,
      total: activeQuestions.length,
      accuracyPct,
      est495,
      tagBreakdown: Array.from(byTag.entries()).map(([tag, v]) => ({
        tag,
        right: v.right,
        total: v.total,
        pct: Math.round((v.right / Math.max(1, v.total)) * 100),
      })),
    };
  }, [activeQuestions, answers]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Badge variant="default">Phòng Luyện Đọc chuẩn STUDY4 &amp; Prep</Badge>
            <Badge variant="success">
              Reading hiện tại: {state.roadmap.estimatedReading495}/495
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Luyện Đọc TOEIC Part 5, 6 &amp; 7
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Chọn luyện theo từng Part hoặc tổng hợp 30 câu. Hỗ trợ chia đôi màn hình cho bài đọc, gắn cờ phân vân, gạch loại trừ đáp án và tự động lưu câu sai.
          </p>
        </div>

        {stage === "active" && (
          <div className="flex items-center gap-2 flex-wrap">
            {practiceMode === "timed" && (
              <div className="inline-flex items-center gap-1.5 rounded-2xl border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-extrabold text-primary">
                <Clock className="h-4 w-4" />
                {formatTime(secondsLeft)}
              </div>
            )}
            <Button size="default" variant="secondary" onClick={handleSubmit}>
              <Sparkles className="h-4 w-4" />
              Nộp bài ({answeredCount}/{activeQuestions.length})
            </Button>
          </div>
        )}
      </div>

      {/* SETUP VIEW (STUDY4 Practice Zone style) */}
      {stage === "setup" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Card className="lg:col-span-8 border-primary/25">
            <CardHeader>
              <CardTitle className="text-lg">
                1. Chọn Part muốn luyện tập (Practice by Part)
              </CardTitle>
              <CardDescription>
                Luyện từng Part để xử lý đúng lỗ hổng, hoặc làm trọn bộ 30 câu để ước tính điểm TOEIC Reading (/495)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    {
                      id: "all" as const,
                      title: "Tổng hợp Part 5–6–7 (30 câu)",
                      desc: "Đủ cả 3 phần Reading ETS — quy đổi chuẩn thang 495 điểm.",
                      badge: "Khuyên dùng",
                    },
                    {
                      id: 5 as const,
                      title: "Part 5 • Hoàn thành câu (12 câu)",
                      desc: "Từ loại, thì động từ, giới từ vs. liên từ, bị động, đảo ngữ.",
                      badge: "Ngữ pháp lõi",
                    },
                    {
                      id: 6 as const,
                      title: "Part 6 • Điền đoạn văn (2 bài • 8 câu)",
                      desc: "Email nội bộ & thông báo bảo trì, có câu điền cả câu mới.",
                      badge: "Split-screen",
                    },
                    {
                      id: 7 as const,
                      title: "Part 7 • Đọc hiểu (3 bài • 10 câu)",
                      desc: "Gồm 2 đoạn đơn + 1 đoạn kép (Email + Hóa đơn đối chiếu).",
                      badge: "Đoạn đơn & kép",
                    },
                  ] as const
                ).map((item) => {
                  const active = selectedPart === item.id;
                  return (
                    <button
                      type="button"
                      key={String(item.id)}
                      onClick={() => setSelectedPart(item.id)}
                      className={cn(
                        "text-left p-4 rounded-2xl border transition-all space-y-1.5",
                        active
                          ? "border-primary bg-primary/10 ring-1 ring-primary/30 shadow-sm"
                          : "border-border/80 bg-card hover:bg-accent/50"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm text-foreground">
                          {item.title}
                        </span>
                        <Badge variant={active ? "default" : "secondary"}>
                          {item.badge}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Mode & Timer */}
              <div className="space-y-3 pt-2 border-t border-border/60">
                <p className="text-xs font-bold text-foreground">
                  2. Chọn chế độ học / phòng thi
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPracticeMode("instant")}
                    className={cn(
                      "p-3.5 rounded-2xl border text-left transition-all",
                      practiceMode === "instant"
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-border hover:bg-accent/40"
                    )}
                  >
                    <p className="text-sm font-bold">
                      Học ngay (Chữa đáp án tức thì)
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Chọn xong hiện giải thích ngữ pháp &amp; trích dẫn ngay lập tức — phù hợp ôn kiến thức mới.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPracticeMode("timed")}
                    className={cn(
                      "p-3.5 rounded-2xl border text-left transition-all",
                      practiceMode === "timed"
                        ? "border-primary bg-primary/10"
                        : "border-border hover:bg-accent/40"
                    )}
                  >
                    <p className="text-sm font-bold">
                      Phòng thi bấm giờ (Chuẩn STUDY4)
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Làm liên tục có đồng hồ đếm ngược, gắn cờ phân vân và xem phân tích chi tiết sau khi nộp.
                    </p>
                  </button>
                </div>

                {practiceMode === "timed" && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-xs font-bold text-muted-foreground">
                      Giới hạn thời gian:
                    </span>
                    {TIME_OPTIONS.map((m) => (
                      <button
                        type="button"
                        key={m}
                        onClick={() => setTimeMinutes(m)}
                        className={cn(
                          "min-h-[34px] px-3.5 py-1 rounded-xl text-xs font-bold border",
                          timeMinutes === m
                            ? "bg-primary text-primary-foreground border-primary"
                            : "border-border text-muted-foreground"
                        )}
                      >
                        {m} phút
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button size="lg" onClick={handleStart} className="rounded-full px-8">
                  <FileText className="h-4.5 w-4.5" />
                  Bắt đầu luyện Reading ({activeQuestions.length} câu)
                </Button>
                <Link
                  href="/grammar"
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  <GraduationCap className="h-4.5 w-4.5 text-primary" />
                  Xem nhanh 6 bài Ngữ pháp trước
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Right: Quick Tips & Current Progress */}
          <Card className="lg:col-span-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <BookOpen className="h-4.5 w-4.5 text-primary" />
                Mẹo làm Reading đạt 400+/495
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs text-muted-foreground leading-relaxed">
              <div className="rounded-xl bg-muted/45 p-3 space-y-1">
                <p className="font-bold text-foreground">Part 5 — Tối đa 20 giây/câu</p>
                <p>Nhìn 4 đáp án trước: cùng gốc từ → áp mẹo Từ loại; khác nghĩa → đọc nhanh ngữ cảnh.</p>
              </div>
              <div className="rounded-xl bg-muted/45 p-3 space-y-1">
                <p className="font-bold text-foreground">Part 6 — Đọc câu trước &amp; sau</p>
                <p>Với câu điền cả câu, luôn đọc câu liền trước và liền sau chỗ trống để bắt mạch liên kết.</p>
              </div>
              <div className="rounded-xl bg-muted/45 p-3 space-y-1">
                <p className="font-bold text-foreground">Part 7 — Đọc câu hỏi trước</p>
                <p>Gạch bỏ đáp án sai bằng nút loại trừ (biểu tượng mắt) và gắn cờ câu khó để quay lại sau.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ACTIVE EXAM ROOM */}
      {stage === "active" && currentQuestion && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Main Workspace (Left 9 cols): Split-screen if passage exists */}
          <div className="lg:col-span-9 space-y-4">
            <div
              className={cn(
                "grid grid-cols-1 gap-4 items-start",
                currentPassage ? "xl:grid-cols-12" : ""
              )}
            >
              {/* Passage Panel for Part 6 & Part 7 */}
              {currentPassage && (
                <Card className="xl:col-span-6 border-indigo-500/25">
                  <CardHeader className="pb-2 border-b border-border/60 bg-muted/25">
                    <Badge variant="secondary" className="w-fit mb-1">
                      {currentPassage.passageType}
                    </Badge>
                    <CardTitle as="h2" className="text-base">
                      {currentPassage.title}
                    </CardTitle>
                    {currentPassage.subtitle && (
                      <CardDescription className="text-xs">
                        {currentPassage.subtitle}
                      </CardDescription>
                    )}
                  </CardHeader>
                  <CardContent className="p-4 sm:p-5 space-y-4 max-h-[540px] overflow-y-auto text-sm leading-relaxed whitespace-pre-line">
                    <p className="text-foreground/95">{currentPassage.body}</p>
                    {currentPassage.secondTitle && currentPassage.secondBody && (
                      <div className="pt-4 border-t border-dashed border-border space-y-2">
                        <p className="font-extrabold text-primary text-sm">
                          {currentPassage.secondTitle}
                        </p>
                        <p className="text-foreground/95">
                          {currentPassage.secondBody}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Question Card */}
              <Card className={currentPassage ? "xl:col-span-6" : ""}>
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="default">
                        Câu {currentIdx + 1}/{activeQuestions.length}
                      </Badge>
                      <Badge variant="secondary">{currentQuestion.partLabel}</Badge>
                      <Badge variant="warning">{currentQuestion.grammarTag}</Badge>
                    </div>
                    <Button
                      size="sm"
                      variant={flaggedIds[currentQuestion.id] ? "default" : "outline"}
                      onClick={() => toggleFlag(currentQuestion.id)}
                    >
                      <Flag className="h-3.5 w-3.5" />
                      {flaggedIds[currentQuestion.id] ? "Đã gắn cờ" : "Gắn cờ"}
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm sm:text-base font-bold leading-relaxed text-foreground">
                    {currentQuestion.question}
                  </p>

                  <div className="space-y-2">
                    {currentQuestion.options.map((opt, oIdx) => {
                      const picked = answers[currentQuestion.id];
                      const isPicked = picked === oIdx;
                      const isCorrect = oIdx === currentQuestion.correctIndex;
                      const isEliminated = (
                        eliminatedMap[currentQuestion.id] || []
                      ).includes(oIdx);
                      const showInstantResult =
                        practiceMode === "instant" && picked !== undefined;

                      return (
                        <div key={oIdx} className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                [currentQuestion.id]: oIdx,
                              }))
                            }
                            className={cn(
                              "flex-1 min-h-[46px] text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-center justify-between gap-2",
                              showInstantResult
                                ? isCorrect
                                  ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold"
                                  : isPicked
                                  ? "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300 font-bold"
                                  : "border-border opacity-60"
                                : isPicked
                                ? "border-primary bg-primary/10 text-primary font-bold"
                                : "border-border hover:bg-accent/50",
                              isEliminated && !isPicked && "line-through opacity-45"
                            )}
                          >
                            <span>
                              {String.fromCharCode(65 + oIdx)}. {opt}
                            </span>
                            {showInstantResult && isCorrect && (
                              <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                            )}
                            {showInstantResult && isPicked && !isCorrect && (
                              <XCircle className="h-4.5 w-4.5 text-rose-500 shrink-0" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleEliminate(currentQuestion.id, oIdx)}
                            aria-label={`Loại trừ đáp án ${String.fromCharCode(65 + oIdx)}`}
                            title="Gạch bỏ đáp án loại trừ"
                            className={cn(
                              "h-10 w-10 rounded-xl border inline-flex items-center justify-center shrink-0 transition-colors",
                              isEliminated
                                ? "border-rose-500/40 bg-rose-500/10 text-rose-600"
                                : "border-border text-muted-foreground hover:text-foreground hover:bg-accent"
                            )}
                          >
                            <EyeOff className="h-4 w-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Instant Check Detailed Explanation (Prep style) */}
                  {practiceMode === "instant" &&
                    answers[currentQuestion.id] !== undefined && (
                      <div className="rounded-2xl border border-indigo-500/25 bg-indigo-500/[0.05] p-4 space-y-2 text-xs">
                        <p className="font-bold text-primary">
                          Giải thích chi tiết ({currentQuestion.grammarTag}):
                        </p>
                        <p className="text-foreground/90 leading-relaxed">
                          {currentQuestion.explanationVi}
                        </p>
                        {currentQuestion.evidenceQuote && (
                          <p className="rounded-xl bg-background/80 border border-border px-3 py-2 italic text-muted-foreground">
                            <strong className="not-italic text-foreground">
                              Dẫn chứng trong bài:{" "}
                            </strong>
                            &ldquo;{currentQuestion.evidenceQuote}&rdquo;
                          </p>
                        )}
                      </div>
                    )}

                  {/* Prev / Next Navigation */}
                  <div className="flex items-center justify-between pt-2 border-t border-border/60">
                    <Button
                      variant="outline"
                      disabled={currentIdx === 0}
                      onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Câu trước
                    </Button>

                    {currentIdx < activeQuestions.length - 1 ? (
                      <Button
                        onClick={() =>
                          setCurrentIdx((i) =>
                            Math.min(activeQuestions.length - 1, i + 1)
                          )
                        }
                      >
                        Câu tiếp theo
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button variant="secondary" onClick={handleSubmit}>
                        <Sparkles className="h-4 w-4" />
                        Nộp bài &amp; Xem phân tích
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Question Palette Sidebar (Right 3 cols — STUDY4 signature!) */}
          <Card className="lg:col-span-3 lg:sticky lg:top-20">
            <CardHeader className="pb-3">
              <CardTitle as="h3" className="text-sm">
                Phiếu câu hỏi ({answeredCount}/{activeQuestions.length})
              </CardTitle>
              <Progress
                value={(answeredCount / Math.max(1, activeQuestions.length)) * 100}
                indicatorClassName="bg-emerald-500"
              />
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-5 gap-1.5">
                {activeQuestions.map((q, idx) => {
                  const isCurrent = idx === currentIdx;
                  const isAnswered = answers[q.id] !== undefined;
                  const isFlagged = Boolean(flaggedIds[q.id]);
                  const isInstantRight =
                    practiceMode === "instant" &&
                    isAnswered &&
                    answers[q.id] === q.correctIndex;
                  const isInstantWrong =
                    practiceMode === "instant" &&
                    isAnswered &&
                    answers[q.id] !== q.correctIndex;

                  return (
                    <button
                      type="button"
                      key={q.id}
                      onClick={() => setCurrentIdx(idx)}
                      aria-label={`Đi tới câu ${idx + 1}`}
                      className={cn(
                        "relative h-9 rounded-lg text-xs font-bold border transition-all",
                        isCurrent && "ring-2 ring-primary ring-offset-1",
                        isInstantRight
                          ? "bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300"
                          : isInstantWrong
                          ? "bg-rose-500/20 border-rose-500 text-rose-700 dark:text-rose-300"
                          : isAnswered
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-card border-border text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {idx + 1}
                      {isFlagged && (
                        <span
                          className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-500 border border-card"
                          title="Đã gắn cờ"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-2 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-sm bg-primary" /> Đã làm
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Gắn cờ
                </span>
              </div>

              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => setStage("setup")}
              >
                Đổi Part luyện tập
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* RESULT & DEEP ANALYTICS VIEW */}
      {stage === "result" && (
        <div className="space-y-6">
          <Card className="border-emerald-500/35 bg-gradient-to-br from-indigo-500/[0.06] via-card to-emerald-500/[0.07]">
            <CardContent className="p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <Badge variant="success">
                    Đã cập nhật điểm TOEIC Reading lên Dashboard!
                  </Badge>
                  <h2 className="text-2xl font-extrabold">
                    Kết quả Luyện Đọc: {resultStats.rightCount}/{resultStats.total} câu đúng ({resultStats.accuracyPct}%)
                  </h2>
                  {savedMistakeCount > 0 && (
                    <p className="text-xs sm:text-sm text-amber-700 dark:text-amber-300 font-semibold flex items-center gap-1.5">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      Đã tự động lưu {savedMistakeCount} câu làm sai vào Sổ tay câu sai để bạn ôn lại!
                    </p>
                  )}
                </div>

                <div className="rounded-2xl bg-card border border-emerald-500/35 px-6 py-3 text-center">
                  <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    TOEIC Reading ước tính
                  </p>
                  <p className="text-3xl font-extrabold mt-0.5">
                    {resultStats.est495}
                    <span className="text-xs text-muted-foreground">/495</span>
                  </p>
                </div>
              </div>

              {/* Grammar / Skill Tag Breakdown (STUDY4 Analytics style) */}
              <div className="space-y-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
                  Phân tích độ chính xác theo từng dạng câu hỏi
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {resultStats.tagBreakdown.map((item) => (
                    <div
                      key={item.tag}
                      className="rounded-xl border border-border/80 bg-card p-3 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="truncate">{item.tag}</span>
                        <span
                          className={
                            item.pct >= 75
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-amber-600 dark:text-amber-400"
                          }
                        >
                          {item.right}/{item.total} ({item.pct}%)
                        </span>
                      </div>
                      <Progress
                        value={item.pct}
                        indicatorClassName={
                          item.pct >= 75 ? "bg-emerald-500" : "bg-amber-500"
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button onClick={handleStart}>
                  <RotateCcw className="h-4 w-4" />
                  Làm lại bài này
                </Button>
                <Button variant="outline" onClick={() => setStage("setup")}>
                  Chọn Part khác
                </Button>
                {savedMistakeCount > 0 && (
                  <Link
                    href="/mistakes"
                    className={buttonVariants({ variant: "secondary" })}
                  >
                    Mở Sổ tay câu sai ({savedMistakeCount} câu mới)
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Detailed Answer Key */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Chữa đáp án chi tiết từng câu ({activeQuestions.length} câu)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeQuestions.map((q, idx) => {
                const picked = answers[q.id];
                const isRight = picked === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className={cn(
                      "rounded-2xl border p-4 space-y-2 text-xs",
                      isRight
                        ? "border-emerald-500/30 bg-emerald-500/[0.03]"
                        : "border-rose-500/30 bg-rose-500/[0.04]"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-bold text-foreground">
                        Câu {idx + 1} ({q.partLabel} • {q.grammarTag}): {q.question}
                      </p>
                      {isRight ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                      )}
                    </div>
                    {!isRight && (
                      <p className="text-rose-600 dark:text-rose-400 font-semibold">
                        Bạn chọn:{" "}
                        {picked === undefined
                          ? "Chưa trả lời"
                          : `${String.fromCharCode(65 + picked)}. ${q.options[picked]}`}
                      </p>
                    )}
                    <p className="text-emerald-700 dark:text-emerald-300 font-bold">
                      Đáp án đúng: {String.fromCharCode(65 + q.correctIndex)}.{" "}
                      {q.options[q.correctIndex]}
                    </p>
                    <p className="text-foreground/90">{q.explanationVi}</p>
                    {q.evidenceQuote && (
                      <p className="italic text-muted-foreground">
                        Dẫn chứng: &ldquo;{q.evidenceQuote}&rdquo;
                      </p>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
