"use client";

import React, { useState } from "react";
import { Check, ChevronDown, Eye, HelpCircle, Lightbulb, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useStudyProgress } from "@/components/StudyProgressProvider";
import { MathTex } from "@/components/Math";
import { CHAPTERS } from "@/data/chapters";

export function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <section className={`mt-12 ${className}`}>{children}</section>;
}

function slugifyHeading(node: React.ReactNode): string {
  const text = typeof node === "string" ? node : "";
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function H2({ children, id }: { children: React.ReactNode; id?: string }) {
  const computedId = id || slugifyHeading(children) || undefined;
  return (
    <h2 id={computedId} className="editorial-h2 scroll-mt-20">
      {children}
    </h2>
  );
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="editorial-h3">{children}</h3>;
}

export function P({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={`editorial-p mb-4 ${className}`}>{children}</p>;
}

export function HandNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="hand-note my-4 text-center text-[21px] leading-snug">
      {children}
    </p>
  );
}

export function Callout({
  variant = "note",
  title,
  children,
}: {
  variant?: "note" | "ojo" | "recipe" | "theorem";
  title: string;
  children: React.ReactNode;
}) {
  const styles = {
    note: "border-[#eceae7] bg-[#f7f6f5] text-[#4c4743]",
    ojo: "border-[#fecdd3] bg-[#fff5f6] text-[#881337]",
    recipe: "border-[#dbeafe] bg-[#f4f8ff] text-[#1e3a8a]",
    theorem: "border-[#e9d5ff] bg-[#faf7ff] text-[#4c1d95]",
  }[variant];

  const badgeStyles = {
    note: "bg-[#eae7e3] text-[#1a1817]",
    ojo: "bg-[#ffe4e6] text-[#be123c]",
    recipe: "bg-[#dbeafe] text-[#1d4ed8]",
    theorem: "bg-[#ede9fe] text-[#6d28d9]",
  }[variant];

  return (
    <div className={`my-6 rounded-2xl border p-5 ${styles}`}>
      <div className="mb-2.5 flex items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wide ${badgeStyles}`}
        >
          {variant === "ojo" && "EXAM TRAP"}
          {variant === "recipe" && "RECIPE"}
          {variant === "theorem" && "THEOREM"}
          {variant === "note" && "CLASS NOTE"}
        </span>
        <span className="text-[14px] font-medium text-[#1a1817]">{title}</span>
      </div>
      <div className="text-[15px] leading-[1.7] text-[#4f4a46]">{children}</div>
    </div>
  );
}

export interface ProblemStep {
  title: string;
  body: React.ReactNode;
  math?: string;
}

export interface AlgebraStackStep {
  tex: string;
  tag: string;
}

