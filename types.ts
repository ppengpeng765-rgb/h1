export interface Annotation {
  word: string;
  definition: string;
  ipa: string;
}

export interface NoteItem {
  id: string;
  question: string;
  answer: string;
  chineseAnswer?: string;
  codeSnippet?: string;
  tags: string[];
  isFavorite?: boolean;
  isCollapsed?: boolean;
  // Stores pinned annotations for this specific note
  annotations?: Record<string, Annotation>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface UserProfile {
  username: string;
  notes: NoteItem[];
}