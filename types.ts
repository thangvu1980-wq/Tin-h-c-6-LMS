
export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string; // Markdown or HTML content
  order: number;
  infographicUrl?: string; // URL for the lesson's infographic
  videoUrl?: string; // URL for the lesson's video
}

export interface Chapter {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of the correct option
  explanation?: string;
}

export interface LessonEssay {
  id: string;
  question: string;
  hint: string;
  sampleAnswer?: string;
}

// --- NEW EXAM TYPES ---

export enum ExamQuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE', // 1 correct answer
  TRUE_FALSE = 'TRUE_FALSE', // Cluster of 4 statements
  ESSAY = 'ESSAY' // Open text
}

export enum CognitiveLevel {
  KNOWLEDGE = 'Biết',
  COMPREHENSION = 'Hiểu',
  APPLICATION = 'Vận dụng',
  HIGH_APPLICATION = 'Vận dụng cao'
}

export interface ExamQuestion {
  id: string;
  type: ExamQuestionType;
  level: CognitiveLevel;
  points: number; // Points for the whole question
  questionText: string;
  
  // For Multiple Choice
  options?: string[];
  correctAnswer?: number; 
  
  // For True/False (Cluster)
  subQuestions?: {
    id: string;
    text: string;
    isCorrect: boolean;
  }[];

  // For Essay
  sampleAnswer?: string; // For AI grading context
}

export interface Exam {
  id: string;
  chapterId: string;
  title: string;
  durationMinutes: number;
  questions: ExamQuestion[];
}

// ----------------------

export interface UserProgress {
  completedLessons: string[]; // List of Lesson IDs
  quizScores: Record<string, number>; // LessonID -> Score (0-100)
  examScores?: Record<string, number>; // ExamID -> Score (0-10)
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  isThinking?: boolean;
}

export interface UserInfo {
  name: string;
  className: string;
}

export interface StudentRecord {
  id: string; // generated from name + class
  userInfo: UserInfo;
  progress: UserProgress;
  lastActive: number; // timestamp
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  LESSON = 'LESSON',
  QUIZ = 'QUIZ',
  ESSAY = 'ESSAY',
  CHAPTER_EXAM = 'CHAPTER_EXAM',
  ADMIN = 'ADMIN' // New View State for Admin Dashboard
}