"use client";

import { useCallback, useEffect, useState } from "react";

import { ActionResult, Expense, ExpenseDraft, Participant } from "@/types";
import { storage } from "@/utils/storage";

function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return Math.random().toString(36).slice(2, 10);
}

function normalizeStoredExpenses(
  participants: Participant[],
  expenses: Expense[],
): Expense[] {
  const validParticipantIds = new Set(participants.map((participant) => participant.id));

  return expenses
    .map((expense) => ({
      ...expense,
      splitBetween: expense.splitBetween.filter((participantId) =>
        validParticipantIds.has(participantId),
      ),
    }))
    .filter(
      (expense) =>
        validParticipantIds.has(expense.paidBy) && expense.splitBetween.length > 0,
    );
}

export function useExpenseStore() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const storedParticipants = storage.getParticipants();
    const storedExpenses = normalizeStoredExpenses(
      storedParticipants,
      storage.getExpenses(),
    );

    setParticipants(storedParticipants);
    setExpenses(storedExpenses);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    storage.setParticipants(participants);
  }, [hydrated, participants]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    storage.setExpenses(expenses);
  }, [expenses, hydrated]);

  const addParticipant = useCallback(
    (name: string): ActionResult => {
      const trimmedName = name.trim();

      if (!trimmedName) {
        return { success: false, error: "Name cannot be empty." };
      }

      const hasDuplicate = participants.some(
        (participant) => participant.name.toLowerCase() === trimmedName.toLowerCase(),
      );

      if (hasDuplicate) {
        return {
          success: false,
          error: "A participant with this name already exists.",
        };
      }

      setParticipants((currentParticipants) => [
        ...currentParticipants,
        { id: createId(), name: trimmedName },
      ]);

      return { success: true };
    },
    [participants],
  );

  const removeParticipant = useCallback((participantId: string) => {
    setParticipants((currentParticipants) =>
      currentParticipants.filter((participant) => participant.id !== participantId),
    );

    setExpenses((currentExpenses) =>
      currentExpenses
        .map((expense) => ({
          ...expense,
          splitBetween: expense.splitBetween.filter((id) => id !== participantId),
        }))
        .filter(
          (expense) => expense.paidBy !== participantId && expense.splitBetween.length > 0,
        ),
    );
  }, []);

  const addExpense = useCallback(
    (data: ExpenseDraft): ActionResult => {
      const validParticipantIds = new Set(participants.map((participant) => participant.id));
      const normalizedSplit = [...new Set(data.splitBetween)].filter((participantId) =>
        validParticipantIds.has(participantId),
      );

      if (!data.description.trim()) {
        return { success: false, error: "Description is required." };
      }

      if (!Number.isFinite(data.amount) || data.amount <= 0) {
        return { success: false, error: "Amount must be greater than 0." };
      }

      if (!data.paidBy || !validParticipantIds.has(data.paidBy)) {
        return { success: false, error: "Please select who paid." };
      }

      if (!normalizedSplit.length) {
        return {
          success: false,
          error: "Select at least one participant to split with.",
        };
      }

      setExpenses((currentExpenses) => [
        ...currentExpenses,
        {
          id: createId(),
          description: data.description.trim(),
          amount: Number(data.amount.toFixed(2)),
          paidBy: data.paidBy,
          splitBetween: normalizedSplit,
          date: new Date().toISOString(),
        },
      ]);

      return { success: true };
    },
    [participants],
  );

  const removeExpense = useCallback((expenseId: string) => {
    setExpenses((currentExpenses) =>
      currentExpenses.filter((expense) => expense.id !== expenseId),
    );
  }, []);

  return {
    participants,
    expenses,
    hydrated,
    addParticipant,
    removeParticipant,
    addExpense,
    removeExpense,
  };
}
