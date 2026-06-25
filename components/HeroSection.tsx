"use client";

import { Download, IndianRupee, Sparkles } from "lucide-react";

import {
  APP_DESCRIPTION,
  APP_NAME,
  APP_SUBTITLE,
  APP_TAGLINE,
} from "@/utils/constants";

interface HeroSectionProps {
  onExport: () => void;
}

export default function HeroSection({ onExport }: HeroSectionProps) {
  return (
    <section className="glass-panel-strong overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="space-y-5">
          <span className="section-kicker">
            <Sparkles className="mr-2 h-3.5 w-3.5" />
            Fair splits, fast settlements
          </span>

          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-700 dark:text-emerald-300">
                {APP_SUBTITLE}
              </p>
              <h1 className="mt-2 text-4xl font-bold tracking-[-0.06em] text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
                {APP_NAME}
              </h1>
            </div>

            <p className="max-w-2xl text-lg font-medium leading-8 text-slate-700 dark:text-slate-200">
              {APP_DESCRIPTION}
            </p>
            <p className="max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400">
              {APP_TAGLINE}
            </p>
          </div>

          <div className="flex">
            <button
              type="button"
              onClick={onExport}
              className="inline-flex items-center justify-center rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-500"
            >
              <Download className="mr-2 h-4 w-4" />
              Export Summary
            </button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="rounded-[1.75rem] border border-emerald-200/70 bg-emerald-500 px-5 py-6 text-white shadow-xl shadow-emerald-600/20">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/16 p-3">
                <IndianRupee className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-emerald-50">Settle smarter</p>
                <p className="text-2xl font-semibold">Less math, more clarity</p>
              </div>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-slate-200/80 bg-white/75 p-5 shadow-lg dark:border-slate-700 dark:bg-slate-900/70">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
              What you can do
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              <li>Track shared bills for groups of any size.</li>
              <li>Split each expense across any participant mix.</li>
              <li>Generate the fewest settlement suggestions needed.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
