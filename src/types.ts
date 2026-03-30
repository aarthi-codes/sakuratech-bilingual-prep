export type Language = 'en' | 'jp';

export interface QuizQuestion {
  id: number;
  category: 'Java' | 'SQL';
  question: {
    en: string;
    jp: string;
  };
  options: {
    en: string[];
    jp: string[];
  };
  correctIndex: number;
  tip: {
    en: string;
    jp: string;
  };
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
