import { NextResponse } from "next/server";
import {
  buildProceduralToeicExam,
  TOEIC_SPEAKING_POOL,
  WEEKLY_TOEIC_EXAMS,
} from "@/lib/toeic-bank";
import type { ToeicMockExam } from "@/types/toeic";

export async function GET() {
  return NextResponse.json({
    syncedAt: new Date().toISOString(),
    exams: WEEKLY_TOEIC_EXAMS,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const {
      sequenceNum = 1,
      topicFocus = "Giao tiếp công sở & Thương mại quốc tế",
    } = body as {
      sequenceNum?: number;
      topicFocus?: string;
    };

    const fallbackExam = buildProceduralToeicExam(sequenceNum);
    const geminiKey = process.env.GEMINI_API_KEY;

    if (geminiKey) {
      try {
        const prompt = `You are a certified ETS TOEIC Listening & Speaking test author for intermediate (B1 / TOEIC 600+) Vietnamese learners.
Generate a fresh mini TOEIC Listening & Speaking test focused on "${topicFocus}".
Return ONLY valid JSON with this exact schema:
{
  "title": "Vietnamese exam title (e.g., Đề TOEIC L&S Tự động #${sequenceNum} — ...)",
  "listeningQuestions": [
    // Exactly 8 items: 2 for part 1, 2 for part 2, 2 for part 3, 2 for part 4
    {
      "id": "ai-q1",
      "part": 1,
      "partLabel": "Part 1 • Mô tả tranh",
      "topic": "...",
      "audioScript": "Natural spoken English audio script (1-3 sentences)",
      "accent": "en-US",
      "question": "Question in Vietnamese",
      "options": ["Option A in Vietnamese", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanationVi": "Brief Vietnamese explanation citing the key English phrase"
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
            if (
              Array.isArray(parsed.listeningQuestions) &&
              parsed.listeningQuestions.length >= 6
            ) {
              const now = new Date();
              const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(
                now.getMonth() + 1
              ).padStart(2, "0")}/${now.getFullYear()} • AI Live`;

              const liveExam: ToeicMockExam = {
                id: `exam-gemini-${Date.now()}`,
                code: `TOEIC-LS-AI-${String(sequenceNum).padStart(2, "0")}`,
                title: parsed.title || fallbackExam.title,
                updatedAt: dateStr,
                source: "ai-generated",
                difficulty: "B1+ (600–700)",
                durationMinutes: 12,
                listeningQuestions: parsed.listeningQuestions,
                speakingTasks: [
                  TOEIC_SPEAKING_POOL[sequenceNum % 2],
                  TOEIC_SPEAKING_POOL[2],
                  TOEIC_SPEAKING_POOL[3 + (sequenceNum % 2)],
                ],
              };
              return NextResponse.json({ exam: liveExam, generator: "gemini" });
            }
          }
        }
      } catch {
        // Clean fallback to procedural bank
      }
    }

    return NextResponse.json({
      exam: fallbackExam,
      generator: "procedural-bank",
    });
  } catch {
    return NextResponse.json(
      { error: "Không thể cập nhật đề TOEIC mới lúc này." },
      { status: 500 }
    );
  }
}
