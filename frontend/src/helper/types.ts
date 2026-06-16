
export interface ResumeRoastType {
  title: string;
  overall_rating: string;
  summary: string;
  experience: string;
  skills: string;
  education: string;
  recruiter_notes: string;
  advice: string;
  final_verdict: string;
}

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

export interface Experience {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}
export interface Education {
  degree: string;
  school: string;
  location: string;
  year: string;
  gpa: string;
}
export interface Project {
  name: string;
  description: string;
  link: string;
}
export interface ResumeData {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: { technical: string[]; soft: string[] };
  projects: Project[];
  certifications: string[];
}

export interface Job {
  title: string;
  company: string;
  matchScore: number;
  location: string;
  type: string;
  skills: string[];
  whyMatch: string;
  applyTip: string;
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