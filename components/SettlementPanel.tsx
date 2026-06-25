"use client";

import { ArrowRight, CheckCircle2, Handshake } from "lucide-react";

import { Settlement } from "@/types";
import { formatCurrency } from "@/utils/format";

interface SettlementPanelProps {
  settlements: Settlement[];
}

export default function SettlementPanel({ settlements }: SettlementPanelProps) {
  return (
    <section className="glass-panel rounded-[1.75rem] p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="section-kicker">Settlement Engine</p>
          <h2 className="mt-3 text-2xl font-bold text-slate-950 dark:text-white">
            Settlement Suggestions
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
            These recommendations minimize the number of transfers needed to
            settle the group fairly.
          </p>
        </div>

        <div className="hidden rounded-2xl bg-rose-100 p-3 text-rose-700 dark:bg-rose-900/35 dark:text-rose-200 sm:flex">
          <Handshake className="h-5 w-5" />
        </div>
      </div>

      {settlements.length === 0 ? (
        <div className="rounded-[1.5rem] border border-dashed border-slate-300/80 bg-slate-100/70 px-5 py-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <CheckCircle2 className="mx-auto h-9 w-9 text-slate-400 dark:text-slate-500" />
          <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">
            No settlements required.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {settlements.map((settlement) => (
            <li
              key={`${settlement.from}-${settlement.to}-${settlement.amount}`}
              className="flex flex-col gap-3 rounded-[1.5rem] border border-slate-200/80 bg-white/80 p-4 dark:border-slate-700 dark:bg-slate-900/60 sm:flex-row sm:items-center"
            >
              <span className="text-sm font-semibold text-slate-950 dark:text-white">
                {settlement.from}
              </span>
              <ArrowRight className="h-4 w-4 text-rose-500" />
              <span className="text-sm font-semibold text-slate-950 dark:text-white">
                {settlement.to}
              </span>
              <span className="sm:ml-auto text-lg font-bold text-rose-700 dark:text-rose-200">
                {formatCurrency(settlement.amount)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
