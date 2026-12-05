"use client";

import type { AccentCode } from "@/types";

export interface SpeakOptions {
  text: string;
  accent?: AccentCode;
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
  onWordBoundary?: (charIndex: number, wordLength: number) => void;
}

export const ACCENT_LABELS: Record<
  AccentCode,
  { short: string; label: string; regionVi: string }
> = {
  "en-US": { short: "US", label: "Anh-Mỹ (US)", regionVi: "Mỹ" },
  "en-GB": { short: "UK", label: "Anh-Anh (UK)", regionVi: "Anh" },
  "en-AU": { short: "AU", label: "Anh-Úc (AU)", regionVi: "Úc" },
  "en-CA": { short: "CA", label: "Anh-Canada (CA)", regionVi: "Canada" },
};

let cachedVoices: SpeechSynthesisVoice[] = [];

function getAvailableVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return [];
  }
  const list = window.speechSynthesis.getVoices();
  if (list.length > 0) {
    cachedVoices = list;
  }
  return cachedVoices;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoices = window.speechSynthesis.getVoices();
  };
  cachedVoices = window.speechSynthesis.getVoices();
}

export function estimateSpeechDurationSec(text: string, rate = 1.0): number {
  const words = Math.max(1, text.trim().split(/\s+/).filter(Boolean).length);
  // Natural TTS is ~2.55 words/sec at 1.0x
  return Math.max(2, (words / (2.55 * Math.max(0.5, rate))) + 0.6);
}

export function stopSpeaking(): void {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakText({
  text,
  accent = "en-US",
  rate = 1.0,
  onStart,
  onEnd,
  onError,
  onWordBoundary,
}: SpeakOptions): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onError?.();
    onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = accent;
  utterance.rate = Math.min(1.5, Math.max(0.5, rate));
  utterance.pitch = 1.0;

  const voices = getAvailableVoices();
  const targetLang = accent.toLowerCase();

  const preferredVoice =
    voices.find(
      (v) =>
        v.lang.toLowerCase() === targetLang &&
        /google|natural|aria|jenny|guy|samantha|daniel|libby|natasha|william|clara|liam/i.test(
          v.name
        )
    ) ||
    voices.find((v) => v.lang.toLowerCase() === targetLang) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(targetLang.split("-")[0])) ||
    voices.find((v) => v.lang.toLowerCase().startsWith("en"));

  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  let finished = false;
  const finishOnce = (isErr = false) => {
    if (finished) return;
    finished = true;
    if (isErr) onError?.();
    onEnd?.();
  };

  utterance.onstart = () => onStart?.();
  utterance.onend = () => finishOnce(false);
  utterance.onerror = () => finishOnce(true);

  if (onWordBoundary) {
    utterance.onboundary = (event) => {
      if (event.name === "word") {
        onWordBoundary(event.charIndex, event.charLength || 4);
      }
    };
  }

  window.speechSynthesis.speak(utterance);
}

export interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [index: number]: {
        transcript: string;
        confidence: number;
      };
    };
  };
}

export function createSpeechRecognition(
  lang: AccentCode = "en-US"
): SpeechRecognitionLike | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
  if (!Ctor) return null;

  const recognition = new Ctor();
  recognition.lang = lang;
  recognition.continuous = true;
  recognition.interimResults = true;
  return recognition;
}
