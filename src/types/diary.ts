export type EmotionTone =
  | '잔잔한 울림'
  | '따스한 고마움'
  | '벅찬 뭉클함'
  | '고요한 위로'
  | '반짝이는 기쁨';

export type AtmosphereCue =
  | '햇살 스민 오후'
  | '비 온 뒤 맑음'
  | '노을 진 저녁'
  | '고요한 밤공기'
  | '이른 새벽녘';

export interface LiteraryReflection {
  themeLabel: string;
  openingNote: string;
  poeticQuote: string;
  quoteAuthor: string;
  closingWish: string;
}

export interface DiaryEntry {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  content: string;
  emotion: EmotionTone;
  atmosphere: AtmosphereCue;
  imageUrl?: string;
  bookmarked: boolean;
  reflection: LiteraryReflection;
  createdAt: string;
  updatedAt: string;
}

export type ViewTab = 'write' | 'archive' | 'calendar';
