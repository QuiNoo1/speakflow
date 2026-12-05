export type AccentCode = "en-US" | "en-GB" | "en-AU" | "en-CA";

export type SpeakingExerciseType =
  | "read_aloud"
  | "describe_picture"
  | "respond_question"
  | "respond_info"
  | "propose_solution"
  | "express_opinion";

export type WordStatus = "correct" | "warning" | "error";

export interface WordAssessment {
  word: string;
  spokenWord?: string;
  status: WordStatus;
  score: number;
  ipa: string;
  stressHint?: string;
  mouthTip: string;
}

export interface PolishedOption {
  level: "B1+" | "B2";
  style: string;
  sentence: string;
  vietnameseMeaning: string;
  whyBetter: string;
}

export interface PronunciationAssessmentResult {
  overallScore: number;
  accuracyScore: number;
  stressScore: number;
  intonationScore: number;
  fluencyScore: number;
  speedWpm: number;
  speedLabel: "Hơi chậm" | "Tự nhiên (Lý tưởng)" | "Hơi nhanh";
  transcript: string;
  referenceText: string;
  words: WordAssessment[];
  summaryFeedback: string;
  polishedSuggestions: PolishedOption[];
  source: "gemini-audio" | "gemini" | "local-engine";
}

export interface InfoScheduleTable {
  title: string;
  subtitle?: string;
  rows: {
    time: string;
    event: string;
    detail: string;
  }[];
}

export interface SpeakingExercise {
  id: string;
  type: SpeakingExerciseType;
  badge: string;
  title: string;
  vietnameseTitle: string;
  level: string;
  toeicPart: string;
  prepSeconds: number;
  speakSeconds: number;
  prompt: string;
  vietnameseHint: string;
  referenceText: string;
  modelSampleAnswer: string;
  imageUrl?: string;
  imageCaption?: string;
  infoTable?: InfoScheduleTable;
  keyVocabulary: { word: string; ipa: string; meaning: string }[];
  focusPhonemes: string[];
}

export interface TranscriptSegment {
  id: string;
  speaker: string;
  accent?: AccentCode;
  startSec: number;
  endSec: number;
  en: string;
  vi: string;
  dictationBlanks: string[];
  phoneticTip: string;
}

export interface ListeningLesson {
  id: string;
  title: string;
  vietnameseTitle: string;
  category: string;
  toeicTag: string;
  toeicPart: 2 | 3 | 4;
  level: string;
  durationLabel: string;
  description: string;
  segments: TranscriptSegment[];
  toeicQuestions: {
    id: string;
    part: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanationVi: string;
  }[];
}

export interface RoleplayScenario {
  id: string;
  title: string;
  vietnameseTitle: string;
  category: string;
  difficulty: "B1" | "B1+" | "B2";
  aiRole: string;
  aiName: string;
  aiAvatarEmoji: string;
  accent: AccentCode;
  contextVi: string;
  objectiveVi: string;
  openingMessage: {
    en: string;
    vi: string;
    suggestedReplies: string[];
  };
  turns: {
    keywords: string[];
    replyEn: string;
    replyVi: string;
    suggestedReplies: string[];
  }[];
  closingEn: string;
  closingVi: string;
}

export type VocabTopic =
  | "Họp nhóm"
  | "Phỏng vấn"
  | "Điện thoại & Đặt lịch"
  | "Thuyết trình"
  | "Email & Đàm phán";

export type VocabMasteryStatus = "new" | "learning" | "mastered";

export interface VocabPhrase {
  id: string;
  phrase: string;
  ipaUS: string;
  ipaUK: string;
  meaningVi: string;
  topic: VocabTopic;
  level: "B1" | "B1+" | "B2";
  exampleEn: string;
  exampleVi: string;
  mouthTip: string;
}

export interface PlacementListeningItem {
  id: string;
  partLabel: string;
  accent: AccentCode;
  audioScript: string;
  imageUrl?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface PlacementSpeakingItem {
  id: string;
  type: "read_aloud" | "quick_response";
  promptVi: string;
  targetText: string;
  sampleAnswer: string;
  speakSeconds: number;
}

export interface DashboardMetrics {
  streakDays: number;
  bestStreakDays: number;
  weeklySpeakingMinutes: number;
  dailyGoalMinutes: number;
  todaySpeakingMinutes: number;
  xpPoints: number;
  currentLevel: string;
  targetLevel: string;
  roadmapPlan: 30 | 60;
  roadmapDay: number;
  scores: {
    pronunciation: number;
    fluency: number;
    listening: number;
    vocabulary: number;
  };
  weeklyProgress: {
    day: string;
    pronunciation: number;
    fluency: number;
    listening: number;
    vocabulary: number;
    minutes: number;
  }[];
}
