export enum Role {
  USER = 'user',
  ASSISTANT = 'assistant',
}

export interface Message {
  role: Role;
  content: string;
}

export enum View {
  DASHBOARD = 'dashboard',
  EMAIL = 'email',
  CALENDAR = 'calendar',
  NOTES = 'notes',
  SETTINGS = 'settings',
}

export interface Account {
  id: string;
  name: string;
  email: string;
}

export interface User {
  sub: string;
  name: string;
  email: string;
  picture: string;
}

export type EmailStatus = 'inbox' | 'archived' | 'draft' | 'sent' | 'snoozed';
export type EmailCategory = 'inbox' | 'archived' | 'drafts' | 'sent' | 'snoozed';

export interface Email {
  id: number;
  accountId: string;
  sender: string;
  recipient: string;
  subject: string;
  body: string;
  time: string;
  read: boolean;
  status: EmailStatus;
  snoozedUntil?: number;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

export interface CalendarEvent {
  id:string;
  title: string;
  date: Date;
  color: string;
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  dueDate?: string;
}

export interface EmailComposeData {
  id?: number;
  from?: string;
  recipient: string;
  subject: string;
  body: string;
}

export interface InitialComposeData {
  type: 'new' | 'reply' | 'draft';
  email: Partial<EmailComposeData>;
}