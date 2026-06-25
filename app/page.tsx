"use client";

import AddExpenseForm from "@/components/AddExpenseForm";
import BalancesPanel from "@/components/BalancesPanel";
import Dashboard from "@/components/Dashboard";
import ExpenseHistory from "@/components/ExpenseHistory";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ParticipantPanel from "@/components/ParticipantPanel";
import SettlementPanel from "@/components/SettlementPanel";
import SignInScreen from "@/components/SignInScreen";
import { useDarkMode } from "@/hooks/useDarkMode";
import { useExpenseStore } from "@/hooks/useExpenseStore";
import { useLocalSession } from "@/hooks/useLocalSession";
import { calculateBalances, calculateSettlements } from "@/utils/calculations";
import { downloadReport, generateReport } from "@/utils/report";

export default function HomePage() {
  const {
    participants,
    expenses,
    hydrated,
    addParticipant,
    removeParticipant,
    addExpense,
    removeExpense,
  } = useExpenseStore();
  const { isDark, toggle } = useDarkMode();
  const {
    session,
    hydrated: sessionHydrated,
    signIn,
    signOut,
  } = useLocalSession();

  const balances = calculateBalances(participants, expenses);
  const settlements = calculateSettlements(balances);

  function handleExport() {
    const report = generateReport(participants, expenses, balances, settlements);
    downloadReport(report);
  }

  if (!hydrated || !sessionHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 text-center">
        <div className="glass-panel-strong rounded-[2rem] px-8 py-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
            Loading
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">
            ExpenseMate
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Restoring your session, expense data, and theme.
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <SignInScreen
        isDark={isDark}
        onSignIn={signIn}
        onToggleDark={toggle}
      />
    );
  }

  return (
    <div className="min-h-screen">
      <Header
        isDark={isDark}
        onToggleDark={toggle}
        onSignOut={signOut}
        userName={session.name}
      />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="space-y-6">
          <HeroSection onExport={handleExport} />

          <Dashboard
            participants={participants}
            expenses={expenses}
            transactionCount={expenses.length}
          />

          <div className="grid gap-6 xl:grid-cols-2">
            <ParticipantPanel
              participants={participants}
              onAdd={addParticipant}
              onRemove={removeParticipant}
            />
            <AddExpenseForm participants={participants} onAdd={addExpense} />
          </div>

          <ExpenseHistory
            expenses={expenses}
            participants={participants}
            onDelete={removeExpense}
          />

          <div className="grid gap-6 xl:grid-cols-2">
            <BalancesPanel balances={balances} />
            <SettlementPanel settlements={settlements} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
