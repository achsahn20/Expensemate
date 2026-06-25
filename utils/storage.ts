import { Expense, LocalSession, Participant, ThemeMode } from "@/types";

const KEYS = {
  participants: "expensemate_participants",
  expenses: "expensemate_expenses",
  theme: "expensemate_theme",
  session: "expensemate_session",
} as const;

function safeGet<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const item = window.localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, value: unknown): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Local storage might be unavailable in private or low-storage contexts.
  }
}

function sanitizeParticipants(value: unknown): Participant[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is Participant => {
    return (
      typeof item === "object" &&
      item !== null &&
      typeof item.id === "string" &&
      typeof item.name === "string"
    );
  });
}

function sanitizeExpenses(value: unknown): Expense[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is Expense => {
    const candidate = item as {
      id?: unknown;
      description?: unknown;
      amount?: unknown;
      paidBy?: unknown;
      splitBetween?: unknown;
      date?: unknown;
    };

    return (
      typeof item === "object" &&
      item !== null &&
      typeof candidate.id === "string" &&
      typeof candidate.description === "string" &&
      typeof candidate.amount === "number" &&
      Number.isFinite(candidate.amount) &&
      typeof candidate.paidBy === "string" &&
      Array.isArray(candidate.splitBetween) &&
      candidate.splitBetween.every(
        (participantId: unknown) => typeof participantId === "string",
      ) &&
      typeof candidate.date === "string"
    );
  });
}

function sanitizeSession(value: unknown): LocalSession | null {
  if (typeof value !== "object" || value === null) {
    return null;
  }

  const candidate = value as {
    name?: unknown;
    email?: unknown;
    signedInAt?: unknown;
  };

  if (
    typeof candidate.name !== "string" ||
    typeof candidate.email !== "string" ||
    typeof candidate.signedInAt !== "string"
  ) {
    return null;
  }

  return {
    name: candidate.name,
    email: candidate.email,
    signedInAt: candidate.signedInAt,
  };
}

export const storage = {
  getParticipants(): Participant[] {
    return sanitizeParticipants(safeGet<unknown>(KEYS.participants, []));
  },
  setParticipants(participants: Participant[]): void {
    safeSet(KEYS.participants, participants);
  },
  getExpenses(): Expense[] {
    return sanitizeExpenses(safeGet<unknown>(KEYS.expenses, []));
  },
  setExpenses(expenses: Expense[]): void {
    safeSet(KEYS.expenses, expenses);
  },
  getTheme(): ThemeMode {
    const theme = safeGet<unknown>(KEYS.theme, "light");
    return theme === "dark" ? "dark" : "light";
  },
  setTheme(theme: ThemeMode): void {
    safeSet(KEYS.theme, theme);
  },
  getSession(): LocalSession | null {
    return sanitizeSession(safeGet<unknown>(KEYS.session, null));
  },
  setSession(session: LocalSession): void {
    safeSet(KEYS.session, session);
  },
  clearSession(): void {
    if (typeof window === "undefined") {
      return;
    }

    try {
      window.localStorage.removeItem(KEYS.session);
    } catch {
      // Ignore localStorage access failures.
    }
  },
};
