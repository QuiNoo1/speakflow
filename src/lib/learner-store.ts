"use client";

import { useCallback, useEffect, useState } from "react";
import {
  buildPersonalizedRoadmap,
  WEEKLY_TOEIC_EXAMS,
} from "@/lib/toeic-bank";
import { INITIAL_DASHBOARD_METRICS } from "@/lib/mock-data";
import type {
  ActiveRoadmapState,
  LearnerProfileState,
  ToeicAttemptRecord,
  ToeicMockExam,
} from "@/types/toeic";

const STORAGE_KEY = "speakflow-learner-profile-v1";

function createDefaultState(): LearnerProfileState {
  const defaultRoadmap = buildPersonalizedRoadmap({
    sourceLabel: "Đánh giá ban đầu (B1)",
    listening495: 325,
    speaking200: 130,
    cefr: "B1 (Intermediate)",
    goalType: "toeic",
    planDays: 30,
    weaknesses: [
      "Part 2: Câu hỏi gián tiếp & tốc độ phản xạ",
      "Phát âm âm cuối /θ/, -s và nối âm tự nhiên",
    ],
  });
  defaultRoadmap.currentDay = INITIAL_DASHBOARD_METRICS.roadmapDay;
  // Mark first task done so initial UI looks active
  defaultRoadmap.weeks[0].tasks[0].done = true;

  return {
    roadmap: defaultRoadmap,
    toeicHistory: [
      {
        id: "hist-seed-1",
        examCode: "TOEIC-LS-2026-W47",
        examTitle: "Đề chuẩn TOEIC L&S Tuần 47",
        takenAt: "21/11/2026",
        listeningScore495: 295,
        speakingScore200: 110,
        speakingLevel: 5,
        listeningAccuracyPct: 62,
        speakingAvgPct: 68,
        partBreakdown: { part1: 75, part2: 50, part3: 60, part4: 60 },
        weakAreas: ["Part 2 Hỏi–Đáp nhanh", "Độ trôi chảy khi trả lời tình huống"],
        recommendedDirection: "Tập trung Shadowing câu ngắn và luyện Describe a Picture.",
      },
      {
        id: "hist-seed-2",
        examCode: "TOEIC-LS-2026-W48",
        examTitle: "Đề chuẩn TOEIC L&S Tuần 48",
        takenAt: "28/11/2026",
        listeningScore495: 325,
        speakingScore200: 130,
        speakingLevel: 6,
        listeningAccuracyPct: 75,
        speakingAvgPct: 76,
        partBreakdown: { part1: 100, part2: 50, part3: 75, part4: 75 },
        weakAreas: ["Part 2 Hỏi–Đáp nhanh", "Trọng âm từ dài công sở"],
        recommendedDirection: "Tiếp tục tăng tốc độ nghe 1.0x–1.15x và luyện AI Role-play.",
      },
    ],
    customExams: [],
    lastAutoSyncAt: "05/12/2026 • Đã đồng bộ đề tuần mới nhất",
    dashboardScores: INITIAL_DASHBOARD_METRICS.scores,
  };
}

export function useLearnerStore() {
  const [state, setState] = useState<LearnerProfileState>(createDefaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as LearnerProfileState;
        if (parsed && parsed.roadmap && Array.isArray(parsed.toeicHistory)) {
          setState(parsed);
        }
      }
    } catch {
      // keep default state
    } finally {
      setHydrated(true);
    }
  }, []);

  const persist = useCallback(
    (updater: (prev: LearnerProfileState) => LearnerProfileState) => {
      setState((prev) => {
        const next = updater(prev);
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage quota errors
        }
        return next;
      });
    },
    []
  );

  const saveRoadmap = useCallback(
    (roadmap: ActiveRoadmapState) => {
      persist((prev) => ({
        ...prev,
        roadmap,
        dashboardScores: {
          ...prev.dashboardScores,
          listening: Math.min(99, Math.round((roadmap.estimatedListening495 / 495) * 100)),
          pronunciation: Math.min(99, Math.round((roadmap.estimatedSpeaking200 / 200) * 100)),
        },
      }));
    },
    [persist]
  );

  const toggleRoadmapTask = useCallback(
    (weekId: string, taskId: string) => {
      persist((prev) => ({
        ...prev,
        roadmap: {
          ...prev.roadmap,
          weeks: prev.roadmap.weeks.map((w) =>
            w.id !== weekId
              ? w
              : {
                  ...w,
                  tasks: w.tasks.map((t) =>
                    t.id === taskId ? { ...t, done: !t.done } : t
                  ),
                }
          ),
        },
      }));
    },
    [persist]
  );

  const switchPlanDays = useCallback(
    (planDays: 30 | 60) => {
      persist((prev) => {
        const rebuilt = buildPersonalizedRoadmap({
          sourceLabel: prev.roadmap.sourceLabel,
          listening495: prev.roadmap.estimatedListening495,
          speaking200: prev.roadmap.estimatedSpeaking200,
          cefr: prev.roadmap.currentCefr,
          goalType: prev.roadmap.goalType,
          planDays,
          weaknesses: prev.roadmap.weaknesses,
        });
        rebuilt.currentDay = prev.roadmap.currentDay;
        return { ...prev, roadmap: rebuilt };
      });
    },
    [persist]
  );

  const addGeneratedExam = useCallback(
    (exam: ToeicMockExam) => {
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(
        now.getMinutes()
      ).padStart(2, "0")} • ${String(now.getDate()).padStart(2, "0")}/${String(
        now.getMonth() + 1
      ).padStart(2, "0")}/${now.getFullYear()}`;
      persist((prev) => ({
        ...prev,
        customExams: [exam, ...prev.customExams].slice(0, 8),
        lastAutoSyncAt: `${timeStr} (Vừa cập nhật đề mới)`,
      }));
    },
    [persist]
  );

  const recordToeicAttempt = useCallback(
    (attempt: ToeicAttemptRecord, updatedRoadmap: ActiveRoadmapState) => {
      persist((prev) => ({
        ...prev,
        toeicHistory: [...prev.toeicHistory, attempt],
        roadmap: updatedRoadmap,
        dashboardScores: {
          ...prev.dashboardScores,
          listening: Math.min(99, Math.max(40, attempt.listeningAccuracyPct)),
          pronunciation: Math.min(99, Math.max(40, attempt.speakingAvgPct)),
          fluency: Math.min(
            99,
            Math.max(40, Math.round(attempt.speakingAvgPct * 0.96))
          ),
        },
      }));
    },
    [persist]
  );

  const allExams: ToeicMockExam[] = [...state.customExams, ...WEEKLY_TOEIC_EXAMS];

  return {
    state,
    allExams,
    hydrated,
    saveRoadmap,
    toggleRoadmapTask,
    switchPlanDays,
    addGeneratedExam,
    recordToeicAttempt,
  };
}
