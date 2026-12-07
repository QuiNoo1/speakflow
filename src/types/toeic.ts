import type {
  AccentCode,
  DashboardMetrics,
  InfoScheduleTable,
  PronunciationAssessmentResult,
  VocabMasteryStatus,
} from "@/types";

export interface ToeicListeningQuestion {
  id: string;
  part: 1 | 2 | 3 | 4;
  partLabel: string;
  topic: string;
  audioScript: string;
  accent: AccentCode;
  imageUrl?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface ToeicReadingPassage {
  id: string;
  part: 6 | 7;
  passageType: string;
  title: string;
  subtitle?: string;
  body: string;
  secondTitle?: string;
  secondBody?: string;
}

export interface ToeicReadingQuestion {
  id: string;
  part: 5 | 6 | 7;
  partLabel: string;
  grammarTag: string;
  passageId?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
  evidenceQuote?: string;
}

export interface GrammarMiniQuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface GrammarLesson {
  id: string;
  order: number;
  title: string;
  englishTitle: string;
  badge: string;
  targetParts: string;
  frequencyNote: string;
  summaryVi: string;
  formulas: {
    label: string;
    pattern: string;
    exampleEn: string;
    exampleVi: string;
  }[];
  fiveSecondTricks: string[];
  miniQuiz: GrammarMiniQuizItem[];
}

export interface MistakeItem {
  id: string;
  source: string;
  skill: "listening" | "reading";
  partLabel: string;
  topicTag: string;
  question: string;
  passageSnippet?: string;
  audioScript?: string;
  accent?: AccentCode;
  options: string[];
  userPickedIndex: number | null;
  correctIndex: number;
  explanationVi: string;
  recordedAt: string;
  resolved: boolean;
}

export interface ToeicSpeakingTask {
  id: string;
  partLabel: string;
  type:
    | "read_aloud"
    | "describe_picture"
    | "respond_question"
    | "respond_info"
    | "propose_solution"
    | "express_opinion";
  promptEn: string;
  promptVi: string;
  targetSample: string;
  imageUrl?: string;
  infoTable?: InfoScheduleTable;
  speakSeconds: number;
}

export interface ToeicMockExam {
  id: string;
  code: string;
  title: string;
  updatedAt: string;
  source: "weekly-feed" | "ai-generated";
  format?: "mini" | "standard" | "lr990";
  difficulty: "B1 (550–650)" | "B1+ (600–700)" | "B2 (700+)";
  durationMinutes: number;
  listeningQuestions: ToeicListeningQuestion[];
  readingQuestions?: ToeicReadingQuestion[];
  speakingTasks: ToeicSpeakingTask[];
}

export interface ToeicAttemptRecord {
  id: string;
  examCode: string;
  examTitle: string;
  takenAt: string;
  listeningScore495: number; // 5 - 495
  readingScore495?: number; // 5 - 495
  totalLR990?: number; // 10 - 990
  speakingScore200: number; // 0 - 200
  speakingLevel: number; // ETS Level 1 - 8
  listeningAccuracyPct: number;
  readingAccuracyPct?: number;
  speakingAvgPct: number;
  partBreakdown: {
    part1: number;
    part2: number;
    part3: number;
    part4: number;
    part5?: number;
    part6?: number;
    part7?: number;
  };
  weakAreas: string[];
  recommendedDirection: string;
}

export interface RoadmapWeekPlan {
  id: string;
  phase: string;
  focus: string;
  priorityTag: string;
  tasks: {
    id: string;
    label: string;
    href: string;
    done: boolean;
  }[];
}

export interface ActiveRoadmapState {
  updatedAt: string;
  sourceLabel: string;
  currentCefr: string;
  estimatedListening495: number;
  estimatedReading495: number;
  estimatedSpeaking200: number;
  targetListening495: number;
  targetReading495: number;
  targetSpeaking200: number;
  goalType: "office" | "toeic";
  planDays: 30 | 60;
  currentDay: number;
  weaknesses: string[];
  studyDirectionSummary: string;
  weeklyFocusRatio: {
    listeningPct: number;
    pronunciationPct: number;
    roleplayPct: number;
  };
  weeks: RoadmapWeekPlan[];
}

export interface PlacementReviewRecord {
  takenAt: string;
  listeningCorrect: number;
  listeningTotal: number;
  listeningPct: number;
  speakingPct: number;
  listening495: number;
  speaking200: number;
  speakingLevel: number;
  cefr: string;
  listeningAnswers: Record<string, number>;
  speakingReviews: {
    id: string;
    promptVi: string;
    transcript: string;
    score: number;
    usedDemo: boolean;
    sampleAnswer: string;
    summaryFeedback: string;
  }[];
}

export interface UserSettings {
  displayName: string;
  dailyGoalMinutes: number;
  defaultAccent: AccentCode;
}

export interface LearnerActivityStats {
  streakDays: number;
  bestStreakDays: number;
  xpPoints: number;
  todaySpeakingMinutes: number;
  weeklySpeakingMinutes: number;
  weeklyProgress: DashboardMetrics["weeklyProgress"];
  lastActiveDate: string;
}

export interface LearnerProfileState {
  profile: UserSettings;
  stats: LearnerActivityStats;
  roadmap: ActiveRoadmapState;
  completedTaskIds: string[];
  completedGrammarIds: string[];
  completedReadingIds: string[];
  mistakes: MistakeItem[];
  toeicHistory: ToeicAttemptRecord[];
  customExams: ToeicMockExam[];
  vocabMastery: Record<string, VocabMasteryStatus>;
  lastPlacementReview: PlacementReviewRecord | null;
  lastAutoSyncAt: string;
  dashboardScores: DashboardMetrics["scores"];
}

export interface SpeakingTaskSubmission {
  taskId: string;
  transcript: string;
  assessment: PronunciationAssessmentResult;
}
