"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Trophy } from "lucide-react";
import { useStudyProgress } from "@/components/StudyProgressProvider";
import { MathTex } from "@/components/Math";
import { Term } from "@/components/Term";

interface VFQuestion {
  id: string;
  source: string;
  statement: React.ReactNode;
  answer: boolean;
  explanation: React.ReactNode;
}

const VF_QUESTIONS: VFQuestion[] = [
  {
    id: "vf-1",
    source: "C16 · Prob 6c",
    statement: (
      <>
        The <Term es="espacio columna">column space</Term> of a 2×2 matrix A is always the exact same set as its <Term es="espacio fila">row space</Term>.
      </>
    ),
    answer: false,
    explanation: (
      <>
        <strong>False.</strong> They always share the same <em>dimension</em> (the rank), not necessarily the same set of vectors. Example:{" "}
        <MathTex tex="A = \begin{pmatrix}1 & 0\\ 1 & 0\end{pmatrix}" /> has{" "}
        <MathTex tex="C(A) = \operatorname{span}\{(1,1)\}" /> vs{" "}
        <MathTex tex="C(A^T) = \operatorname{span}\{(1,0)\}" />.
      </>
    ),
  },
  {
    id: "vf-2",
    source: "C16 · Prob 6c",
    statement: (
      <>
        For any matrix A, its <Term es="espacio columna">column space</Term> always has the same dimension as its <Term es="espacio fila">row space</Term>.
      </>
    ),
    answer: true,
    explanation: (
      <>
        <strong>True.</strong> For every <MathTex tex="m \times n" /> matrix,{" "}
        <MathTex tex="\dim C(A) = \dim C(A^T) = \operatorname{rg}(A)" />.
      </>
    ),
  },
  {
    id: "vf-3",
    source: "C16 · Prob 6c",
    statement: (
      <>
        The columns of a matrix A always form a <Term es="base">basis</Term> of its column space C(A).
      </>
    ),
    answer: false,
    explanation: (
      <>
        <strong>False.</strong> The columns always <em>span</em> <MathTex tex="C(A)" />, but they might be linearly dependent. Only the pivot (l.i.) columns form a basis.
      </>
    ),
  },
  {
    id: "vf-4",
    source: "C16 · Prob 5d",
    statement: (
      <>
        A subset S of ℝ³ that is NOT a <Term es="subespacio vectorial">subspace</Term> can still span all of ℝ³.
      </>
    ),
    answer: true,
    explanation: (
      <>
        <strong>True.</strong> Key C16 note: vectors with strictly positive components do NOT form a subspace, yet they contain 3 l.i. vectors so their span is all of <MathTex tex="\mathbb{R}^3" />.
      </>
    ),
  },
  {
    id: "vf-5",
    source: "C20 · Trap",
    statement: (
      <>
        If a function T : ℝ² → ℝ² satisfies T(0,0) = (0,0), then it is automatically a <Term es="transformación lineal">linear transformation</Term>.
      </>
    ),
    answer: false,
    explanation: (
      <>
        <strong>False.</strong> <MathTex tex="T(0)=0" /> is <em>necessary</em>, NOT sufficient. Class counterexample (C20 Prob 3):{" "}
        <MathTex tex="T(x,y)=(x^2+y^2, x)" /> maps <MathTex tex="(0,0) \mapsto (0,0)" /> yet fails additivity.
      </>
    ),
  },
  {
    id: "vf-6",
    source: "C15 · Corollary",
    statement: (
      <>
        In an n-dimensional vector space V, any set of n <Term es="linealmente independientes">linearly independent</Term> vectors is automatically a basis.
      </>
    ),
    answer: true,
    explanation: (
      <>
        <strong>True.</strong> Once you know <MathTex tex="\dim V = n" />, proving n vectors are l.i. (or <MathTex tex="\det \neq 0" />) saves you from having to prove they span.
      </>
    ),
  },
  {
    id: "vf-7",
    source: "C19 · Prob 2",
    statement: (
      <>
        If the m rows of an m×n matrix A are linearly independent, then its <Term es="espacio nulo por la izquierda">left null space</Term> N(Aᵀ) is {"{0}"}.
      </>
    ),
    answer: true,
    explanation: (
      <>
        <strong>True.</strong> <MathTex tex="\operatorname{rg}(A)=m" />, so{" "}
        <MathTex tex="\dim N(A^T) = m - \operatorname{rg}(A) = 0 \implies N(A^T)=\{0\}" /> and <MathTex tex="C(A)=\mathbb{R}^m" />.
      </>
    ),
  },
  {
    id: "vf-8",
    source: "C21 · Corollary",
    statement: (
      <>
        A linear map T : ℝ³ → ℝ² can be <Term es="inyectiva">injective</Term> if we choose the right matrix.
      </>
    ),
    answer: false,
    explanation: (
      <>
        <strong>False.</strong> Because <MathTex tex="n=3 > m=2" />, the max rank is 2, so{" "}
        <MathTex tex="\dim(\ker T) = 3 - \operatorname{rg}(A) \ge 1" />. It can never be injective.
      </>
    ),
  },
  {
    id: "vf-9",
    source: "C21 · Theorem",
    statement: (
      <>
        If T : V → W is linear and dim(V) = dim(W), then T is <Term es="inyectiva">injective</Term> if and only if it is <Term es="sobreyectiva">surjective</Term>.
      </>
    ),
    answer: true,
    explanation: (
      <>
        <strong>True.</strong> By Rank-Nullity (<MathTex tex="\dim V = \dim\ker T + \dim\operatorname{Im} T" />), when <MathTex tex="\dim V = \dim W" /> all 5 conditions (injective, surjective, bijective, <MathTex tex="\ker T=\{0\}" />, <MathTex tex="\operatorname{rg}(T)=\dim V" />) are equivalent.
      </>
    ),
  },
  {
    id: "vf-10",
    source: "TL Sheet · #11d",
    statement: "The map T : ℝ² → ℝ² defined by T(x,y) = (0, 1) is a linear transformation.",
    answer: false,
    explanation: (
      <>
        <strong>False.</strong> <MathTex tex="T(0,0) = (0,1) \neq (0,0)" />. Fails the zero-vector check immediately.
      </>
    ),
  },
  {
    id: "vf-11",
    source: "C16 · Prob 6c #1",
    statement: "For any square matrix A, if its columns are linearly dependent, then its rows are also linearly dependent.",
    answer: true,
    explanation: (
      <>
        <strong>True</strong> (for square <MathTex tex="n \times n" /> matrices). Because{" "}
        <MathTex tex="\operatorname{rg}(A^T) = \operatorname{rg}(A) < n" />, the <MathTex tex="n" /> rows cannot all be independent. (Careful: for a wide <MathTex tex="2 \times 3" /> rank-2 matrix, columns are l.d. while rows are l.i.)
      </>
    ),
  },
  {
    id: "vf-12",
    source: "C17 · Slide 21",
    statement: "Row operations preserve the column space C(A), so the pivot columns of the echelon matrix always form a basis of C(A).",
    answer: false,
    explanation: (
      <>
        <strong>False.</strong> Row operations preserve the row space{" "}
        <MathTex tex="C(A^T)" /> and null space <MathTex tex="N(A)" />, but can alter{" "}
        <MathTex tex="C(A)" />. Always pick pivot columns from the <em>original</em> matrix <MathTex tex="A" />.
      </>
    ),
  },
  {
    id: "vf-13",
    source: "C17 · Slides 29–31",
    statement: "If W₁ and W₂ are two subspaces of V, then their union W₁ ∪ W₂ is always a subspace of V.",
    answer: false,
    explanation: (
      <>
        <strong>False.</strong> Both the intersection <MathTex tex="W_1 \cap W_2" /> and sum{" "}
        <MathTex tex="W_1 + W_2" /> are always subspaces, whereas two lines through the origin in <MathTex tex="\mathbb{R}^2" /> have a union that fails vector addition.
      </>
    ),
  },
  {
    id: "vf-14",
    source: "C17 · Slide 6",
    statement: (
      <>
        Every <Term es="matriz de cambio de base">change-of-basis matrix</Term>{" "}
        <MathTex tex="P_{\mathcal{B}'}^{\mathcal{B}}" /> is invertible, with{" "}
        <MathTex tex="(P_{\mathcal{B}'}^{\mathcal{B}})^{-1} = P_{\mathcal{B}}^{\mathcal{B}'}" />.
      </>
    ),
    answer: true,
    explanation: (
      <>
        <strong>True.</strong> Its columns are coordinates of a basis <MathTex tex="\mathcal{B}'" />, so they are linearly independent and the square matrix is always invertible.
      </>
    ),
  },
  {
    id: "vf-15",
    source: "C15 · Slide 18",
    statement: "Changing the order of the vectors inside a basis keeps every vector's coordinate tuple unchanged.",
    answer: false,
    explanation: (
      <>
        <strong>False.</strong> Swapping <MathTex tex="\{1, x, x^2\}" /> to <MathTex tex="\{x^2, x, 1\}" /> reverses the coordinate slots, so basis order always matters.
      </>
    ),
  },
  {
    id: "vf-16",
    source: "C18 · Slide 21",
    statement: "If L is a k-dimensional subspace of V and T : V → W is linear, then dim T(L) ≤ k.",
    answer: true,
    explanation: (
      <>
        <strong>True.</strong> Transforming a basis of <MathTex tex="L" /> (k vectors) produces k vectors that span{" "}
        <MathTex tex="T(L)" />, so <MathTex tex="\dim T(L) \le k" /> (and <MathTex tex="T(L)" /> is a subspace of <MathTex tex="W" />).
      </>
    ),
  },
];

