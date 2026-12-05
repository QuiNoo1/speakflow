"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Mic,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ACTIVE_LISTENING_LESSON } from "@/lib/mock-data";
import { createSpeechRecognition, speakText, stopSpeaking } from "@/lib/speech";
import { evaluatePronunciationLocal } from "@/lib/pronunciation-engine";
import { cn, formatTime } from "@/lib/utils";

const SPEEDS = [0.75, 0.9, 1.0, 1.15, 1.25];

export default function ListeningPage() {
  const lesson = ACTIVE_LISTENING_LESSON;
  const [mode, setMode] = useState<"shadowing" | "dictation">("shadowing");
  const [activeSegIndex, setActiveSegIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [rate, setRate] = useState<number>(1.0);
  const [abLoop, setAbLoop] = useState<boolean>(false);
  const [showVietnamese, setShowVietnamese] = useState<boolean>(true);
  const [activeCharIndex, setActiveCharIndex] = useState<number>(-1);

  // Dictation inputs keyed by `${segId}-${blankIdx}`
  const [dictationInputs, setDictationInputs] = useState<Record<string, string>>({});
  const [dictationChecked, setDictationChecked] = useState<boolean>(false);

  // Quick shadowing mic feedback for current segment
  const [shadowingScore, setShadowingScore] = useState<{
    segId: string;
    score: number;
    transcript: string;
  } | null>(null);
  const [isShadowRecording, setIsShadowRecording] = useState<boolean>(false);

  // TOEIC comprehension quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const abLoopRef = useRef(abLoop);
  abLoopRef.current = abLoop;
  const rateRef = useRef(rate);
  rateRef.current = rate;
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const playSegment = (index: number, continueAfter = true) => {
    if (index < 0 || index >= lesson.segments.length) {
      setIsPlaying(false);
      setActiveCharIndex(-1);
      return;
    }

    const seg = lesson.segments[index];
    setActiveSegIndex(index);
    setIsPlaying(true);
    setActiveCharIndex(0);

    speakText({
      text: seg.en,
      accent: seg.speaker === "Sarah" ? "en-GB" : "en-US",
      rate: rateRef.current,
      onWordBoundary: (charIdx) => {
        setActiveCharIndex(charIdx);
      },
      onEnd: () => {
        if (!isPlayingRef.current) return;
        if (abLoopRef.current) {
          window.setTimeout(() => {
            if (isPlayingRef.current) playSegment(index, continueAfter);
          }, 450);
        } else if (continueAfter && index + 1 < lesson.segments.length) {
          window.setTimeout(() => {
            if (isPlayingRef.current) playSegment(index + 1, true);
          }, 350);
        } else {
          setIsPlaying(false);
          setActiveCharIndex(-1);
        }
      },
    });
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopSpeaking();
      setIsPlaying(false);
      setActiveCharIndex(-1);
    } else {
      isPlayingRef.current = true;
      playSegment(activeSegIndex, true);
    }
  };

  const handleRewind = (seconds: 3 | 5) => {
    stopSpeaking();
    const targetIdx =
      seconds === 5 && activeSegIndex > 0 ? activeSegIndex - 1 : activeSegIndex;
    isPlayingRef.current = true;
    playSegment(targetIdx, true);
  };

  const handleShadowRecordCurrent = () => {
    const seg = lesson.segments[activeSegIndex];
    const recognition = createSpeechRecognition("en-US");
    if (!recognition) {
      const demoEval = evaluatePronunciationLocal({
        referenceText: seg.en,
        transcript: seg.en,
        durationSeconds: 7,
      });
      setShadowingScore({
        segId: seg.id,
        score: demoEval.overallScore,
        transcript: seg.en,
      });
      return;
    }

    stopSpeaking();
    setIsPlaying(false);
    setIsShadowRecording(true);
    let captured = "";

    recognition.continuous = false;
    recognition.onresult = (e) => {
      captured = e.results[0][0].transcript;
    };
    recognition.onend = () => {
      setIsShadowRecording(false);
      const finalSpoken = captured.trim() || seg.en;
      const evalRes = evaluatePronunciationLocal({
        referenceText: seg.en,
        transcript: finalSpoken,
        durationSeconds: 7,
      });
      setShadowingScore({
        segId: seg.id,
        score: evalRes.overallScore,
        transcript: finalSpoken,
      });
    };
    recognition.onerror = () => {
      setIsShadowRecording(false);
    };
    recognition.start();
  };

  const renderSyncedWords = (text: string, isCurrent: boolean) => {
    let cursor = 0;
    return text.split(" ").map((word, idx) => {
      const start = cursor;
      const end = start + word.length;
      cursor = end + 1;
      const highlighted =
        isCurrent && isPlaying && activeCharIndex >= start && activeCharIndex <= end + 1;

      return (
        <span
          key={idx}
          className={cn(
            "inline-block mr-1 px-0.5 rounded transition-colors",
            highlighted && "bg-primary text-primary-foreground font-bold shadow-sm"
          )}
        >
          {word}
        </span>
      );
    });
  };

  const renderDictationLine = (segId: string, en: string, blanks: string[]) => {
    const tokens = en.split(" ");
    let blankCounter = 0;
    return (
      <div className="flex flex-wrap items-center gap-y-2 text-sm leading-relaxed">
        {tokens.map((tok, i) => {
          const clean = tok.toLowerCase().replace(/[^a-z]/g, "");
          const isBlank = blanks.includes(clean);
          if (!isBlank) {
            return (
              <span key={i} className="mr-1.5 text-foreground font-medium">
                {tok}
              </span>
            );
          }

          const key = `${segId}-${blankCounter++}`;
          const val = dictationInputs[key] || "";
          const isRight = val.trim().toLowerCase() === clean;
          const punctuation = tok.match(/[.,?!]+$/)?.[0] || "";

          return (
            <span key={i} className="inline-flex items-center mr-1.5">
              <input
                type="text"
                value={val}
                onChange={(e) => {
                  setDictationChecked(false);
                  setDictationInputs((prev) => ({ ...prev, [key]: e.target.value }));
                }}
                placeholder="......"
                style={{ width: `${Math.max(72, clean.length * 10)}px` }}
                className={cn(
                  "h-7 px-2 rounded-lg border text-center text-xs font-bold focus:outline-none focus:ring-2 focus:ring-primary bg-background",
                  dictationChecked &&
                    (isRight
                      ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300")
                )}
              />
              {punctuation && <span className="ml-0.5">{punctuation}</span>}
              {dictationChecked && !isRight && (
                <span className="ml-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                  ({clean})
                </span>
              )}
            </span>
          );
        })}
      </div>
    );
  };

  const currentSeg = lesson.segments[activeSegIndex];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant="default">{lesson.toeicTag}</Badge>
            <Badge variant="success">{lesson.level}</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Luyện Nghe chủ động (Shadowing & Dictation)
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {lesson.title} — {lesson.vietnameseTitle}
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="inline-flex rounded-2xl bg-muted p-1 self-start">
          <button
            onClick={() => setMode("shadowing")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all",
              mode === "shadowing"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            🎧 Chế độ Shadowing (Nhại giọng)
          </button>
          <button
            onClick={() => setMode("dictation")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all",
              mode === "dictation"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            ✍️ Chế độ Dictation (Chép chính tả)
          </button>
        </div>
      </div>

      {/* Audio Player Control Bar */}
      <Card className="border-primary/25 bg-gradient-to-r from-indigo-500/[0.04] via-card to-sky-500/[0.05]">
        <CardContent className="p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={handleTogglePlay}
                className="h-13 w-13 h-12 w-12 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center shadow-md shadow-primary/25 transition-transform active:scale-95"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5 ml-0.5" />
                )}
              </button>
              <div>
                <p className="font-bold text-sm sm:text-base">{lesson.title}</p>
                <p className="text-xs text-muted-foreground">
                  Câu {activeSegIndex + 1}/{lesson.segments.length} • {currentSeg.speaker} •{" "}
                  {formatTime(currentSeg.startSec)} / {lesson.durationLabel}
                </p>
              </div>
            </div>

            {/* Rewind -3s / -5s + A-B Loop */}
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm" variant="outline" onClick={() => handleRewind(5)}>
                <RotateCcw className="h-3.5 w-3.5" />
                -5s
              </Button>
              <Button size="sm" variant="outline" onClick={() => handleRewind(3)}>
                <RotateCcw className="h-3.5 w-3.5" />
                -3s
              </Button>
              <Button
                size="sm"
                variant={abLoop ? "default" : "outline"}
                onClick={() => setAbLoop((v) => !v)}
              >
                <Repeat className="h-3.5 w-3.5" />
                Lặp câu (A-B) {abLoop ? "BẬT" : "TẮT"}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowVietnamese((v) => !v)}
              >
                {showVietnamese ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
                {showVietnamese ? "Ẩn dịch VI" : "Hiện dịch VI"}
              </Button>
            </div>
          </div>

          {/* Segment Progress Timeline + Speed Selector */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-1.5 flex-1">
              {lesson.segments.map((seg, idx) => (
                <button
                  key={seg.id}
                  onClick={() => {
                    isPlayingRef.current = true;
                    playSegment(idx, true);
                  }}
                  title={`Câu ${idx + 1}: ${seg.speaker}`}
                  className={cn(
                    "h-2.5 flex-1 rounded-full transition-all",
                    idx === activeSegIndex
                      ? "bg-primary scale-y-110"
                      : idx < activeSegIndex
                      ? "bg-primary/45"
                      : "bg-muted hover:bg-muted-foreground/30"
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-muted-foreground mr-1">Tốc độ:</span>
              {SPEEDS.map((s) => (
                <button
                  key={s}
                  onClick={() => setRate(s)}
                  className={cn(
                    "px-2 py-1 rounded-lg text-xs font-bold border transition-all",
                    rate === s
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:text-foreground"
                  )}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Grid: Bilingual Synced Transcript + TOEIC Quiz */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Synced Transcript / Dictation Workspace */}
        <div className="lg:col-span-8 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold flex items-center gap-2">
              <Headphones className="h-4.5 w-4.5 text-primary" />
              {mode === "shadowing"
                ? "Transcript song ngữ đồng bộ (Bấm từng câu để nghe & nhại lại)"
                : "Điền từ còn thiếu khi nghe (Dictation)"}
            </h2>
            {mode === "dictation" && (
              <Button size="sm" variant="secondary" onClick={() => setDictationChecked(true)}>
                <CheckCircle2 className="h-4 w-4" />
                Kiểm tra chính tả
              </Button>
            )}
          </div>

          <div className="space-y-3">
            {lesson.segments.map((seg, idx) => {
              const isCurrent = idx === activeSegIndex;
              return (
                <div
                  key={seg.id}
                  onClick={() => setActiveSegIndex(idx)}
                  className={cn(
                    "rounded-2xl border p-4 transition-all cursor-pointer space-y-2",
                    isCurrent
                      ? "border-primary bg-primary/[0.05] shadow-sm ring-1 ring-primary/20"
                      : "border-border/80 bg-card hover:bg-accent/40"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge variant={seg.speaker === "Sarah" ? "default" : "success"}>
                        {seg.speaker}
                      </Badge>
                      <span className="text-xs text-muted-foreground font-mono">
                        {formatTime(seg.startSec)} – {formatTime(seg.endSec)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          isPlayingRef.current = true;
                          playSegment(idx, false);
                        }}
                      >
                        <Volume2 className="h-3.5 w-3.5 text-primary" />
                        Nghe câu
                      </Button>
                      {mode === "shadowing" && isCurrent && (
                        <Button
                          size="sm"
                          variant={isShadowRecording ? "destructive" : "soft"}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleShadowRecordCurrent();
                          }}
                        >
                          <Mic className="h-3.5 w-3.5" />
                          {isShadowRecording ? "Đang nghe bạn..." : "Nhại lại câu này"}
                        </Button>
                      )}
                    </div>
                  </div>

                  {mode === "shadowing" ? (
                    <p className="text-sm sm:text-base font-medium leading-relaxed text-foreground">
                      {renderSyncedWords(seg.en, isCurrent)}
                    </p>
                  ) : (
                    renderDictationLine(seg.id, seg.en, seg.dictationBlanks)
                  )}

                  {showVietnamese && (
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      🇻🇳 {seg.vi}
                    </p>
                  )}

                  <p className="text-[11px] text-indigo-600 dark:text-indigo-300 font-medium">
                    💡 Mẹo nối âm: {seg.phoneticTip}
                  </p>

                  {shadowingScore && shadowingScore.segId === seg.id && (
                    <div className="mt-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-3 py-2 text-xs flex items-center justify-between gap-2">
                      <span>
                        <strong className="text-emerald-700 dark:text-emerald-300">
                          Điểm Shadowing AI: {shadowingScore.score}/100
                        </strong>{" "}
                        — &ldquo;{shadowingScore.transcript}&rdquo;
                      </span>
                      <Sparkles className="h-4 w-4 text-emerald-500 shrink-0" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: TOEIC Part 3 Listening Comprehension Questions */}
        <div className="lg:col-span-4 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Câu hỏi nghe hiểu TOEIC Part 3</CardTitle>
              <CardDescription>
                Kiểm tra khả năng nắm bắt ý chính và chi tiết công sở
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {lesson.toeicQuestions.map((q) => {
                const picked = selectedAnswers[q.id];
                return (
                  <div key={q.id} className="space-y-2.5">
                    <Badge variant="secondary">{q.part}</Badge>
                    <p className="text-sm font-bold leading-snug">{q.question}</p>
                    <div className="space-y-1.5">
                      {q.options.map((opt, oIdx) => {
                        const isPicked = picked === oIdx;
                        const isCorrect = oIdx === q.correctIndex;
                        return (
                          <button
                            key={oIdx}
                            onClick={() =>
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                            }
                            className={cn(
                              "w-full text-left px-3 py-2.5 rounded-xl border text-xs font-medium transition-all flex items-center justify-between gap-2",
                              !quizSubmitted && isPicked
                                ? "border-primary bg-primary/10 text-primary font-bold"
                                : !quizSubmitted
                                ? "border-border hover:bg-accent/50"
                                : isCorrect
                                ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold"
                                : isPicked
                                ? "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                                : "border-border opacity-60"
                            )}
                          >
                            <span>
                              {String.fromCharCode(65 + oIdx)}. {opt}
                            </span>
                            {quizSubmitted && isCorrect && (
                              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                            )}
                            {quizSubmitted && isPicked && !isCorrect && (
                              <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="text-xs text-muted-foreground rounded-xl bg-muted/60 p-2.5">
                        <strong>Giải thích:</strong> {q.explanationVi}
                      </p>
                    )}
                  </div>
                );
              })}

              <Button
                className="w-full"
                variant={quizSubmitted ? "outline" : "default"}
                onClick={() => setQuizSubmitted((v) => !v)}
              >
                {quizSubmitted ? "Làm lại câu hỏi" : "Chấm điểm Nghe hiểu"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
