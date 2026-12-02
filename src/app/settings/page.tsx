"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Moon, RotateCcw, Sun, Sunset } from "lucide-react";
import { TopPillNav } from "@/components/TopPillNav";
import { VectorMascot } from "@/components/ChapterArt";
import { AppTheme, useTheme } from "@/components/ThemeProvider";
import { useStudyProgress } from "@/components/StudyProgressProvider";
import { MathTex } from "@/components/Math";
import { Term } from "@/components/Term";
import { CHAPTERS } from "@/data/chapters";

interface ThemeOption {
  id: AppTheme;
  name: string;
  tagline: string;
  detail: string;
  icon: React.ReactNode;
  swatches: {
    canvas: string;
    sidebar: string;
    card: string;
    border: string;
    ink: string;
    prose: string;
    pill: string;
    accent: string;
  };
}

const THEME_OPTIONS: ThemeOption[] = [
  {
    id: "light",
    name: "Light",
    tagline: "Crisp editorial paper",
    detail: "Pure white canvas with warm ink — the original default.",
    icon: <Sun className="h-4 w-4" />,
    swatches: {
      canvas: "#ffffff",
      sidebar: "#f7f6f5",
      card: "#faf9f8",
      border: "#eceae7",
      ink: "#1a1817",
      prose: "#635d58",
      pill: "#1a1817",
      accent: "#EA580C",
    },
  },
  {
    id: "sepia",
    name: "Sepia",
    tagline: "Warm paper · zero glare",
    detail: "Soft amber-peach (#ffdeb8) with warm espresso text for long sessions.",
    icon: <Sunset className="h-4 w-4" />,
    swatches: {
      canvas: "#ffdeb8",
      sidebar: "#fad8b3",
      card: "#ffe5c6",
      border: "#e6c198",
      ink: "#362417",
      prose: "#5d432e",
      pill: "#3b2719",
      accent: "#EA580C",
    },
  },
  {
    id: "dark",
    name: "Soft Dark",
    tagline: "Warm charcoal · low contrast",
    detail: "Gentle charcoal (#1e1c1a, never pure black) with calm off-white ink.",
    icon: <Moon className="h-4 w-4" />,
    swatches: {
      canvas: "#1e1c1a",
      sidebar: "#262320",
      card: "#252220",
      border: "#34302c",
      ink: "#e4dfd8",
      prose: "#b3aba2",
      pill: "#3a3530",
      accent: "#FB923C",
    },
  },
];