export function VFDrill() {
  const { setVfBestScore, vfBestScore } = useStudyProgress();
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = VF_QUESTIONS.filter(
    (q) => answers[q.id] !== undefined && answers[q.id] === q.answer
  ).length;

  useEffect(() => {
    if (correctCount > vfBestScore) {
      setVfBestScore(correctCount);
    }
  }, [correctCount, vfBestScore, setVfBestScore]);

  return (
    <div className="my-6 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#eceae7] bg-[#faf9f8] px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-[12px] text-[#1a1817]">
          <Trophy className="h-4 w-4 text-amber-500" />
          Score: <strong>{correctCount}</strong> / {VF_QUESTIONS.length}
          <span className="text-[#968f89]">({answeredCount} answered)</span>
        </div>
        <button
          type="button"
          onClick={() => setAnswers({})}
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] text-[#7c7670] hover:bg-white hover:text-[#1a1817] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      {VF_QUESTIONS.map((q, idx) => {
        const picked = answers[q.id];
        const isAnswered = picked !== undefined;
        const isCorrect = isAnswered && picked === q.answer;

        return (
          <div
            key={q.id}
            className="rounded-2xl border border-[#eceae7] bg-white p-4 transition-colors"
          >
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[#968f89]">
                #{idx + 1} · {q.source}
              </span>
              {isAnswered && (
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-medium ${
                    isCorrect
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-rose-50 text-rose-700"
                  }`}
                >
                  {isCorrect ? "✓ Correct" : "✗ Missed"}
                </span>
              )}
            </div>
            <p className="text-[14.5px] leading-relaxed text-[#1a1817]">
              {q.statement}
            </p>
            <div className="mt-3 flex gap-2">
              {[true, false].map((val) => {
                const chosen = picked === val;
                const rightChoice = isAnswered && val === q.answer;
                return (
                  <button
                    key={String(val)}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: val }))
                    }
                    className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-all cursor-pointer ${
                      rightChoice
                        ? "bg-emerald-600 text-white"
                        : chosen && !isCorrect
                        ? "bg-rose-600 text-white"
                        : "border border-[#e5e2de] bg-[#faf9f8] text-[#544f4b] hover:border-[#1a1817]"
                    }`}
                  >
                    {val ? "True" : "False"}
                  </button>
                );
              })}
            </div>
            {isAnswered && (
              <div className="mt-3 rounded-xl bg-[#faf9f8] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[#5c5651]">
                {q.explanation}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ExamTimerBar() {
  const TOTAL_SEC = 60 * 60;
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SEC);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="my-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#eceae7] bg-[#1a1817] px-5 py-4 text-white">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-wider text-[#b5afa9]">
          Mock Exam Timer · Taller Evaluable 3
        </div>
        <div className="mt-0.5 font-mono text-[26px] font-semibold tracking-tight">
          {mins}:{secs}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-[#1a1817] transition-transform hover:scale-[1.03] cursor-pointer"
        >
          {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-[#1a1817]" />}
          {running ? "Pause" : "Start 60 min"}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setSecondsLeft(TOTAL_SEC);
          }}
          className="inline-flex items-center justify-center rounded-full bg-white/15 p-2 text-white hover:bg-white/25 cursor-pointer"
          title="Reset timer"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
