"use client";

import { FormEvent, useEffect, useState } from "react";
import { Check, PlusCircle, Wallet } from "lucide-react";

import { ActionResult, ExpenseDraft, Participant } from "@/types";

interface AddExpenseFormProps {
  participants: Participant[];
  onAdd: (data: ExpenseDraft) => ActionResult;
}

export default function AddExpenseForm({
  participants,
  onAdd,
}: AddExpenseFormProps) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [splitBetween, setSplitBetween] = useState<string[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const validParticipantIds = new Set(participants.map((participant) => participant.id));

    setPaidBy((currentPaidBy) =>
      validParticipantIds.has(currentPaidBy) ? currentPaidBy : "",
    );
    setSplitBetween((currentSplit) =>
      currentSplit.filter((participantId) => validParticipantIds.has(participantId)),
    );
  }, [participants]);

  function toggleSplit(participantId: string) {
    setSplitBetween((currentSplit) =>
      currentSplit.includes(participantId)
        ? currentSplit.filter((id) => id !== participantId)
        : [...currentSplit, participantId],
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = onAdd({
      description,
      amount: Number.parseFloat(amount),
      paidBy,
      splitBetween,
    });

    if (result.success) {
      setDescription("");
      setAmount("");
      setPaidBy("");
      setSplitBetween([]);
      setError("");
      return;
    }

    setError(result.error ?? "");
  }

  return (
    <section className="glass-panel rounded-[1.75rem] p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="section-kicker">Expenses</p>
          <h2 className="mt-3 text-2xl font-bold text-slate-950 dark:text-white">
            Add Expenses
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Log every shared payment, choose who covered it, and decide exactly
            who should split the cost.
          </p>
        </div>

        <div className="hidden rounded-2xl bg-amber-100 p-3 text-amber-700 dark:bg-amber-900/35 dark:text-amber-200 sm:flex">
          <Wallet className="h-5 w-5" />
        </div>
      </div>

      {participants.length === 0 ? (
        <div className="rounded-[1.5rem] border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
          Add at least one participant before creating expenses.
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-5 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Description
            </span>
            <input
              type="text"
              value={description}
              onChange={(event) => {
                setDescription(event.target.value);
                setError("");
              }}
              placeholder="Dinner, ride share, groceries..."
              className="min-h-12 w-full rounded-2xl border border-slate-200 bg-white/75 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:ring-4 focus:ring-amber-100 dark:border-slate-700 dark:bg-slate-900/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-500 dark:focus:ring-amber-500/10"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Amount (INR)
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(event) => {
                setAmount(event.target.value);
                setError("");
              }}
              placeholder="0.00"
              className="min-h-12 w-full rounded-2xl border border-slate-200 bg-white/75 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:ring-4 focus:ring-amber-100 dark:border-slate-700 dark:bg-slate-900/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-500 dark:focus:ring-amber-500/10"
            />
          </label>
        </div>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Paid By
          </span>
          <select
            value={paidBy}
            onChange={(event) => {
              setPaidBy(event.target.value);
              setError("");
            }}
            className="min-h-12 w-full rounded-2xl border border-slate-200 bg-white/75 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100 dark:border-slate-700 dark:bg-slate-900/60 dark:text-white dark:focus:border-amber-500 dark:focus:ring-amber-500/10"
          >
            <option value="">Select who paid</option>
            {participants.map((participant) => (
              <option key={participant.id} value={participant.id}>
                {participant.name}
              </option>
            ))}
          </select>
        </label>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Split Between Participants
            </span>
            <div className="flex items-center gap-2 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setSplitBetween(participants.map((participant) => participant.id))}
                className="rounded-full px-3 py-1 text-emerald-700 transition hover:bg-emerald-100 dark:text-emerald-300 dark:hover:bg-emerald-500/10"
              >
                Select All
              </button>
              <button
                type="button"
                onClick={() => setSplitBetween([])}
                className="rounded-full px-3 py-1 text-slate-500 transition hover:bg-slate-200/80 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                Clear
              </button>
            </div>
          </div>

          {participants.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-slate-300/80 bg-slate-100/70 px-4 py-3 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
              No participants yet.
            </p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {participants.map((participant) => {
                const isSelected = splitBetween.includes(participant.id);

                return (
                  <button
                    key={participant.id}
                    type="button"
                    onClick={() => toggleSplit(participant.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                      isSelected
                        ? "border-emerald-500 bg-emerald-500 text-white shadow-lg shadow-emerald-500/15"
                        : "border-slate-200 bg-white/75 text-slate-700 hover:border-emerald-300 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-emerald-400/60 dark:hover:text-white"
                    }`}
                  >
                    {isSelected ? <Check className="h-4 w-4" /> : null}
                    {participant.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {error ? (
          <p className="text-sm font-medium text-rose-600 dark:text-rose-300">{error}</p>
        ) : null}

        <button
          type="submit"
          disabled={participants.length === 0}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 dark:bg-amber-400 dark:hover:bg-amber-300 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Expense
        </button>
      </form>
    </section>
  );
}
