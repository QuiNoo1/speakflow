"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2 } from "lucide-react";
import {
  ACCENT_LABELS,
  estimateSpeechDurationSec,
  speakText,
  stopSpeaking,
} from "@/lib/speech";
import { AccentFlag } from "@/components/ui/AccentFlag";
import type { AccentCode } from "@/types";
import { cn, formatTime } from "@/lib/utils";

interface AudioClipPlayerProps {
  clipId: string;
  text: string;
  accent?: AccentCode;
  defaultRate?: number;
  allowSpeedControl?: boolean;
  maxPlays?: number | null;
  activeClipId?: string | null;
  onActiveChange?: (clipId: string | null) => void;
  compact?: boolean;
}

const SPEED_CHOICES = [0.85, 1.0, 1.15];

export function AudioClipPlayer({
  clipId,
  text,
  accent = "en-US",
  defaultRate = 0.96,
  allowSpeedControl = true,
  maxPlays = null,
  activeClipId,
  onActiveChange,
  compact = false,
}: AudioClipPlayerProps) {
  const [localPlaying, setLocalPlaying] = useState(false);
  const [rate, setRate] = useState(defaultRate);
  const [progressPct, setProgressPct] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [playsUsed, setPlaysUsed] = useState(0);

  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const isPlaying =
    activeClipId !== undefined ? activeClipId === clipId && localPlaying : localPlaying;

  const estDuration = estimateSpeechDurationSec(text, rate);
  const limitReached = maxPlays !== null && playsUsed >= maxPlays && !isPlaying;

  const clearProgressTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  // Stop local indicator if another clip takes focus
  useEffect(() => {
    if (activeClipId !== undefined && activeClipId !== clipId && localPlaying) {
      clearProgressTimer();
      setLocalPlaying(false);
      setProgressPct(0);
      setElapsedSec(0);
    }
  }, [activeClipId, clipId, localPlaying]);

  useEffect(() => {
    return () => {
      clearProgressTimer();
    };
  }, []);

  const startPlayback = (chosenRate = rate) => {
    if (maxPlays !== null && playsUsed >= maxPlays) return;
    clearProgressTimer();

    const durationMs = estimateSpeechDurationSec(text, chosenRate) * 1000;
    startTimeRef.current = Date.now();
    setLocalPlaying(true);
    setProgressPct(4);
    setElapsedSec(0);
    setPlaysUsed((c) => c + 1);
    onActiveChange?.(clipId);

    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min(96, Math.round((elapsed / durationMs) * 100));
      setProgressPct(pct);
      setElapsedSec(Math.floor(elapsed / 1000));
    }, 150);

    speakText({
      text,
      accent,
      rate: chosenRate,
      onEnd: () => {
        clearProgressTimer();
        setLocalPlaying(false);
        setProgressPct(100);
        setElapsedSec(Math.round(durationMs / 1000));
        if (activeClipId === clipId) {
          onActiveChange?.(null);
        }
      },
    });
  };

  const handleToggle = () => {
    if (isPlaying) {
      stopSpeaking();
      clearProgressTimer();
      setLocalPlaying(false);
      onActiveChange?.(null);
    } else {
      startPlayback(rate);
    }
  };

  const accentMeta = ACCENT_LABELS[accent];

  return (
    <div
      className={cn(
        "rounded-2xl border transition-all",
        isPlaying
          ? "border-primary/50 bg-primary/[0.06] shadow-sm"
          : "border-border/80 bg-muted/35",
        compact ? "p-2.5" : "p-3"
      )}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleToggle}
          disabled={limitReached}
          aria-label={isPlaying ? "Dừng phát audio" : "Phát đoạn audio"}
          className={cn(
            "h-10 min-w-[40px] px-3.5 rounded-xl font-bold text-xs inline-flex items-center justify-center gap-2 transition-all shrink-0",
            isPlaying
              ? "bg-rose-600 text-white hover:bg-rose-500 shadow-sm"
              : limitReached
              ? "bg-muted text-muted-foreground cursor-not-allowed"
              : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
          )}
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5 fill-current" />
              <span>Đang phát...</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>
                {limitReached
                  ? "Đã hết lượt nghe"
                  : playsUsed > 0
                  ? "Nghe lại"
                  : "Phát Audio"}
              </span>
            </>
          )}
        </button>

        {/* Progress Bar & Equalizer */}
        <div className="flex-1 min-w-[140px] space-y-1">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <AccentFlag accent={accent} />
              <span>Giọng {accentMeta.short}</span>
              {isPlaying && (
                <span className="inline-flex items-end gap-0.5 h-3 ml-1" aria-hidden="true">
                  <span className="w-0.5 bg-primary rounded-full animate-bounce h-2" />
                  <span
                    className="w-0.5 bg-primary rounded-full animate-bounce h-3"
                    style={{ animationDelay: "120ms" }}
                  />
                  <span
                    className="w-0.5 bg-primary rounded-full animate-bounce h-1.5"
                    style={{ animationDelay: "240ms" }}
                  />
                </span>
              )}
            </span>
            <span className="font-mono text-muted-foreground">
              {formatTime(elapsedSec)} / {formatTime(Math.round(estDuration))}
              {maxPlays !== null && ` • ${playsUsed}/${maxPlays} lượt`}
            </span>
          </div>

          <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-150",
                isPlaying
                  ? "bg-gradient-to-r from-indigo-500 to-emerald-500"
                  : progressPct === 100
                  ? "bg-emerald-500"
                  : "bg-primary/40"
              )}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Speed & Replay Controls */}
        <div className="flex items-center gap-1.5">
          {allowSpeedControl && (
            <div className="inline-flex items-center rounded-xl bg-background border border-border p-0.5">
              {SPEED_CHOICES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setRate(s);
                    if (isPlaying) {
                      startPlayback(s);
                    }
                  }}
                  className={cn(
                    "px-2 py-1 rounded-lg text-[11px] font-bold transition-colors",
                    Math.abs(rate - s) < 0.05
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {s}x
                </button>
              ))}
            </div>
          )}

          {playsUsed > 0 && !limitReached && !isPlaying && (
            <button
              type="button"
              onClick={() => startPlayback(rate)}
              aria-label="Phát lại từ đầu"
              title="Phát lại từ đầu"
              className="h-9 w-9 rounded-xl border border-border bg-card hover:bg-accent inline-flex items-center justify-center text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {!compact && (
        <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Volume2 className="h-3 w-3 shrink-0" />
          <span>
            {maxPlays === 1
              ? "Chế độ Thi thật chuẩn ETS: mỗi đoạn audio chỉ được nghe 1 lần."
              : "Bấm Phát Audio để nghe giọng đọc chuẩn TOEIC (US/UK/AU/CA)."}
          </span>
        </div>
      )}
    </div>
  );
}
