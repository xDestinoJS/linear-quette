"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, RotateCcw } from "lucide-react";
import { CHAPTERS, EXAM_GLOSSARY } from "@/data/chapters";
import { TopPillNav } from "@/components/TopPillNav";
import { ChapterBadge, VectorMascot } from "@/components/ChapterArt";
import { themeForDay } from "@/components/HexBuddy3D";
import { useStudyProgress } from "@/components/StudyProgressProvider";
import { Progress } from "@/components/ui/progress";

const SUGGESTED_DATES = [
  "Session 1 · e.g. Tue Dec 1",
  "Session 2 · e.g. Wed 2 or Thu 3 Dec",
  "Session 3 · e.g. Fri 4 or Sat 5 Dec",
  "Session 4 · e.g. Sun Dec 6",
  "Session 5 · e.g. Mon 7 or Tue 8 Dec",
  "Session 6 · Wed Dec 9 (day before)",
];

export default function PlanPage() {
  const {
    completedDays,
    checkedItems,
    solvedProblems,
    vfBestScore,
    toggleDayComplete,
    resetAll,
    hydrated,
  } = useStudyProgress();

  const totalChecklist = CHAPTERS.reduce((acc, c) => acc + c.checklist.length, 0);
  const doneChecklist = Object.values(checkedItems).filter(Boolean).length;
  const solvedCount = Object.values(solvedProblems).filter(Boolean).length;
  const pct = Math.round((completedDays.length / CHAPTERS.length) * 100);

  const nextDay =
    CHAPTERS.find((c) => !completedDays.includes(c.dayNumber))?.dayNumber ?? 6;

  return (
    <div className="min-h-screen bg-white pb-28">
      <TopPillNav />

      <main className="rise-in mx-auto max-w-[623px] px-6 pt-10">
        <div className="text-center">
          <VectorMascot size={82} theme={themeForDay(nextDay)} interactive />
          <h1 className="mt-3 text-[24px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Your Flexible 6-Day Study Plan
          </h1>
          <p className="editorial-p mx-auto mt-2.5 max-w-[520px]">
            You do not need a marathon cram session. You have 9 days until{" "}
            <strong className="font-medium text-[#1a1817]">Thursday, December 10</strong>{" "}
            to fit in 6 separate ~1-hour blocks on whichever days work best for you.
          </p>
        </div>

        {/* Overall Progress Summary */}
        <div className="mt-8 rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-5">
          <div className="flex items-center justify-between text-[13px]">
            <span className="font-medium text-[#1a1817]">Progress toward Taller 3</span>
            <span className="font-mono text-[#635d58]">
              {hydrated ? `${completedDays.length}/6 days (${pct}%)` : "0/6 days"}
            </span>
          </div>
          <Progress value={hydrated ? pct : 0} className="mt-2.5 h-2 bg-[#e7e4e0]" />
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl border border-[#eceae7] bg-white px-3 py-2.5">
              <div className="font-mono text-[18px] font-medium text-[#1a1817]">
                {hydrated ? doneChecklist : 0}/{totalChecklist}
              </div>
              <div className="text-[11.5px] text-[#7c7670]">Blocks done</div>
            </div>
            <div className="rounded-xl border border-[#eceae7] bg-white px-3 py-2.5">
              <div className="font-mono text-[18px] font-medium text-[#1a1817]">
                {hydrated ? solvedCount : 0}
              </div>
              <div className="text-[11.5px] text-[#7c7670]">Problems solved</div>
            </div>
            <div className="rounded-xl border border-[#eceae7] bg-white px-3 py-2.5">
              <div className="font-mono text-[18px] font-medium text-[#1a1817]">
                {hydrated ? vfBestScore : 0}/10
              </div>
              <div className="text-[11.5px] text-[#7c7670]">Best T/F score</div>
            </div>
          </div>
        </div>

        {/* How to structure each ~1h session */}
        <div className="mt-8 rounded-2xl border border-[#eceae7] p-5">
          <h2 className="text-[15px] font-medium text-[#1a1817]">
            How to get the most out of each 1-hour block
          </h2>
          <ul className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-[#635d58]">
            <li>
              <strong className="font-medium text-[#1a1817]">15 min — Picture the idea first:</strong>{" "}
              read the notes and move the sliders in the visual lab until the geometry feels clear.
            </li>
            <li>
              <strong className="font-medium text-[#1a1817]">10 min — Recipes &amp; traps:</strong>{" "}
              pay close attention to the <span className="font-mono text-xs text-rose-700">EXAM TRAP</span> boxes, because those come straight from your professor&apos;s slides.
            </li>
            <li>
              <strong className="font-medium text-[#1a1817]">35 min — Pen &amp; paper:</strong>{" "}
              try every worked problem on your own before opening the steps. If you get stuck, check “Show hint” first.
            </li>
          </ul>
        </div>

        {/* 6 Flexible Session Cards */}
        <div className="mt-8 space-y-3">
          {CHAPTERS.map((ch, idx) => {
            const done = hydrated && completedDays.includes(ch.dayNumber);
            const subDone = ch.checklist.filter((item) => checkedItems[item.id]).length;
            return (
              <div
                key={ch.slug}
                className="flex flex-col gap-3 rounded-2xl border border-[#eceae7] bg-white p-4 transition-colors hover:border-[#d6d2cc] sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3.5">
                  <ChapterBadge chapter={ch} size="md" completed={done} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] text-[#968f89]">
                        {SUGGESTED_DATES[idx]}
                      </span>
                      <span className="font-mono text-[11px] text-[#b4aea8]">·</span>
                      <span className="font-mono text-[11px] text-[#968f89]">
                        {ch.duration}
                      </span>
                    </div>
                    <Link
                      href={`/day/${ch.slug}`}
                      className="mt-0.5 block text-[15.5px] font-medium text-[#1a1817] hover:underline"
                    >
                      Day {ch.dayNumber}: {ch.shortTitle}
                    </Link>
                    <p className="text-[13.5px] text-[#7c7670]">
                      {ch.sources} · {subDone}/{ch.checklist.length} blocks
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => toggleDayComplete(ch.dayNumber)}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                      done
                        ? "bg-emerald-600 text-white"
                        : "bg-[#f5f4f3] text-[#635d58] hover:bg-[#eae8e5]"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                    {done ? "Done" : "Mark"}
                  </button>
                  <Link
                    href={`/day/${ch.slug}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[#1a1817] px-3.5 py-1.5 text-[12px] font-medium text-white transition-transform hover:scale-[1.03]"
                  >
                    Open <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* EN <-> ES Exam Tecnicismos Dictionary */}
        <section className="mt-12 rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-5">
          <div className="mb-3 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-[#635d58]" />
            <h2 className="text-[15px] font-medium text-[#1a1817]">
              EN ↔ ES Exam Terminology Dictionary
            </h2>
          </div>
          <p className="mb-4 text-[13.5px] text-[#6b655f]">
            Quick cheat-list of the exact Spanish technical terms you&apos;ll see on the exam paper (you can also hover any dotted-underline term inside any chapter).
          </p>
          <div className="divide-y divide-[#eceae7] overflow-hidden rounded-xl border border-[#eceae7] bg-white">
            {EXAM_GLOSSARY.map((row) => (
              <div
                key={row.en}
                className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-[13.5px]"
              >
                <span className="font-medium text-[#1a1817]">{row.en}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[#5c5651]">{row.es}</span>
                  <span className="rounded bg-[#f4f3f1] px-1.5 py-0.5 font-mono text-[10.5px] text-[#8a847e]">
                    {row.topic}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reset option */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] text-[#968f89] transition-colors hover:bg-[#f5f4f3] hover:text-[#1a1817] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset saved progress
          </button>
        </div>
      </main>
    </div>
  );
}
