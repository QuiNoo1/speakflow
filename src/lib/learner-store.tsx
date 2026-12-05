"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  buildPersonalizedRoadmap,
  WEEKLY_TOEIC_EXAMS,
} from "@/lib/toeic-bank";
import { INITIAL_DASHBOARD_METRICS, VOCAB_PHRASES } from "@/lib/mock-data";
import type { AccentCode, VocabMasteryStatus } from "@/types";
import type {
  ActiveRoadmapState,
  LearnerProfileState,
  PlacementReviewRecord,
  ToeicAttemptRecord,
  ToeicMockExam,
  UserSettings,
} from "@/types/toeic";

const STORAGE_KEY = "speakflow-learner-profile-v2";
const LEGACY_STORAGE_KEY = "speakflow-learner-profile-v1";

function getTodayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;
}

function createDefaultState(): LearnerProfileState {
  const initialCompleted = ["w1-t1"];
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
    completedTaskIds: initialCompleted,
  });
  defaultRoadmap.currentDay = INITIAL_DASHBOARD_METRICS.roadmapDay;

  return {
    profile: {
      displayName: "Minh",
      dailyGoalMinutes: INITIAL_DASHBOARD_METRICS.dailyGoalMinutes,
      defaultAccent: "en-US",
    },
    stats: {
      streakDays: INITIAL_DASHBOARD_METRICS.streakDays,
      bestStreakDays: INITIAL_DASHBOARD_METRICS.bestStreakDays,
      xpPoints: INITIAL_DASHBOARD_METRICS.xpPoints,
      todaySpeakingMinutes: INITIAL_DASHBOARD_METRICS.todaySpeakingMinutes,
      weeklySpeakingMinutes: INITIAL_DASHBOARD_METRICS.weeklySpeakingMinutes,
      weeklyProgress: INITIAL_DASHBOARD_METRICS.weeklyProgress,
      lastActiveDate: getTodayIso(),
    },
    roadmap: defaultRoadmap,
    completedTaskIds: initialCompleted,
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
        recommendedDirection:
          "Tập trung Shadowing câu ngắn và luyện Describe a Picture.",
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
        recommendedDirection:
          "Tiếp tục tăng tốc độ nghe 1.0x–1.15x và luyện AI Role-play.",
      },
    ],
    customExams: [],
    vocabMastery: {
      "v-1": "mastered",
      "v-2": "mastered",
      "v-3": "learning",
    },
    lastPlacementReview: null,
    lastAutoSyncAt: "05/12/2026 • Đã đồng bộ đề tuần mới nhất",
    dashboardScores: INITIAL_DASHBOARD_METRICS.scores,
  };
}

function hydrateState(rawParsed: Partial<LearnerProfileState>): LearnerProfileState {
  const base = createDefaultState();
  const completedIds = Array.isArray(rawParsed.completedTaskIds)
    ? rawParsed.completedTaskIds
    : rawParsed.roadmap
    ? rawParsed.roadmap.weeks.flatMap((w) =>
        w.tasks.filter((t) => t.done).map((t) => t.id)
      )
    : base.completedTaskIds;

  return {
    ...base,
    ...rawParsed,
    profile: { ...base.profile, ...(rawParsed.profile || {}) },
    stats: { ...base.stats, ...(rawParsed.stats || {}) },
    roadmap: rawParsed.roadmap || base.roadmap,
    completedTaskIds: completedIds,
    toeicHistory: Array.isArray(rawParsed.toeicHistory)
      ? rawParsed.toeicHistory
      : base.toeicHistory,
    customExams: Array.isArray(rawParsed.customExams)
      ? rawParsed.customExams
      : base.customExams,
    vocabMastery: rawParsed.vocabMastery || base.vocabMastery,
    lastPlacementReview: rawParsed.lastPlacementReview ?? null,
    dashboardScores: {
      ...base.dashboardScores,
      ...(rawParsed.dashboardScores || {}),
    },
  };
}

