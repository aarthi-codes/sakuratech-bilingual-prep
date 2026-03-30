export type Language = 'en' | 'jp';

export interface QuizQuestion {
  id: number;
  category: 'Vocabulary' | 'Grammar' | 'Kanji';
  question: {
    en: string;
    jp: string;
  };
  options: {
    en: string[];
    jp: string[];
  };
  correctIndex: number;
  explanation: {
    en: string;
    jp: string;
  };
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
