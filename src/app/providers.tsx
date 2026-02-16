"use client";

import React, { createContext, useCallback, useContext, useMemo, useState, useEffect } from "react";

type SupportedLanguage = "en" | "kn";

type LanguageContextValue = {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  toggleLanguage: () => void;
  t: (en: string, kn: string) => string;
};

type ThemeContextValue = {
  theme: "light" | "dark";
  toggleTheme: () => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<SupportedLanguage>(() => {
    if (typeof window === "undefined") return "en";
    const saved = window.localStorage.getItem("lang") as SupportedLanguage | null;
    return saved ?? "en";
  });

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === "en" ? "kn" : "en"));
  }, []);

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage: (l) => {
      setLanguage(l);
      if (typeof window !== "undefined") window.localStorage.setItem("lang", l);
    },
    toggleLanguage,
    t: (en, kn) => (language === "en" ? en : kn),
  }), [language, toggleLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "light";
    const saved = window.localStorage.getItem("theme") as "light" | "dark" | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return saved ?? (prefersDark ? "dark" : "light");
  });

  useEffect(() => {
    // Apply theme immediately on mount and whenever it changes
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const value = useMemo<ThemeContextValue>(() => ({
    theme,
    toggleTheme,
  }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}


