"use client";

import { ArrowLeftRight, Receipt, TrendingUp, Users } from "lucide-react";

import { Expense, Participant } from "@/types";
import { getAverageExpense, getTotalExpenses } from "@/utils/calculations";
import { formatCompactNumber, formatCurrency } from "@/utils/format";

interface DashboardProps {
  participants: Participant[];
  expenses: Expense[];
  transactionCount: number;
}

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  accentClassName: string;
}

function StatCard({ label, value, icon, accentClassName }: StatCardProps) {
  return (
    <div className="glass-panel rounded-[1.75rem] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {label}
          </p>
          <p className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">
            {value}
          </p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accentClassName}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default function Dashboard({
  participants,
  expenses,
  transactionCount,
}: DashboardProps) {
  const total = getTotalExpenses(expenses);
  const average = getAverageExpense(expenses);

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Total Expenses"
        value={formatCurrency(total)}
        icon={<TrendingUp className="h-5 w-5 text-emerald-700 dark:text-emerald-200" />}
        accentClassName="bg-emerald-100 dark:bg-emerald-900/40"
      />
      <StatCard
        label="Participants Count"
        value={formatCompactNumber(participants.length)}
        icon={<Users className="h-5 w-5 text-cyan-700 dark:text-cyan-200" />}
        accentClassName="bg-cyan-100 dark:bg-cyan-900/40"
      />
      <StatCard
        label="Number of Transactions"
        value={formatCompactNumber(transactionCount)}
        icon={<Receipt className="h-5 w-5 text-amber-700 dark:text-amber-200" />}
        accentClassName="bg-amber-100 dark:bg-amber-900/40"
      />
      <StatCard
        label="Average Expense"
        value={formatCurrency(average)}
        icon={<ArrowLeftRight className="h-5 w-5 text-rose-700 dark:text-rose-200" />}
        accentClassName="bg-rose-100 dark:bg-rose-900/40"
      />
    </section>
  );
}
