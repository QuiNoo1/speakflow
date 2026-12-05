import { NextResponse } from "next/server";
import { evaluatePronunciationLocal } from "@/lib/pronunciation-engine";
import type { PronunciationAssessmentResult } from "@/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      referenceText = "",
      transcript = "",
      durationSeconds = 12,
      mode = "scripted",
    } = body as {
      referenceText: string;
      transcript: string;
      durationSeconds: number;
      mode?: "scripted" | "free" | "auto";
    };

    if (!transcript.trim()) {
      return NextResponse.json(
        { error: "Chưa có nội dung giọng nói để chấm điểm." },
        { status: 400 }
      );
    }

    const baseResult = evaluatePronunciationLocal({
      referenceText: referenceText || transcript,
      transcript,
      durationSeconds,
      mode,
    });

    // Optional live Gemini API enhancement when GEMINI_API_KEY is configured
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const prompt = `You are an expert Vietnamese-speaking English pronunciation coach (B1/TOEIC 600+).
Target text: "${referenceText}"
User spoken transcript: "${transcript}"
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

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { responseMimeType: "application/json" },
            }),
          }
        );

        if (res.ok) {
          const data = await res.json();
          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            const parsed = JSON.parse(rawText);
            const merged: PronunciationAssessmentResult = {
              ...baseResult,
              summaryFeedback: parsed.summaryFeedback || baseResult.summaryFeedback,
              polishedSuggestions:
                Array.isArray(parsed.polishedSuggestions) && parsed.polishedSuggestions.length > 0
                  ? parsed.polishedSuggestions
                  : baseResult.polishedSuggestions,
              source: "gemini",
            };
            return NextResponse.json(merged);
          }
        }
      } catch {
        // Fallback cleanly to local engine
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
