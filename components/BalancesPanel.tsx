"use client";

import { Minus, Scale, TrendingDown, TrendingUp } from "lucide-react";

import { Balance } from "@/types";
import { formatCurrency } from "@/utils/format";

interface BalancesPanelProps {
  balances: Balance[];
}

export default function BalancesPanel({ balances }: BalancesPanelProps) {
  return (
    <section className="glass-panel rounded-[1.75rem] p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="section-kicker">Balances</p>
          <h2 className="mt-3 text-2xl font-bold text-slate-950 dark:text-white">
            Group Balances
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Positive balances mean a participant should receive money back.
            Negative balances show who still owes.
          </p>
        </div>

        <div className="hidden rounded-2xl bg-cyan-100 p-3 text-cyan-700 dark:bg-cyan-900/35 dark:text-cyan-200 sm:flex">
          <Scale className="h-5 w-5" />
        </div>
      </div>

      {balances.length === 0 ? (
        <div className="rounded-[1.5rem] border border-dashed border-slate-300/80 bg-slate-100/70 px-5 py-10 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <Scale className="mx-auto h-9 w-9 text-slate-400 dark:text-slate-500" />
          <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">
            Add participants and expenses to see balances.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {balances.map((balance) => {
            const isPositive = balance.amount > 0;
            const isNegative = balance.amount < 0;

            return (
              <li
                key={balance.participantId}
                className="flex items-center justify-between rounded-[1.5rem] border border-slate-200/80 bg-white/80 p-4 dark:border-slate-700 dark:bg-slate-900/60"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`rounded-2xl p-3 ${
                      isPositive
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/35 dark:text-emerald-200"
                        : isNegative
                          ? "bg-rose-100 text-rose-700 dark:bg-rose-900/35 dark:text-rose-200"
                          : "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {isPositive ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : isNegative ? (
                      <TrendingDown className="h-4 w-4" />
                    ) : (
                      <Minus className="h-4 w-4" />
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-950 dark:text-white">
                      {balance.participantName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {isPositive
                        ? "Gets money back"
                        : isNegative
                          ? "Owes money"
                          : "Already settled"}
                    </p>
                  </div>
                </div>

                <p
                  className={`text-lg font-bold ${
                    isPositive
                      ? "text-emerald-700 dark:text-emerald-200"
                      : isNegative
                        ? "text-rose-700 dark:text-rose-200"
                        : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {isPositive ? "+" : isNegative ? "-" : ""}
                  {formatCurrency(Math.abs(balance.amount))}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
