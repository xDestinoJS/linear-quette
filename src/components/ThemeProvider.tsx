"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type AppTheme = "light" | "sepia" | "dark";

export const THEME_STORAGE_KEY = "linear-quette-theme";

export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="sepia"||t==="dark"||t==="light"){document.documentElement.dataset.theme=t;if(t==="dark")document.documentElement.classList.add("dark");else document.documentElement.classList.remove("dark");}}catch(e){}})();`;

interface ThemeContextValue {
  theme: AppTheme;
  setTheme: (next: AppTheme) => void;
  hydrated: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyThemeToDom(theme: AppTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = theme;
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<AppTheme>("light");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (stored === "sepia" || stored === "dark" || stored === "light") {
          setThemeState(stored);
          applyThemeToDom(stored);
        } else {
          applyThemeToDom("light");
        }
      } catch {
        applyThemeToDom("light");
      }
      setHydrated(true);
    });

    const onStorage = (e: StorageEvent) => {
      if (e.key !== THEME_STORAGE_KEY) return;
      const v = e.newValue;
      if (v === "sepia" || v === "dark" || v === "light") {
        setThemeState(v);
        applyThemeToDom(v);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      cancelled = true;
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const setTheme = useCallback((next: AppTheme) => {
    setThemeState(next);
    applyThemeToDom(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, hydrated }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
