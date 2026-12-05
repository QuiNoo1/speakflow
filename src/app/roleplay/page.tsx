"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Languages,
  Lightbulb,
  MessageSquareText,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AccentFlag } from "@/components/ui/AccentFlag";
import { AnswerPolisherCard } from "@/components/speaking/AnswerPolisherCard";
import { ROLEPLAY_SCENARIOS } from "@/lib/mock-data";
import { useLearnerStore } from "@/lib/learner-store";
import {
  ACCENT_LABELS,
  createSpeechRecognition,
  speakText,
  stopSpeaking,
  type SpeechRecognitionLike,
} from "@/lib/speech";
import type { PolishedOption } from "@/types";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "ai" | "user";
  en: string;
  vi?: string;
  showVi?: boolean;
  polished?: PolishedOption[];
}

export default function RoleplayPage() {
  const { recordPracticeActivity } = useLearnerStore();
  const [scenarioId, setScenarioId] = useState<string>(ROLEPLAY_SCENARIOS[0].id);
  const scenario =
    ROLEPLAY_SCENARIOS.find((s) => s.id === scenarioId) || ROLEPLAY_SCENARIOS[0];

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [suggestedReplies, setSuggestedReplies] = useState<string[]>([]);
  const [showHints, setShowHints] = useState<boolean>(false);
  const [inputText, setInputText] = useState<string>("");
  const [isListeningMic, setIsListeningMic] = useState<boolean>(false);
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);
  const [turnIndex, setTurnIndex] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [latestPolished, setLatestPolished] = useState<PolishedOption[]>([]);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    stopSpeaking();
    const opening: ChatMessage = {
      id: `open-${scenario.id}`,
      role: "ai",
      en: scenario.openingMessage.en,
      vi: scenario.openingMessage.vi,
      showVi: false,
    };
    setMessages([opening]);
    setSuggestedReplies(scenario.openingMessage.suggestedReplies);
    setShowHints(false);
    setInputText("");
    setMicNotice(null);
    setTurnIndex(0);
    setIsCompleted(false);
    setLatestPolished([]);
  }, [scenario]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAiThinking]);

  const toggleTranslateMessage = (msgId: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, showVi: !m.showVi } : m))
    );
  };

  const handleToggleVoiceInput = () => {
    setMicNotice(null);
    if (isListeningMic) {
      recognitionRef.current?.stop();
      setIsListeningMic(false);
      return;
    }

    const rec = createSpeechRecognition("en-US");
    if (!rec) {
      setMicNotice(
        "Trình duyệt này chưa hỗ trợ thu âm Web Speech API. Bạn hãy gõ câu trả lời tiếng Anh vào ô chat hoặc bấm Gợi ý câu trả lời bên trên."
      );
      return;
    }

    stopSpeaking();
    recognitionRef.current = rec;
    setIsListeningMic(true);
    rec.continuous = false;
    rec.interimResults = true;

    rec.onresult = (event) => {
      let spoken = "";
      for (let i = 0; i < event.results.length; i++) {
        spoken += event.results[i][0].transcript;
      }
      setInputText(spoken);
    };
    rec.onend = () => setIsListeningMic(false);
    rec.onerror = (ev) => {
      setIsListeningMic(false);
      setMicNotice(
        ev.error === "not-allowed"
          ? "Chưa cấp quyền Micro cho trình duyệt. Bạn có thể gõ câu trả lời tiếng Anh vào ô bên dưới."
          : "Chưa thu được giọng nói từ micro. Bạn hãy thử nói lại hoặc gõ trực tiếp."
      );
    };
    try {
      rec.start();
    } catch {
      setIsListeningMic(false);
    }
  };

  const handleSendMessage = async (textOverride?: string) => {
    const content = (textOverride ?? inputText).trim();
    if (!content || isAiThinking) return;

    stopSpeaking();
    setInputText("");
    setMicNotice(null);
    setShowHints(false);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      en: content,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setIsAiThinking(true);

    try {
      const res = await fetch("/api/roleplay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenarioId: scenario.id,
          userMessage: content,
          turnIndex,
          history: nextHistory.map((m) => ({ role: m.role, en: m.en })),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const aiMsg: ChatMessage = {
          id: `a-${Date.now()}`,
          role: "ai",
          en: data.replyEn,
          vi: data.replyVi,
          showVi: false,
        };

        setMessages((prev) => [
          ...prev.slice(0, -1),
          { ...userMsg, polished: data.polishedSuggestions || [] },
          aiMsg,
        ]);
        setLatestPolished(data.polishedSuggestions || []);
        setSuggestedReplies(data.suggestedReplies || []);
        setTurnIndex((t) => t + 1);

        const doneNow = Boolean(data.isCompleted);
        setIsCompleted(doneNow);
        if (doneNow) {
          recordPracticeActivity({
            xp: 70,
            speakingMinutes: 5,
            fluencyScore: 84,
          });
        }

        speakText({ text: data.replyEn, accent: scenario.accent, rate: 0.98 });
      }
    } finally {
      setIsAiThinking(false);
    }
  };

  const handleRestart = () => {
    const id = scenario.id;
    setScenarioId("");
    window.setTimeout(() => setScenarioId(id), 10);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
          <Badge variant="success">AI Role-play Partner</Badge>
          <Badge variant="default">5 kịch bản công sở đa giọng US/UK/AU/CA</Badge>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          AI Hội thoại đóng vai thực tế
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Luyện giao tiếp 1-1 bằng giọng nói với AI. Hỗ trợ nghe giọng đọc tự nhiên, Dịch nhanh, Gợi ý câu trả lời và Nâng cấp câu chuẩn B2 sau mỗi lượt nói.
        </p>
      </div>

      {/* 5 Scenario Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {ROLEPLAY_SCENARIOS.map((sc) => {
          const active = sc.id === scenario.id;
          return (
            <button
              type="button"
              key={sc.id}
              onClick={() => setScenarioId(sc.id)}
              className={cn(
                "text-left p-4 rounded-2xl border transition-all flex items-start gap-3",
                active
                  ? "border-primary bg-primary/10 ring-1 ring-primary/30 shadow-sm"
                  : "border-border/80 bg-card hover:bg-accent/50"
              )}
            >
              <div className="h-11 w-11 rounded-2xl bg-muted flex items-center justify-center text-2xl shrink-0">
                {sc.aiAvatarEmoji}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Badge variant={active ? "default" : "secondary"}>{sc.difficulty}</Badge>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
                    <AccentFlag accent={sc.accent} />
                    {ACCENT_LABELS[sc.accent].short}
                  </span>
                </div>
                <p className="text-sm font-bold leading-snug mt-1">
                  {sc.vietnameseTitle}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
                  {sc.aiName} • {sc.aiRole}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Split Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-7 flex flex-col overflow-hidden">
          <CardHeader className="border-b border-border/70 bg-muted/30 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-primary/15 flex items-center justify-center text-xl">
                  {scenario.aiAvatarEmoji}
                </div>
                <div>
                  <CardTitle className="text-base">{scenario.aiName}</CardTitle>
                  <CardDescription className="text-xs">
                    {scenario.aiRole} • {ACCENT_LABELS[scenario.accent].label}
                  </CardDescription>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="soft"
                  onClick={() =>
                    speakText({
                      text:
                        messages[messages.length - 1]?.en ||
                        scenario.openingMessage.en,
                      accent: scenario.accent,
                    })
                  }
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Đọc lại câu cuối
                </Button>
                <Button size="sm" variant="outline" onClick={handleRestart}>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Làm mới
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground pt-2 leading-relaxed">
              <strong>Bối cảnh:</strong> {scenario.contextVi}
            </p>
          </CardHeader>

          {/* Messages List */}
          <CardContent className="p-4 sm:p-5 space-y-4 min-h-[360px] max-h-[480px] overflow-y-auto">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex flex-col gap-1.5 max-w-[90%]",
                  msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                )}
              >
                <div
                  className={cn(
                    "rounded-2xl px-4 py-3 text-sm leading-relaxed",
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-muted/70 border border-border/70 text-foreground rounded-bl-md"
                  )}
                >
                  <p className="font-medium">{msg.en}</p>
                  {msg.role === "ai" && msg.showVi && msg.vi && (
                    <p className="mt-2 pt-2 border-t border-border/60 text-xs text-muted-foreground italic">
                      Dịch: {msg.vi}
                    </p>
                  )}
                </div>

                {msg.role === "ai" && (
                  <div className="flex items-center gap-3 px-1">
                    <button
                      type="button"
                      onClick={() =>
                        speakText({
                          text: msg.en,
                          accent: scenario.accent,
                          rate: 0.96,
                        })
                      }
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline py-1"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> Nghe lại
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleTranslateMessage(msg.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground hover:text-foreground py-1"
                    >
                      <Languages className="h-3.5 w-3.5" />{" "}
                      {msg.showVi ? "Ẩn bản dịch" : "Dịch nhanh"}
                    </button>
                  </div>
                )}
              </div>
            ))}

            {isAiThinking && (
              <div className="inline-flex items-center gap-2 rounded-2xl bg-muted px-4 py-2.5 text-xs text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 animate-spin text-primary" />
                {scenario.aiName} đang phản hồi &amp; phân tích câu nói của bạn...
              </div>
            )}

            {isCompleted && (
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center space-y-2">
                <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  Hoàn thành tình huống hội thoại! (+70 XP • +5 phút nói)
                </p>
                <p className="text-xs text-muted-foreground">
                  Bạn đã xử lý trôi chảy toàn bộ tình huống. Hãy xem gợi ý nâng cấp B2 bên phải hoặc chọn kịch bản khác để luyện tiếp.
                </p>
              </div>
            )}
            <div ref={endRef} />
          </CardContent>

          {/* Suggested Replies Drawer + Voice/Text Input */}
          <div className="border-t border-border/70 p-4 bg-card space-y-3">
            {micNotice && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{micNotice}</span>
              </div>
            )}

            {suggestedReplies.length > 0 && (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShowHints((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline py-1"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  {showHints
                    ? "Ẩn gợi ý câu trả lời"
                    : "Bí từ? Bấm xem Gợi ý câu trả lời"}
                </button>

                {showHints && (
                  <div className="space-y-1.5">
                    {suggestedReplies.map((hint, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => handleSendMessage(hint)}
                        className="w-full text-left rounded-xl border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 px-3 py-2.5 text-xs font-medium text-foreground transition-colors"
                      >
                        {hint}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleVoiceInput}
                disabled={isCompleted}
                aria-label="Bấm để nói bằng giọng nói"
                title="Bấm để nói bằng giọng nói"
                className={cn(
                  "h-11 w-11 rounded-2xl flex items-center justify-center shrink-0 transition-all shadow-sm",
                  isListeningMic
                    ? "bg-rose-600 text-white animate-pulse"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                )}
              >
                {isListeningMic ? (
                  <MicOff className="h-5 w-5" />
                ) : (
                  <Mic className="h-5 w-5" />
                )}
              </button>

              <input
                type="text"
                aria-label="Nhập câu trả lời tiếng Anh"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSendMessage();
                }}
                disabled={isCompleted}
                placeholder={
                  isListeningMic
                    ? "Đang lắng nghe giọng nói của bạn..."
                    : "Bấm Micro để nói hoặc gõ câu trả lời tiếng Anh..."
                }
                className="flex-1 h-11 rounded-2xl border border-input bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />

              <Button
                type="button"
                aria-label="Gửi câu trả lời"
                onClick={() => handleSendMessage()}
                disabled={!inputText.trim() || isAiThinking || isCompleted}
                className="h-11 rounded-2xl px-4"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Right: Live AI Answer Polisher Sidebar */}
        <div className="lg:col-span-5 space-y-4">
          {latestPolished.length > 0 ? (
            <AnswerPolisherCard suggestions={latestPolished} />
          ) : (
            <Card className="border-dashed border-2">
              <CardContent className="p-6 text-center space-y-3">
                <div className="mx-auto h-11 w-11 rounded-2xl bg-indigo-500/12 text-primary flex items-center justify-center">
                  <MessageSquareText className="h-5 w-5" />
                </div>
                <h2 className="font-bold text-sm">
                  AI Answer Polisher sẽ xuất hiện sau lượt nói đầu tiên
                </h2>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Mỗi khi bạn trả lời {scenario.aiName}, AI sẽ đề xuất ngay 2 phiên bản diễn đạt tự nhiên &amp; chuyên nghiệp hơn ở trình độ B1+ và B2 để bạn nghe và nhại lại.
                </p>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader className="pb-2">
              <CardTitle as="h3" className="text-sm">
                Mục tiêu tình huống
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground leading-relaxed">
              {scenario.objectiveVi}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
