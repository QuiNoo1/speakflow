"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  FileText,
  GraduationCap,
  Lightbulb,
  Sparkles,
  XCircle,
  Zap,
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
import { TOEIC_GRAMMAR_LESSONS } from "@/lib/toeic-reading-bank";
import { useLearnerStore } from "@/lib/learner-store";
import { cn } from "@/lib/utils";

export default function GrammarPage() {
  const { state, completeGrammarLesson } = useLearnerStore();
  const [selectedId, setSelectedId] = useState<string>(TOEIC_GRAMMAR_LESSONS[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const lesson =
    TOEIC_GRAMMAR_LESSONS.find((l) => l.id === selectedId) ||
    TOEIC_GRAMMAR_LESSONS[0];

  const completedCount = state.completedGrammarIds.length;
  const totalCount = TOEIC_GRAMMAR_LESSONS.length;
  const pct = Math.round((completedCount / Math.max(1, totalCount)) * 100);
  const isLessonDone = state.completedGrammarIds.includes(lesson.id);

  const quizDoneCount = lesson.miniQuiz.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizRightCount = lesson.miniQuiz.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Badge variant="default">Phong cách Anhngu24h + Prep</Badge>
            <Badge variant="success">6 Chuyên đề ăn điểm 80% Part 5–6</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Ngữ pháp &amp; Mẹo làm bài TOEIC cấp tốc
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Học ngắn gọn bằng công thức 1 dòng, mẹo nhận diện 5 giây và thực hành ngay Mini-Quiz 3 câu chuẩn ETS cho từng chuyên đề.
          </p>
        </div>

        <Link
          href="/reading"
          className={buttonVariants({ variant: "soft", size: "default" })}
        >
          <FileText className="h-4 w-4" />
          Thực hành ngay Part 5–7
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Mastery Progress Bar */}
      <Card className="border-primary/25 bg-gradient-to-r from-indigo-500/[0.05] via-card to-emerald-500/[0.05]">
        <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-primary" />
                Tiến độ nắm vững Ngữ pháp TOEIC cốt lõi
              </span>
              <span className="text-emerald-600 dark:text-emerald-400">
                {completedCount}/{totalCount} chuyên đề ({pct}%)
              </span>
            </div>
            <Progress value={pct} indicatorClassName="bg-emerald-500" />
          </div>
        </CardContent>
      </Card>

      {/* Main Split: 6-Topic Sidebar (4 cols) + Active Lesson & Mini-Quiz (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Topic Selector */}
        <div className="lg:col-span-4 space-y-2.5">
          {TOEIC_GRAMMAR_LESSONS.map((item) => {
            const active = item.id === lesson.id;
            const done = state.completedGrammarIds.includes(item.id);
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={cn(
                  "w-full text-left p-4 rounded-2xl border transition-all flex items-start justify-between gap-3",
                  active
                    ? "border-primary bg-primary/10 ring-1 ring-primary/30 shadow-sm"
                    : "border-border/80 bg-card hover:bg-accent/50"
                )}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-extrabold text-primary">
                      Chuyên đề {item.order}
                    </span>
                    <Badge variant="secondary" className="text-[10px]">
                      {item.targetParts}
                    </Badge>
                  </div>
                  <p className="text-sm font-bold leading-snug text-foreground">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-muted-foreground">{item.badge}</p>
                </div>
                {done && (
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Lesson Detail + Formulas + 5s Tricks + Mini Quiz */}
        <div className="lg:col-span-8 space-y-5">
          <Card className="border-primary/25">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="default">Chuyên đề {lesson.order}/6</Badge>
                  <Badge variant="warning">{lesson.badge}</Badge>
                </div>
                <Button
                  size="sm"
                  variant={isLessonDone ? "secondary" : "outline"}
                  onClick={() => completeGrammarLesson(lesson.id)}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isLessonDone ? "Đã nắm vững" : "Đánh dấu đã hiểu (+30 XP)"}
                </Button>
              </div>
              <CardTitle className="text-xl pt-1">{lesson.title}</CardTitle>
              <CardDescription>
                {lesson.englishTitle} • {lesson.frequencyNote}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="rounded-2xl bg-indigo-500/[0.06] border border-indigo-500/20 p-4 text-sm leading-relaxed text-foreground">
                <strong className="text-primary">Tư duy làm bài nhanh: </strong>
                {lesson.summaryVi}
              </div>

              {/* Core Formulas */}
              <div className="space-y-3">
                <h3 className="text-sm font-extrabold flex items-center gap-2">
                  <BookMarked className="h-4 w-4 text-primary" />
                  Công thức cốt lõi cần nhớ
                </h3>
                <div className="space-y-2.5">
                  {lesson.formulas.map((f, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-border/80 bg-muted/25 p-4 space-y-1.5"
                    >
                      <p className="text-xs font-extrabold text-primary">{f.label}</p>
                      <p className="font-mono text-xs sm:text-sm font-bold text-foreground bg-card border border-border/70 rounded-xl px-3 py-2">
                        {f.pattern}
                      </p>
                      <p className="text-xs font-semibold text-foreground pt-1">
                        Ví dụ: &ldquo;{f.exampleEn}&rdquo;
                      </p>
                      <p className="text-xs text-muted-foreground">{f.exampleVi}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5-Second Tricks */}
              <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 space-y-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                  <Zap className="h-4 w-4 text-amber-500" />
                  Mẹo nhận diện 5 giây trong phòng thi
                </h3>
                <ul className="space-y-1.5 text-xs text-amber-950 dark:text-amber-100 leading-relaxed">
                  {lesson.fiveSecondTricks.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Lightbulb className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Interactive 3-Question Mini-Quiz */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <CardTitle as="h3" className="text-base flex items-center gap-2">
                    <Sparkles className="h-4.5 w-4.5 text-primary" />
                    Mini-Quiz thực hành ngay (3 câu chuẩn ETS)
                  </CardTitle>
                  <CardDescription>
                    Bấm chọn đáp án để xem giải thích tức thì
                  </CardDescription>
                </div>
                {quizDoneCount > 0 && (
                  <Badge variant={quizRightCount === lesson.miniQuiz.length ? "success" : "default"}>
                    Đúng {quizRightCount}/{lesson.miniQuiz.length} câu
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {lesson.miniQuiz.map((q, qIdx) => {
                const picked = quizAnswers[q.id];
                const answered = picked !== undefined;
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-border/80 bg-muted/20 p-4 space-y-3"
                  >
                    <p className="text-sm font-bold leading-snug">
                      Câu {qIdx + 1}: {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isPicked = picked === oIdx;
                        const isCorrect = oIdx === q.correctIndex;
                        return (
                          <button
                            type="button"
                            key={oIdx}
                            onClick={() => {
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                              const updatedRight = lesson.miniQuiz.filter((mq) =>
                                mq.id === q.id
                                  ? oIdx === mq.correctIndex
                                  : quizAnswers[mq.id] === mq.correctIndex
                              ).length;
                              if (updatedRight === lesson.miniQuiz.length) {
                                completeGrammarLesson(lesson.id);
                              }
                            }}
                            className={cn(
                              "min-h-[42px] text-left px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all flex items-center justify-between gap-2",
                              !answered
                                ? "border-border bg-card hover:bg-accent/50"
                                : isCorrect
                                ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                : isPicked
                                ? "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                                : "border-border opacity-55"
                            )}
                          >
                            <span>
                              {String.fromCharCode(65 + oIdx)}. {opt}
                            </span>
                            {answered && isCorrect && (
                              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                            )}
                            {answered && isPicked && !isCorrect && (
                              <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="text-xs text-foreground/90 rounded-xl bg-background border border-border/70 p-2.5">
                        <strong>Giải thích:</strong> {q.explanationVi}
                      </p>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
