export interface Question {
  id: number;
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface User {
  name: string;
  score: number;
}

export enum AppState {
  WELCOME = 'WELCOME',
  ADMIN_GENERATOR = 'ADMIN_GENERATOR',
  QUIZ_IN_PROGRESS = 'QUIZ_IN_PROGRESS',
  RESULTS = 'RESULTS',
}

export interface QuizConfig {
  questions: Question[];
  title: string;
}