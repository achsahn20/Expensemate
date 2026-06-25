import { AUTHOR_NAME, CONTACT_EMAIL } from "@/utils/constants";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm sm:px-6">
        <div>
          <p className="text-base font-semibold text-slate-950 dark:text-white">
            {AUTHOR_NAME}
          </p>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Email:{" "}
            <span className="font-medium text-slate-700 dark:text-slate-200">
              {CONTACT_EMAIL}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
