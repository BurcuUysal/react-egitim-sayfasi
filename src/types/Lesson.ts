export interface Lesson {
  id: number;
  title: string;
  category: string;
  description: string;
  fullExplanation: string;
  examples: Array<{
    title: string;
    code: string;
    output: string;
    explanation?: string;
  }>;
  tips: string[];
  commonMistakes: string[];
  code: string;
  difficulty: 'Başlangıç' | 'Orta' | 'İleri';
  quiz?: Array<{
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }>;
}