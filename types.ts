export enum Language {
  ENGLISH = 'English',
  CHINESE = 'Chinese',
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface Section {
  heading: string;
  content: string;
  icon?: string;
}

export interface EncyclopediaEntry {
  title: string;
  subtitle: string;
  introduction: string;
  sections: Section[];
  quickFacts: QuickFact[];
}

export interface EncyclopediaState {
  data: EncyclopediaEntry | null;
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}