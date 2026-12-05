import { NextResponse } from "next/server";
import { ROLEPLAY_SCENARIOS } from "@/lib/mock-data";
import { generatePolishedSuggestions } from "@/lib/pronunciation-engine";

const GEMINI_MODELS = ["gemini-2.5-flash", "gemini-2.0-flash"] as const;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      scenarioId,
      userMessage,
      turnIndex = 0,
      history = [],
    } = body as {
      scenarioId: string;
      userMessage: string;
      turnIndex: number;
      history: { role: "ai" | "user"; en: string }[];
    };

    const scenario =
      ROLEPLAY_SCENARIOS.find((s) => s.id === scenarioId) || ROLEPLAY_SCENARIOS[0];
    const polished = generatePolishedSuggestions(userMessage, scenario.title);

    // Optional live Gemini conversation when GEMINI_API_KEY is configured
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const prompt = `You are playing "${scenario.aiName}" (${scenario.aiRole}) in an intermediate (B1/TOEIC 600+) English roleplay: "${scenario.title}".
Conversation so far:
${history.map((m) => `${m.role === "ai" ? scenario.aiName : "Learner"}: ${m.en}`).join("\n")}
Learner just said: "${userMessage}"

Respond naturally in 1-2 spoken English sentences suitable for B1 learners, translate your reply into Vietnamese, give 2 short suggested replies for the learner, and give 2 upgraded B1+/B2 versions of what the learner just said.
Return ONLY valid JSON:
{
  "replyEn": "...",
  "replyVi": "...",
  "suggestedReplies": ["...", "..."],
  "isCompleted": ${turnIndex >= 3},
  "polishedSuggestions": [
    { "level": "B1+", "style": "Tự nhiên hơn", "sentence": "...", "vietnameseMeaning": "...", "whyBetter": "..." },
    { "level": "B2", "style": "Chuyên nghiệp hơn", "sentence": "...", "vietnameseMeaning": "...", "whyBetter": "..." }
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
          return NextResponse.json({
            ...parsed,
            polishedSuggestions: parsed.polishedSuggestions?.length
              ? parsed.polishedSuggestions
              : polished,
            source: "gemini",
          });
        } catch {
          continue;
        }
      }
    }

    // Smart keyword-aware local engine fallback
    if (turnIndex < scenario.turns.length) {
      const lowerMsg = userMessage.toLowerCase();
      // Check if user's message matches a specific turn's keywords strongly, otherwise advance sequentially
      const matchedTurn =
        scenario.turns[turnIndex] ||
        scenario.turns.find((t) =>
          t.keywords.some((kw) => lowerMsg.includes(kw.toLowerCase()))
        ) ||
        scenario.turns[0];

      return NextResponse.json({
        replyEn: matchedTurn.replyEn,
        replyVi: matchedTurn.replyVi,
        suggestedReplies: matchedTurn.suggestedReplies,
        isCompleted: false,
        polishedSuggestions: polished,
        source: "local-engine",
      });
    }

    return NextResponse.json({
      replyEn: scenario.closingEn,
      replyVi: scenario.closingVi,
      suggestedReplies: [],
      isCompleted: true,
      polishedSuggestions: polished,
      source: "local-engine",
    });
  } catch {
    return NextResponse.json(
      { error: "Không thể tạo phản hồi hội thoại AI." },
      { status: 500 }
    );
  }
}
