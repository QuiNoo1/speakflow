"use client";

import React, { useRef, useState } from "react";
import {
  Check,
  Download,
  RotateCcw,
  Settings2,
  Upload,
  User,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLearnerStore } from "@/lib/learner-store";
import { ACCENT_LABELS } from "@/lib/speech";
import { AccentFlag } from "@/components/ui/AccentFlag";
import type { AccentCode } from "@/types";
import { cn } from "@/lib/utils";

interface ProfileSettingsModalProps {
  open: boolean;
  onClose: () => void;
}

const DAILY_GOALS = [15, 20, 30, 45];
const ACCENTS: AccentCode[] = ["en-US", "en-GB", "en-AU", "en-CA"];

export function ProfileSettingsModal({
  open,
  onClose,
}: ProfileSettingsModalProps) {
  const {
    state,
    updateProfile,
    exportProfileJson,
    importProfileJson,
    resetProgress,
  } = useLearnerStore();

  const [displayName, setDisplayName] = useState(state.profile.displayName);
  const [dailyGoal, setDailyGoal] = useState(state.profile.dailyGoalMinutes);
  const [defaultAccent, setDefaultAccent] = useState<AccentCode>(
    state.profile.defaultAccent
  );
  const [targetL, setTargetL] = useState(state.roadmap.targetListening495);
  const [targetR, setTargetR] = useState(state.roadmap.targetReading495);
  const [targetS, setTargetS] = useState(state.roadmap.targetSpeaking200);
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      displayName,
      dailyGoalMinutes: dailyGoal,
      defaultAccent,
      targetListening495: Math.min(495, Math.max(200, Math.round(targetL / 5) * 5)),
      targetReading495: Math.min(495, Math.max(200, Math.round(targetR / 5) * 5)),
      targetSpeaking200: Math.min(200, Math.max(80, Math.round(targetS / 10) * 10)),
    });
    setNotice("Đã lưu cài đặt hồ sơ học tập!");
    window.setTimeout(() => {
      setNotice(null);
      onClose();
    }, 650);
  };

  const handleExport = () => {
    const json = exportProfileJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `speakflow-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice("Đã tải xuống file sao lưu tiến độ (.json).");
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importProfileJson(String(reader.result || ""));
      setNotice(
        ok
          ? "Đã khôi phục dữ liệu học tập thành công!"
          : "File sao lưu không hợp lệ. Vui lòng chọn file .json xuất từ SpeakFlow."
      );
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <div className="w-full max-w-lg rounded-3xl border border-border bg-card shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/70 bg-muted/30">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
              <Settings2 className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 id="profile-modal-title" className="text-base font-extrabold">
                Hồ sơ người học &amp; Mục tiêu TOEIC
              </h2>
              <p className="text-xs text-muted-foreground">
                Lưu cục bộ trên trình duyệt • Có thể xuất/nhập file sao lưu
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cài đặt hồ sơ"
            className="h-9 w-9 rounded-xl border border-border bg-card hover:bg-accent inline-flex items-center justify-center text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-5 overflow-y-auto">
          {/* Display Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="learner-name"
              className="text-xs font-bold text-foreground flex items-center gap-1.5"
            >
              <User className="h-3.5 w-3.5 text-primary" />
              Tên hiển thị của bạn
            </label>
            <input
              id="learner-name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              maxLength={32}
              placeholder="Ví dụ: Minh, Lan, Quí..."
              className="w-full h-11 rounded-xl border border-input bg-background px-3.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Target TOEIC Scores */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="space-y-1.5">
              <label
                htmlFor="target-listening"
                className="text-xs font-bold text-foreground"
              >
                Listening (/495)
              </label>
              <input
                id="target-listening"
                type="number"
                min={200}
                max={495}
                step={5}
                value={targetL}
                onChange={(e) => setTargetL(Number(e.target.value))}
                className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="target-reading"
                className="text-xs font-bold text-foreground"
              >
                Reading (/495)
              </label>
              <input
                id="target-reading"
                type="number"
                min={200}
                max={495}
                step={5}
                value={targetR}
                onChange={(e) => setTargetR(Number(e.target.value))}
                className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="target-speaking"
                className="text-xs font-bold text-foreground"
              >
                Speaking (/200)
              </label>
              <input
                id="target-speaking"
                type="number"
                min={80}
                max={200}
                step={10}
                value={targetS}
                onChange={(e) => setTargetS(Number(e.target.value))}
                className="w-full h-11 rounded-xl border border-input bg-background px-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          {/* Daily Speaking Goal */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-foreground block">
              Mục tiêu thời lượng luyện nói mỗi ngày
            </span>
            <div className="grid grid-cols-4 gap-2">
              {DAILY_GOALS.map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setDailyGoal(mins)}
                  className={cn(
                    "h-10 rounded-xl border text-xs font-bold transition-all",
                    dailyGoal === mins
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  )}
                >
                  {mins} phút
                </button>
              ))}
            </div>
          </div>

          {/* Default TOEIC Accent */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-foreground block">
              Giọng đọc ưu tiên mặc định (Chuẩn 4 giọng ETS TOEIC)
            </span>
            <div className="grid grid-cols-2 gap-2">
              {ACCENTS.map((acc) => (
                <button
                  key={acc}
                  type="button"
                  onClick={() => setDefaultAccent(acc)}
                  className={cn(
                    "h-10 px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-2 transition-all",
                    defaultAccent === acc
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  )}
                >
                  <AccentFlag accent={acc} />
                  <span>{ACCENT_LABELS[acc].label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Backup / Restore & Reset */}
          <div className="rounded-2xl border border-border/80 bg-muted/30 p-3.5 space-y-3">
            <p className="text-xs font-bold text-foreground">
              Quản lý dữ liệu học tập
            </p>
            <div className="flex flex-wrap gap-2">
              <Button type="button" size="sm" variant="outline" onClick={handleExport}>
                <Download className="h-3.5 w-3.5" />
                Xuất sao lưu (.json)
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="h-3.5 w-3.5" />
                Nhập sao lưu
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={handleImportFile}
              />

              {!confirmReset ? (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="text-rose-600 hover:text-rose-700 hover:bg-rose-500/10"
                  onClick={() => setConfirmReset(true)}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Đặt lại tiến độ
                </Button>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  variant="destructive"
                  onClick={() => {
                    resetProgress();
                    setConfirmReset(false);
                    setNotice("Đã đặt lại dữ liệu về mặc định.");
                  }}
                >
                  Xác nhận đặt lại?
                </Button>
              )}
            </div>
          </div>

          {notice && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-border/70">
            <Button type="button" variant="outline" onClick={onClose}>
              Hủy
            </Button>
            <Button type="submit">
              <Check className="h-4 w-4" />
              Lưu thay đổi
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
