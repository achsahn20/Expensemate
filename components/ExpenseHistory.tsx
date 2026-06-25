"use client";

import { Receipt, Trash2 } from "lucide-react";

import { Expense, Participant } from "@/types";
import { formatCurrency, formatDateTime } from "@/utils/format";

interface ExpenseHistoryProps {
  expenses: Expense[];
  participants: Participant[];
  onDelete: (id: string) => void;
}

function resolveParticipantName(participants: Participant[], id: string): string {
  return participants.find((participant) => participant.id === id)?.name ?? "Unknown";
}

export default function ExpenseHistory({
  expenses,
  participants,
  onDelete,
}: ExpenseHistoryProps) {
  return (
    <section className="glass-panel rounded-[1.75rem] p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="section-kicker">Timeline</p>
          <h2 className="mt-3 text-2xl font-bold text-slate-950 dark:text-white">
            Expense History
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Review every logged expense, who paid for it, and which participants
            are sharing the cost.
          </p>
        </div>
      </div>

      {expenses.length === 0 ? (
        <div className="rounded-[1.5rem] border border-dashed border-slate-300/80 bg-slate-100/70 px-5 py-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <Receipt className="mx-auto h-9 w-9 text-slate-400 dark:text-slate-500" />
          <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">
            No expenses recorded.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {expenses
            .slice()
            .reverse()
            .map((expense) => (
              <li
                key={expense.id}
                className="rounded-[1.5rem] border border-slate-200/80 bg-white/80 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/60"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                        {expense.description}
                      </h3>
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700 dark:bg-emerald-900/35 dark:text-emerald-200">
                        {formatCurrency(expense.amount)}
                      </span>
                    </div>

                    <div className="space-y-1 text-sm text-slate-500 dark:text-slate-400">
                      <p>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          Paid By:
                        </span>{" "}
                        {resolveParticipantName(participants, expense.paidBy)}
                      </p>
                      <p>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          Participants Involved:
                        </span>{" "}
                        {expense.splitBetween
                          .map((participantId) =>
                            resolveParticipantName(participants, participantId),
                          )
                          .join(", ")}
                      </p>
                      <p>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          Date Added:
                        </span>{" "}
                        {formatDateTime(expense.date)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDelete(expense.id)}
                    className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white/75 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:border-rose-400/50 dark:hover:text-rose-300"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </button>
                </div>
              </li>
            ))}
        </ul>
      )}
    </section>
  );
}
