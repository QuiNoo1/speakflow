"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Gauge,
  Info,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnswerPolisherCard } from "./AnswerPolisherCard";
import { speakText } from "@/lib/speech";
import type { PronunciationAssessmentResult, WordAssessment } from "@/types";
import { cn } from "@/lib/utils";

interface PronunciationResultPanelProps {
  result: PronunciationAssessmentResult;
  modelAudioText: string;
  recordedAudioUrl: string | null;
}

export function PronunciationResultPanel({
  result,
  modelAudioText,
  recordedAudioUrl,
}: PronunciationResultPanelProps) {
  const firstNeedsFocus =
    result.words.find((w) => w.status === "error") ||
    result.words.find((w) => w.status === "warning") ||
    result.words[0];

  const [selectedWord, setSelectedWord] = useState<WordAssessment | null>(
    firstNeedsFocus || null
  );

  const scoreColor =
    result.overallScore >= 85
      ? "text-emerald-600 dark:text-emerald-400"
      : result.overallScore >= 70
      ? "text-amber-600 dark:text-amber-400"
      : "text-rose-600 dark:text-rose-400";

  const ringStroke =
    result.overallScore >= 85
      ? "#10b981"
      : result.overallScore >= 70
      ? "#f59e0b"
      : "#f43f5e";

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (result.overallScore / 100) * circumference;

  const correctCount = result.words.filter((w) => w.status === "correct").length;
  const warningCount = result.words.filter((w) => w.status === "warning").length;
  const errorCount = result.words.filter((w) => w.status === "error").length;

  return (
    <div className="space-y-5">
      {/* Main Score Overview + 4 Sub-Metrics */}
      <Card className="overflow-hidden border-primary/25">
        <CardHeader className="bg-gradient-to-r from-indigo-500/[0.06] via-violet-500/[0.06] to-emerald-500/[0.06] border-b border-border/60">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Kết quả AI Chấm điểm Phát âm
              </CardTitle>
              <CardDescription className="mt-0.5">{result.summaryFeedback}</CardDescription>
            </div>
            <Badge
              variant={
                result.source === "gemini-audio" || result.source === "gemini"
                  ? "success"
                  : "default"
              }
            >
              {result.source === "gemini-audio"
                ? "🎙️ Gemini Audio AI (Nghe trực tiếp)"
                : result.source === "gemini"
                ? "✨ Gemini AI Live"
                : "⚡ AI Phonetic Engine"}
            </Badge>
          </div>
          {result.source === "gemini-audio" && result.transcript && (
            <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-3 py-1.5">
              <strong>AI nghe được từ file ghi âm:</strong> &ldquo;{result.transcript}&rdquo;
            </p>
          )}
        </CardHeader>

        <CardContent className="p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Circular Score Ring */}
            <div className="md:col-span-4 flex flex-col items-center justify-center">
              <div className="relative h-32 w-32 flex items-center justify-center">
                <svg className="h-32 w-32 -rotate-90" viewBox="0 0 104 104">
                  <circle
                    cx="52"
                    cy="52"
                    r={radius}
                    fill="none"
                    stroke="hsl(var(--muted))"
                    strokeWidth="9"
                  />
                  <circle
                    cx="52"
                    cy="52"
                    r={radius}
                    fill="none"
                    stroke={ringStroke}
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={cn("text-3xl font-extrabold leading-none", scoreColor)}>
                    {result.overallScore}
                  </span>
                  <span className="text-[11px] font-semibold text-muted-foreground mt-1">
                    / 100 điểm
                  </span>
                </div>
              </div>
              <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                <Gauge className="h-3.5 w-3.5 text-primary" />
                <span>
                  {result.speedWpm} từ/phút •{" "}
                  <strong className="text-foreground">{result.speedLabel}</strong>
                </span>
              </div>
            </div>

            {/* 4 Criteria Breakdown */}
            <div className="md:col-span-8 grid grid-cols-2 gap-3">
              {[
                { label: "Độ chính xác từng từ", score: result.accuracyScore, color: "bg-indigo-500" },
                { label: "Trọng âm (Word Stress)", score: result.stressScore, color: "bg-violet-500" },
                { label: "Ngữ điệu (Intonation)", score: result.intonationScore, color: "bg-sky-500" },
                { label: "Độ trôi chảy (Fluency)", score: result.fluencyScore, color: "bg-emerald-500" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-border/70 bg-muted/30 p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-muted-foreground">{m.label}</span>
                    <span className="font-extrabold text-sm text-foreground">{m.score}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className={cn("h-full rounded-full transition-all duration-500", m.color)}
                      style={{ width: `${m.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compare Voice Bar: Model Voice vs User Recording */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/70 bg-muted/30 p-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant="default"
                onClick={() => speakText({ text: modelAudioText, accent: "en-US", rate: 0.98 })}
              >
                <Volume2 className="h-4 w-4" />
                Nghe giọng mẫu (US)
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => speakText({ text: modelAudioText, accent: "en-GB", rate: 0.82 })}
              >
                <Volume2 className="h-4 w-4" />
                Giọng mẫu chậm (0.8x UK)
              </Button>
            </div>

            {recordedAudioUrl ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-primary">Giọng của bạn:</span>
                <audio controls src={recordedAudioUrl} className="h-8 w-48" />
              </div>
            ) : (
              <span className="text-xs text-muted-foreground">
                Thu âm bằng micro để so sánh trực tiếp file giọng của bạn với giọng mẫu
              </span>
            )}
          </div>

          {/* Word-by-word Color-Coded Breakdown */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-bold">
                Tô màu phát âm từng từ (Bấm vào từng từ để xem IPA & khẩu hình miệng)
              </h4>
              <div className="flex items-center gap-3 text-xs font-semibold">
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Chuẩn ({correctCount})
                </span>
                <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                  <AlertCircle className="h-3.5 w-3.5" /> Hơi lệch ({warningCount})
                </span>
                <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
                  <XCircle className="h-3.5 w-3.5" /> Sai / sót ({errorCount})
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-border/80 bg-background p-4 flex flex-wrap gap-2 leading-loose">
              {result.words.map((item, idx) => {
                const isSelected = selectedWord === item;
                return (
                  <button
                    key={`${item.word}-${idx}`}
                    onClick={() => setSelectedWord(item)}
                    className={cn(
                      "px-2.5 py-1 rounded-xl text-sm font-bold border transition-all hover:scale-[1.03]",
                      item.status === "correct" &&
                        "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
                      item.status === "warning" &&
                        "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/40",
                      item.status === "error" &&
                        "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/40 underline decoration-wavy",
                      isSelected && "ring-2 ring-primary ring-offset-2 ring-offset-background"
                    )}
                  >
                    {item.word}
                  </button>
                );
              })}
            </div>

            {/* Selected Word IPA & Mouth-Shape Coach Panel */}
            {selectedWord && (
              <div className="rounded-2xl border border-primary/30 bg-accent/50 p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="text-lg font-extrabold text-foreground">
                      {selectedWord.word}
                    </span>
                    <span className="font-mono text-sm font-semibold px-2.5 py-0.5 rounded-lg bg-card border border-border text-primary">
                      {selectedWord.ipa}
                    </span>
                    <Badge
                      variant={
                        selectedWord.status === "correct"
                          ? "success"
                          : selectedWord.status === "warning"
                          ? "warning"
                          : "danger"
                      }
                    >
                      {selectedWord.score}% •{" "}
                      {selectedWord.status === "correct"
                        ? "Phát âm chuẩn"
                        : selectedWord.status === "warning"
                        ? "Cần chỉnh nhẹ"
                        : "Cần luyện lại"}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Button
                      size="sm"
                      variant="default"
                      onClick={() =>
                        speakText({ text: selectedWord.word, accent: "en-US", rate: 0.95 })
                      }
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Nghe mẫu
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        speakText({ text: selectedWord.word, accent: "en-US", rate: 0.65 })
                      }
                    >
                      Đọc chậm
                    </Button>
                  </div>
                </div>

                {selectedWord.stressHint && (
                  <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                    🎯 Trọng âm: {selectedWord.stressHint}
                  </p>
                )}

                <p className="text-xs sm:text-sm text-foreground/90 flex items-start gap-2">
                  <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>
                    <strong>Hướng dẫn khẩu hình miệng:</strong> {selectedWord.mouthTip}
                  </span>
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* AI Answer Polisher */}
      <AnswerPolisherCard suggestions={result.polishedSuggestions} />
    </div>
  );
}
