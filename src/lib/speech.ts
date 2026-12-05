"use client";

export interface SpeakOptions {
  text: string;
  accent?: "en-US" | "en-GB";
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onWordBoundary?: (charIndex: number, wordLength: number) => void;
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
  onWordBoundary,
}: SpeakOptions): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = accent;
  utterance.rate = Math.min(1.5, Math.max(0.5, rate));
  utterance.pitch = 1.0;

  const voices = window.speechSynthesis.getVoices();
  const preferredVoice =
    voices.find(
      (v) =>
        v.lang.toLowerCase() === accent.toLowerCase() &&
        /google|natural|aria|jenny|guy|samantha|daniel|libby/i.test(v.name)
    ) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(accent.toLowerCase())) ||
    voices.find((v) => v.lang.toLowerCase().startsWith("en"));

  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  utterance.onstart = () => onStart?.();
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();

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
  lang: "en-US" | "en-GB" = "en-US"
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
