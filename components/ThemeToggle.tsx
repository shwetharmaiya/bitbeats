"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        className="h-9 w-[92px] rounded-md border border-slate-200 bg-white text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
        aria-label="Toggle theme"
        disabled
      >
        Theme
      </button>
    );
  }

  const effectiveTheme = theme === "system" ? systemTheme : theme;
  const next = effectiveTheme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      className="h-9 rounded-md border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      {effectiveTheme === "dark" ? "Dark" : "Light"}
    </button>
  );
}