interface LearnerStoreContextValue {
  state: LearnerProfileState;
  allExams: ToeicMockExam[];
  hydrated: boolean;
  saveRoadmap: (
    roadmap: ActiveRoadmapState,
    placementReview?: PlacementReviewRecord
  ) => void;
  toggleRoadmapTask: (weekId: string, taskId: string) => void;
  switchPlanDays: (planDays: 30 | 60) => void;
  addGeneratedExam: (exam: ToeicMockExam) => void;
  recordToeicAttempt: (
    attempt: ToeicAttemptRecord,
    updatedRoadmap: ActiveRoadmapState
  ) => void;
  recordPracticeActivity: (params: {
    xp?: number;
    speakingMinutes?: number;
    pronunciationScore?: number;
    fluencyScore?: number;
    listeningScore?: number;
  }) => void;
  setVocabMastery: (vocabId: string, status: VocabMasteryStatus) => void;
  updateProfile: (
    patch: Partial<UserSettings> & {
      targetListening495?: number;
      targetSpeaking200?: number;
    }
  ) => void;
  exportProfileJson: () => string;
  importProfileJson: (raw: string) => boolean;
  resetProgress: () => void;
}

const LearnerStoreContext = createContext<LearnerStoreContextValue | null>(null);

export function LearnerStoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, setState] = useState<LearnerProfileState>(createDefaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw =
        window.localStorage.getItem(STORAGE_KEY) ||
        window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<LearnerProfileState>;
        if (parsed && parsed.roadmap) {
          setState(hydrateState(parsed));
        }
      }
    } catch {
      // keep default state
    } finally {
      setHydrated(true);
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as Partial<LearnerProfileState>;
          setState(hydrateState(parsed));
        } catch {
          // ignore invalid external payload
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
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
    (roadmap: ActiveRoadmapState, placementReview?: PlacementReviewRecord) => {
      persist((prev) => {
        const syncedWeeks = roadmap.weeks.map((w) => ({
          ...w,
          tasks: w.tasks.map((t) => ({
            ...t,
            done: prev.completedTaskIds.includes(t.id) || t.done,
          })),
        }));

        const nextListening = Math.min(
          99,
          Math.max(40, Math.round((roadmap.estimatedListening495 / 495) * 100))
        );
        const nextPron = Math.min(
          99,
          Math.max(40, Math.round((roadmap.estimatedSpeaking200 / 200) * 100))
        );

        const nextWeekly = [...prev.stats.weeklyProgress];
        if (nextWeekly.length > 0) {
          const lastIdx = nextWeekly.length - 1;
          nextWeekly[lastIdx] = {
            ...nextWeekly[lastIdx],
            listening: nextListening,
            pronunciation: nextPron,
            minutes: nextWeekly[lastIdx].minutes + (placementReview ? 5 : 0),
          };
        }

        return {
          ...prev,
          roadmap: { ...roadmap, weeks: syncedWeeks },
          lastPlacementReview: placementReview ?? prev.lastPlacementReview,
          stats: {
            ...prev.stats,
            xpPoints: prev.stats.xpPoints + (placementReview ? 80 : 0),
            todaySpeakingMinutes:
              prev.stats.todaySpeakingMinutes + (placementReview ? 4 : 0),
            weeklySpeakingMinutes:
              prev.stats.weeklySpeakingMinutes + (placementReview ? 4 : 0),
            weeklyProgress: nextWeekly,
            lastActiveDate: getTodayIso(),
          },
          dashboardScores: {
            ...prev.dashboardScores,
            listening: nextListening,
            pronunciation: nextPron,
          },
        };
      });
    },
    [persist]
  );

  const toggleRoadmapTask = useCallback(
    (weekId: string, taskId: string) => {
      persist((prev) => {
        const isCurrentlyDone = prev.completedTaskIds.includes(taskId);
        const nextCompletedIds = isCurrentlyDone
          ? prev.completedTaskIds.filter((id) => id !== taskId)
          : [...prev.completedTaskIds, taskId];

        return {
          ...prev,
          completedTaskIds: nextCompletedIds,
          stats: {
            ...prev.stats,
            xpPoints: Math.max(
              0,
              prev.stats.xpPoints + (isCurrentlyDone ? -15 : 15)
            ),
            lastActiveDate: getTodayIso(),
          },
          roadmap: {
            ...prev.roadmap,
            weeks: prev.roadmap.weeks.map((w) =>
              w.id !== weekId
                ? w
                : {
                    ...w,
                    tasks: w.tasks.map((t) =>
                      t.id === taskId ? { ...t, done: !isCurrentlyDone } : t
                    ),
                  }
            ),
          },
        };
      });
    },
    [persist]
  );

  const switchPlanDays = useCallback(
    (planDays: 30 | 60) => {
      persist((prev) => {
        if (prev.roadmap.planDays === planDays) return prev;
        const rebuilt = buildPersonalizedRoadmap({
          sourceLabel: prev.roadmap.sourceLabel,
          listening495: prev.roadmap.estimatedListening495,
          speaking200: prev.roadmap.estimatedSpeaking200,
          cefr: prev.roadmap.currentCefr,
          goalType: prev.roadmap.goalType,
          planDays,
          weaknesses: prev.roadmap.weaknesses,
          completedTaskIds: prev.completedTaskIds,
        });
        rebuilt.currentDay = prev.roadmap.currentDay;
        rebuilt.targetListening495 = prev.roadmap.targetListening495;
        rebuilt.targetSpeaking200 = prev.roadmap.targetSpeaking200;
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
        customExams: [exam, ...prev.customExams].slice(0, 10),
        lastAutoSyncAt: `${timeStr} (Vừa cập nhật đề mới)`,
      }));
    },
    [persist]
  );

  const recordToeicAttempt = useCallback(
    (attempt: ToeicAttemptRecord, updatedRoadmap: ActiveRoadmapState) => {
      persist((prev) => {
        const syncedWeeks = updatedRoadmap.weeks.map((w) => ({
          ...w,
          tasks: w.tasks.map((t) => ({
            ...t,
            done: prev.completedTaskIds.includes(t.id),
          })),
        }));

        const nextListening = Math.min(99, Math.max(40, attempt.listeningAccuracyPct));
        const nextPron = Math.min(99, Math.max(40, attempt.speakingAvgPct));
        const nextFluency = Math.min(
          99,
          Math.max(40, Math.round(attempt.speakingAvgPct * 0.96))
        );

        const nextWeekly = [...prev.stats.weeklyProgress];
        if (nextWeekly.length > 0) {
          const lastIdx = nextWeekly.length - 1;
          nextWeekly[lastIdx] = {
            ...nextWeekly[lastIdx],
            listening: nextListening,
            pronunciation: nextPron,
            fluency: nextFluency,
            minutes: nextWeekly[lastIdx].minutes + 8,
          };
        }

        return {
          ...prev,
          toeicHistory: [...prev.toeicHistory, attempt],
          roadmap: { ...updatedRoadmap, weeks: syncedWeeks },
          stats: {
            ...prev.stats,
            xpPoints: prev.stats.xpPoints + 120,
            todaySpeakingMinutes: prev.stats.todaySpeakingMinutes + 8,
            weeklySpeakingMinutes: prev.stats.weeklySpeakingMinutes + 8,
            weeklyProgress: nextWeekly,
            lastActiveDate: getTodayIso(),
          },
          dashboardScores: {
            ...prev.dashboardScores,
            listening: nextListening,
            pronunciation: nextPron,
            fluency: nextFluency,
          },
        };
      });
    },
    [persist]
  );

  const recordPracticeActivity = useCallback(
    (params: {
      xp?: number;
      speakingMinutes?: number;
      pronunciationScore?: number;
      fluencyScore?: number;
      listeningScore?: number;
    }) => {
      persist((prev) => {
        const addedXp = params.xp || 0;
        const addedMin = params.speakingMinutes || 0;
        const nextScores = { ...prev.dashboardScores };
        if (params.pronunciationScore) {
          nextScores.pronunciation = Math.round(
            nextScores.pronunciation * 0.7 + params.pronunciationScore * 0.3
          );
        }
        if (params.fluencyScore) {
          nextScores.fluency = Math.round(
            nextScores.fluency * 0.7 + params.fluencyScore * 0.3
          );
        }
        if (params.listeningScore) {
          nextScores.listening = Math.round(
            nextScores.listening * 0.7 + params.listeningScore * 0.3
          );
        }

        const nextWeekly = [...prev.stats.weeklyProgress];
        if (nextWeekly.length > 0) {
          const lastIdx = nextWeekly.length - 1;
          nextWeekly[lastIdx] = {
            ...nextWeekly[lastIdx],
            pronunciation: nextScores.pronunciation,
            fluency: nextScores.fluency,
            listening: nextScores.listening,
            minutes: nextWeekly[lastIdx].minutes + addedMin,
          };
        }

        return {
          ...prev,
          stats: {
            ...prev.stats,
            xpPoints: prev.stats.xpPoints + addedXp,
            todaySpeakingMinutes: prev.stats.todaySpeakingMinutes + addedMin,
            weeklySpeakingMinutes: prev.stats.weeklySpeakingMinutes + addedMin,
            weeklyProgress: nextWeekly,
            lastActiveDate: getTodayIso(),
          },
          dashboardScores: nextScores,
        };
      });
    },
    [persist]
  );

  const setVocabMastery = useCallback(
    (vocabId: string, status: VocabMasteryStatus) => {
      persist((prev) => {
        const nextMap = { ...prev.vocabMastery, [vocabId]: status };
        const masteredCount = Object.values(nextMap).filter(
          (v) => v === "mastered"
        ).length;
        const learningCount = Object.values(nextMap).filter(
          (v) => v === "learning"
        ).length;
        const total = Math.max(1, VOCAB_PHRASES.length);
        const vocabScore = Math.min(
          99,
          Math.max(
            60,
            Math.round(62 + ((masteredCount + learningCount * 0.4) / total) * 37)
          )
        );

        const prevStatus = prev.vocabMastery[vocabId] || "new";
        const xpDelta =
          status === "mastered" && prevStatus !== "mastered" ? 20 : 0;

        return {
          ...prev,
          vocabMastery: nextMap,
          stats: {
            ...prev.stats,
            xpPoints: prev.stats.xpPoints + xpDelta,
          },
          dashboardScores: {
            ...prev.dashboardScores,
            vocabulary: vocabScore,
          },
        };
      });
    },
    [persist]
  );

  const updateProfile = useCallback(
    (
      patch: Partial<UserSettings> & {
        targetListening495?: number;
        targetSpeaking200?: number;
      }
    ) => {
      persist((prev) => ({
        ...prev,
        profile: {
          displayName:
            patch.displayName !== undefined
              ? patch.displayName.trim() || "Bạn học"
              : prev.profile.displayName,
          dailyGoalMinutes:
            patch.dailyGoalMinutes ?? prev.profile.dailyGoalMinutes,
          defaultAccent: (patch.defaultAccent ??
            prev.profile.defaultAccent) as AccentCode,
        },
        roadmap: {
          ...prev.roadmap,
          targetListening495:
            patch.targetListening495 ?? prev.roadmap.targetListening495,
          targetSpeaking200:
            patch.targetSpeaking200 ?? prev.roadmap.targetSpeaking200,
        },
      }));
    },
    [persist]
  );

  const exportProfileJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importProfileJson = useCallback(
    (raw: string): boolean => {
      try {
        const parsed = JSON.parse(raw) as Partial<LearnerProfileState>;
        if (!parsed || !parsed.roadmap) return false;
        const next = hydrateState(parsed);
        setState(next);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        return true;
      } catch {
        return false;
      }
    },
    []
  );

  const resetProgress = useCallback(() => {
    const fresh = createDefaultState();
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const allExams: ToeicMockExam[] = [...state.customExams, ...WEEKLY_TOEIC_EXAMS];

  return (
    <LearnerStoreContext.Provider
      value={{
        state,
        allExams,
        hydrated,
        saveRoadmap,
        toggleRoadmapTask,
        switchPlanDays,
        addGeneratedExam,
        recordToeicAttempt,
        recordPracticeActivity,
        setVocabMastery,
        updateProfile,
        exportProfileJson,
        importProfileJson,
        resetProgress,
      }}
    >
      {children}
    </LearnerStoreContext.Provider>
  );
}

export function useLearnerStore(): LearnerStoreContextValue {
  const ctx = useContext(LearnerStoreContext);
  if (!ctx) {
    throw new Error("useLearnerStore must be used inside LearnerStoreProvider");
  }
  return ctx;
}
