export interface QuestionOption {
  id: string;
  label: string;
}

export interface Question {
  id: number;
  slug: string;
  prompt: string;
  options: QuestionOption[];
}

export interface StoredAnswer {
  questionId: number;
  prompt: string;
  optionId: string;
  optionLabel: string;
}

export type AnswersMap = Record<number, StoredAnswer>;

export interface IntroLine {
  text: string;
  delayAfter?: number;
}
