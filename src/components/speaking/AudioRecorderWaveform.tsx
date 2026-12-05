"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Mic,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Timer,
  Volume2,
  Wand2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  createSpeechRecognition,
  type SpeechRecognitionLike,
} from "@/lib/speech";
import { saveRecordingBlob } from "@/lib/supabase";
import { cn, formatTime } from "@/lib/utils";

interface AudioRecorderWaveformProps {
  exerciseId: string;
  prepSeconds: number;
  speakSeconds: number;
  demoSampleTranscript: string;
  isEvaluating: boolean;
  onCompleteRecording: (payload: {
    transcript: string;
    durationSeconds: number;
    audioUrl: string | null;
    audioBase64?: string | null;
    audioMimeType?: string | null;
  }) => void;
}

export function AudioRecorderWaveform({
  exerciseId,
  prepSeconds,
  speakSeconds,
  demoSampleTranscript,
  isEvaluating,
  onCompleteRecording,
}: AudioRecorderWaveformProps) {
  const [phase, setPhase] = useState<"idle" | "prep" | "recording" | "review">("idle");
  const [countdown, setCountdown] = useState<number>(speakSeconds);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [transcript, setTranscript] = useState<string>("");
  const [interimText, setInterimText] = useState<string>("");
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [recordedAudioBase64, setRecordedAudioBase64] = useState<string | null>(null);
  const [recordedMimeType, setRecordedMimeType] = useState<string | null>(null);
  const [micWarning, setMicWarning] = useState<string | null>(null);
  const [isSimulatingWave, setIsSimulatingWave] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const startTimeRef = useRef<number>(0);

  // Reset when exercise changes
  useEffect(() => {
    cleanupStreams();
    setPhase("idle");
    setCountdown(speakSeconds);
    setElapsedSeconds(0);
    setTranscript("");
    setInterimText("");
    setRecordedAudioUrl(null);
    setRecordedAudioBase64(null);
    setRecordedMimeType(null);
    setMicWarning(null);
    setIsSimulatingWave(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exerciseId, speakSeconds]);

  useEffect(() => {
    return () => cleanupStreams();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Countdown timer for prep & recording phases
  useEffect(() => {
    if (phase !== "prep" && phase !== "recording") return;
    const interval = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (phase === "prep") {
            startRecording();
            return speakSeconds;
          } else {
            stopRecording();
            return 0;
          }
        }
        return prev - 1;
      });
      if (phase === "recording") {
        setElapsedSeconds((e) => e + 1);
      }
    }, 1000);

    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, speakSeconds]);

  const cleanupStreams = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  };

  // Real-time audio waveform visualizer on HTML5 Canvas
  const drawWaveform = (simulate = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const barCount = 44;
    const dataArray = analyserRef.current
      ? new Uint8Array(analyserRef.current.frequencyBinCount)
      : new Uint8Array(64);

    let tick = 0;
    const render = () => {
      animationRef.current = requestAnimationFrame(render);
      tick += 0.08;

      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      if (analyserRef.current && !simulate) {
        analyserRef.current.getByteFrequencyData(dataArray);
      }

      const gap = width / barCount;
      const barWidth = Math.max(3, gap * 0.54);

      for (let i = 0; i < barCount; i++) {
        let amplitude = 0.14;
        if (simulate) {
          const wave =
            Math.abs(Math.sin(tick * 1.4 + i * 0.35)) * 0.65 +
            Math.abs(Math.cos(tick * 0.9 - i * 0.22)) * 0.25;
          const envelope = Math.sin((i / barCount) * Math.PI);
          amplitude = Math.max(0.12, wave * (0.35 + envelope * 0.65));
        } else if (analyserRef.current) {
          const binIndex = Math.floor((i / barCount) * (dataArray.length * 0.65));
          amplitude = Math.max(0.1, dataArray[binIndex] / 255);
        }

        const barHeight = Math.max(8, amplitude * (height - 12));
        const x = i * gap + (gap - barWidth) / 2;
        const y = (height - barHeight) / 2;

        const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
        gradient.addColorStop(0, "#6366f1");
        gradient.addColorStop(0.5, "#8b5cf6");
        gradient.addColorStop(1, "#10b981");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, 999);
        ctx.fill();
      }
    };

    render();
  };

  const startPrepTimer = () => {
    setMicWarning(null);
    setCountdown(prepSeconds);
    setPhase("prep");
  };

  const startRecording = async () => {
    setMicWarning(null);
    setTranscript("");
    setInterimText("");
    setRecordedAudioUrl(null);
    setRecordedAudioBase64(null);
    setRecordedMimeType(null);
    setElapsedSeconds(0);
    setCountdown(speakSeconds);
    setPhase("recording");
    startTimeRef.current = Date.now();
    chunksRef.current = [];

    // 1) Microphone stream + Web Audio AnalyserNode + MediaRecorder
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;

        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const audioCtx = new AudioCtx();
        audioCtxRef.current = audioCtx;
        const source = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.78;
        source.connect(analyser);
        analyserRef.current = analyser;

        const recorder = new MediaRecorder(stream);
        mediaRecorderRef.current = recorder;
        recorder.ondataavailable = (e) => {
          if (e.data.size > 0) chunksRef.current.push(e.data);
        };
        recorder.onstop = async () => {
          if (chunksRef.current.length > 0) {
            const mime = recorder.mimeType || "audio/webm";
            const blob = new Blob(chunksRef.current, { type: mime });
            const saved = await saveRecordingBlob(blob, exerciseId);
            setRecordedAudioUrl(saved.localUrl);
            setRecordedMimeType(mime.split(";")[0] || "audio/webm");

            // Convert recorded audio blob to base64 (capped at 4MB) for Gemini Multimodal Audio grading
            if (blob.size <= 4 * 1024 * 1024) {
              const reader = new FileReader();
              reader.onloadend = () => {
                if (typeof reader.result === "string") {
                  const base64 = reader.result.split(",")[1] || null;
                  setRecordedAudioBase64(base64);
                }
              };
              reader.readAsDataURL(blob);
            }
          }
        };
        recorder.start();
        setIsSimulatingWave(false);
        drawWaveform(false);
      } else {
        setMicWarning(
          "Trình duyệt chưa hỗ trợ thu âm micro trực tiếp. Đang bật sóng âm mô phỏng — bạn có thể nhập/chỉnh câu nói hoặc dùng nút Demo nhanh."
        );
        setIsSimulatingWave(true);
        drawWaveform(true);
      }
    } catch {
      setMicWarning(
        "Chưa cấp quyền Microphone hoặc thiết bị không có micro. Đang dùng chế độ sóng âm mô phỏng — bạn vẫn có thể chấm điểm thử ngay bằng nút Demo nhanh bên dưới."
      );
      setIsSimulatingWave(true);
      drawWaveform(true);
    }

    // 2) Live Speech-to-Text via Web Speech API
    const recognition = createSpeechRecognition("en-US");
    if (recognition) {
      recognitionRef.current = recognition;
      recognition.onresult = (event) => {
        let finalStr = "";
        let interimStr = "";
        for (let i = 0; i < event.results.length; i++) {
          const res = event.results[i];
          if (res.isFinal) {
            finalStr += res[0].transcript + " ";
          } else {
            interimStr += res[0].transcript;
          }
        }
        if (finalStr.trim()) {
          setTranscript(finalStr.trim());
        }
        setInterimText(interimStr);
      };
      recognition.onerror = () => {
        // Silent fallback so user can still edit transcript or use demo
      };
      try {
        recognition.start();
      } catch {
        // ignore duplicate starts
      }
    }
  };

  const stopRecording = () => {
    const duration = Math.max(
      2,
      Math.round((Date.now() - startTimeRef.current) / 1000) || elapsedSeconds || 8
    );
    cleanupStreams();
    setInterimText("");
    setPhase("review");
    setElapsedSeconds(duration);
  };

  // Instant 1-click demo with realistic pronunciation variations (so user can test immediately)
  const runInstantDemo = () => {
    cleanupStreams();
    setMicWarning(null);
    setPhase("recording");
    setIsSimulatingWave(true);
    drawWaveform(true);

    // Slight realistic B1 imperfections so Green / Yellow / Red highlighting shines
    const demoWithRealisticAccent = demoSampleTranscript
      .replace(/colleagues/i, "college")
      .replace(/quarterly/i, "quarter")
      .replace(/Thursday/i, "Tuesday")
      .replace(/prioritize/i, "priority");

    window.setTimeout(() => {
      cleanupStreams();
      setIsSimulatingWave(false);
      setTranscript(demoWithRealisticAccent);
      setElapsedSeconds(15);
      setPhase("review");
      onCompleteRecording({
        transcript: demoWithRealisticAccent,
        durationSeconds: 15,
        audioUrl: recordedAudioUrl,
      });
    }, 1100);
  };

  const handleSubmitAssessment = () => {
    const finalSpoken = (transcript || interimText).trim();
    if (!finalSpoken && !recordedAudioBase64) return;
    onCompleteRecording({
      transcript: finalSpoken,
      durationSeconds: Math.max(3, elapsedSeconds || 12),
      audioUrl: recordedAudioUrl,
      audioBase64: recordedAudioBase64,
      audioMimeType: recordedMimeType,
    });
  };

  return (
    <div className="rounded-3xl border border-border/80 bg-card p-5 sm:p-6 shadow-sm space-y-5">
      {/* Top Status & Countdown Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Badge
            variant={
              phase === "recording"
                ? "danger"
                : phase === "prep"
                ? "warning"
                : phase === "review"
                ? "success"
                : "default"
            }
          >
            {phase === "idle" && "Sẵn sàng thu âm"}
            {phase === "prep" && "Đang chuẩn bị ý tưởng..."}
            {phase === "recording" && "● Đang thu âm giọng nói"}
            {phase === "review" && "Đã thu âm xong"}
          </Badge>
          {isSimulatingWave && phase === "recording" && (
            <span className="text-xs text-muted-foreground">(Sóng âm mô phỏng)</span>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-muted px-3 py-1.5 text-foreground">
            <Timer className="h-3.5 w-3.5 text-primary" />
            {phase === "prep" ? (
              <span className="text-amber-600 dark:text-amber-400">
                Chuẩn bị: {formatTime(countdown)}
              </span>
            ) : phase === "recording" ? (
              <span className="text-rose-600 dark:text-rose-400">
                Còn lại: {formatTime(countdown)}
              </span>
            ) : (
              <span>
                Chuẩn bị {prepSeconds}s • Nói {speakSeconds}s
              </span>
            )}
          </span>
        </div>
      </div>

      {/* Real-time Audio Waveform Canvas Container */}
      <div className="relative rounded-2xl border border-border/70 bg-gradient-to-b from-indigo-500/[0.04] to-emerald-500/[0.04] p-4 flex flex-col items-center justify-center min-h-[124px]">
        {phase === "recording" ? (
          <canvas
            ref={canvasRef}
            width={560}
            height={92}
            className="w-full max-w-xl h-[92px]"
          />
        ) : (
          <div className="flex items-center justify-center gap-1.5 h-[92px] w-full">
            {Array.from({ length: 32 }).map((_, i) => {
              const staticH = 14 + Math.round(Math.sin(i * 0.55) * 12 + 12);
              return (
                <div
                  key={i}
                  className={cn(
                    "w-1.5 rounded-full transition-all duration-300",
                    phase === "prep"
                      ? "bg-amber-400/60 animate-pulse"
                      : "bg-primary/25"
                  )}
                  style={{ height: `${staticH}px` }}
                />
              );
            })}
          </div>
        )}

        {/* Live Transcript Overlay */}
        {(transcript || interimText) && (
          <div className="w-full mt-3 pt-3 border-t border-border/60 text-sm leading-relaxed">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-1">
              Nội dung nhận diện giọng nói (Speech-to-Text):
            </span>
            <p className="text-foreground font-medium">
              {transcript}{" "}
              <span className="text-muted-foreground italic">{interimText}</span>
            </p>
          </div>
        )}
      </div>

      {/* Main Record Button + Action Controls */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {phase === "idle" && (
          <>
            <Button
              variant="outline"
              size="default"
              onClick={startPrepTimer}
              className="h-11 rounded-2xl px-4"
            >
              <Timer className="h-4 w-4 text-amber-500 shrink-0" />
              <span>Đếm ngược ({prepSeconds}s)</span>
            </Button>

            <div className="relative">
              <button
                type="button"
                onClick={startRecording}
                className="relative z-10 inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-sm font-bold whitespace-nowrap shadow-lg shadow-indigo-500/30 transition-all active:scale-95"
              >
                <Mic className="h-4.5 w-4.5 shrink-0" />
                <span>Bắt đầu thu âm ngay</span>
              </button>
            </div>

            <Button
              variant="soft"
              size="default"
              onClick={runInstantDemo}
              disabled={isEvaluating}
              className="h-11 rounded-2xl px-4"
            >
              <Wand2 className="h-4 w-4 shrink-0" />
              <span>Thử chấm AI mẫu</span>
            </Button>
          </>
        )}

        {phase === "prep" && (
          <Button size="lg" onClick={startRecording} className="rounded-full px-8">
            <Mic className="h-5 w-5" />
            Bỏ qua chuẩn bị — Nói ngay
          </Button>
        )}

        {phase === "recording" && (
          <div className="relative flex items-center gap-4">
            <span className="absolute inset-0 rounded-full bg-rose-500/30 animate-pulse-ring pointer-events-none" />
            <button
              onClick={stopRecording}
              className="relative z-10 inline-flex items-center gap-2.5 h-14 px-8 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-bold shadow-lg shadow-rose-500/30 transition-all active:scale-95"
            >
              <Square className="h-4 w-4 fill-white" />
              Dừng thu âm & Xem kết quả
            </button>
          </div>
        )}

        {phase === "review" && (
          <div className="w-full space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground">
                Kiểm tra hoặc chỉnh nhẹ bản ghi lời nói trước khi AI chấm điểm (nếu mic bị nhiễu):
              </label>
              <textarea
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                rows={3}
                placeholder="Nhập hoặc thu âm câu tiếng Anh của bạn..."
                className="w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" onClick={startRecording}>
                  <RotateCcw className="h-4 w-4" />
                  Thu âm lại
                </Button>

                {recordedAudioUrl && (
                  <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-3 py-1.5">
                    <Volume2 className="h-4 w-4 text-primary" />
                    <span className="text-xs font-semibold">Giọng của bạn:</span>
                    <audio controls src={recordedAudioUrl} className="h-7 w-44" />
                  </div>
                )}
              </div>

              <Button
                size="lg"
                variant="secondary"
                onClick={handleSubmitAssessment}
                disabled={isEvaluating || (!transcript.trim() && !recordedAudioBase64)}
                className="rounded-full px-7"
              >
                <Sparkles className="h-4.5 w-4.5" />
                {isEvaluating
                  ? "AI đang nghe & phân tích..."
                  : recordedAudioBase64
                  ? "Chấm phát âm AI (Gửi file âm thanh)"
                  : "Chấm điểm phát âm AI"}
              </Button>
            </div>
          </div>
        )}
      </div>

      {micWarning && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-800 dark:text-amber-200 flex items-center justify-between gap-3">
          <span>{micWarning}</span>
          {phase === "recording" && (
            <Button size="sm" variant="outline" onClick={runInstantDemo}>
              <Play className="h-3.5 w-3.5" />
              Dùng mẫu demo
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
