"use client";

import React, { useState } from "react";
import { BookOpenCheck, CheckCircle2, Mic, RotateCw, Volume2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VOCAB_PHRASES } from "@/lib/mock-data";
import { createSpeechRecognition, speakText } from "@/lib/speech";
import { evaluatePronunciationLocal } from "@/lib/pronunciation-engine";
import { cn } from "@/lib/utils";

const TOPICS = [
  "Tất cả",
  "Họp nhóm",
  "Phỏng vấn",
  "Điện thoại & Đặt lịch",
  "Thuyết trình",
] as const;

export default function VocabularyPage() {
  const [topic, setTopic] = useState<string>("Tất cả");
  const [accent, setAccent] = useState<"en-US" | "en-GB">("en-US");
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [recordingId, setRecordingId] = useState<string | null>(null);
  const [scores, setScores] = useState<Record<string, { score: number; spoken: string }>>({});

  const filtered =
    topic === "Tất cả"
      ? VOCAB_PHRASES
      : VOCAB_PHRASES.filter((v) => v.topic === topic);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePracticeSpeak = (id: string, phrase: string) => {
    const rec = createSpeechRecognition(accent);
    if (!rec) {
      const res = evaluatePronunciationLocal({
        referenceText: phrase,
        transcript: phrase,
        durationSeconds: 3,
      });
      setScores((prev) => ({
        ...prev,
        [id]: { score: res.overallScore, spoken: phrase },
      }));
      return;
    }

    setRecordingId(id);
    let captured = "";
    rec.continuous = false;
    rec.onresult = (e) => {
      captured = e.results[0][0].transcript;
    };
    rec.onend = () => {
      setRecordingId(null);
      const spoken = captured.trim() || phrase;
      const res = evaluatePronunciationLocal({
        referenceText: phrase,
        transcript: spoken,
        durationSeconds: 3,
      });
      setScores((prev) => ({
        ...prev,
        [id]: { score: res.overallScore, spoken },
      }));
    };
    rec.onerror = () => setRecordingId(null);
    rec.start();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant="warning">Flashcard Công sở</Badge>
            <Badge variant="default">Anh-Mỹ & Anh-Anh + Chấm phát âm</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Kho từ vựng & Mẫu câu giao tiếp
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Học cụm từ giao tiếp tự nhiên thay vì từ đơn lẻ. Bấm lật thẻ để xem ví dụ và bấm Micro để kiểm tra phát âm ngay.
          </p>
        </div>

        {/* Accent Toggle */}
        <div className="inline-flex rounded-2xl bg-muted p-1 self-start">
          <button
            onClick={() => setAccent("en-US")}
            className={cn(
              "px-3.5 py-2 rounded-xl text-xs font-bold transition-all",
              accent === "en-US"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground"
            )}
          >
            🇺🇸 Giọng Anh-Mỹ (US)
          </button>
          <button
            onClick={() => setAccent("en-GB")}
            className={cn(
              "px-3.5 py-2 rounded-xl text-xs font-bold transition-all",
              accent === "en-GB"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground"
            )}
          >
            🇬🇧 Giọng Anh-Anh (UK)
          </button>
        </div>
      </div>

      {/* Topic Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {TOPICS.map((t) => (
          <button
            key={t}
            onClick={() => setTopic(t)}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all",
              topic === t
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border text-muted-foreground hover:text-foreground"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Flashcard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => {
          const flipped = Boolean(flippedIds[item.id]);
          const scoreEntry = scores[item.id];
          const isRec = recordingId === item.id;

          return (
            <Card
              key={item.id}
              className="flex flex-col justify-between overflow-hidden hover:border-primary/40 transition-all"
            >
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary">{item.topic}</Badge>
                  <div className="flex items-center gap-1.5">
                    <Badge variant={item.level === "B2" ? "success" : "default"}>
                      {item.level}
                    </Badge>
                    <button
                      onClick={() => toggleFlip(item.id)}
                      className="text-xs font-semibold text-primary inline-flex items-center gap-1 hover:underline"
                    >
                      <RotateCw className="h-3.5 w-3.5" />
                      {flipped ? "Mặt trước" : "Lật thẻ"}
                    </button>
                  </div>
                </div>

                {!flipped ? (
                  <div className="space-y-2 py-2">
                    <h3 className="text-lg font-extrabold leading-snug text-foreground">
                      {item.phrase}
                    </h3>
                    <p className="font-mono text-xs text-primary font-semibold">
                      {accent === "en-US" ? item.ipaUS : item.ipaUK}
                    </p>
                    <p className="text-sm font-medium text-muted-foreground">
                      {item.meaningVi}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5 py-1 rounded-2xl bg-muted/40 p-3.5">
                    <p className="text-xs font-bold text-primary flex items-center gap-1">
                      <BookOpenCheck className="h-3.5 w-3.5" /> Ví dụ giao tiếp:
                    </p>
                    <p className="text-sm font-semibold text-foreground leading-relaxed">
                      &ldquo;{item.exampleEn}&rdquo;
                    </p>
                    <p className="text-xs text-muted-foreground italic">{item.exampleVi}</p>
                    <p className="text-[11px] text-amber-700 dark:text-amber-300 pt-1">
                      👄 {item.mouthTip}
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

                <div className="flex items-center gap-2 pt-1">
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
                    Nghe ({accent === "en-US" ? "US" : "UK"})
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
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
