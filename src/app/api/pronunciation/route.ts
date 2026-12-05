import { NextResponse } from "next/server";
import {
  evaluatePronunciationLocal,
  generatePolishedSuggestions,
} from "@/lib/pronunciation-engine";
import type {
  PolishedOption,
  PronunciationAssessmentResult,
  WordAssessment,
} from "@/types";

const GEMINI_MODELS = ["gemini-2.5-flash", "gemini-2.0-flash"] as const;

async function callGeminiJson(
  apiKey: string,
  parts: Array<
    | { text: string }
    | { inline_data: { mime_type: string; data: string } }
  >
): Promise<Record<string, unknown> | null> {
  for (const model of GEMINI_MODELS) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts }],
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 0.2,
            },
          }),
        }
      );

      if (!res.ok) continue;
      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText || typeof rawText !== "string") continue;

      const cleaned = rawText
        .replace(/^```json\s*/i, "")
        .replace(/```\s*$/i, "")
        .trim();
      return JSON.parse(cleaned) as Record<string, unknown>;
    } catch {
      continue;
    }
  }
  return null;
}

function clampScore(value: unknown, fallback: number): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(100, Math.max(0, Math.round(num)));
}

function normalizeWordStatus(status: unknown, score: number): "correct" | "warning" | "error" {
  if (status === "correct" || status === "warning" || status === "error") {
    return status;
  }
  if (score >= 85) return "correct";
  if (score >= 60) return "warning";
  return "error";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      referenceText = "",
      transcript = "",
      durationSeconds = 12,
      mode = "scripted",
      audioBase64 = null,
      audioMimeType = "audio/webm",
    } = body as {
      referenceText: string;
      transcript: string;
      durationSeconds: number;
      mode?: "scripted" | "free" | "auto";
      audioBase64?: string | null;
      audioMimeType?: string | null;
    };

    const trimmedTranscript = transcript.trim();
    const hasAudio = Boolean(audioBase64 && audioBase64.length > 200);
    const geminiKey = process.env.GEMINI_API_KEY;

    // 1) TRUE MULTIMODAL AUDIO GRADING: Send actual recorded audio directly to Gemini
    if (geminiKey && hasAudio && audioBase64) {
      const audioPrompt = `You are a strict, encouraging ELSA-Speak-level English pronunciation coach for Vietnamese learners (B1 / TOEIC 600+ level).
LISTEN CAREFULLY to the attached audio recording of the learner speaking English.
Reference prompt / expected text (if scripted Read Aloud, evaluate against this; if Describe a Picture / free response and learner spoke their own valid English sentences, evaluate every word they actually spoke):
"${referenceText}"
Browser STT hint (may be imperfect, trust your own ears over this): "${trimmedTranscript}"
Recording duration: ${Math.max(2, durationSeconds)} seconds. Mode: "${mode}".

Evaluate the REAL audio pronunciation: exact phonemes, ending sounds (-s, -ed, /t/, /d/, /k/), /θ/ & /ð/, word stress, natural intonation, linking, and fluency.
Return ONLY valid JSON with this exact schema:
{
  "transcript": "Exact English transcript of what the learner actually spoke in the audio",
  "overallScore": 0-100,
  "accuracyScore": 0-100,
  "stressScore": 0-100,
  "intonationScore": 0-100,
  "fluencyScore": 0-100,
  "words": [
    {
      "word": "word",
      "spokenWord": "what it sounded like if mispronounced, or same word",
      "status": "correct" | "warning" | "error",
      "score": 0-100,
      "ipa": "/.../",
      "stressHint": "Optional short Vietnamese stress hint for multi-syllable words",
      "mouthTip": "Short practical Vietnamese tip on tongue/lips/airflow to improve this word"
    }
  ],
  "summaryFeedback": "2-3 concise Vietnamese sentences describing what you actually heard in their voice (strengths + 1-2 concrete phoneme/intonation fixes).",
  "polishedSuggestions": [
    {
      "level": "B1+",
      "style": "Tự nhiên & trôi chảy hơn",
      "sentence": "...",
      "vietnameseMeaning": "...",
      "whyBetter": "Short Vietnamese explanation"
    },
    {
      "level": "B2",
      "style": "Chuyên nghiệp công sở",
      "sentence": "...",
      "vietnameseMeaning": "...",
      "whyBetter": "Short Vietnamese explanation"
    }
  ]
}`;

      const parsed = await callGeminiJson(geminiKey, [
        {
          inline_data: {
            mime_type: audioMimeType || "audio/webm",
            data: audioBase64,
          },
        },
        { text: audioPrompt },
      ]);

      if (parsed && Array.isArray(parsed.words) && parsed.words.length > 0) {
        const heardTranscript =
          typeof parsed.transcript === "string" && parsed.transcript.trim()
            ? parsed.transcript.trim()
            : trimmedTranscript || referenceText;

        const safeDuration = Math.max(2, durationSeconds);
        const wordCount = Math.max(1, heardTranscript.split(/\s+/).filter(Boolean).length);
        const speedWpm = Math.round((wordCount / safeDuration) * 60);
        const speedLabel: "Hơi chậm" | "Tự nhiên (Lý tưởng)" | "Hơi nhanh" =
          speedWpm < 95
            ? "Hơi chậm"
            : speedWpm > 165
            ? "Hơi nhanh"
            : "Tự nhiên (Lý tưởng)";

        const words: WordAssessment[] = parsed.words.map((raw) => {
          const item = raw as Record<string, unknown>;
          const score = clampScore(item.score, 80);
          return {
            word: String(item.word || ""),
            spokenWord: item.spokenWord ? String(item.spokenWord) : undefined,
            status: normalizeWordStatus(item.status, score),
            score,
            ipa: String(item.ipa || "/.../"),
            stressHint: item.stressHint ? String(item.stressHint) : undefined,
            mouthTip: String(
              item.mouthTip || "Phát âm rõ trọng âm và không nuốt phụ âm cuối."
            ),
          };
        });

        const accuracyScore = clampScore(parsed.accuracyScore, 80);
        const stressScore = clampScore(parsed.stressScore, 78);
        const intonationScore = clampScore(parsed.intonationScore, 78);
        const fluencyScore = clampScore(parsed.fluencyScore, 80);
        const overallScore = clampScore(
          parsed.overallScore,
          Math.round(
            accuracyScore * 0.4 +
              stressScore * 0.2 +
              intonationScore * 0.2 +
              fluencyScore * 0.2
          )
        );

        const polishedRaw = Array.isArray(parsed.polishedSuggestions)
          ? (parsed.polishedSuggestions as PolishedOption[])
          : [];

        const audioResult: PronunciationAssessmentResult = {
          overallScore,
          accuracyScore,
          stressScore,
          intonationScore,
          fluencyScore,
          speedWpm,
          speedLabel,
          transcript: heardTranscript,
          referenceText,
          words,
          summaryFeedback:
            typeof parsed.summaryFeedback === "string" && parsed.summaryFeedback.trim()
              ? parsed.summaryFeedback.trim()
              : "Gemini AI đã lắng nghe trực tiếp giọng nói của bạn. Hãy bấm vào từng từ màu vàng/đỏ để luyện khẩu hình miệng!",
          polishedSuggestions:
            polishedRaw.length > 0
              ? polishedRaw
              : generatePolishedSuggestions(heardTranscript, referenceText),
          source: "gemini-audio",
        };

        return NextResponse.json(audioResult);
      }
    }

    // Fallback check when no transcript is available and Gemini Audio wasn't active
    if (!trimmedTranscript) {
      return NextResponse.json(
        {
          error: geminiKey
            ? "Không nhận được âm thanh rõ ràng. Vui lòng thử thu âm lại gần micro hơn."
            : "Trình duyệt chưa nhận diện được chữ từ micro (Web Speech API) và chưa cấu hình GEMINI_API_KEY để nghe file âm thanh trực tiếp. Hãy dùng Chrome/Edge, nhập câu vào ô văn bản hoặc thêm GEMINI_API_KEY trên Vercel.",
        },
        { status: 400 }
      );
    }

    // 2) Local Phonetic Engine baseline
    const baseResult = evaluatePronunciationLocal({
      referenceText: referenceText || trimmedTranscript,
      transcript: trimmedTranscript,
      durationSeconds,
      mode,
    });

    // 3) Optional Gemini text-only enhancement when audio wasn't attached (e.g. Demo mode)
    if (geminiKey) {
      const textPrompt = `You are an expert Vietnamese-speaking English pronunciation coach (B1/TOEIC 600+).
Target text: "${referenceText}"
User spoken transcript: "${trimmedTranscript}"
Speaking speed: ${baseResult.speedWpm} WPM.
Return ONLY valid JSON matching:
{
  "summaryFeedback": "2 concise sentences in Vietnamese evaluating pronunciation, stress, and fluency",
  "polishedSuggestions": [
    {
      "level": "B1+",
      "style": "Tự nhiên & trôi chảy hơn",
      "sentence": "...",
      "vietnameseMeaning": "...",
      "whyBetter": "..."
    },
    {
      "level": "B2",
      "style": "Chuyên nghiệp công sở",
      "sentence": "...",
      "vietnameseMeaning": "...",
      "whyBetter": "..."
    }
  ]
}`;

      const parsed = await callGeminiJson(geminiKey, [{ text: textPrompt }]);
      if (parsed) {
        const merged: PronunciationAssessmentResult = {
          ...baseResult,
          summaryFeedback:
            typeof parsed.summaryFeedback === "string" && parsed.summaryFeedback.trim()
              ? parsed.summaryFeedback.trim()
              : baseResult.summaryFeedback,
          polishedSuggestions:
            Array.isArray(parsed.polishedSuggestions) &&
            parsed.polishedSuggestions.length > 0
              ? (parsed.polishedSuggestions as PolishedOption[])
              : baseResult.polishedSuggestions,
          source: "gemini",
        };
        return NextResponse.json(merged);
      }
    }

    return NextResponse.json(baseResult);
  } catch {
    return NextResponse.json(
      { error: "Không thể phân tích phát âm lúc này." },
      { status: 500 }
    );
  }
}
