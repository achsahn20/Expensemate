"use client";

import { LogOut, Moon, Sun } from "lucide-react";

import { APP_NAME, APP_SUBTITLE } from "@/utils/constants";

interface HeaderProps {
  isDark: boolean;
  onToggleDark: () => void;
  onSignOut: () => void;
  userName: string;
}

export default function Header({
  isDark,
  onToggleDark,
  onSignOut,
  userName,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[color:var(--surface-strong)]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-sm font-black text-white shadow-lg shadow-emerald-500/25">
            EM
          </div>

          <div>
            <p className="text-lg font-bold text-slate-950 dark:text-white">
              {APP_NAME}
            </p>
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
              {APP_SUBTITLE}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 sm:block">
            {userName}
          </div>

          <button
            type="button"
            onClick={onToggleDark}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-emerald-400/60 dark:hover:text-white"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            <span className="hidden sm:inline">{isDark ? "Light mode" : "Dark mode"}</span>
          </button>

          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
