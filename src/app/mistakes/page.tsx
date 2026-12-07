"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Headphones,
  Sparkles,
  Trash2,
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
import { AudioClipPlayer } from "@/components/audio/AudioClipPlayer";
import { useLearnerStore } from "@/lib/learner-store";
import { cn } from "@/lib/utils";

export default function MistakesPage() {
  const { state, resolveMistake, clearResolvedMistakes } = useLearnerStore();
  const [skillFilter, setSkillFilter] = useState<"all" | "listening" | "reading">("all");
  const [statusFilter, setStatusFilter] = useState<"active" | "resolved" | "all">("active");
  const [retryPicks, setRetryPicks] = useState<Record<string, number>>({});
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);

  const unresolvedCount = state.mistakes.filter((m) => !m.resolved).length;
  const resolvedCount = state.mistakes.filter((m) => m.resolved).length;

  const filtered = state.mistakes.filter((m) => {
    if (skillFilter !== "all" && m.skill !== skillFilter) return false;
    if (statusFilter === "active" && m.resolved) return false;
    if (statusFilter === "resolved" && !m.resolved) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Badge variant="warning">Ôn lỗi thông minh chuẩn STUDY4</Badge>
            <Badge variant="success">Làm đúng lại +15 XP / câu</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Sổ tay câu sai (Mistake Notebook)
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Mọi câu bạn trả lời sai ở Placement Test, Luyện Đọc Part 5–7 và Thi thử TOEIC đều tự động gom về đây để bạn làm lại đến khi khắc phục hoàn toàn.
          </p>
        </div>

        {resolvedCount > 0 && (
          <Button variant="outline" size="sm" onClick={clearResolvedMistakes}>
            <Trash2 className="h-3.5 w-3.5" />
            Dọn {resolvedCount} câu đã khắc phục
          </Button>
        )}
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-muted-foreground">Cần ôn lại ngay</p>
              <p className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-0.5">
                {unresolvedCount} câu
              </p>
            </div>
            <div className="h-10 w-10 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
              <AlertCircle className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-muted-foreground">Đã khắc phục</p>
              <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">
                {resolvedCount} câu
              </p>
            </div>
            <div className="h-10 w-10 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-muted-foreground">Tổng câu đã lưu</p>
              <p className="text-2xl font-extrabold text-primary mt-0.5">
                {state.mistakes.length} câu
              </p>
            </div>
            <div className="h-10 w-10 rounded-2xl bg-primary/15 text-primary flex items-center justify-center">
              <BookOpenCheck className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl bg-muted p-1">
          {(
            [
              { id: "active", label: `Cần ôn (${unresolvedCount})` },
              { id: "resolved", label: `Đã khắc phục (${resolvedCount})` },
              { id: "all", label: `Tất cả (${state.mistakes.length})` },
            ] as const
          ).map((s) => (
            <button
              type="button"
              key={s.id}
              onClick={() => setStatusFilter(s.id)}
              className={cn(
                "min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                statusFilter === s.id
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-2xl bg-muted p-1">
          {(
            [
              { id: "all", label: "Cả Nghe & Đọc" },
              { id: "listening", label: "Listening" },
              { id: "reading", label: "Reading" },
            ] as const
          ).map((sk) => (
            <button
              type="button"
              key={sk.id}
              onClick={() => setSkillFilter(sk.id)}
              className={cn(
                "min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                skillFilter === sk.id
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {sk.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mistakes List */}
      {filtered.length === 0 ? (
        <Card className="border-dashed border-2">
          <CardContent className="p-10 text-center space-y-4">
            <div className="mx-auto h-14 w-14 rounded-3xl bg-emerald-500/12 text-emerald-600 flex items-center justify-center">
              <Sparkles className="h-7 w-7" />
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-extrabold">
                {statusFilter === "active"
                  ? "Tuyệt vời! Bạn không còn câu sai nào cần ôn lại"
                  : "Chưa có câu hỏi nào trong mục lọc này"}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
                Hãy tiếp tục luyện Reading Part 5–7 hoặc làm đề thi thử TOEIC mới để thử thách bản thân nhé!
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <Link href="/reading" className={buttonVariants({ variant: "default" })}>
                <FileText className="h-4 w-4" />
                Luyện Reading Part 5–7
              </Link>
              <Link href="/toeic-test" className={buttonVariants({ variant: "outline" })}>
                <ClipboardCheck className="h-4 w-4" />
                Thi thử TOEIC L&amp;R
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filtered.map((m) => {
            const retryPick = retryPicks[m.id];
            const hasRetried = retryPick !== undefined;
            const retryCorrect = hasRetried && retryPick === m.correctIndex;

            return (
              <Card
                key={m.id}
                className={cn(
                  "transition-all",
                  m.resolved
                    ? "border-emerald-500/35 bg-emerald-500/[0.02]"
                    : "border-amber-500/30"
                )}
              >
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant={m.skill === "listening" ? "default" : "secondary"}>
                        {m.skill === "listening" ? (
                          <span className="inline-flex items-center gap-1">
                            <Headphones className="h-3 w-3" /> Listening
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1">
                            <FileText className="h-3 w-3" /> Reading
                          </span>
                        )}
                      </Badge>
                      <Badge variant="secondary">{m.partLabel}</Badge>
                      <Badge variant="warning">{m.topicTag}</Badge>
                      <span className="text-[11px] text-muted-foreground">
                        Từ: {m.source} ({m.recordedAt})
                      </span>
                    </div>
                    {m.resolved && (
                      <Badge variant="success">Đã khắc phục</Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-3.5">
                  {m.audioScript && (
                    <AudioClipPlayer
                      clipId={`mistake-${m.id}`}
                      text={m.audioScript}
                      accent={m.accent || "en-US"}
                      activeClipId={activeAudioId}
                      onActiveChange={setActiveAudioId}
                      compact
                    />
                  )}

                  {m.passageSnippet && (
                    <p className="text-xs text-muted-foreground rounded-xl bg-muted/40 border border-border/70 p-3 leading-relaxed">
                      {m.passageSnippet}
                    </p>
                  )}

                  <p className="text-sm font-bold text-foreground leading-relaxed">
                    {m.question}
                  </p>

                  {m.userPickedIndex !== null && !hasRetried && !m.resolved && (
                    <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">
                      Lần trước bạn đã chọn nhầm: {String.fromCharCode(65 + m.userPickedIndex)}.{" "}
                      {m.options[m.userPickedIndex]} — Hãy thử chọn lại đáp án đúng!
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {m.options.map((opt, oIdx) => {
                      const isPicked = retryPick === oIdx;
                      const isRight = oIdx === m.correctIndex;
                      const reveal = hasRetried || m.resolved;

                      return (
                        <button
                          type="button"
                          key={oIdx}
                          onClick={() => {
                            setRetryPicks((prev) => ({ ...prev, [m.id]: oIdx }));
                            if (oIdx === m.correctIndex && !m.resolved) {
                              resolveMistake(m.id);
                            }
                          }}
                          className={cn(
                            "min-h-[42px] text-left px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all flex items-center justify-between gap-2",
                            !reveal
                              ? "border-border bg-card hover:bg-accent/50"
                              : isRight
                              ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                              : isPicked
                              ? "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                              : "border-border opacity-55"
                          )}
                        >
                          <span>
                            {String.fromCharCode(65 + oIdx)}. {opt}
                          </span>
                          {reveal && isRight && (
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                          )}
                          {reveal && isPicked && !isRight && (
                            <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {(hasRetried || m.resolved) && (
                    <div className="rounded-xl bg-muted/50 border border-border/70 p-3 text-xs space-y-1">
                      {retryCorrect && (
                        <p className="font-bold text-emerald-600 dark:text-emerald-400">
                          Chính xác! Đã đánh dấu khắc phục (+15 XP).
                        </p>
                      )}
                      {m.audioScript && (
                        <p className="italic text-muted-foreground">
                          Transcript: &ldquo;{m.audioScript}&rdquo;
                        </p>
                      )}
                      <p className="text-foreground/90">
                        <strong>Giải thích:</strong> {m.explanationVi}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
