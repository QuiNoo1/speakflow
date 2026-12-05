"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  Headphones,
  Mic,
  RotateCw,
  Search,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AccentFlag } from "@/components/ui/AccentFlag";
import { VOCAB_PHRASES } from "@/lib/mock-data";
import { useLearnerStore } from "@/lib/learner-store";
import { ACCENT_LABELS, createSpeechRecognition, speakText } from "@/lib/speech";
import { evaluatePronunciationLocal } from "@/lib/pronunciation-engine";
import type { AccentCode, VocabMasteryStatus } from "@/types";
import { cn } from "@/lib/utils";

const TOPICS = [
  "Tất cả",
  "Họp nhóm",
  "Phỏng vấn",
  "Điện thoại & Đặt lịch",
  "Thuyết trình",
  "Email & Đàm phán",
] as const;

const ACCENT_CHOICES: AccentCode[] = ["en-US", "en-GB", "en-AU"];

export default function VocabularyPage() {
  const { state, setVocabMastery, recordPracticeActivity } = useLearnerStore();
  const [viewMode, setViewMode] = useState<"flashcards" | "quiz">("flashcards");
  const [topic, setTopic] = useState<string>("Tất cả");
  const [masteryFilter, setMasteryFilter] = useState<"all" | VocabMasteryStatus>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [accent, setAccent] = useState<AccentCode>(state.profile.defaultAccent);

  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [recordingId, setRecordingId] = useState<string | null>(null);
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const [scores, setScores] = useState<Record<string, { score: number; spoken: string }>>({});

  // Listening Quiz Mode state
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [quizPicked, setQuizPicked] = useState<number | null>(null);
  const [quizRightCount, setQuizRightCount] = useState<number>(0);
  const [quizAnsweredCount, setQuizAnsweredCount] = useState<number>(0);

  const masteryCounts = useMemo(() => {
    let mastered = 0;
    let learning = 0;
    VOCAB_PHRASES.forEach((v) => {
      const st = state.vocabMastery[v.id] || "new";
      if (st === "mastered") mastered++;
      else if (st === "learning") learning++;
    });
    return {
      mastered,
      learning,
      fresh: VOCAB_PHRASES.length - mastered - learning,
    };
  }, [state.vocabMastery]);

  const filtered = VOCAB_PHRASES.filter((v) => {
    if (topic !== "Tất cả" && v.topic !== topic) return false;
    const st: VocabMasteryStatus = state.vocabMastery[v.id] || "new";
    if (masteryFilter !== "all" && st !== masteryFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        v.phrase.toLowerCase().includes(q) ||
        v.meaningVi.toLowerCase().includes(q) ||
        v.topic.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePracticeSpeak = (id: string, phrase: string) => {
    setMicNotice(null);
    const rec = createSpeechRecognition(accent);
    if (!rec) {
      setMicNotice(
        "Trình duyệt này chưa hỗ trợ nhận diện giọng nói micro. Bạn vẫn có thể bấm Nghe để luyện lặp lại theo giọng chuẩn US/UK/AU."
      );
      return;
    }

    setRecordingId(id);
    let captured = "";
    let hadError = false;
    rec.continuous = false;
    rec.onresult = (e) => {
      captured = e.results[0][0].transcript;
    };
    rec.onerror = (ev) => {
      hadError = true;
      setRecordingId(null);
      setMicNotice(
        ev.error === "not-allowed"
          ? "Bạn chưa cấp quyền Microphone cho trình duyệt."
          : "Không ghi nhận được giọng nói từ micro. Hãy thử lại gần micro hơn."
      );
    };
    rec.onend = () => {
      setRecordingId(null);
      if (hadError || !captured.trim()) {
        if (!hadError) setMicNotice("Chưa nghe rõ giọng nói của bạn. Hãy bấm Luyện đọc để thử lại.");
        return;
      }
      const spoken = captured.trim();
      const res = evaluatePronunciationLocal({
        referenceText: phrase,
        transcript: spoken,
        durationSeconds: 3,
      });
      setScores((prev) => ({
        ...prev,
        [id]: { score: res.overallScore, spoken },
      }));
      if (res.overallScore >= 82) {
        setVocabMastery(id, "mastered");
      } else {
        setVocabMastery(id, "learning");
      }
      recordPracticeActivity({ xp: 15, pronunciationScore: res.overallScore });
    };
    try {
      rec.start();
    } catch {
      setRecordingId(null);
    }
  };

  // Build deterministic 4 options for current Listening Quiz item
  const currentQuizItem = VOCAB_PHRASES[quizIndex % VOCAB_PHRASES.length];
  const quizOptions = useMemo(() => {
    const idx = quizIndex % VOCAB_PHRASES.length;
    const correct = VOCAB_PHRASES[idx];
    const distractors = [
      VOCAB_PHRASES[(idx + 3) % VOCAB_PHRASES.length],
      VOCAB_PHRASES[(idx + 7) % VOCAB_PHRASES.length],
      VOCAB_PHRASES[(idx + 11) % VOCAB_PHRASES.length],
    ];
    const combined = [correct, ...distractors];
    // Deterministic rotation based on quizIndex so correct answer moves positions
    const rot = (idx * 3 + 1) % 4;
    return combined.map((_, i) => combined[(i + rot) % 4]);
  }, [quizIndex]);

  const handleAnswerQuiz = (optIndex: number) => {
    if (quizPicked !== null) return;
    setQuizPicked(optIndex);
    setQuizAnsweredCount((c) => c + 1);
    const chosen = quizOptions[optIndex];
    if (chosen.id === currentQuizItem.id) {
      setQuizRightCount((c) => c + 1);
      setVocabMastery(currentQuizItem.id, "mastered");
      recordPracticeActivity({ xp: 20 });
    } else {
      setVocabMastery(currentQuizItem.id, "learning");
    }
  };

  const masteryPct = Math.round(
    (masteryCounts.mastered / Math.max(1, VOCAB_PHRASES.length)) * 100
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Badge variant="warning">18 Cụm từ TOEIC &amp; Công sở</Badge>
            <Badge variant="success">Ôn tập SRS + Quiz Nghe phản xạ</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Kho từ vựng &amp; Mẫu câu giao tiếp
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Học cụm từ công sở chuẩn B1–B2, đánh dấu tiến độ SRS (Đã thuộc / Cần ôn) và luyện Quiz nghe nhận diện nhanh.
          </p>
        </div>

        {/* Mode & Accent Controls */}
        <div className="flex flex-wrap items-center gap-2 self-start">
          <div className="inline-flex rounded-2xl bg-muted p-1">
            <button
              type="button"
              onClick={() => setViewMode("flashcards")}
              className={cn(
                "min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                viewMode === "flashcards"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Flashcard SRS
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode("quiz");
                setQuizPicked(null);
              }}
              className={cn(
                "min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap inline-flex items-center gap-1.5",
                viewMode === "quiz"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Headphones className="h-3.5 w-3.5 text-primary" />
              Quiz Nghe
            </button>
          </div>

          <div className="inline-flex rounded-2xl bg-muted p-1">
            {ACCENT_CHOICES.map((acc) => (
              <button
                type="button"
                key={acc}
                onClick={() => setAccent(acc)}
                className={cn(
                  "min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all inline-flex items-center gap-1.5 whitespace-nowrap",
                  accent === acc
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <AccentFlag accent={acc} />
                <span>{ACCENT_LABELS[acc].short}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SRS Progress Banner */}
      <Card className="border-primary/20 bg-gradient-to-r from-indigo-500/[0.04] via-card to-emerald-500/[0.05]">
        <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="text-emerald-600 dark:text-emerald-400">
                Đã thuộc: {masteryCounts.mastered}/{VOCAB_PHRASES.length}
              </span>
              <span className="text-muted-foreground">•</span>
              <span className="text-amber-600 dark:text-amber-400">
                Cần ôn lại: {masteryCounts.learning}
              </span>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">
                Chưa học: {masteryCounts.fresh}
              </span>
            </div>
            <Progress value={masteryPct} indicatorClassName="bg-emerald-500" />
          </div>
          <span className="text-sm font-extrabold text-primary shrink-0">
            {masteryPct}% hoàn thành SRS
          </span>
        </CardContent>
      </Card>

      {micNotice && (
        <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-800 dark:text-amber-200 flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
          <span>{micNotice}</span>
        </div>
      )}

      {viewMode === "flashcards" ? (
        <>
          {/* Search + Topic + SRS Filters */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="h-4 w-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm cụm từ tiếng Anh hoặc nghĩa tiếng Việt..."
                  className="w-full h-11 rounded-2xl border border-input bg-card pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="inline-flex rounded-2xl bg-muted p-1 self-start">
                {(
                  [
                    { id: "all", label: "Tất cả" },
                    { id: "new", label: "Chưa học" },
                    { id: "learning", label: "Cần ôn" },
                    { id: "mastered", label: "Đã thuộc" },
                  ] as const
                ).map((m) => (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => setMasteryFilter(m.id)}
                    className={cn(
                      "min-h-[36px] px-3 py-1 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                      masteryFilter === m.id
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setTopic(t)}
                  className={cn(
                    "min-h-[34px] px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all",
                    topic === t
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card border-border text-muted-foreground hover:text-foreground"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Flashcard Grid */}
          {filtered.length === 0 ? (
            <Card className="border-dashed border-2">
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                Không tìm thấy cụm từ nào khớp bộ lọc hiện tại. Hãy thử đổi chủ đề hoặc từ khóa tìm kiếm.
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((item) => {
                const flipped = Boolean(flippedIds[item.id]);
                const scoreEntry = scores[item.id];
                const isRec = recordingId === item.id;
                const status: VocabMasteryStatus = state.vocabMastery[item.id] || "new";

                return (
                  <Card
                    key={item.id}
                    className={cn(
                      "flex flex-col justify-between overflow-hidden transition-all",
                      status === "mastered"
                        ? "border-emerald-500/40"
                        : status === "learning"
                        ? "border-amber-500/40"
                        : "hover:border-primary/40"
                    )}
                  >
                    <CardContent className="p-5 space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="secondary">{item.topic}</Badge>
                        <div className="flex items-center gap-1.5">
                          <Badge variant={item.level === "B2" ? "success" : "default"}>
                            {item.level}
                          </Badge>
                          <button
                            type="button"
                            onClick={() => toggleFlip(item.id)}
                            className="text-xs font-semibold text-primary inline-flex items-center gap-1 hover:underline px-1.5 py-1"
                          >
                            <RotateCw className="h-3.5 w-3.5" />
                            {flipped ? "Mặt trước" : "Lật thẻ"}
                          </button>
                        </div>
                      </div>

                      {!flipped ? (
                        <div className="space-y-2 py-2">
                          <h2 className="text-lg font-extrabold leading-snug text-foreground">
                            {item.phrase}
                          </h2>
                          <p className="font-mono text-xs text-primary font-semibold">
                            {accent === "en-GB" ? item.ipaUK : item.ipaUS}
                          </p>
                          <p className="text-sm font-medium text-muted-foreground">
                            {item.meaningVi}
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-2.5 rounded-2xl bg-muted/40 p-3.5">
                          <p className="text-xs font-bold text-primary flex items-center gap-1">
                            <BookOpenCheck className="h-3.5 w-3.5" /> Ví dụ giao tiếp:
                          </p>
                          <p className="text-sm font-semibold text-foreground leading-relaxed">
                            &ldquo;{item.exampleEn}&rdquo;
                          </p>
                          <p className="text-xs text-muted-foreground italic">
                            {item.exampleVi}
                          </p>
                          <p className="text-[11px] text-amber-700 dark:text-amber-300 pt-1">
                            Mẹo phát âm: {item.mouthTip}
                          </p>
                        </div>
                      )}

                      {scoreEntry && (
                        <div className="rounded-xl bg-emerald-500/12 border border-emerald-500/25 px-3 py-2 text-xs flex items-center justify-between gap-2">
                          <span className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Phát âm: {scoreEntry.score}/100
                          </span>
                          <span className="text-muted-foreground truncate max-w-[140px]">
                            &ldquo;{scoreEntry.spoken}&rdquo;
                          </span>
                        </div>
                      )}

                      {/* Audio + Speak Practice */}
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1"
                          onClick={() =>
                            speakText({
                              text: flipped ? item.exampleEn : item.phrase,
                              accent,
                              rate: 0.92,
                            })
                          }
                        >
                          <Volume2 className="h-3.5 w-3.5 text-primary" />
                          Nghe ({ACCENT_LABELS[accent].short})
                        </Button>
                        <Button
                          size="sm"
                          variant={isRec ? "destructive" : "default"}
                          className="flex-1"
                          onClick={() => handlePracticeSpeak(item.id, item.phrase)}
                        >
                          <Mic className="h-3.5 w-3.5" />
                          {isRec ? "Đang nghe..." : "Luyện đọc"}
                        </Button>
                      </div>

                      {/* SRS Mastery Controls */}
                      <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-border/60">
                        <button
                          type="button"
                          onClick={() => setVocabMastery(item.id, "learning")}
                          className={cn(
                            "flex-1 min-h-[34px] rounded-lg text-[11px] font-bold border transition-all",
                            status === "learning"
                              ? "border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                              : "border-border text-muted-foreground hover:text-foreground"
                          )}
                        >
                          Cần ôn lại
                        </button>
                        <button
                          type="button"
                          onClick={() => setVocabMastery(item.id, "mastered")}
                          className={cn(
                            "flex-1 min-h-[34px] rounded-lg text-[11px] font-bold border transition-all",
                            status === "mastered"
                              ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                              : "border-border text-muted-foreground hover:text-foreground"
                          )}
                        >
                          Đã thuộc (+20 XP)
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </>
      ) : (
        /* ACTIVE LISTENING QUIZ MODE */
        <Card className="max-w-2xl mx-auto border-primary/25">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <Badge variant="default">
                Câu {(quizIndex % VOCAB_PHRASES.length) + 1}/{VOCAB_PHRASES.length}
              </Badge>
              <Badge variant="success">
                Đúng {quizRightCount}/{quizAnsweredCount} câu
              </Badge>
            </div>
            <CardTitle className="text-lg pt-1">
              Quiz Nghe phản xạ cụm từ công sở
            </CardTitle>
            <CardDescription>
              Bấm nút Nghe bên dưới và chọn đúng nghĩa tiếng Việt của cụm từ vừa nghe
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="rounded-2xl border border-primary/25 bg-primary/[0.05] p-6 text-center space-y-3">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button
                  size="lg"
                  onClick={() =>
                    speakText({
                      text: currentQuizItem.phrase,
                      accent,
                      rate: 0.94,
                    })
                  }
                  className="rounded-full px-7"
                >
                  <Volume2 className="h-5 w-5" />
                  Nghe cụm từ ({ACCENT_LABELS[accent].short})
                </Button>
                <Button
                  size="default"
                  variant="outline"
                  onClick={() =>
                    speakText({
                      text: currentQuizItem.exampleEn,
                      accent,
                      rate: 0.92,
                    })
                  }
                >
                  Nghe câu ví dụ
                </Button>
              </div>
              {quizPicked !== null && (
                <div className="pt-2 space-y-1">
                  <p className="text-base font-extrabold text-primary">
                    {currentQuizItem.phrase}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {accent === "en-GB" ? currentQuizItem.ipaUK : currentQuizItem.ipaUS}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-2">
              {quizOptions.map((opt, idx) => {
                const isPicked = quizPicked === idx;
                const isRight = opt.id === currentQuizItem.id;
                return (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => handleAnswerQuiz(idx)}
                    disabled={quizPicked !== null}
                    className={cn(
                      "min-h-[48px] w-full text-left px-4 py-3 rounded-2xl border text-sm font-semibold transition-all flex items-center justify-between gap-2",
                      quizPicked === null
                        ? "border-border hover:bg-accent/50"
                        : isRight
                        ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : isPicked
                        ? "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                        : "border-border opacity-55"
                    )}
                  >
                    <span>
                      {String.fromCharCode(65 + idx)}. {opt.meaningVi}
                    </span>
                    {quizPicked !== null && isRight && (
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                    )}
                    {quizPicked !== null && isPicked && !isRight && (
                      <XCircle className="h-4.5 w-4.5 text-rose-500 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {quizPicked !== null && (
              <div className="flex items-center justify-between gap-3 pt-2">
                <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-primary shrink-0" />
                  <span>
                    Ví dụ: &ldquo;{currentQuizItem.exampleEn}&rdquo;
                  </span>
                </p>
                <Button
                  onClick={() => {
                    setQuizIndex((i) => i + 1);
                    setQuizPicked(null);
                  }}
                >
                  Câu tiếp theo
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
