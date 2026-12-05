import type {
  DashboardMetrics,
  PronunciationAssessmentResult,
} from "@/types";

export interface ToeicListeningQuestion {
  id: string;
  part: 1 | 2 | 3 | 4;
  partLabel: string;
  topic: string;
  audioScript: string;
  accent: "en-US" | "en-GB";
  question: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface ToeicSpeakingTask {
  id: string;
  partLabel: string;
  type: "read_aloud" | "describe_picture" | "respond_question" | "propose_solution";
  promptEn: string;
  promptVi: string;
  targetSample: string;
  imageUrl?: string;
  speakSeconds: number;
}

export interface ToeicMockExam {
  id: string;
  code: string;
  title: string;
  updatedAt: string;
  source: "weekly-feed" | "ai-generated";
  difficulty: "B1 (550–650)" | "B1+ (600–700)" | "B2 (700+)";
  durationMinutes: number;
  listeningQuestions: ToeicListeningQuestion[];
  speakingTasks: ToeicSpeakingTask[];
}

export interface ToeicAttemptRecord {
  id: string;
  examCode: string;
  examTitle: string;
  takenAt: string;
  listeningScore495: number; // 5 - 495
  speakingScore200: number; // 0 - 200
  speakingLevel: number; // ETS Level 1 - 8
  listeningAccuracyPct: number;
  speakingAvgPct: number;
  partBreakdown: {
    part1: number;
    part2: number;
    part3: number;
    part4: number;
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
  sourceLabel: string; // "Placement Test" | "TOEIC Mock Test" | "Mặc định B1"
  currentCefr: string;
  estimatedListening495: number;
  estimatedSpeaking200: number;
  targetListening495: number;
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

export interface LearnerProfileState {
  roadmap: ActiveRoadmapState;
  toeicHistory: ToeicAttemptRecord[];
  customExams: ToeicMockExam[];
  lastAutoSyncAt: string;
  dashboardScores: DashboardMetrics["scores"];
}

export interface SpeakingTaskSubmission {
  taskId: string;
  transcript: string;
  assessment: PronunciationAssessmentResult;
}
