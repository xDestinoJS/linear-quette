"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface ProgressState {
  completedDays: number[];
  checkedItems: Record<string, boolean>;
  solvedProblems: Record<string, boolean>;
  vfBestScore: number;
}

interface ProgressContextValue extends ProgressState {
  hydrated: boolean;
  toggleDayComplete: (day: number) => void;
  toggleChecklistItem: (id: string) => void;
  toggleProblemSolved: (id: string) => void;
  setVfBestScore: (score: number) => void;
  resetAll: () => void;
}

const STORAGE_KEY = "algebrita-study-progress-v1";

const DEFAULT_STATE: ProgressState = {
  completedDays: [],
  checkedItems: {},
  solvedProblems: {},
  vfBestScore: 0,
};

const StudyProgressContext = createContext<ProgressContextValue>({
  ...DEFAULT_STATE,
  hydrated: false,
  toggleDayComplete: () => {},
  toggleChecklistItem: () => {},
  toggleProblemSolved: () => {},
  setVfBestScore: () => {},
  resetAll: () => {},
});

export function StudyProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<ProgressState>;
          setState({
            completedDays: Array.isArray(parsed.completedDays) ? parsed.completedDays : [],
            checkedItems: parsed.checkedItems && typeof parsed.checkedItems === "object" ? parsed.checkedItems : {},
            solvedProblems: parsed.solvedProblems && typeof parsed.solvedProblems === "object" ? parsed.solvedProblems : {},
            vfBestScore: typeof parsed.vfBestScore === "number" ? parsed.vfBestScore : 0,
          });
        }
      } catch {
        // ignore storage errors
      } finally {
        setHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const persist = (updater: (prev: ProgressState) => ProgressState) => {
    setState((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const toggleDayComplete = (day: number) => {
    persist((prev) => ({
      ...prev,
      completedDays: prev.completedDays.includes(day)
        ? prev.completedDays.filter((d) => d !== day)
        : [...prev.completedDays, day].sort((a, b) => a - b),
    }));
  };

  const toggleChecklistItem = (id: string) => {
    persist((prev) => ({
      ...prev,
      checkedItems: {
        ...prev.checkedItems,
        [id]: !prev.checkedItems[id],
      },
    }));
  };

  const toggleProblemSolved = (id: string) => {
    persist((prev) => ({
      ...prev,
      solvedProblems: {
        ...prev.solvedProblems,
        [id]: !prev.solvedProblems[id],
      },
    }));
  };

  const setVfBestScore = (score: number) => {
    persist((prev) => ({
      ...prev,
      vfBestScore: Math.max(prev.vfBestScore, score),
    }));
  };

  const resetAll = () => {
    persist(() => DEFAULT_STATE);
  };

  return (
    <StudyProgressContext.Provider
      value={{
        ...state,
        hydrated,
        toggleDayComplete,
        toggleChecklistItem,
        toggleProblemSolved,
        setVfBestScore,
        resetAll,
      }}
    >
      {children}
    </StudyProgressContext.Provider>
  );
}

export function useStudyProgress() {
  return useContext(StudyProgressContext);
}
