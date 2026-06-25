"use client";

import { FormEvent, useMemo, useState } from "react";
import { LockKeyhole, LogIn, Moon, ShieldCheck, Sun } from "lucide-react";

import { ActionResult, SignInDraft } from "@/types";
import {
  APP_NAME,
  APP_SUBTITLE,
  AUTHOR_NAME,
  CONTACT_EMAIL,
  SIGN_IN_DESCRIPTION,
  SIGN_IN_TITLE,
} from "@/utils/constants";

interface SignInScreenProps {
  isDark: boolean;
  onSignIn: (data: SignInDraft) => ActionResult;
  onToggleDark: () => void;
}

export default function SignInScreen({
  isDark,
  onSignIn,
  onToggleDark,
}: SignInScreenProps) {
  const suggestedEmail = useMemo(() => {
    return CONTACT_EMAIL.includes("[") ? "" : CONTACT_EMAIL;
  }, []);
  const [name, setName] = useState(AUTHOR_NAME);
  const [email, setEmail] = useState(suggestedEmail);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = onSignIn({
      name,
      email,
    });

    if (result.success) {
      setError("");
      return;
    }

    setError(result.error ?? "");
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      <button
        type="button"
        onClick={onToggleDark}
        className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-emerald-400/60 dark:hover:text-white"
        aria-label="Toggle dark mode"
      >
        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        <span className="hidden sm:inline">{isDark ? "Light mode" : "Dark mode"}</span>
      </button>

      <div className="glass-panel-strong grid w-full max-w-5xl overflow-hidden rounded-[2rem] lg:grid-cols-[1fr_0.95fr]">
        <div className="bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 p-8 text-white sm:p-10">
          <div className="flex h-full flex-col justify-between gap-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-50/85">
                {APP_SUBTITLE}
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-[-0.06em] sm:text-5xl">
                {APP_NAME}
              </h1>
              <p className="mt-4 max-w-md text-base leading-8 text-emerald-50/90">
                {SIGN_IN_DESCRIPTION}
              </p>
            </div>

            <div className="space-y-4">
              <div className="inline-flex items-center rounded-full bg-white/12 px-4 py-2 text-sm font-semibold">
                <ShieldCheck className="mr-2 h-4 w-4" />
                Local browser session only
              </div>
              <p className="max-w-md text-sm leading-7 text-emerald-50/80">
                This sign-in is stored only in localStorage so the owner can reopen
                the workspace quickly without a backend or remote account.
              </p>
            </div>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          <div className="mx-auto max-w-md">
            <div className="mb-8">
              <p className="section-kicker">{SIGN_IN_TITLE}</p>
              <h2 className="mt-4 text-3xl font-bold text-slate-950 dark:text-white">
                Welcome back
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                Enter the owner details for this device and continue into your
                ExpenseMate dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Full Name
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setError("");
                  }}
                  className="min-h-12 w-full rounded-2xl border border-slate-200 bg-white/75 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-900/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-500 dark:focus:ring-emerald-500/10"
                  placeholder={AUTHOR_NAME}
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Email Address
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                  }}
                  className="min-h-12 w-full rounded-2xl border border-slate-200 bg-white/75 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-900/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-500 dark:focus:ring-emerald-500/10"
                  placeholder={suggestedEmail || "owner@example.com"}
                />
              </label>

              <div className="rounded-[1.5rem] border border-slate-200/80 bg-slate-50/90 px-4 py-4 text-sm leading-7 text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-emerald-100 p-2 text-emerald-700 dark:bg-emerald-900/35 dark:text-emerald-200">
                    <LockKeyhole className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Personal access
                    </p>
                    <p className="mt-1">
                      This is a local sign-in only. It keeps the owner session on this
                      browser and does not send data anywhere.
                    </p>
                  </div>
                </div>
              </div>

              {error ? (
                <p className="text-sm font-medium text-rose-600 dark:text-rose-300">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                <LogIn className="mr-2 h-4 w-4" />
                Sign In
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
