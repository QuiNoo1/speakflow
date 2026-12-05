"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AccentFlag } from "@/components/ui/AccentFlag";
import { ToeicStarterAudioStudio } from "@/components/listening/ToeicStarterAudioStudio";
import { LISTENING_LESSONS } from "@/lib/mock-data";
import { useLearnerStore } from "@/lib/learner-store";
import {
  ACCENT_LABELS,
  createSpeechRecognition,
  speakText,
  stopSpeaking,
} from "@/lib/speech";
import { evaluatePronunciationLocal } from "@/lib/pronunciation-engine";
import { cn, formatTime } from "@/lib/utils";

const SPEEDS = [0.75, 0.9, 1.0, 1.15, 1.25];

export default function ListeningPage() {
  const { recordPracticeActivity } = useLearnerStore();
  const [activeStudio, setActiveStudio] = useState<"starter-audio" | "ai-lessons">(
    "starter-audio"
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string>(LISTENING_LESSONS[0].id);
  const [partFilter, setPartFilter] = useState<"all" | 2 | 3 | 4>("all");

  const visibleLessons =
    partFilter === "all"
      ? LISTENING_LESSONS
      : LISTENING_LESSONS.filter((l) => l.toeicPart === partFilter);

  const lesson =
    visibleLessons.find((l) => l.id === selectedLessonId) ||
    visibleLessons[0] ||
    LISTENING_LESSONS[0];

  const [mode, setMode] = useState<"shadowing" | "dictation">("shadowing");
  const [activeSegIndex, setActiveSegIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [rate, setRate] = useState<number>(1.0);
  const [abLoop, setAbLoop] = useState<boolean>(false);
  const [showVietnamese, setShowVietnamese] = useState<boolean>(true);
  const [activeCharIndex, setActiveCharIndex] = useState<number>(-1);

  const [dictationInputs, setDictationInputs] = useState<Record<string, string>>({});
  const [dictationChecked, setDictationChecked] = useState<boolean>(false);

  const [shadowingScore, setShadowingScore] = useState<{
    segId: string;
    score: number;
    transcript: string;
  } | null>(null);
  const [shadowMicNotice, setShadowMicNotice] = useState<string | null>(null);
  const [isShadowRecording, setIsShadowRecording] = useState<boolean>(false);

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

  const handleSelectLesson = (id: string) => {
    stopSpeaking();
    setSelectedLessonId(id);
    setActiveSegIndex(0);
    setIsPlaying(false);
    isPlayingRef.current = false;
    setActiveCharIndex(-1);
    setDictationInputs({});
    setDictationChecked(false);
    setShadowingScore(null);
    setShadowMicNotice(null);
    setSelectedAnswers({});
    setQuizSubmitted(false);
  };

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
      accent: seg.accent || "en-US",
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
      isPlayingRef.current = false;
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
    setShadowMicNotice(null);
    const recognition = createSpeechRecognition(seg.accent || "en-US");
    if (!recognition) {
      setShadowMicNotice(
        "Trình duyệt này chưa hỗ trợ nhận diện giọng nói micro cho chế độ Shadowing. Hãy dùng Chrome/Edge hoặc nghe lặp A–B để nhại giọng."
      );
      return;
    }

    stopSpeaking();
    setIsPlaying(false);
    isPlayingRef.current = false;
    setIsShadowRecording(true);
    let captured = "";
    let hadError = false;

    recognition.continuous = false;
    recognition.onresult = (e) => {
      captured = e.results[0][0].transcript;
    };
    recognition.onerror = (ev) => {
      hadError = true;
      setIsShadowRecording(false);
      setShadowMicNotice(
        ev.error === "not-allowed"
          ? "Bạn chưa cấp quyền Micro cho trình duyệt nên chưa thể chấm điểm nhại giọng."
          : "Chưa thu được giọng nói từ micro. Hãy thử nói lại gần micro hơn."
      );
    };
    recognition.onend = () => {
      setIsShadowRecording(false);
      if (hadError || !captured.trim()) {
        if (!hadError) {
          setShadowMicNotice("Không nghe thấy lời nói rõ ràng từ micro. Vui lòng thử lại.");
        }
        return;
      }
      const evalRes = evaluatePronunciationLocal({
        referenceText: seg.en,
        transcript: captured.trim(),
        durationSeconds: 7,
      });
      setShadowingScore({
        segId: seg.id,
        score: evalRes.overallScore,
        transcript: captured.trim(),
      });
      recordPracticeActivity({
        xp: 20,
        speakingMinutes: 1,
        pronunciationScore: evalRes.overallScore,
      });
    };
    try {
      recognition.start();
    } catch {
      setIsShadowRecording(false);
    }
  };

  // Fix DOM word concatenation by outputting explicit space nodes between <span> tokens
  const renderSyncedWords = (text: string, isCurrent: boolean) => {
    let cursor = 0;
    const words = text.split(" ");
    return words.map((word, idx) => {
      const start = cursor;
      const end = start + word.length;
      cursor = end + 1;
      const highlighted =
        isCurrent && isPlaying && activeCharIndex >= start && activeCharIndex <= end + 1;

      return (
        <React.Fragment key={idx}>
          <span
            className={cn(
              "inline-block px-0.5 rounded transition-colors",
              highlighted && "bg-primary text-primary-foreground font-bold shadow-sm"
            )}
          >
            {word}
          </span>
          {idx < words.length - 1 ? " " : ""}
        </React.Fragment>
      );
    });
  };

  // Count total & correct dictation blanks for current lesson
  const dictationSummary = (() => {
    let total = 0;
    let right = 0;
    lesson.segments.forEach((seg) => {
      const tokens = seg.en.split(" ");
      let blankIdx = 0;
      tokens.forEach((tok) => {
        const clean = tok.toLowerCase().replace(/[^a-z]/g, "");
        if (seg.dictationBlanks.includes(clean)) {
          const key = `${seg.id}-${blankIdx++}`;
          total++;
          if ((dictationInputs[key] || "").trim().toLowerCase() === clean) {
            right++;
          }
        }
      });
    });
    return { total, right };
  })();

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
              <React.Fragment key={i}>
                <span className="text-foreground font-medium">{tok}</span>
                {" "}
              </React.Fragment>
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
                aria-label={`Điền từ còn thiếu câu ${segId}`}
                value={val}
                onChange={(e) => {
                  setDictationChecked(false);
                  setDictationInputs((prev) => ({ ...prev, [key]: e.target.value }));
                }}
                placeholder="......"
                style={{ width: `${Math.max(76, clean.length * 10)}px` }}
                className={cn(
                  "h-8 px-2 rounded-lg border text-center text-xs font-bold focus:outline-none focus:ring-2 focus:ring-primary bg-background",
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

  const handleSubmitQuiz = () => {
    if (quizSubmitted) {
      setQuizSubmitted(false);
      setSelectedAnswers({});
      return;
    }
    const right = lesson.toeicQuestions.filter(
      (q) => selectedAnswers[q.id] === q.correctIndex
    ).length;
    const pct = Math.round((right / Math.max(1, lesson.toeicQuestions.length)) * 100);
    setQuizSubmitted(true);
    recordPracticeActivity({
      xp: 35,
      listeningScore: pct,
    });
  };

  const currentSeg = lesson.segments[activeSegIndex] || lesson.segments[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Badge variant="success">40 Track Audio thật (Unit 1–10)</Badge>
            <Badge variant="default">Shadowing &amp; Dictation Part 2–4</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Luyện Nghe TOEIC chủ động (Audio bản xứ &amp; Shadowing)
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {activeStudio === "starter-audio"
              ? "Thư viện 40 file nghe chuẩn TOEIC New Format Starter (Unit 1–10) kèm lặp A–B theo giây và sổ ghi chú."
              : `${lesson.title} — ${lesson.vietnameseTitle}`}
          </p>
        </div>

        {/* Top-Level Studio Switcher */}
        <div className="inline-flex flex-wrap rounded-2xl bg-muted p-1 self-start gap-1">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setIsPlaying(false);
              isPlayingRef.current = false;
              setActiveStudio("starter-audio");
            }}
            className={cn(
              "min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
              activeStudio === "starter-audio"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Audio thật TOEIC Starter (40 Track)
          </button>
          <button
            type="button"
            onClick={() => setActiveStudio("ai-lessons")}
            className={cn(
              "min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
              activeStudio === "ai-lessons"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Shadowing &amp; Dictation AI ({LISTENING_LESSONS.length} bài)
          </button>
        </div>
      </div>

      {activeStudio === "starter-audio" ? (
        <ToeicStarterAudioStudio />
      ) : (
        <div className="space-y-6">
          {/* Sub-mode Tabs for AI Lessons */}
          <div className="flex justify-end">
            <div className="inline-flex rounded-2xl bg-muted p-1">
              <button
                type="button"
                onClick={() => setMode("shadowing")}
                className={cn(
                  "min-h-[38px] px-4 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                  mode === "shadowing"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Shadowing (Nhại giọng)
              </button>
              <button
                type="button"
                onClick={() => setMode("dictation")}
                className={cn(
                  "min-h-[38px] px-4 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                  mode === "dictation"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Dictation (Chép chính tả)
              </button>
            </div>
          </div>

      {/* Lesson Selector Library */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-muted-foreground">Lọc theo Part:</span>
          {([
            { id: "all", label: "Tất cả (4 bài)" },
            { id: 2, label: "Part 2 • Hỏi–Đáp" },
            { id: 3, label: "Part 3 • Hội thoại" },
            { id: 4, label: "Part 4 • Thông báo" },
          ] as const).map((f) => (
            <button
              type="button"
              key={String(f.id)}
              onClick={() => setPartFilter(f.id)}
              className={cn(
                "min-h-[34px] px-3 py-1 rounded-full text-xs font-bold border transition-all",
                partFilter === f.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {visibleLessons.map((item) => {
            const active = item.id === lesson.id;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => handleSelectLesson(item.id)}
                className={cn(
                  "text-left p-3.5 rounded-2xl border transition-all space-y-1.5",
                  active
                    ? "border-primary bg-primary/10 ring-1 ring-primary/30 shadow-sm"
                    : "border-border/80 bg-card hover:bg-accent/50"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={active ? "default" : "secondary"}>
                    Part {item.toeicPart}
                  </Badge>
                  <span className="text-[11px] font-mono text-muted-foreground">
                    {item.durationLabel}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-bold leading-snug line-clamp-2">
                  {item.title}
                </p>
                <p className="text-[11px] text-muted-foreground line-clamp-1">
                  {item.category} • {item.level}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Audio Player Control Bar */}
      <Card className="border-primary/25 bg-gradient-to-r from-indigo-500/[0.04] via-card to-sky-500/[0.05]">
        <CardContent className="p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? "Tạm dừng bài nghe" : "Phát bài nghe"}
                className="h-12 w-12 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center shadow-md shadow-primary/25 transition-transform active:scale-95 shrink-0"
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
                  type="button"
                  key={seg.id}
                  onClick={() => {
                    isPlayingRef.current = true;
                    playSegment(idx, true);
                  }}
                  aria-label={`Phát câu ${idx + 1}: ${seg.speaker}`}
                  title={`Câu ${idx + 1}: ${seg.speaker}`}
                  className={cn(
                    "h-3 flex-1 rounded-full transition-all",
                    idx === activeSegIndex
                      ? "bg-primary scale-y-110"
                      : idx < activeSegIndex
                      ? "bg-primary/45"
                      : "bg-muted hover:bg-muted-foreground/30"
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-semibold text-muted-foreground mr-1">
                Tốc độ:
              </span>
              {SPEEDS.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setRate(s)}
                  className={cn(
                    "min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold border transition-all",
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

      {shadowMicNotice && (
        <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-800 dark:text-amber-200 flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
          <span>{shadowMicNotice}</span>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-extrabold flex items-center gap-2">
              <Headphones className="h-4.5 w-4.5 text-primary" />
              {mode === "shadowing"
                ? "Transcript song ngữ đồng bộ (Bấm từng câu để nghe & nhại lại)"
                : "Điền từ còn thiếu khi nghe (Dictation)"}
            </h2>
            {mode === "dictation" && (
              <div className="flex items-center gap-2">
                {dictationChecked && (
                  <Badge variant="success">
                    Đúng {dictationSummary.right}/{dictationSummary.total} từ
                  </Badge>
                )}
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setDictationChecked(true);
                    const pct = Math.round(
                      (dictationSummary.right / Math.max(1, dictationSummary.total)) * 100
                    );
                    recordPracticeActivity({ xp: 25, listeningScore: pct });
                  }}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Kiểm tra chính tả
                </Button>
              </div>
            )}
          </div>

          <div className="space-y-3">
            {lesson.segments.map((seg, idx) => {
              const isCurrent = idx === activeSegIndex;
              const segAccent = seg.accent || "en-US";
              return (
                <div
                  key={seg.id}
                  onClick={() => setActiveSegIndex(idx)}
                  className={cn(
                    "rounded-2xl border p-4 transition-all cursor-pointer space-y-2.5",
                    isCurrent
                      ? "border-primary bg-primary/[0.05] shadow-sm ring-1 ring-primary/20"
                      : "border-border/80 bg-card hover:bg-accent/40"
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant={idx % 2 === 0 ? "default" : "success"}>
                        {seg.speaker}
                      </Badge>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
                        <AccentFlag accent={segAccent} />
                        {ACCENT_LABELS[segAccent].short}
                      </span>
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
                      Dịch: {seg.vi}
                    </p>
                  )}

                  <p className="text-[11px] text-indigo-600 dark:text-indigo-300 font-medium">
                    Mẹo nối âm &amp; TOEIC: {seg.phoneticTip}
                  </p>

                  {shadowingScore && shadowingScore.segId === seg.id && (
                    <div className="mt-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-3 py-2 text-xs flex items-center justify-between gap-2">
                      <span>
                        <strong className="text-emerald-700 dark:text-emerald-300">
                          Điểm Shadowing AI: {shadowingScore.score}/100 (+20 XP)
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

        {/* Right: TOEIC Listening Comprehension Questions */}
        <div className="lg:col-span-4 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                Câu hỏi nghe hiểu ({lesson.toeicTag})
              </CardTitle>
              <CardDescription>
                Kiểm tra khả năng nắm bắt ý chính và chi tiết (+35 XP)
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
                            type="button"
                            key={oIdx}
                            onClick={() =>
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                            }
                            className={cn(
                              "min-h-[42px] w-full text-left px-3 py-2.5 rounded-xl border text-xs font-medium transition-all flex items-center justify-between gap-2",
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
                onClick={handleSubmitQuiz}
              >
                {quizSubmitted ? "Làm lại câu hỏi" : "Chấm điểm Nghe hiểu"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
        </div>
      )}
    </div>
  );
}
