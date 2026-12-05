"use client";

import React, { useState } from "react";
import {
  BookOpen,
  CalendarClock,
  Image as ImageIcon,
  Lightbulb,
  MessageCircleQuestion,
  MessageSquareQuote,
  Mic,
  Scale,
  Volume2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AudioRecorderWaveform } from "@/components/speaking/AudioRecorderWaveform";
import { PronunciationResultPanel } from "@/components/speaking/PronunciationResultPanel";
import { SPEAKING_EXERCISES } from "@/lib/mock-data";
import { useLearnerStore } from "@/lib/learner-store";
import { speakText } from "@/lib/speech";
import type { PronunciationAssessmentResult, SpeakingExerciseType } from "@/types";
import { cn } from "@/lib/utils";

type FilterGroup = "all" | "part12" | "part35" | "part6";

const FILTER_TABS: { id: FilterGroup; label: string }[] = [
  { id: "all", label: "Tất cả (Q1–Q11)" },
  { id: "part12", label: "Q1–4: Đọc & Mô tả tranh" },
  { id: "part35", label: "Q5–10: Hỏi đáp, Lịch & Giải pháp" },
  { id: "part6", label: "Q11: Nêu quan điểm" },
];

export default function SpeakingPage() {
  const { state, recordPracticeActivity } = useLearnerStore();
  const [filterGroup, setFilterGroup] = useState<FilterGroup>("all");
  const [selectedId, setSelectedId] = useState<string>(SPEAKING_EXERCISES[0].id);
  const [showSampleText, setShowSampleText] = useState<boolean>(true);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [result, setResult] = useState<PronunciationAssessmentResult | null>(null);
  const [evalError, setEvalError] = useState<string | null>(null);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);

  const visibleExercises = SPEAKING_EXERCISES.filter((ex) => {
    if (filterGroup === "all") return true;
    if (filterGroup === "part12") {
      return ex.type === "read_aloud" || ex.type === "describe_picture";
    }
    if (filterGroup === "part35") {
      return (
        ex.type === "respond_question" ||
        ex.type === "respond_info" ||
        ex.type === "propose_solution"
      );
    }
    return ex.type === "express_opinion";
  });

  const exercise =
    visibleExercises.find((e) => e.id === selectedId) ||
    visibleExercises[0] ||
    SPEAKING_EXERCISES[0];

  const handleSelectExercise = (id: string) => {
    setSelectedId(id);
    setResult(null);
    setEvalError(null);
    setRecordedAudioUrl(null);
  };

  const handleEvaluate = async (payload: {
    transcript: string;
    durationSeconds: number;
    audioUrl: string | null;
    audioBase64?: string | null;
    audioMimeType?: string | null;
  }) => {
    setIsEvaluating(true);
    setEvalError(null);
    setRecordedAudioUrl(payload.audioUrl);

    try {
      const response = await fetch("/api/pronunciation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceText: exercise.referenceText,
          transcript: payload.transcript,
          durationSeconds: payload.durationSeconds,
          mode: exercise.type === "read_aloud" ? "scripted" : "auto",
          audioBase64: payload.audioBase64 || null,
          audioMimeType: payload.audioMimeType || null,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        const res = data as PronunciationAssessmentResult;
        setResult(res);
        recordPracticeActivity({
          xp: 45,
          speakingMinutes: Math.max(1, Math.round(payload.durationSeconds / 30)),
          pronunciationScore: res.accuracyScore,
          fluencyScore: res.fluencyScore,
        });
      } else {
        setEvalError(data?.error || "Không thể chấm phát âm lúc này.");
      }
    } catch {
      setEvalError("Lỗi kết nối tới máy chủ chấm phát âm.");
    } finally {
      setIsEvaluating(false);
    }
  };

  const getTypeIcon = (type: SpeakingExerciseType) => {
    if (type === "describe_picture") return ImageIcon;
    if (type === "read_aloud") return BookOpen;
    if (type === "respond_info") return CalendarClock;
    if (type === "propose_solution") return Scale;
    if (type === "express_opinion") return MessageSquareQuote;
    return MessageCircleQuestion;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Badge variant="default">Đủ 6 phần TOEIC Speaking (Q1–Q11)</Badge>
            <Badge variant="success">AI Chấm IPA từng từ + Nâng cấp B2</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Luyện Nói có hướng dẫn &amp; AI Chấm phát âm
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Luyện đầy đủ Read Aloud, Mô tả tranh, Trả lời câu hỏi, Đọc bảng lịch trình Q8–10, Đề xuất giải pháp và Nêu quan điểm Q11 chuẩn ETS.
          </p>
        </div>
      </div>

      {/* Part Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {FILTER_TABS.map((tab) => (
          <button
            type="button"
            key={tab.id}
            onClick={() => setFilterGroup(tab.id)}
            className={cn(
              "min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all",
              filterGroup === tab.id
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-card border-border text-muted-foreground hover:text-foreground"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Exercise Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {visibleExercises.map((ex) => {
          const Icon = getTypeIcon(ex.type);
          const active = ex.id === exercise.id;
          return (
            <button
              type="button"
              key={ex.id}
              onClick={() => handleSelectExercise(ex.id)}
              className={cn(
                "text-left p-4 rounded-2xl border transition-all flex items-start gap-3",
                active
                  ? "border-primary bg-primary/10 shadow-sm ring-1 ring-primary/30"
                  : "border-border/80 bg-card hover:bg-accent/50"
              )}
            >
              <div
                className={cn(
                  "h-10 w-10 rounded-xl flex items-center justify-center shrink-0",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold text-primary">{ex.badge}</p>
                <p className="text-sm font-bold leading-snug mt-0.5 line-clamp-2">
                  {ex.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Chuẩn bị {ex.prepSeconds}s • Nói {ex.speakSeconds}s
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main 2-Column Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Exercise Prompt, Picture / Schedule Table / Text & Key Vocab */}
        <div className="lg:col-span-5 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <Badge variant="secondary">{exercise.toeicPart}</Badge>
                <Button
                  size="sm"
                  variant="soft"
                  onClick={() =>
                    speakText({
                      text: exercise.modelSampleAnswer,
                      accent: state.profile.defaultAccent,
                      rate: 0.96,
                    })
                  }
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Nghe bài mẫu
                </Button>
              </div>
              <CardTitle className="text-lg pt-1">{exercise.title}</CardTitle>
              <CardDescription>{exercise.vietnameseTitle}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Picture for Describe a Picture */}
              {exercise.imageUrl && (
                <div className="overflow-hidden rounded-2xl border border-border bg-muted/30">
                  <img
                    src={exercise.imageUrl}
                    alt={exercise.imageCaption || exercise.title}
                    className="w-full h-auto object-cover"
                  />
                  {exercise.imageCaption && (
                    <p className="text-xs text-muted-foreground px-3.5 py-2 border-t border-border/60">
                      {exercise.imageCaption}
                    </p>
                  )}
                </div>
              )}

              {/* Structured Info Table for TOEIC Q8-10 */}
              {exercise.infoTable && (
                <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/[0.04] p-4 space-y-2.5">
                  <div>
                    <p className="text-sm font-extrabold text-primary">
                      {exercise.infoTable.title}
                    </p>
                    {exercise.infoTable.subtitle && (
                      <p className="text-xs text-muted-foreground">
                        {exercise.infoTable.subtitle}
                      </p>
                    )}
                  </div>
                  <div className="divide-y divide-border/70 text-xs">
                    {exercise.infoTable.rows.map((row, idx) => (
                      <div key={idx} className="py-2 space-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono font-bold text-primary">
                            {row.time}
                          </span>
                          <span className="font-bold text-foreground">
                            {row.event}
                          </span>
                        </div>
                        <p className="text-muted-foreground">{row.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* English Prompt */}
              <div className="rounded-2xl bg-muted/45 border border-border/70 p-3.5 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  Yêu cầu bài nói
                </p>
                <p className="text-sm font-medium text-foreground leading-relaxed">
                  {exercise.prompt}
                </p>
              </div>

              {/* Guided Reference Script Toggle */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-foreground">
                    {exercise.type === "read_aloud"
                      ? "Đoạn văn cần đọc to:"
                      : "Gợi ý câu trả lời chuẩn B1+/B2 (có thể đọc theo để chấm IPA):"}
                  </span>
                  {exercise.type !== "read_aloud" && (
                    <button
                      type="button"
                      onClick={() => setShowSampleText((v) => !v)}
                      className="text-xs font-semibold text-primary hover:underline shrink-0"
                    >
                      {showSampleText ? "Ẩn gợi ý" : "Hiện gợi ý"}
                    </button>
                  )}
                </div>

                {(showSampleText || exercise.type === "read_aloud") && (
                  <div className="rounded-2xl border border-indigo-500/25 bg-indigo-500/[0.04] p-4 text-sm font-medium leading-relaxed text-foreground">
                    {exercise.referenceText}
                  </div>
                )}
              </div>

              {/* Vietnamese Coaching Tip */}
              <div className="rounded-2xl bg-amber-500/10 border border-amber-500/25 p-3.5 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                <Lightbulb className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{exercise.vietnameseHint}</span>
              </div>

              {/* Key Vocabulary Chips */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-muted-foreground">
                  Từ khóa trọng tâm (bấm để nghe phát âm):
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {exercise.keyVocabulary.map((kv) => (
                    <button
                      type="button"
                      key={kv.word}
                      onClick={() =>
                        speakText({
                          text: kv.word,
                          accent: state.profile.defaultAccent,
                          rate: 0.9,
                        })
                      }
                      className="flex items-center justify-between gap-2 rounded-xl border border-border/80 bg-background hover:border-primary/40 hover:bg-accent/50 px-3 py-2.5 text-left transition-all"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-foreground truncate">
                          {kv.word}
                        </p>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {kv.ipa} • {kv.meaning}
                        </p>
                      </div>
                      <Volume2 className="h-3.5 w-3.5 text-primary shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Waveform Recorder + AI Pronunciation Assessment Output */}
        <div className="lg:col-span-7 space-y-5">
          <AudioRecorderWaveform
            exerciseId={exercise.id}
            prepSeconds={exercise.prepSeconds}
            speakSeconds={exercise.speakSeconds}
            demoSampleTranscript={exercise.referenceText}
            isEvaluating={isEvaluating}
            onCompleteRecording={handleEvaluate}
          />

          {evalError && (
            <div className="rounded-2xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-700 dark:text-rose-300">
              {evalError}
            </div>
          )}

          {result ? (
            <PronunciationResultPanel
              result={result}
              modelAudioText={exercise.modelSampleAnswer}
              recordedAudioUrl={recordedAudioUrl}
            />
          ) : (
            <Card className="border-dashed border-2 border-border/90 bg-muted/15">
              <CardContent className="p-8 text-center space-y-3">
                <div className="mx-auto h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <Mic className="h-6 w-6" />
                </div>
                <h2 className="font-bold text-base">
                  Sẵn sàng phân tích phát âm chi tiết theo từng từ (+45 XP)
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                  Bấm <strong>&ldquo;Bắt đầu thu âm ngay&rdquo;</strong> để đọc bằng micro của bạn, hoặc bấm{" "}
                  <strong>&ldquo;Thử chấm AI mẫu&rdquo;</strong> để xem ngay bảng điểm 100, tô màu Xanh/Vàng/Đỏ từng từ, hướng dẫn khẩu hình miệng IPA và gợi ý nâng cấp câu B2.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
