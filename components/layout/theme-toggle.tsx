"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

function getSnapshot(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "light";
}

function subscribe(callback: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const handleMedia = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return;
    applyTheme(media.matches ? "dark" : "light");
    callback();
  };
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    const next: Theme = event.newValue === "dark" ? "dark" : "light";
    applyTheme(next);
    callback();
  };
  media.addEventListener("change", handleMedia);
  window.addEventListener("storage", handleStorage);
  return () => {
    media.removeEventListener("change", handleMedia);
    window.removeEventListener("storage", handleStorage);
  };
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const handleToggle = () => {
    const current = getSnapshot();
    const next: Theme = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY, newValue: next }));
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative flex h-7 w-12 items-center rounded-full bg-neutral-200 p-1 transition-colors duration-300 hover:bg-neutral-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:bg-neutral-700 dark:hover:bg-neutral-600 dark:focus-visible:ring-neutral-500"
    >
      <span className="pointer-events-none absolute inset-0 flex items-center justify-between px-1.5">
        <Sun
          size={12}
          className={`transition-opacity duration-300 ${isDark ? "text-neutral-400 opacity-40" : "text-amber-500 opacity-100"}`}
        />
        <Moon
          size={12}
          className={`transition-opacity duration-300 ${isDark ? "text-sky-200 opacity-100" : "text-neutral-500 opacity-40"}`}
        />
      </span>
      <span
        className={`relative z-10 flex h-5 w-5 items-center justify-center rounded-full bg-white text-neutral-700 shadow-sm transition-transform duration-300 ease-out ${isDark ? "translate-x-5" : "translate-x-0"}`}
      >
        {isDark ? <Moon size={11} /> : <Sun size={11} className="text-amber-500" />}
      </span>
      <span className="sr-only">{isDark ? "Dark mode" : "Light mode"}</span>
    </button>
  );
}
