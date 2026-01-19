
export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
}

export enum Subject {
  Mathematics = 'Mathematics',
  Physics = 'Physics',
  ComputerScience = 'Computer Science',
  Philosophy = 'Philosophy',
  Biology = 'Biology',
  Custom = 'General'
}

export interface SessionState {
  subject: Subject;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  messages: Message[];
}
