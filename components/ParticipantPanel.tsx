"use client";

import { FormEvent, useState } from "react";
import { UserPlus, Users, X } from "lucide-react";

import { ActionResult, Participant } from "@/types";

interface ParticipantPanelProps {
  participants: Participant[];
  onAdd: (name: string) => ActionResult;
  onRemove: (id: string) => void;
}

export default function ParticipantPanel({
  participants,
  onAdd,
  onRemove,
}: ParticipantPanelProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = onAdd(name);

    if (result.success) {
      setName("");
      setError("");
      return;
    }

    setError(result.error ?? "");
  }

  return (
    <section className="glass-panel rounded-[1.75rem] p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="section-kicker">People</p>
          <h2 className="mt-3 text-2xl font-bold text-slate-950 dark:text-white">
            Participant Management
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Add everyone involved in the group so each expense can be split
            accurately.
          </p>
        </div>

        <div className="hidden rounded-2xl bg-emerald-100 p-3 text-emerald-700 dark:bg-emerald-900/35 dark:text-emerald-200 sm:flex">
          <Users className="h-5 w-5" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setError("");
            }}
            placeholder="Enter participant name"
            className="min-h-12 flex-1 rounded-2xl border border-slate-200 bg-white/75 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-900/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-500 dark:focus:ring-emerald-500/10"
          />
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            <UserPlus className="mr-2 h-4 w-4" />
            Add Participant
          </button>
        </div>

        {error ? (
          <p className="text-sm font-medium text-rose-600 dark:text-rose-300">{error}</p>
        ) : null}
      </form>

      {participants.length === 0 ? (
        <div className="mt-6 rounded-[1.5rem] border border-dashed border-slate-300/80 bg-slate-100/70 px-5 py-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <Users className="mx-auto h-9 w-9 text-slate-400 dark:text-slate-500" />
          <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">
            No participants added yet.
          </p>
        </div>
      ) : (
        <ul className="mt-6 flex flex-wrap gap-3">
          {participants.map((participant) => (
            <li
              key={participant.id}
              className="flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-900/25 dark:text-emerald-200"
            >
              {participant.name}
              <button
                type="button"
                onClick={() => onRemove(participant.id)}
                className="rounded-full p-1 text-emerald-700 transition hover:bg-rose-100 hover:text-rose-600 dark:text-emerald-200 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
                aria-label={`Remove ${participant.name}`}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
