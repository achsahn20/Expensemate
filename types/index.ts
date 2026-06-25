export interface Participant {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  paidBy: string;
  splitBetween: string[];
  date: string;
}

export interface ExpenseDraft {
  description: string;
  amount: number;
  paidBy: string;
  splitBetween: string[];
}

export interface SignInDraft {
  name: string;
  email: string;
}

export interface LocalSession {
  name: string;
  email: string;
  signedInAt: string;
}

export interface Balance {
  participantId: string;
  participantName: string;
  amount: number;
}

export interface Settlement {
  from: string;
  to: string;
  amount: number;
}

export interface ActionResult {
  success: boolean;
  error?: string;
}

export type ThemeMode = "light" | "dark";
