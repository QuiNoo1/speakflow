import { NextResponse } from "next/server";
import {
  buildProceduralToeicExam,
  TOEIC_SPEAKING_POOL,
  WEEKLY_TOEIC_EXAMS,
} from "@/lib/toeic-bank";
import type { ToeicListeningQuestion, ToeicMockExam } from "@/types/toeic";

const GEMINI_MODELS = ["gemini-2.5-flash", "gemini-2.0-flash"] as const;
const PART1_IMAGES = [
  "/images/office-meeting.svg",
  "/images/reception-desk.svg",
  "/images/loading-dock.svg",
  "/images/projector-setup.svg",
];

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
      format = "mini",
    } = body as {
      sequenceNum?: number;
      topicFocus?: string;
      format?: "mini" | "standard";
    };

    const normalizedFormat = format === "standard" ? "standard" : "mini";
    const fallbackExam = buildProceduralToeicExam(sequenceNum, normalizedFormat);
    const geminiKey = process.env.GEMINI_API_KEY;

    if (geminiKey) {
      const perPart = normalizedFormat === "standard" ? 3 : 2;
      const totalQ = perPart * 4;

      const prompt = `You are a certified ETS TOEIC Listening & Speaking test author for intermediate (B1 / TOEIC 600+) Vietnamese learners.
Generate a fresh TOEIC Listening test focused on "${topicFocus}".
Return ONLY valid JSON with this exact schema:
{
  "title": "Vietnamese exam title (e.g., Đề TOEIC L&S Tự động #${sequenceNum} — ...)",
  "listeningQuestions": [
    // Exactly ${totalQ} items: ${perPart} for part 1, ${perPart} for part 2, ${perPart} for part 3, ${perPart} for part 4
    {
      "id": "ai-q1",
      "part": 1,
      "partLabel": "Part 1 • Mô tả tranh",
      "topic": "...",
      "audioScript": "Natural spoken English audio script (1-3 sentences)",
      "accent": "en-US", // rotate among "en-US", "en-GB", "en-AU", "en-CA"
      "question": "Question in Vietnamese",
      "options": ["Option A in Vietnamese", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanationVi": "Brief Vietnamese explanation citing the key English phrase"
    }
  ]
}`;

      for (const model of GEMINI_MODELS) {
        try {
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: "application/json" },
              }),
            }
          );

          if (!res.ok) continue;
          const data = await res.json();
          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (!rawText) continue;

          const parsed = JSON.parse(rawText);
          if (
            Array.isArray(parsed.listeningQuestions) &&
            parsed.listeningQuestions.length >= 6
          ) {
            const now = new Date();
            const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(
              now.getMonth() + 1
            ).padStart(2, "0")}/${now.getFullYear()} • AI Live`;

            let part1ImgIdx = 0;
            const enrichedListening: ToeicListeningQuestion[] = (
              parsed.listeningQuestions as ToeicListeningQuestion[]
            ).map((q, idx) => ({
              ...q,
              id: q.id || `ai-q-${idx + 1}`,
              accent:
                q.accent === "en-GB" ||
                q.accent === "en-AU" ||
                q.accent === "en-CA"
                  ? q.accent
                  : "en-US",
              imageUrl:
                q.part === 1
                  ? PART1_IMAGES[part1ImgIdx++ % PART1_IMAGES.length]
                  : undefined,
            }));

            const readTasks = TOEIC_SPEAKING_POOL.filter(
              (t) => t.type === "read_aloud"
            );
            const picTasks = TOEIC_SPEAKING_POOL.filter(
              (t) => t.type === "describe_picture"
            );
            const infoTask = TOEIC_SPEAKING_POOL.find(
              (t) => t.type === "respond_info"
            )!;
            const solTask = TOEIC_SPEAKING_POOL.find(
              (t) => t.type === "propose_solution"
            )!;
            const opTask = TOEIC_SPEAKING_POOL.find(
              (t) => t.type === "express_opinion"
            )!;

            const liveExam: ToeicMockExam = {
              id: `exam-gemini-${Date.now()}`,
              code: `TOEIC-LS-AI-${String(sequenceNum).padStart(2, "0")}`,
              title: parsed.title || fallbackExam.title,
              updatedAt: dateStr,
              source: "ai-generated",
              format: normalizedFormat,
              difficulty:
                normalizedFormat === "standard"
                  ? "B2 (700+)"
                  : "B1+ (600–700)",
              durationMinutes: normalizedFormat === "standard" ? 20 : 12,
              listeningQuestions: enrichedListening,
              speakingTasks:
                normalizedFormat === "standard"
                  ? [
                      readTasks[sequenceNum % readTasks.length],
                      picTasks[sequenceNum % picTasks.length],
                      infoTask,
                      solTask,
                      opTask,
                    ]
                  : [
                      readTasks[sequenceNum % readTasks.length],
                      picTasks[sequenceNum % picTasks.length],
                      sequenceNum % 2 === 0 ? solTask : opTask,
                    ],
            };
            return NextResponse.json({ exam: liveExam, generator: "gemini" });
          }
        } catch {
          continue;
        }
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
