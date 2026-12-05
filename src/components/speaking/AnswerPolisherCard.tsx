"use client";

import React from "react";
import { Sparkles, Volume2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { speakText } from "@/lib/speech";
import type { PolishedOption } from "@/types";

interface AnswerPolisherCardProps {
  suggestions: PolishedOption[];
  compact?: boolean;
}

export function AnswerPolisherCard({
  suggestions,
  compact = false,
}: AnswerPolisherCardProps) {
  if (!suggestions.length) return null;

  return (
    <Card className="border-indigo-500/25 bg-gradient-to-br from-indigo-500/[0.04] via-card to-emerald-500/[0.04]">
      <CardHeader className={compact ? "p-4 pb-2" : "pb-3"}>
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-4.5 w-4.5 text-indigo-500" />
            AI Nâng cấp câu trả lời (Answer Polisher)
          </CardTitle>
          <Badge variant="default">Chuẩn B1+ → B2</Badge>
        </div>
        {!compact && (
          <CardDescription>
            Đề xuất cách diễn đạt tự nhiên, chuyên nghiệp hơn trong môi trường công sở
          </CardDescription>
        )}
      </CardHeader>

      <CardContent className={compact ? "p-4 pt-2 space-y-3" : "space-y-3"}>
        {suggestions.map((opt, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-border/80 bg-card p-3.5 sm:p-4 space-y-2"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <Badge variant={opt.level === "B2" ? "success" : "default"}>
                  {opt.level}
                </Badge>
                <span className="text-xs font-bold text-muted-foreground">{opt.style}</span>
              </div>
              <Button
                size="sm"
                variant="soft"
                onClick={() => speakText({ text: opt.sentence, accent: "en-US", rate: 0.96 })}
              >
                <Volume2 className="h-3.5 w-3.5" />
                Nghe mẫu
              </Button>
            </div>

            <p className="text-sm font-semibold text-foreground leading-relaxed">
              &ldquo;{opt.sentence}&rdquo;
            </p>
            <p className="text-xs text-muted-foreground italic">{opt.vietnameseMeaning}</p>
            <div className="rounded-xl bg-muted/60 px-3 py-2 text-xs text-foreground/90">
              <strong className="text-primary">Điểm nâng cấp: </strong>
              {opt.whyBetter}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
