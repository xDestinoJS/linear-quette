"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Calendar, Check } from "lucide-react";
import { CHAPTERS } from "@/data/chapters";
import { ChapterBadge, ChapterBadgeArc, VectorMascot } from "@/components/ChapterArt";
import { themeForDay } from "@/components/HexBuddy3D";
import { TopPillNav } from "@/components/TopPillNav";
import { Term } from "@/components/Term";
import { useStudyProgress } from "@/components/StudyProgressProvider";

export default function HomePage() {
  const router = useRouter();
  const { completedDays, hydrated } = useStudyProgress();
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const daysLeft = useSyncExternalStore(
    () => () => {},
    () => {
      const now = new Date();
      const exam = new Date(2026, 11, 10, 23, 59, 59);
      const diff = Math.ceil((exam.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      return diff > 0 ? diff : 0;
    },
    () => null
  );

  const evChapters = CHAPTERS.filter((c) => c.group === "Vector Spaces");
  const tlChapters = CHAPTERS.filter((c) => c.group === "Linear Transformations");

  const nextUnfinished =
    CHAPTERS.find((c) => !completedDays.includes(c.dayNumber)) ?? CHAPTERS[0];

  return (
    <div className="min-h-screen bg-white pb-28">
      <TopPillNav />

      <main className="rise-in mx-auto max-w-[623px] px-6">
        <section className="pt-8 pb-10 text-center">
          <div className="relative mx-auto flex flex-col items-center">
            <ChapterBadgeArc
              completedDays={completedDays}
              onSelect={(slug) => router.push(`/day/${slug}`)}
              onHoverDay={setHoveredDay}
            />
            <div className="-mt-6 z-20">
              <VectorMascot
                size={88}
                theme={themeForDay(hoveredDay ?? nextUnfinished.dayNumber)}
                interactive
              />
            </div>
            <p className="hand-note mt-2 text-[20px]">
              Six focused hours, no marathon cramming. Linear algebra starts making sense once you can see it move.
            </p>
          </div>

          <h1 className="mt-5 text-[24px] font-medium tracking-[-0.025em] text-[#1a1817]">
            Linear-quette
          </h1>
          <p className="editorial-p mx-auto mt-2.5 max-w-[540px]">
            A visual, interactive study guide built for{" "}
            <span className="font-medium text-[#1a1817]">Taller Evaluable 3</span>{" "}
            (Thursday, Dec 10):{" "}
            <Term es="espacios vectoriales">vector spaces</Term> and{" "}
            <Term es="transformaciones lineales">linear transformations</Term>, split
            into 6 standalone ~1-hour sessions. Hover dotted words for Spanish exam
            terms, or click any highlighted math pill for a visual breakdown.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f4f3] px-3 py-1 font-mono text-[11.5px] text-[#635d58]">
              <Calendar className="h-3.5 w-3.5" />
              Exam: Thu Dec 10 {daysLeft !== null && daysLeft > 0 ? `· ${daysLeft} days left` : ""}
            </span>
            <Link
              href={`/day/${nextUnfinished.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1817] px-3.5 py-1 text-[12.5px] font-medium text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {hydrated && completedDays.length > 0
                ? `Continue: Day ${nextUnfinished.dayNumber}`
                : "Start Day 1"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            {hydrated && (
              <span className="rounded-full border border-[#eceae7] px-3 py-1 font-mono text-[11.5px] text-[#7a746e]">
                {completedDays.length}/6 days done
              </span>
            )}
          </div>
        </section>

        {/* Group 1: Vector Spaces */}
        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between px-1">
            <h2 className="text-[14px] font-medium text-[#968f89]">
              Vector Spaces
            </h2>
            <span className="font-mono text-[11px] text-[#b0aaa4]">Days 1 – 3</span>
          </div>

          <div className="divide-y divide-[#f2f0ed]">
            {evChapters.map((ch) => {
              const done = hydrated && completedDays.includes(ch.dayNumber);
              return (
                <Link
                  key={ch.slug}
                  href={`/day/${ch.slug}`}
                  className="group -mx-3 flex items-center gap-4 rounded-2xl px-3 py-4 transition-colors hover:bg-[#f7f6f5]"
                >
                  <div className="transition-transform duration-200 group-hover:scale-105">
                    <ChapterBadge chapter={ch} size="md" completed={done} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[16px] font-medium tracking-[-0.015em] text-[#1a1817]">
                        Day {ch.dayNumber}. {ch.shortTitle}
                      </span>
                      {done && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10.5px] text-emerald-700">
                          <Check className="h-3 w-3" /> Done
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-[14.5px] text-[#7c7670]">
                      {ch.subtitle}
                    </p>
                  </div>
                  <span className="hidden shrink-0 font-mono text-[11.5px] text-[#a39d97] sm:inline">
                    {ch.duration}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Group 2: Linear Transformations */}
        <section className="mt-10">
          <div className="mb-3 flex items-center justify-between px-1">
            <h2 className="text-[14px] font-medium text-[#968f89]">
              Linear Transformations
            </h2>
            <span className="font-mono text-[11px] text-[#b0aaa4]">Days 4 – 6</span>
          </div>

          <div className="divide-y divide-[#f2f0ed]">
            {tlChapters.map((ch) => {
              const done = hydrated && completedDays.includes(ch.dayNumber);
              return (
                <Link
                  key={ch.slug}
                  href={`/day/${ch.slug}`}
                  className="group -mx-3 flex items-center gap-4 rounded-2xl px-3 py-4 transition-colors hover:bg-[#f7f6f5]"
                >
                  <div className="transition-transform duration-200 group-hover:scale-105">
                    <ChapterBadge chapter={ch} size="md" completed={done} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[16px] font-medium tracking-[-0.015em] text-[#1a1817]">
                        Day {ch.dayNumber}. {ch.shortTitle}
                      </span>
                      {done && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10.5px] text-emerald-700">
                          <Check className="h-3 w-3" /> Done
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-[14.5px] text-[#7c7670]">
                      {ch.subtitle}
                    </p>
                  </div>
                  <span className="hidden shrink-0 font-mono text-[11.5px] text-[#a39d97] sm:inline">
                    {ch.duration}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <footer className="mt-16 border-t border-[#f0eeeb] pt-6 text-center text-[13px] text-[#9b9590]">
          Built from Lectures C11–C22 & Problem Sheets · Métodos del Álgebra Lineal (UIB)
        </footer>
      </main>
    </div>
  );
}
