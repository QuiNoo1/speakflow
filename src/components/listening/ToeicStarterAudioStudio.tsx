"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  BookmarkPlus,
  CheckCircle2,
  Circle,
  Download,
  FastForward,
  Headphones,
  Lightbulb,
  Pause,
  Play,
  Repeat,
  Rewind,
  SkipBack,
  SkipForward,
  StickyNote,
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
import { Progress } from "@/components/ui/progress";
import {
  STARTER_AUDIO_TRACKS,
  STARTER_UNITS,
  type StarterAudioTrack,
} from "@/lib/toeic-starter";
import { useLearnerStore } from "@/lib/learner-store";
import { cn, formatTime } from "@/lib/utils";

const SPEEDS = [0.75, 0.85, 1.0, 1.15, 1.25];
const COMPLETED_KEY = "speakflow-starter-completed-v1";
const NOTES_KEY = "speakflow-starter-notes-v1";

export function ToeicStarterAudioStudio() {
  const { recordPracticeActivity } = useLearnerStore();

  const [packFilter, setPackFilter] = useState<"all" | "1-6" | "7-10">("all");
  const [selectedUnit, setSelectedUnit] = useState<number>(1);
  const [activeTrackId, setActiveTrackId] = useState<string>(
    STARTER_AUDIO_TRACKS[0]?.id || "u01-p1"
  );

  // Audio player state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(
    STARTER_AUDIO_TRACKS[0]?.durationSec || 120
  );
  const [rate, setRate] = useState<number>(1.0);
  const [autoNext, setAutoNext] = useState<boolean>(true);
  const [loopA, setLoopA] = useState<number | null>(null);
  const [loopB, setLoopB] = useState<number | null>(null);

  // Persisted progress & dictation notes
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [notesMap, setNotesMap] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const savedDone = window.localStorage.getItem(COMPLETED_KEY);
      if (savedDone) setCompletedIds(JSON.parse(savedDone) as string[]);
      const savedNotes = window.localStorage.getItem(NOTES_KEY);
      if (savedNotes) setNotesMap(JSON.parse(savedNotes) as Record<string, string>);
    } catch {
      // ignore storage errors
    }
  }, []);

  const activeTrack: StarterAudioTrack =
    STARTER_AUDIO_TRACKS.find((t) => t.id === activeTrackId) ||
    STARTER_AUDIO_TRACKS[0];

  const activeTrackIndex = STARTER_AUDIO_TRACKS.findIndex(
    (t) => t.id === activeTrack.id
  );

  const visibleUnits =
    packFilter === "all"
      ? STARTER_UNITS
      : STARTER_UNITS.filter((u) => u.pack === packFilter);

  const currentUnitMeta =
    STARTER_UNITS.find((u) => u.unit === selectedUnit) || STARTER_UNITS[0];

  // Sync playbackRate whenever rate or track changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, [rate, activeTrackId]);

  const selectTrack = (track: StarterAudioTrack, autoPlay = false) => {
    setActiveTrackId(track.id);
    setSelectedUnit(track.unit);
    setCurrentTime(0);
    setDuration(track.durationSec);
    setLoopA(null);
    setLoopB(null);
    setIsPlaying(false);

    window.setTimeout(() => {
      const el = audioRef.current;
      if (!el) return;
      el.currentTime = 0;
      el.playbackRate = rate;
      if (autoPlay) {
        el.play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }, 60);
  };

  const handleTogglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      el.playbackRate = rate;
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleSeek = (newTime: number) => {
    const el = audioRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(duration || activeTrack.durationSec, newTime));
    el.currentTime = clamped;
    setCurrentTime(clamped);
  };

  const handleJump = (deltaSec: number) => {
    handleSeek(currentTime + deltaSec);
  };

  const handleSetLoopPoint = (which: "A" | "B") => {
    if (which === "A") {
      setLoopA(currentTime);
      if (loopB !== null && loopB <= currentTime) {
        setLoopB(null);
      }
    } else {
      if (loopA === null) {
        setLoopA(Math.max(0, currentTime - 5));
      }
      if (loopA !== null && currentTime <= loopA + 0.5) {
        setLoopB(Math.min(duration, loopA + 4));
      } else {
        setLoopB(currentTime);
      }
    }
  };

  const toggleTrackComplete = (trackId: string) => {
    setCompletedIds((prev) => {
      const exists = prev.includes(trackId);
      const next = exists ? prev.filter((id) => id !== trackId) : [...prev, trackId];
      try {
        window.localStorage.setItem(COMPLETED_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      if (!exists) {
        recordPracticeActivity({ xp: 25, speakingMinutes: 3 });
      }
      return next;
    });
  };

  const handleNoteChange = (val: string) => {
    setNotesMap((prev) => {
      const next = { ...prev, [activeTrack.id]: val };
      try {
        window.localStorage.setItem(NOTES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const insertTimestamp = () => {
    const stamp = `[${formatTime(Math.floor(currentTime))}] `;
    const prev = notesMap[activeTrack.id] || "";
    const prefix = prev && !prev.endsWith("\n") ? `${prev}\n` : prev;
    handleNoteChange(`${prefix}${stamp}`);
  };

  const completedCount = completedIds.length;
  const totalTracks = STARTER_AUDIO_TRACKS.length;
  const overallPct = Math.round((completedCount / Math.max(1, totalTracks)) * 100);
  const isCurrentDone = completedIds.includes(activeTrack.id);

  return (
    <div className="space-y-6">
      {/* Progress Overview Banner */}
      <Card className="border-primary/25 bg-gradient-to-r from-indigo-500/[0.06] via-card to-emerald-500/[0.06]">
        <CardContent className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="success">Audio Giọng Bản Xứ Thật (MP3)</Badge>
              <Badge variant="default">TOEIC New Format Starter • 10 Units • 40 Tracks</Badge>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Trọn bộ file nghe chính thức Unit 1–6 (24 track) &amp; Unit 7–10 (16 track) đã tối ưu MP3 cho trình duyệt — hỗ trợ tua -3s/-5s, tốc độ 0.75x–1.25x và lặp A–B theo giây thực tế.
            </p>
          </div>
          <div className="md:w-56 space-y-1.5 shrink-0">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Tiến độ hoàn thành</span>
              <span className="text-emerald-600 dark:text-emerald-400">
                {completedCount}/{totalTracks} ({overallPct}%)
              </span>
            </div>
            <Progress value={overallPct} indicatorClassName="bg-emerald-500" />
          </div>
        </CardContent>
      </Card>

      {/* Pack Filter & Unit Selector */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-muted-foreground">Chọn bộ Unit:</span>
          {(
            [
              { id: "all", label: "Tất cả (Unit 1–10 • 40 track)" },
              { id: "1-6", label: "Unit 1–6 (24 track)" },
              { id: "7-10", label: "Unit 7–10 (16 track)" },
            ] as const
          ).map((f) => (
            <button
              type="button"
              key={f.id}
              onClick={() => {
                setPackFilter(f.id);
                if (f.id === "7-10" && selectedUnit <= 6) setSelectedUnit(7);
                if (f.id === "1-6" && selectedUnit > 6) setSelectedUnit(1);
              }}
              className={cn(
                "min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all",
                packFilter === f.id
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-card border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {visibleUnits.map((u) => {
            const doneInUnit = u.tracks.filter((t) => completedIds.includes(t.id)).length;
            const active = u.unit === selectedUnit;
            return (
              <button
                type="button"
                key={u.unit}
                onClick={() => setSelectedUnit(u.unit)}
                className={cn(
                  "text-left p-3 rounded-2xl border transition-all space-y-1",
                  active
                    ? "border-primary bg-primary/10 ring-1 ring-primary/30 shadow-sm"
                    : "border-border/80 bg-card hover:bg-accent/50"
                )}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-extrabold text-primary">
                    Unit {u.unit}
                  </span>
                  <span
                    className={cn(
                      "text-[10px] font-bold px-1.5 py-0.5 rounded-md",
                      doneInUnit === 4
                        ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {doneInUnit}/4
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-foreground line-clamp-1">
                  {u.focusEn}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Player + Notes on Left (8 cols), Current Unit 4 Tracks on Right (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Real HTML5 Native Audio Player + Dictation Scratchpad */}
        <div className="lg:col-span-8 space-y-4">
          <Card className="border-primary/30">
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="default">Track #{activeTrack.trackNumber}/40</Badge>
                  <Badge variant="secondary">{activeTrack.partLabel}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant={isCurrentDone ? "secondary" : "outline"}
                    onClick={() => toggleTrackComplete(activeTrack.id)}
                  >
                    {isCurrentDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Đã hoàn thành
                      </>
                    ) : (
                      <>
                        <Circle className="h-3.5 w-3.5" />
                        Đánh dấu xong (+25 XP)
                      </>
                    )}
                  </Button>
                  <a
                    href={activeTrack.audioUrl}
                    download={`TOEIC-Starter-${activeTrack.id}.mp3`}
                    aria-label="Tải file MP3 track này"
                    title="Tải file MP3 về máy"
                    className="h-9 w-9 rounded-lg border border-border bg-card hover:bg-accent inline-flex items-center justify-center text-muted-foreground hover:text-foreground"
                  >
                    <Download className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <CardTitle className="text-lg pt-1">{activeTrack.title}</CardTitle>
              <CardDescription>
                {currentUnitMeta.titleVi} • File gốc: {activeTrack.sourceFile} ({activeTrack.sizeKb} KB)
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Hidden native HTML5 audio engine */}
              <audio
                ref={audioRef}
                src={activeTrack.audioUrl}
                preload="metadata"
                onLoadedMetadata={(e) => {
                  const dur = e.currentTarget.duration;
                  if (Number.isFinite(dur) && dur > 0) setDuration(dur);
                }}
                onTimeUpdate={(e) => {
                  const t = e.currentTarget.currentTime;
                  if (loopA !== null && loopB !== null && t >= loopB) {
                    e.currentTarget.currentTime = loopA;
                    setCurrentTime(loopA);
                    return;
                  }
                  setCurrentTime(t);
                }}
                onEnded={() => {
                  if (loopA !== null && loopB !== null && audioRef.current) {
                    audioRef.current.currentTime = loopA;
                    audioRef.current.play().catch(() => {});
                    return;
                  }
                  setIsPlaying(false);
                  if (autoNext && activeTrackIndex + 1 < STARTER_AUDIO_TRACKS.length) {
                    selectTrack(STARTER_AUDIO_TRACKS[activeTrackIndex + 1], true);
                  }
                }}
              />

              {/* Seekable Scrubber Bar */}
              <div className="rounded-2xl border border-border/80 bg-muted/35 p-4 space-y-3">
                <div className="space-y-1.5">
                  <input
                    type="range"
                    aria-label="Thanh tua thời gian audio"
                    min={0}
                    max={Math.max(1, Math.floor(duration))}
                    step={0.5}
                    value={Math.min(currentTime, duration)}
                    onChange={(e) => handleSeek(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer h-2 rounded-lg"
                  />
                  <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                    <span>{formatTime(Math.floor(currentTime))}</span>
                    {loopA !== null && (
                      <span className="text-primary font-bold">
                        Lặp A–B: {formatTime(Math.floor(loopA))} →{" "}
                        {loopB !== null ? formatTime(Math.floor(loopB)) : "..."}
                      </span>
                    )}
                    <span>{formatTime(Math.round(duration))}</span>
                  </div>
                </div>

                {/* Transport Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <Button
                      size="icon"
                      variant="outline"
                      aria-label="Track trước"
                      disabled={activeTrackIndex <= 0}
                      onClick={() => {
                        if (activeTrackIndex > 0) {
                          selectTrack(STARTER_AUDIO_TRACKS[activeTrackIndex - 1], isPlaying);
                        }
                      }}
                    >
                      <SkipBack className="h-4 w-4" />
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleJump(-5)}
                    >
                      <Rewind className="h-3.5 w-3.5" />
                      -5s
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleJump(-3)}
                    >
                      -3s
                    </Button>

                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={isPlaying ? "Tạm dừng audio" : "Phát audio"}
                      className="h-12 w-12 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center shadow-md shadow-primary/25 transition-transform active:scale-95"
                    >
                      {isPlaying ? (
                        <Pause className="h-5 w-5" />
                      ) : (
                        <Play className="h-5 w-5 ml-0.5" />
                      )}
                    </button>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleJump(5)}
                    >
                      +5s
                      <FastForward className="h-3.5 w-3.5" />
                    </Button>

                    <Button
                      size="icon"
                      variant="outline"
                      aria-label="Track tiếp theo"
                      disabled={activeTrackIndex >= STARTER_AUDIO_TRACKS.length - 1}
                      onClick={() => {
                        if (activeTrackIndex + 1 < STARTER_AUDIO_TRACKS.length) {
                          selectTrack(STARTER_AUDIO_TRACKS[activeTrackIndex + 1], isPlaying);
                        }
                      }}
                    >
                      <SkipForward className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Speed Pills */}
                  <div className="flex items-center gap-1 flex-wrap">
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
                            : "border-border bg-card text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {s}x
                      </button>
                    ))}
                  </div>
                </div>

                {/* True Timestamp A-B Loop & Auto-Next Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/60">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Button
                      size="sm"
                      variant={loopA !== null ? "soft" : "outline"}
                      onClick={() => handleSetLoopPoint("A")}
                    >
                      <Repeat className="h-3.5 w-3.5" />
                      Đặt điểm A {loopA !== null ? `(${formatTime(Math.floor(loopA))})` : ""}
                    </Button>
                    <Button
                      size="sm"
                      variant={loopB !== null ? "default" : "outline"}
                      onClick={() => handleSetLoopPoint("B")}
                    >
                      Đặt điểm B {loopB !== null ? `(${formatTime(Math.floor(loopB))})` : ""}
                    </Button>
                    {(loopA !== null || loopB !== null) && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setLoopA(null);
                          setLoopB(null);
                        }}
                      >
                        Tắt lặp A–B
                      </Button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setAutoNext((v) => !v)}
                    className={cn(
                      "min-h-[32px] px-3 py-1 rounded-lg text-xs font-bold border transition-colors",
                      autoNext
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : "border-border text-muted-foreground"
                    )}
                  >
                    Tự chuyển track: {autoNext ? "BẬT" : "TẮT"}
                  </button>
                </div>
              </div>

              {/* Listening Tip for Current Part */}
              <div className="rounded-2xl bg-amber-500/10 border border-amber-500/25 p-3.5 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                <Lightbulb className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  <strong>Chiến thuật {activeTrack.partLabel}: </strong>
                  {activeTrack.tipVi}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Dictation & Timestamped Notes Pad */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle as="h3" className="text-base flex items-center gap-2">
                  <StickyNote className="h-4.5 w-4.5 text-primary" />
                  Sổ chép chính tả &amp; Ghi chú cho {activeTrack.id.toUpperCase()}
                </CardTitle>
                <Button size="sm" variant="soft" onClick={insertTimestamp}>
                  <BookmarkPlus className="h-3.5 w-3.5" />
                  Chèn mốc giờ [{formatTime(Math.floor(currentTime))}]
                </Button>
              </div>
              <CardDescription>
                Ghi lại đáp án A/B/C/D, từ mới nghe chưa rõ hoặc câu chép chính tả (tự động lưu theo từng track)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <textarea
                rows={5}
                value={notesMap[activeTrack.id] || ""}
                onChange={(e) => handleNoteChange(e.target.value)}
                placeholder="Ví dụ:&#10;[00:25] Câu 1 chọn B — từ khóa 'conference table'&#10;[01:12] Đoạn này nói nối âm nhanh, đặt lặp A-B nghe lại 3 lần..."
                className="w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </CardContent>
          </Card>
        </div>

        {/* Right: 4 Tracks in Selected Unit */}
        <div className="lg:col-span-4 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle as="h3" className="text-base flex items-center gap-2">
                <Headphones className="h-4.5 w-4.5 text-primary" />
                {currentUnitMeta.titleVi}
              </CardTitle>
              <CardDescription>
                Chủ đề: {currentUnitMeta.focusEn} • 4 track chuẩn Part 1–4
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {currentUnitMeta.tracks.map((track) => {
                const isSelected = track.id === activeTrack.id;
                const isDone = completedIds.includes(track.id);
                const hasNote = Boolean((notesMap[track.id] || "").trim());

                return (
                  <div
                    key={track.id}
                    className={cn(
                      "rounded-2xl border p-3 transition-all flex items-start gap-2.5",
                      isSelected
                        ? "border-primary bg-primary/10 ring-1 ring-primary/25 shadow-sm"
                        : "border-border/80 bg-card hover:bg-accent/50"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => selectTrack(track, true)}
                      className="flex-1 text-left min-w-0 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-primary inline-flex items-center gap-1">
                          <Volume2 className="h-3.5 w-3.5" />
                          Part {track.part}
                        </span>
                        <span className="text-[11px] font-mono text-muted-foreground">
                          {formatTime(track.durationSec)}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-foreground leading-snug">
                        {track.partLabel.split("•")[1]?.trim() || track.title}
                      </p>
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <span>Track #{track.trackNumber}</span>
                        {hasNote && (
                          <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                            • Có ghi chú
                          </span>
                        )}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleTrackComplete(track.id)}
                      aria-label={
                        isDone
                          ? `Bỏ đánh dấu hoàn thành Track ${track.trackNumber}`
                          : `Đánh dấu hoàn thành Track ${track.trackNumber}`
                      }
                      className="h-9 w-9 rounded-xl inline-flex items-center justify-center shrink-0 hover:bg-primary/10"
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      ) : (
                        <Circle className="h-5 w-5 text-muted-foreground" />
                      )}
                    </button>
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
