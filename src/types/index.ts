export const levels = ["A1", "A2", "B1", "B2"] as const;

export type Level = (typeof levels)[number];

export type CategoryId =
  | "daily"
  | "travel"
  | "study"
  | "work"
  | "family"
  | "relationships"
  | "food"
  | "shopping"
  | "hobby"
  | "health"
  | "culture"
  | "opinion";

export interface Category {
  id: CategoryId;
  label: string;
  description: string;
}

export interface VocabularyHint {
  korean: string;
  spanish: string;
}

export interface WritingFeedback {
  grammarCorrection: string;
  grammarExplanation: string;
  naturalVersion: string;
  naturalExplanation: string;
}

export interface WritingQuestion {
  id: number;
  level: Level;
  category: CategoryId;
  korean: string;
  reference: string;
  grammar: string[];
  hint: {
    vocabulary: VocabularyHint[];
    grammar: string;
  };
  mockFeedback: WritingFeedback;
}

export type AppScreen = "home" | "level" | "category" | "practice" | "feedback";