export function AlgebraStack({
  title,
  steps,
}: {
  title?: string;
  steps: AlgebraStackStep[];
}) {
  return (
    <div className="my-5 rounded-2xl border border-[#eceae7] border-l-4 border-l-emerald-600 bg-[#faf9f8] px-4 py-3.5">
      {title && (
        <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-emerald-800">
          {title}
        </div>
      )}
      <div className="space-y-2">
        {steps.map((s, idx) => (
          <div
            key={idx}
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#eceae7] bg-white px-3 py-1.5"
          >
            <div className="overflow-x-auto">
              <MathTex tex={s.tex} />
            </div>
            <span className="font-mono text-[11px] font-medium text-emerald-700">
              [{s.tag}]
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WorkedProblem({
  id,
  source,
  title,
  prompt,
  orientationHint,
  hint,
  steps,
  answer,
}: {
  id: string;
  source: string;
  title: string;
  prompt: React.ReactNode;
  orientationHint?: React.ReactNode;
  hint?: React.ReactNode;
  steps: ProblemStep[];
  answer?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2>(0);
  const [revealedSteps, setRevealedSteps] = useState(0);
  const { solvedProblems, toggleProblemSolved } = useStudyProgress();
  const isSolved = !!solvedProblems[id];

  const derivedOrientation =
    orientationHint ??
    (steps[0]?.title
      ? `Start Step 1 by focusing on: ${steps[0].title}.`
      : "Identify the target definition or matrix setup before computing.");

  const revealAll = () => {
    setOpen(true);
    setRevealedSteps(steps.length);
  };

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-[#eceae7] bg-white transition-colors hover:border-[#dcd9d4]">
      <div className="p-5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#f4f3f1] px-2 py-0.5 font-mono text-[11px] text-[#635d58]">
              {source}
            </span>
            <h4 className="text-[15px] font-medium text-[#1a1817]">{title}</h4>
          </div>
          <button
            type="button"
            onClick={() => toggleProblemSolved(id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
              isSolved
                ? "bg-[#1a1817] text-white"
                : "bg-[#f5f4f3] text-[#635d58] hover:bg-[#eae8e5]"
            }`}
          >
            <Check className="h-3.5 w-3.5" />
            {isSolved ? "Solved" : "Mark solved"}
          </button>
        </div>

        <div className="text-[15px] leading-[1.7] text-[#4c4743]">{prompt}</div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {hint && (
            <button
              type="button"
              onClick={() => setHintLevel((lvl) => (lvl === 2 ? 0 : ((lvl + 1) as 0 | 1 | 2)))}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e6e3df] bg-[#faf9f8] px-3 py-1.5 text-[12.5px] font-medium text-[#544f4b] transition-colors hover:bg-[#f2f0ed] cursor-pointer"
            >
              <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
              {hintLevel === 0
                ? "Hint 1: Where to start"
                : hintLevel === 1
                  ? "Hint 2: Formula / method"
                  : "Hide hints"}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (!open) {
                setOpen(true);
                setRevealedSteps(1);
              } else if (revealedSteps < steps.length) {
                setRevealedSteps((r) => r + 1);
              } else {
                setOpen(false);
                setRevealedSteps(0);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1817] px-3.5 py-1.5 text-[12.5px] font-medium text-white transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${
                open && revealedSteps >= steps.length ? "rotate-180" : ""
              }`}
            />
            {!open
              ? "Solve step by step"
              : revealedSteps < steps.length
              ? `Next step (${revealedSteps}/${steps.length})`
              : "Hide solution"}
          </button>
          {(!open || revealedSteps < steps.length) && (
            <button
              type="button"
              onClick={revealAll}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] text-[#7c7670] transition-colors hover:bg-[#f5f4f3] hover:text-[#1a1817] cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              Show all
            </button>
          )}
        </div>

        <AnimatePresence>
          {hintLevel >= 1 && hint && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-3 space-y-2 rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-[14px] leading-relaxed text-amber-950">
                <div>
                  <strong className="font-mono text-[11px] uppercase tracking-wide text-amber-800">
                    Hint 1 (Where to start):{" "}
                  </strong>
                  <span>{derivedOrientation}</span>
                </div>
                {hintLevel >= 2 && (
                  <div className="border-t border-amber-200/70 pt-2">
                    <strong className="font-mono text-[11px] uppercase tracking-wide text-amber-800">
                      Hint 2 (Method):{" "}
                    </strong>
                    <span>{hint}</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#eceae7] bg-[#faf9f8]"
          >
            <div className="space-y-4 p-5">
              {steps.slice(0, revealedSteps).map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex gap-3"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1a1817] font-mono text-[11px] font-medium text-white">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-medium text-[#1a1817]">{step.title}</div>
                    <div className="mt-1 text-[14.5px] leading-[1.68] text-[#5c5651]">
                      {step.body}
                    </div>
                    {step.math && <MathTex tex={step.math} block className="bg-white" />}
                  </div>
                </motion.div>
              ))}

              {revealedSteps >= steps.length && answer && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-[14.5px] text-emerald-950"
                >
                  <span className="mr-1.5 inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-emerald-700">
                    <Sparkles className="h-3 w-3" /> Final Answer
                  </span>
                  <div className="mt-1">{answer}</div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function QuickCheck({
  question,
  options,
  correctIndex,
  explanation,
}: {
  question: React.ReactNode;
  options: { label: React.ReactNode }[];
  correctIndex: number;
  explanation: React.ReactNode;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const isCorrect = selected === correctIndex;

  return (
    <div className="my-7 rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-5">
      <div className="mb-2 flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wide text-[#7a746e]">
        <HelpCircle className="h-3.5 w-3.5" />
        Quick check (15 seconds)
      </div>
      <div className="mb-3.5 text-[15px] font-medium leading-relaxed text-[#1a1817]">
        {question}
      </div>
      <div className="grid gap-2">
        {options.map((opt, idx) => {
          const picked = selected === idx;
          const right = selected !== null && idx === correctIndex;
          const wrong = picked && !isCorrect;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelected(idx)}
              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-[14.5px] transition-all cursor-pointer ${
                right
                  ? "border-emerald-400 bg-emerald-50 text-emerald-950"
                  : wrong
                  ? "border-rose-300 bg-rose-50 text-rose-950"
                  : "border-[#e6e3df] bg-white text-[#4c4743] hover:border-[#c8c3bd]"
              }`}
            >
              <span>{opt.label}</span>
              {right && <span className="font-mono text-xs text-emerald-700">✓ Correct</span>}
              {wrong && <span className="font-mono text-xs text-rose-600">✗ Try again</span>}
            </button>
          );
        })}
      </div>
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 rounded-xl border border-[#eceae7] bg-white px-3.5 py-2.5 text-[14px] leading-relaxed text-[#5c5651]"
          >
            {explanation}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Compact inline checkpoint placed at the end of each study block.
 * Syncs live with the top "Today's session roadmap" checklist and /plan progress.
 */
export function BlockCheckpoint({ id }: { id: string }) {
  const { checkedItems, toggleChecklistItem } = useStudyProgress();

  let label = "";
  let minutes = "";
  let stepIndex = 0;
  let totalSteps = 0;

  for (const ch of CHAPTERS) {
    const idx = ch.checklist.findIndex((item) => item.id === id);
    if (idx !== -1) {
      label = ch.checklist[idx].label;
      minutes = ch.checklist[idx].minutes;
      stepIndex = idx + 1;
      totalSteps = ch.checklist.length;
      break;
    }
  }

  if (!label) return null;

  const done = !!checkedItems[id];

  return (
    <div id={`block-${id}`} className="my-7 scroll-mt-20">
      <button
        type="button"
        onClick={() => toggleChecklistItem(id)}
        aria-pressed={done}
        className={`group flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
          done
            ? "border-emerald-200 bg-emerald-50/70"
            : "border-[#eceae7] bg-[#faf9f8] hover:border-[#d4d0cb]"
        }`}
      >
        <span className="flex min-w-0 items-center gap-3">
          <span
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
              done
                ? "border-emerald-600 bg-emerald-600 text-white"
                : "border-[#d4d0cb] bg-white group-hover:border-[#1a1817]"
            }`}
          >
            {done && <Check className="h-3.5 w-3.5" />}
          </span>
          <span className="min-w-0">
            <span className="block font-mono text-[10.5px] uppercase tracking-wide text-[#8a847e]">
              Checkpoint {stepIndex} of {totalSteps}
            </span>
            <span
              className={`block text-[14px] font-medium leading-snug transition-colors ${
                done ? "text-emerald-950 line-through opacity-80" : "text-[#1a1817]"
              }`}
            >
              {label}
            </span>
          </span>
        </span>

        <span
          className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors ${
            done
              ? "bg-emerald-100 font-medium text-emerald-800"
              : "bg-white text-[#7c7670] border border-[#eceae7]"
          }`}
        >
          {done ? "Done ✓" : `Tick off · ${minutes}`}
        </span>
      </button>
    </div>
  );
}
