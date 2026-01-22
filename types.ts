
export interface KeyTerm {
  en: string;
  zh: string;
  definition: string;
  imageUrl?: string;
}

export interface PracticeQuestion {
  id: string;
  source?: {
    text: string;
    label: string;
  };
  question: string;
  options?: string[];
  answer?: string;
  explanation?: string;
  essayPrompt?: boolean;
  essaySubQuestions?: string[];
}

export interface StudySection {
  id: string;
  title: string;
  bulletPoints: string[];
  keyTerms: KeyTerm[];
  examNote: string;
  practiceQuestions: PracticeQuestion[];
}
