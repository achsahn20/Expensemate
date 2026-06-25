"use client";

import { useEffect, useState } from "react";

import { ThemeMode } from "@/types";
import { storage } from "@/utils/storage";

export function useDarkMode() {
  const [theme, setTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    const rootTheme = document.documentElement.classList.contains("dark")
      ? "dark"
      : storage.getTheme();

    setTheme(rootTheme);
    document.documentElement.classList.toggle("dark", rootTheme === "dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    storage.setTheme(theme);
  }, [theme]);

  return {
    isDark: theme === "dark",
    toggle: () => setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark")),
  };
}
