"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AudioWaveform,
  BookOpenCheck,
  ClipboardCheck,
  Compass,
  Flame,
  Headphones,
  LayoutDashboard,
  MessageSquareText,
  Mic,
  Moon,
  Sparkles,
  Sun,
  Trophy,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";
import { INITIAL_DASHBOARD_METRICS } from "@/lib/mock-data";
import { useLearnerStore } from "@/lib/learner-store";

const NAV_ITEMS = [
  { href: "/", label: "Tổng quan", shortLabel: "Home", icon: LayoutDashboard },
  { href: "/toeic-test", label: "Thi thử TOEIC L&S", shortLabel: "TOEIC", icon: ClipboardCheck, badge: "MỚI" },
  { href: "/speaking", label: "Luyện Nói AI", shortLabel: "Nói AI", icon: Mic, badge: "AI" },
  { href: "/listening", label: "Luyện Nghe", shortLabel: "Nghe", icon: Headphones },
  { href: "/roleplay", label: "AI Role-play", shortLabel: "Hội thoại", icon: MessageSquareText },
  { href: "/vocabulary", label: "Mẫu câu & Từ", shortLabel: "Từ vựng", icon: BookOpenCheck },
  { href: "/placement", label: "Test & Lộ trình", shortLabel: "Lộ trình", icon: Compass },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { state } = useLearnerStore();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col lg:flex-row">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-border/80 bg-card/80 backdrop-blur-md z-30">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-border/60">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <AudioWaveform className="h-5 w-5" />
          </div>
          <div>
            <div className="font-extrabold text-lg tracking-tight leading-none">
              SpeakFlow <span className="text-primary">AI</span>
            </div>
            <p className="text-[11px] text-muted-foreground font-medium mt-1">
              Listening & Speaking • B1+
            </p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all",
                  active
                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary/25"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={cn(
                      "ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full",
                      active
                        ? "bg-white/20 text-white"
                        : item.badge === "MỚI"
                        ? "bg-amber-500/15 text-amber-600 dark:text-amber-300"
                        : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom live profile / roadmap level card */}
        <div className="p-4 border-t border-border/60">
          <Link
            href="/placement"
            className="block rounded-2xl bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-emerald-500/10 border border-primary/20 p-3.5 hover:border-primary/45 transition-colors"
          >
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-primary flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" /> Trình độ hiện tại
              </span>
              <span className="text-emerald-600 dark:text-emerald-400">
                {state.roadmap.planDays} ngày
              </span>
            </div>
            <p className="font-bold text-sm mt-1 truncate">
              {state.roadmap.currentCefr}
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              L: {state.roadmap.estimatedListening495}/495 • S: {state.roadmap.estimatedSpeaking200}/200
            </p>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Top Sticky Header */}
        <header className="sticky top-0 z-20 h-16 border-b border-border/70 bg-background/85 backdrop-blur-md px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 lg:hidden">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center text-white">
              <AudioWaveform className="h-5 w-5" />
            </div>
            <div>
              <p className="font-extrabold text-sm leading-none">SpeakFlow AI</p>
              <p className="text-[10px] text-muted-foreground">
                L {state.roadmap.estimatedListening495} • S {state.roadmap.estimatedSpeaking200}
              </p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            <span>Tập trung 100% Nghe & Nói công sở • Đề TOEIC L&S tự động cập nhật</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Streak pill */}
            <div className="flex items-center gap-1.5 rounded-full bg-amber-500/12 border border-amber-500/25 px-3 py-1.5 text-xs font-bold text-amber-600 dark:text-amber-300">
              <Flame className="h-4 w-4 fill-amber-500 text-amber-500" />
              <span>{INITIAL_DASHBOARD_METRICS.streakDays} ngày</span>
            </div>

            {/* XP pill */}
            <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-indigo-500/12 border border-indigo-500/25 px-3 py-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-300">
              <Trophy className="h-3.5 w-3.5" />
              <span>{INITIAL_DASHBOARD_METRICS.xpPoints.toLocaleString()} XP</span>
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Chuyển đổi giao diện Sáng / Tối"
              className="h-9 w-9 rounded-xl border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-indigo-600" />
              )}
            </button>
          </div>
        </header>

        {/* Page Container */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-border/80 bg-card/95 backdrop-blur-md px-1 py-1.5">
        <div className="grid grid-cols-7 gap-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-semibold transition-colors",
                  active
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4 mb-0.5" />
                <span className="truncate">{item.shortLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
