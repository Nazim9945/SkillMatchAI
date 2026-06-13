type SuggestionPriority = "high" | "medium" | "low";

type Suggestion = {
  category: string;
  issue: string;
  recommendation?: string;
  priority: SuggestionPriority;
};

export interface Analysis {
  atsScore: number;
  scoreBreakdown: {
    formatting: {
      score: number;
      feedback: string;
    };
    keywords: {
      score: number;
      feedback: string;
    };
    structure: {
      score: number;
      feedback: string;
    };
    readability: {
      score: number;
      feedback: string;
    };
  };
  suggestions: Suggestion[];
  strengths: string[];
  summary: string;
}
export interface Question {
  id: number;
  question: string;
  hint: string;
  category: string;
}
export interface InterviewData {
  role: string;
  round: string;
  questions: Question[];
}