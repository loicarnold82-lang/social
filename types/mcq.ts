export interface Account {
  id: string;
  userId: string;
  type: string;
  provider: string;
  providerAccountId: string;
  refresh_token?: string | null;
  access_token?: string | null;
  expires_at?: number | null;
  token_type?: string | null;
  scope?: string | null;
  id_token?: string | null;
  session_state?: string | null;
  user: User;
}

export interface Session {
  id: string;
  sessionToken: string;
  userId: string;
  expires: Date;
  user: User;
}

export interface User {
  id: string;
  name?: string | null;
  email?: string | null;
  emailVerified?: Date | null;
  image?: string | null;
  games: Game[];
  accounts: Account[];
  sessions: Session[];
}

export enum GameType {
  mcq = "mcq",
  open_ended = "open_ended",
}

export interface Game {
  id: string;
  userId: string;
  questions: Question[];
  timeStarted: Date;
  topic: string;
  timeEnded?: Date | null;
  gameType: GameType;
  user: User;
}

export interface TopicCount {
  id: string;
  topic: string;
  count: number;
}

export interface Question {
  id: string;
  question: string;
  answer: string;
  gameId: string;
  options?: any | null; // JSON
  percentageCorrect?: number | null;
  isCorrect?: boolean | null;
  questionType: GameType;
  userAnswer?: string | null;
  game: Game;
}
