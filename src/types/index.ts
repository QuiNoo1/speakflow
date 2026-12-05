export type SpeakingExerciseType = "read_aloud" | "describe_picture" | "respond_question";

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
  keyVocabulary: { word: string; ipa: string; meaning: string }[];
  focusPhonemes: string[];
}

export interface TranscriptSegment {
  id: string;
  speaker: string;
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
  accent: "en-US" | "en-GB";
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

export interface VocabPhrase {
  id: string;
  phrase: string;
  ipaUS: string;
  ipaUK: string;
  meaningVi: string;
  topic: "Họp nhóm" | "Phỏng vấn" | "Điện thoại & Đặt lịch" | "Thuyết trình";
  level: "B1" | "B1+" | "B2";
  exampleEn: string;
  exampleVi: string;
  mouthTip: string;
}

export interface PlacementListeningItem {
  id: string;
  partLabel: string;
  audioScript: string;
  question: string;
  options: string[];
  correctIndex: number;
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