export default function SettingsPage() {
  const { theme, setTheme, hydrated } = useTheme();
  const { completedDays, solvedProblems, vfBestScore, resetAll } = useStudyProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const solvedCount = Object.values(solvedProblems).filter(Boolean).length;
  const nextChapter =
    CHAPTERS.find((c) => !completedDays.includes(c.dayNumber)) ?? CHAPTERS[0];

  return (
    <div className="min-h-screen bg-white pb-28">
      <TopPillNav />

      <main className="rise-in mx-auto max-w-[623px] px-6 pt-10">
        <div className="text-center">
          <VectorMascot
            size={78}
            theme={theme === "sepia" ? "orange" : theme === "dark" ? "violet" : "blue"}
            interactive
          />
          <h1 className="mt-3 text-[24px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Settings
          </h1>
          <p className="editorial-p mx-auto mt-2 max-w-[480px]">
            Pick a reading surface that feels comfortable on your eyes. Your choice saves
            automatically across every chapter and lab.
          </p>
        </div>

        {/* Theme Picker */}
        <section className="mt-9">
          <div className="mb-3 flex items-center justify-between px-1">
            <h2 className="text-[14px] font-medium text-[#968f89]">Reading Theme</h2>
            <span className="font-mono text-[11px] text-[#968f89]">
              {hydrated ? `Active: ${THEME_OPTIONS.find((t) => t.id === theme)?.name}` : "Loading..."}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {THEME_OPTIONS.map((opt) => {
              const active = hydrated && theme === opt.id;
              const sw = opt.swatches;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTheme(opt.id)}
                  aria-pressed={active}
                  className={`group flex flex-col rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                    active
                      ? "border-[#1a1817] bg-[#faf9f8] shadow-[0_6px_18px_rgba(26,24,23,0.08)]"
                      : "border-[#eceae7] bg-white hover:border-[#bfb9b2]"
                  }`}
                >
                  {/* Mini visual mockup — inline styles preserve authentic preview colors */}
                  <div
                    className="theme-swatch relative mb-3 h-[96px] w-full overflow-hidden rounded-xl border"
                    style={{
                      backgroundColor: sw.canvas,
                      borderColor: sw.border,
                    }}
                  >
                    <div className="flex h-full w-full">
                      {/* Mini left sidebar */}
                      <div
                        className="flex w-7 flex-col items-center gap-1.5 border-r py-2.5"
                        style={{
                          backgroundColor: sw.sidebar,
                          borderColor: sw.border,
                        }}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: sw.accent }}
                        />
                        <span
                          className="h-1 w-3 rounded-full opacity-45"
                          style={{ backgroundColor: sw.ink }}
                        />
                        <span
                          className="h-1 w-3 rounded-full opacity-25"
                          style={{ backgroundColor: sw.ink }}
                        />
                        <span
                          className="h-1 w-3 rounded-full opacity-25"
                          style={{ backgroundColor: sw.ink }}
                        />
                      </div>

                      {/* Mini editorial content */}
                      <div className="flex flex-1 flex-col justify-between p-2.5">
                        <div className="space-y-1.5">
                          <div
                            className="h-2 w-16 rounded-full"
                            style={{ backgroundColor: sw.ink }}
                          />
                          <div
                            className="h-1.5 w-full rounded-full opacity-65"
                            style={{ backgroundColor: sw.prose }}
                          />
                          <div
                            className="h-1.5 w-4/5 rounded-full opacity-55"
                            style={{ backgroundColor: sw.prose }}
                          />
                        </div>

                        <div
                          className="flex items-center justify-between rounded-lg border px-2 py-1.5"
                          style={{
                            backgroundColor: sw.card,
                            borderColor: sw.border,
                          }}
                        >
                          <span
                            className="font-mono text-[9px] font-medium"
                            style={{ color: sw.ink }}
                          >
                            A&apos; = DAC
                          </span>
                          <span
                            className="h-2.5 w-5 rounded-full"
                            style={{ backgroundColor: sw.pill }}
                          />
                        </div>
                      </div>
                    </div>

                    {active && (
                      <span
                        className="keep-white absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full shadow-sm"
                        style={{
                          backgroundColor: sw.pill,
                          color: opt.id === "sepia" ? "#ffedd8" : "#ffffff",
                        }}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </div>

                  {/* Label */}
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#1a1817]">
                      <span className="text-[#7c7670]">{opt.icon}</span>
                      {opt.name}
                    </span>
                    {active && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#7c7670]">
                        On
                      </span>
                    )}
                  </div>
                  <span className="mt-0.5 text-[12px] font-medium text-[#635d58]">
                    {opt.tagline}
                  </span>
                  <span className="mt-1 text-[11.5px] leading-snug text-[#8a847e]">
                    {opt.detail}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Live Eye-Comfort Preview */}
        <section className="mt-8 rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#7c7670]">
              Live Reading Preview
            </span>
            <span className="font-mono text-[11px] text-[#968f89]">
              Hover dotted word to test
            </span>
          </div>
          <p className="editorial-p text-[15px]">
            For any <Term es="transformación lineal">linear transformation</Term>{" "}
            <MathTex tex="T: V \to W" />, the{" "}
            <Term es="teorema de la dimensión">Rank-Nullity Theorem</Term> guarantees:
          </p>
          <MathTex
            block
            className="mt-3 mb-0 bg-white"
            tex="\dim(V) = \dim(\ker T) + \dim(\operatorname{Im} T)"
          />
        </section>

        {/* Quick Navigation & Local Progress */}
        <section className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#eceae7] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[14.5px] font-medium text-[#1a1817]">
              Saved Study Progress
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#7c7670]">
              {completedDays.length}/6 days done · {solvedCount} problems solved · Best T/F{" "}
              {vfBestScore}/10
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/day/${nextChapter.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1817] px-3.5 py-1.5 text-[12.5px] font-medium text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Day {nextChapter.dayNumber}
            </Link>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e2de] bg-white px-3 py-1.5 text-[12px] text-[#7c7670] transition-colors hover:border-rose-200 hover:text-rose-700 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset progress
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  resetAll();
                  setConfirmReset(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-1.5 text-[12px] font-medium text-white cursor-pointer"
              >
                Confirm reset?
              </button>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
