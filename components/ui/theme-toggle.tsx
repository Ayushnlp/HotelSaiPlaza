"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className="p-2.5 rounded-full border border-gold-500/30 bg-white/10 dark:bg-luxury-card text-gold-500 hover:bg-gold-500/20 transition-all duration-300 focus:outline-none"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-gold-400 animate-spin-slow" />
      ) : (
        <Moon className="w-5 h-5 text-gold-600" />
      )}
    </button>
  );
}
