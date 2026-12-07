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
import { convertReadingPctTo495 } from "@/lib/toeic-reading-bank";
import { INITIAL_DASHBOARD_METRICS, VOCAB_PHRASES } from "@/lib/mock-data";
import type { AccentCode, VocabMasteryStatus } from "@/types";
import type {
  ActiveRoadmapState,
  LearnerProfileState,
  MistakeItem,
  PlacementReviewRecord,
  ToeicAttemptRecord,
  ToeicMockExam,
  UserSettings,
} from "@/types/toeic";

const STORAGE_KEY = "speakflow-learner-profile-v3";
const LEGACY_STORAGE_KEYS = [
  "speakflow-learner-profile-v2",
  "speakflow-learner-profile-v1",
];

function getTodayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;
}

function getFormattedDate(): string {
  const now = new Date();
  return `${String(now.getDate()).padStart(2, "0")}/${String(
    now.getMonth() + 1
  ).padStart(2, "0")}/${now.getFullYear()}`;
}

function createDefaultState(): LearnerProfileState {
  const initialCompleted = ["w1-t1"];
  const defaultRoadmap = buildPersonalizedRoadmap({
    sourceLabel: "Đánh giá ban đầu (B1)",
    listening495: 325,
    reading495: 310,
    speaking200: 130,
    cefr: "B1 (Intermediate)",
    goalType: "toeic",
    planDays: 30,
    weaknesses: [
      "Part 2: Câu hỏi gián tiếp & tốc độ phản xạ",
      "Part 5: Phân biệt Giới từ (Despite) và Liên từ (Although)",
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
    completedGrammarIds: ["gram-word-forms"],
    completedReadingIds: [],
    mistakes: [
      {
        id: "seed-m-1",
        source: "Luyện tập Part 5 mẫu",
        skill: "reading",
        partLabel: "Part 5 • Hoàn thành câu",
        topicTag: "Giới từ vs. Liên từ",
        question:
          "_______ the unexpected shipment delay at customs, our operations team still fulfilled all customer orders on time.",
        options: ["Although", "Despite", "Because", "Unless"],
        userPickedIndex: 0,
        correctIndex: 1,
        explanationVi:
          "Sau chỗ trống là cụm danh từ ('the unexpected shipment delay'), không có động từ chia thì → chọn giới từ 'Despite'.",
        recordedAt: "05/12/2026",
        resolved: false,
      },
      {
        id: "seed-m-2",
        source: "Đề TOEIC W48",
        skill: "listening",
        partLabel: "Part 2 • Hỏi – Đáp nhanh",
        topicTag: "Hỗ trợ kỹ thuật",
        audioScript:
          "Who is responsible for setting up the video conference link for the Tokyo office? — Actually, Kenji already emailed the invitation this morning.",
        accent: "en-AU",
        question: "Điều gì đã xảy ra với đường link họp trực tuyến?",
        options: [
          "Kenji đã gửi email lời mời họp từ sáng nay.",
          "Văn phòng Tokyo chưa phản hồi giờ họp.",
          "Đường link bị lỗi và cần tạo lại.",
          "Bộ phận IT sẽ gửi trước giờ họp 10 phút.",
        ],
        userPickedIndex: 3,
        correctIndex: 0,
        explanationVi:
          "Câu trả lời gián tiếp chuẩn TOEIC Part 2: 'Kenji already emailed the invitation this morning'.",
        recordedAt: "05/12/2026",
        resolved: false,
      },
    ],
    toeicHistory: [
      {
        id: "hist-seed-1",
        examCode: "TOEIC-LS-2026-W47",
        examTitle: "Đề chuẩn TOEIC Tuần 47",
        takenAt: "21/11/2026",
        listeningScore495: 295,
        readingScore495: 280,
        totalLR990: 575,
        speakingScore200: 110,
        speakingLevel: 5,
        listeningAccuracyPct: 62,
        readingAccuracyPct: 58,
        speakingAvgPct: 68,
        partBreakdown: {
          part1: 75,
          part2: 50,
          part3: 60,
          part4: 60,
          part5: 60,
          part6: 50,
          part7: 60,
        },
        weakAreas: ["Part 2 Hỏi–Đáp nhanh", "Part 5 Giới từ & Liên từ"],
        recommendedDirection:
          "Tập trung Shadowing câu ngắn, ôn ngữ pháp Part 5 và luyện Describe a Picture.",
      },
      {
        id: "hist-seed-2",
        examCode: "TOEIC-LS-2026-W48",
        examTitle: "Đề chuẩn TOEIC Tuần 48",
        takenAt: "28/11/2026",
        listeningScore495: 325,
        readingScore495: 310,
        totalLR990: 635,
        speakingScore200: 130,
        speakingLevel: 6,
        listeningAccuracyPct: 75,
        readingAccuracyPct: 68,
        speakingAvgPct: 76,
        partBreakdown: {
          part1: 100,
          part2: 50,
          part3: 75,
          part4: 75,
          part5: 75,
          part6: 63,
          part7: 67,
        },
        weakAreas: ["Part 2 Hỏi–Đáp nhanh", "Part 6 Điền câu ngữ cảnh"],
        recommendedDirection:
          "Tiếp tục tăng tốc độ nghe 1.0x–1.15x, luyện Reading Part 6–7 và AI Role-play.",
      },
    ],
    customExams: [],
    vocabMastery: {
      "v-1": "mastered",
      "v-2": "mastered",
      "v-3": "learning",
    },
    lastPlacementReview: null,
    lastAutoSyncAt: "07/12/2026 • Đã đồng bộ kho đề L&R 990 + Speaking 200",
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

  const mergedRoadmap: ActiveRoadmapState = {
    ...base.roadmap,
    ...(rawParsed.roadmap || {}),
    estimatedReading495:
      rawParsed.roadmap?.estimatedReading495 ?? base.roadmap.estimatedReading495,
    targetReading495:
      rawParsed.roadmap?.targetReading495 ?? base.roadmap.targetReading495,
  };

  return {
    ...base,
    ...rawParsed,
    profile: { ...base.profile, ...(rawParsed.profile || {}) },
    stats: { ...base.stats, ...(rawParsed.stats || {}) },
    roadmap: mergedRoadmap,
    completedTaskIds: completedIds,
    completedGrammarIds: Array.isArray(rawParsed.completedGrammarIds)
      ? rawParsed.completedGrammarIds
      : base.completedGrammarIds,
    completedReadingIds: Array.isArray(rawParsed.completedReadingIds)
      ? rawParsed.completedReadingIds
      : base.completedReadingIds,
    mistakes: Array.isArray(rawParsed.mistakes) ? rawParsed.mistakes : base.mistakes,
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
  recordReadingSession: (params: {
    accuracyPct: number;
    answeredIds: string[];
    xp?: number;
  }) => void;
  completeGrammarLesson: (lessonId: string) => void;
  addMistakes: (
    items: Omit<MistakeItem, "recordedAt" | "resolved">[]
  ) => void;
  resolveMistake: (mistakeId: string) => void;
  clearResolvedMistakes: () => void;
  setVocabMastery: (vocabId: string, status: VocabMasteryStatus) => void;
  updateProfile: (
    patch: Partial<UserSettings> & {
      targetListening495?: number;
      targetReading495?: number;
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
      let raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        for (const legacy of LEGACY_STORAGE_KEYS) {
          raw = window.localStorage.getItem(legacy);
          if (raw) break;
        }
      }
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
          // ignore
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
          roadmap: {
            ...roadmap,
            estimatedReading495:
              roadmap.estimatedReading495 ?? prev.roadmap.estimatedReading495,
            targetReading495:
              roadmap.targetReading495 ?? prev.roadmap.targetReading495,
            weeks: syncedWeeks,
          },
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
          reading495: prev.roadmap.estimatedReading495,
          speaking200: prev.roadmap.estimatedSpeaking200,
          cefr: prev.roadmap.currentCefr,
          goalType: prev.roadmap.goalType,
          planDays,
          weaknesses: prev.roadmap.weaknesses,
          completedTaskIds: prev.completedTaskIds,
        });
        rebuilt.currentDay = prev.roadmap.currentDay;
        rebuilt.targetListening495 = prev.roadmap.targetListening495;
        rebuilt.targetReading495 = prev.roadmap.targetReading495;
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
      ).padStart(2, "0")} • ${getFormattedDate()}`;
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
          roadmap: {
            ...updatedRoadmap,
            estimatedReading495:
              attempt.readingScore495 ?? prev.roadmap.estimatedReading495,
            targetReading495: prev.roadmap.targetReading495,
            weeks: syncedWeeks,
          },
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

  const recordReadingSession = useCallback(
    (params: { accuracyPct: number; answeredIds: string[]; xp?: number }) => {
      persist((prev) => {
        const reading495 = convertReadingPctTo495(params.accuracyPct);
        const mergedIds = Array.from(
          new Set([...prev.completedReadingIds, ...params.answeredIds])
        );
        return {
          ...prev,
          completedReadingIds: mergedIds,
          roadmap: {
            ...prev.roadmap,
            estimatedReading495: reading495,
          },
          stats: {
            ...prev.stats,
            xpPoints: prev.stats.xpPoints + (params.xp ?? 60),
            lastActiveDate: getTodayIso(),
          },
        };
      });
    },
    [persist]
  );

  const completeGrammarLesson = useCallback(
    (lessonId: string) => {
      persist((prev) => {
        const already = prev.completedGrammarIds.includes(lessonId);
        return {
          ...prev,
          completedGrammarIds: already
            ? prev.completedGrammarIds
            : [...prev.completedGrammarIds, lessonId],
          stats: {
            ...prev.stats,
            xpPoints: prev.stats.xpPoints + (already ? 0 : 30),
            lastActiveDate: getTodayIso(),
          },
        };
      });
    },
    [persist]
  );

  const addMistakes = useCallback(
    (items: Omit<MistakeItem, "recordedAt" | "resolved">[]) => {
      if (!items.length) return;
      const dateStr = getFormattedDate();
      persist((prev) => {
        const map = new Map<string, MistakeItem>();
        prev.mistakes.forEach((m) => map.set(m.id, m));
        items.forEach((item) => {
          map.set(item.id, {
            ...item,
            recordedAt: dateStr,
            resolved: false,
          });
        });
        return {
          ...prev,
          mistakes: Array.from(map.values()).slice(0, 100),
        };
      });
    },
    [persist]
  );

  const resolveMistake = useCallback(
    (mistakeId: string) => {
      persist((prev) => {
        const target = prev.mistakes.find((m) => m.id === mistakeId);
        const wasResolved = target?.resolved ?? false;
        return {
          ...prev,
          mistakes: prev.mistakes.map((m) =>
            m.id === mistakeId ? { ...m, resolved: true } : m
          ),
          stats: {
            ...prev.stats,
            xpPoints: prev.stats.xpPoints + (wasResolved ? 0 : 15),
          },
        };
      });
    },
    [persist]
  );

  const clearResolvedMistakes = useCallback(() => {
    persist((prev) => ({
      ...prev,
      mistakes: prev.mistakes.filter((m) => !m.resolved),
    }));
  }, [persist]);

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
        targetReading495?: number;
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
          targetReading495:
            patch.targetReading495 ?? prev.roadmap.targetReading495,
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

  const importProfileJson = useCallback((raw: string): boolean => {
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
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = createDefaultState();
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      LEGACY_STORAGE_KEYS.forEach((k) => window.localStorage.removeItem(k));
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
        recordReadingSession,
        completeGrammarLesson,
        addMistakes,
        resolveMistake,
        clearResolvedMistakes,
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
