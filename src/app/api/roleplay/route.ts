import { NextResponse } from "next/server";
import { ROLEPLAY_SCENARIOS } from "@/lib/mock-data";
import { generatePolishedSuggestions } from "@/lib/pronunciation-engine";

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
      try {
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
            return NextResponse.json({
              ...parsed,
              polishedSuggestions:
                parsed.polishedSuggestions?.length ? parsed.polishedSuggestions : polished,
              source: "gemini",
            });
          }
        }
      } catch {
        // Fallback smoothly to curated roleplay turns
      }
    }

    // Scripted smart fallback so users can interact immediately without API keys
    if (turnIndex < scenario.turns.length) {
      const turn = scenario.turns[turnIndex];
      return NextResponse.json({
        replyEn: turn.replyEn,
        replyVi: turn.replyVi,
        suggestedReplies: turn.suggestedReplies,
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
