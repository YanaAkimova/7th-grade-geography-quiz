export type QuestionDomain =
  | 'Planet Earth & Maps'
  | 'Landforms & Tectonics'
  | 'Oceans & Rivers'
  | 'Climate & Biomes'
  | 'World Regions & Culture';

export type DiagramId =
  | 'terminator'
  | 'tilt'
  | 'hemispheres'
  | 'trench'
  | 'rainshadow'
  | 'mountainchain'
  | 'dateline'
  | 'oceanconveyor'
  | 'strait'
  | 'salinity'
  | 'biomes'
  | 'archipelago'
  | 'mapscale';

export type QuestionType = 'multiple-choice' | 'true-false';

export interface QuizQuestion {
  id: number;
  type: QuestionType;
  category: string;
  domain: QuestionDomain;
  coordinates: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  funFactTag: string;
  photoUrl?: string;
  photoAlt?: string;
  photoCredit?: string;
  diagramId?: DiagramId;
}

export interface AnswerRecord {
  questionId: number;
  selectedIndex: number;
  isCorrect: boolean;
}

export type QuizMode = 'explorer' | 'navigator';
