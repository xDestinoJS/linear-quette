"use client";

import React from "react";
import { MathTex } from "@/components/Math";
import { MathExplain } from "@/components/MathExplain";
import { Term } from "@/components/Term";
import {
  BlockCheckpoint,
  Callout,
  H2,
  HandNote,
  P,
  WorkedProblem,
} from "@/components/StudyBlocks";
import { ExamTimerBar, VFDrill } from "@/components/playgrounds/ExamQuizAndSim";

export function Day6Content() {
  return (
    <>
      <H2>1. 1-page master cheat sheet (Taller 3)</H2>
      <P>
        Everything you need locked in for{" "}
        <strong className="font-medium text-[#1a1817]">Thursday, December 10</strong>{" "}
        across six quick-scan cards:
      </P>

      <div className="my-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4">
          <div className="font-mono text-[11px] font-semibold uppercase text-orange-700">
            1 · Subspace
          </div>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4c4743]">
            Always check <MathTex tex="0_V \in W" /> first for{" "}
            <MathExplain id="w-subset-v">
              <MathTex tex="W \subset V" />
            </MathExplain>
            . Then <MathTex tex="u+v \in W" /> and <MathTex tex="\alpha u \in W" />.
          </p>
        </div>
        <div className="rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4">
          <div className="font-mono text-[11px] font-semibold uppercase text-blue-700">
            2 · Basis & Dimension
          </div>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4c4743]">
            When <MathTex tex="\dim V = n" />: <MathTex tex="n" /> l.i. = basis
            = <MathTex tex="n" /> spanning. More than <MathTex tex="n" /> ⇒ l.d.
          </p>
        </div>
        <div className="rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4">
          <div className="font-mono text-[11px] font-semibold uppercase text-emerald-700">
            3 · 4 Subspaces + Grassmann
          </div>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4c4743]">
            <MathTex tex="\operatorname{rg}(A)+\dim N(A)=n" />,{" "}
            <MathTex tex="\operatorname{rg}(A^T)=\operatorname{rg}(A)" />,{" "}
            <MathTex tex="\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)" />.
          </p>
        </div>
        <div className="rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4">
          <div className="font-mono text-[11px] font-semibold uppercase text-pink-700">
            4 · Change of Basis & Matrix of T
          </div>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4c4743]">
            <MathExplain id="change-of-basis-p">
              <MathTex tex="P_{\mathcal{B}'}^{\mathcal{B}}" />
            </MathExplain>{" "}
            maps bottom → top, and columns of{" "}
            <MathExplain id="matrix-abc">
              <MathTex tex="A_{\mathcal{B}}^{\mathcal{C}}" />
            </MathExplain>{" "}
            are <MathTex tex="[T(v_j)]_{\mathcal{C}}" />.
          </p>
        </div>
        <div className="rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4">
          <div className="font-mono text-[11px] font-semibold uppercase text-violet-700">
            5 · Basis Change in T.L.
          </div>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4c4743]">
            <MathExplain id="basis-change-dac">
              <MathTex tex="A'=D\cdot A\cdot C" />
            </MathExplain>
            . If <MathTex tex="V=W" />:{" "}
            <MathTex tex="A_{\mathcal{B}_c}=P\,A_{\mathcal{B}}\,P^{-1}" />.
          </p>
        </div>
        <div className="rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4">
          <div className="font-mono text-[11px] font-semibold uppercase text-rose-700">
            6 · Kernel, Image & Inverse
          </div>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4c4743]">
            <MathTex tex="\dim V=\dim\ker T+\dim\operatorname{Im} T" />.
            A map is invertible (reversible back and forth when{" "}
            <MathTex tex="\dim V=\dim W" />) iff{" "}
            <MathTex tex="\det A \neq 0" />, with inverse{" "}
            <MathTex tex="[T^{-1}]=A^{-1}" />.
          </p>
        </div>
      </div>

      <BlockCheckpoint id="d6-1" />

      <H2 id="2-true-false-trap-sprint-16-real-class-questions">2. True / False trap sprint (16 real class questions)</H2>
      <P>
        These statements come straight from the C15–C21 lecture slides. Watch
        closely for one missing condition that flips the answer from True to
        False. Aim for 16/16 before starting the timed mock:
      </P>

      <VFDrill />
      <HandNote>
        ↑ Missed any? Read the explanation closely, because True/False questions are fast points to win or lose on a Taller.
      </HandNote>

      <BlockCheckpoint id="d6-2" />

      <H2>3. Full Mock Taller Evaluable 3 (60 min)</H2>
      <P>
        Grab pen and paper, hit start, and solve all 5 problems without peeking.
        Then unfold each step-by-step rubric to grade yourself.
      </P>

      <ExamTimerBar />

      <WorkedProblem
        id="sim-1"
        source="Mock · Problem 1 (2 pts)"
        title="Subspace in ℝ³, basis & direct sum"
        prompt={
          <>
            Let <MathTex tex="W = \{(x,y,z) \in \mathbb{R}^3 \mid 2x + y - z = 0\}" />.
            <div className="mt-1.5 space-y-1">
              <div><strong>a)</strong> Prove <MathTex tex="W" /> is a <Term es="subespacio vectorial">subspace</Term> of <MathTex tex="\mathbb{R}^3" />.</div>
              <div><strong>b)</strong> Find a basis and dimension of <MathTex tex="W" />.</div>
              <div><strong>c)</strong> Give a subspace <MathTex tex="U" /> such that <MathTex tex="\mathbb{R}^3 = W \oplus U" /> (<Term es="suma directa">direct sum</Term>) and justify why.</div>
            </div>
          </>
        }
        hint="Solve 2x + y - z = 0 for z using two free variables x and y. For U, test any simple direction outside plane W."
        steps={[
          {
            title: "a) Verify the 3 subspace conditions",
            body: "1) (0,0,0) gives 2(0)+0-0 = 0 ∈ W. 2) If u,v ∈ W, 2(x₁+x₂)+(y₁+y₂)-(z₁+z₂) = (2x₁+y₁-z₁)+(2x₂+y₂-z₂) = 0 ∈ W. 3) 2(αx)+(αy)-(αz) = α(2x+y-z) = 0 ∈ W.",
          },
          {
            title: "b) Basis & dimension of W",
            body: "Solve z = 2x + y with x, y ∈ ℝ free:",
            math: "(x, y, 2x+y) = x(1,0,2) + y(0,1,1) \\implies \\mathcal{B}_W = \\{(1,0,2),(0,1,1)\\}, \\quad \\dim(W)=2",
          },
          {
            title: "c) Direct sum with U",
            body: "Pick any vector outside W, e.g. (0,0,1) (since 2·0+0-1 = -1 ≠ 0), and set U = span{(0,0,1)}. Since dim W = 2, dim U = 1, and W ∩ U = {0} (no nonzero multiple of (0,0,1) satisfies z = 2x+y), Grassmann gives dim(W+U) = 2+1-0 = 3 ⇒ W ⊕ U = ℝ³.",
          },
        ]}
        answer={
          <>
            <MathTex tex="\mathcal{B}_W = \{(1,0,2),(0,1,1)\}" />,{" "}
            <MathTex tex="\dim W = 2" />,{" "}
            <MathTex tex="U = \operatorname{span}\{(0,0,1)\}" />.
          </>
        }
      />

      <WorkedProblem
        id="sim-2"
        source="Mock · Problem 2 (2 pts)"
        title="Four subspaces & solvability of Ax = b"
        prompt={
          <>
            Given <MathTex tex="A = \begin{pmatrix}1 & -1 & 2 & 1\\ 2 & -2 & 4 & 2\\ 1 & -1 & 3 & 0\end{pmatrix}" />:
            <div className="mt-1.5 space-y-1">
              <div><strong>a)</strong> What condition must <MathTex tex="b=(b_1,b_2,b_3)^T" /> satisfy for <MathTex tex="Ax=b" /> to be <Term es="compatible">consistent</Term>?</div>
              <div><strong>b)</strong> Find a basis for <MathTex tex="N(A)" /> and a basis for <MathTex tex="C(A)" />.</div>
              <div><strong>c)</strong> State <MathTex tex="\operatorname{rg}(A^T)" /> and <MathTex tex="\dim N(A^T)" />.</div>
            </div>
          </>
        }
        hint="Row-reduce [A | b] using row 1 to clear rows 2 and 3; a zero row on the left forces the matching right-side entry to equal 0."
        steps={[
          {
            title: "Row-reduce [A | b]",
            body: "Apply F₂ ← F₂ - 2F₁ and F₃ ← F₃ - F₁:",
            math: "\\left(\\begin{array}{cccc|c} 1 & -1 & 2 & 1 & b_1 \\\\ 0 & 0 & 0 & 0 & b_2 - 2b_1 \\\\ 0 & 0 & 1 & -1 & b_3 - b_1 \\end{array}\\right)",
          },
          {
            title: "a) Condition on b",
            body: "The zero row forces b₂ - 2b₁ = 0, i.e., b₂ = 2b₁.",
          },
          {
            title: "b) Bases of C(A) and N(A)",
            body: "Pivot columns are 1 and 3 ⇒ basis of C(A) is cols 1 and 3 of ORIGINAL A: {(1,2,1)ᵀ, (2,4,3)ᵀ}. For N(A) (b=0): x₃ = x₄ and x₁ = x₂ - 2x₃ - x₄ = x₂ - 3x₄ (x₂, x₄ free):",
            math: "\\mathcal{B}_{N(A)} = \\{(1,1,0,0)^T,\\; (-3,0,1,1)^T\\}, \\qquad \\mathcal{B}_{C(A)} = \\{(1,2,1)^T,\\; (2,4,3)^T\\}",
          },
          {
            title: "c) Transpose dimensions",
            body: "rg(Aᵀ) = rg(A) = 2. Since m = 3, dim N(Aᵀ) = m - r = 3 - 2 = 1.",
          },
        ]}
        answer={
          <>
            <MathTex tex="b_2 = 2b_1" />;{" "}
            <MathTex tex="\dim C(A)=2,\; \dim N(A)=2,\; \operatorname{rg}(A^T)=2,\; \dim N(A^T)=1" />.
          </>
        }
      />

      <WorkedProblem
        id="sim-3"
        source="Mock · Problem 3 (2 pts)"
        title="Matrix of a polynomial linear map in non-standard bases"
        prompt={
          <>
            Let <MathTex tex="T : \mathcal{P}_{\mathbb{R}}^2 \to \mathbb{R}^2" />{" "}
            be <MathTex tex="T(at^2 + bt + c) = \begin{pmatrix}2a + b\\ 3a - 4b + c\end{pmatrix}" />{" "}
            (TL Sheet #8d). Find <MathTex tex="A_{\mathcal{B}}^{\mathcal{C}}" />{" "}
            for <MathTex tex="\mathcal{B} = \{t^2,\; t^2-1,\; t\}" /> and{" "}
            <MathTex tex="\mathcal{C} = \left\{\begin{pmatrix}1\\1\end{pmatrix}, \begin{pmatrix}1\\-1\end{pmatrix}\right\}" />.
          </>
        }
        hint="Apply T to each basis polynomial in B first, then express each resulting vector in basis C."
        steps={[
          {
            title: "Evaluate T on every vector of B",
            body: "1) T(t²) = (a=1,b=0,c=0) → (2, 3)ᵀ.  2) T(t²-1) = (a=1,b=0,c=-1) → (2, 2)ᵀ.  3) T(t) = (a=0,b=1,c=0) → (1, -4)ᵀ.",
          },
          {
            title: "Convert each output into C-coordinates",
            body: "P_C^{Bc} = [[1,1],[1,-1]] has inverse (1/2)[[1,1],[1,-1]], so any (u,v)ᵀ becomes ((u+v)/2, (u-v)/2)ᵀ in basis C:",
            math: "\\left[\\begin{pmatrix}2\\\\3\\end{pmatrix}\\right]_{\\mathcal{C}} = \\begin{pmatrix}5/2\\\\-1/2\\end{pmatrix},\\quad \\left[\\begin{pmatrix}2\\\\2\\end{pmatrix}\\right]_{\\mathcal{C}} = \\begin{pmatrix}2\\\\0\\end{pmatrix},\\quad \\left[\\begin{pmatrix}1\\\\-4\\end{pmatrix}\\right]_{\\mathcal{C}} = \\begin{pmatrix}-3/2\\\\5/2\\end{pmatrix}",
          },
          {
            title: "Assemble the 2×3 matrix",
            body: "Stack all three coordinate vectors as columns:",
            math: "A_{\\mathcal{B}}^{\\mathcal{C}} = \\begin{pmatrix} 5/2 & 2 & -3/2 \\\\ -1/2 & 0 & 5/2 \\end{pmatrix}",
          },
        ]}
        answer={
          <MathTex tex="A_{\mathcal{B}}^{\mathcal{C}} = \begin{pmatrix} 5/2 & 2 & -3/2 \\ -1/2 & 0 & 5/2 \end{pmatrix}" />
        }
      />

      <WorkedProblem
        id="sim-4"
        source="Mock · Problem 4 (2 pts)"
        title="Recover F(x,y) from its matrix in a non-standard basis (TL #9)"
        prompt={
          <>
            Find the explicit formula <MathTex tex="F(x,y)" /> for the linear
            map <MathTex tex="F : \mathbb{R}^2 \to \mathbb{R}^2" /> whose matrix
            in <MathTex tex="\mathcal{B} = \{(1,1); (1,2)\}" /> is{" "}
            <MathTex tex="A_{\mathcal{B}}^{\mathcal{B}} = \begin{pmatrix}1 & 0\\ 1 & 2\end{pmatrix}" />.
          </>
        }
        hint="Build P with B's vectors as columns, invert it for P⁻¹, and apply the same-space conversion formula P · A_B · P⁻¹."
        steps={[
          {
            title: "Write P = P_B^{Bc} and invert it",
            body: "Columns of P are (1,1) and (1,2), with det(P) = 2 - 1 = 1:",
            math: "P = \\begin{pmatrix}1 & 1\\\\ 1 & 2\\end{pmatrix}, \\qquad P^{-1} = \\begin{pmatrix}2 & -1\\\\ -1 & 1\\end{pmatrix}",
          },
          {
            title: "Compute A_c = P · A_B · P⁻¹",
            body: "Multiply P · A_B first:",
            math: "P A_{\\mathcal{B}} = \\begin{pmatrix}1 & 1\\\\ 1 & 2\\end{pmatrix}\\begin{pmatrix}1 & 0\\\\ 1 & 2\\end{pmatrix} = \\begin{pmatrix}2 & 2\\\\ 3 & 4\\end{pmatrix}",
          },
          {
            title: "Multiply by P⁻¹ on the right",
            body: "Compute the standard matrix and F(x,y) from its rows:",
            math: "A_c = \\begin{pmatrix}2 & 2\\\\ 3 & 4\\end{pmatrix}\\begin{pmatrix}2 & -1\\\\ -1 & 1\\end{pmatrix} = \\begin{pmatrix}2 & 0\\\\ 2 & 1\\end{pmatrix} \\implies F(x,y) = (2x,\\; 2x + y)",
          },
        ]}
        answer={<MathTex tex="F(x,y) = (2x,\; 2x + y)" />}
      />

      <WorkedProblem
        id="sim-5"
        source="Mock · Problem 5 (2 pts)"
        title="Kernel, image, classification & invertibility of T : ℝ³ → ℝ³"
        prompt={
          <>
            Let <MathTex tex="T : \mathbb{R}^3 \to \mathbb{R}^3" /> be{" "}
            <MathTex tex="T(x,y,z) = (x+y,\; y+z,\; x+2y+z)" />.
            <div className="mt-1.5 space-y-1">
              <div><strong>a)</strong> Find its standard matrix <MathTex tex="A" />.</div>
              <div><strong>b)</strong> Compute bases and dimensions of <MathTex tex="\ker(T)" /> and <MathTex tex="\operatorname{Im}(T)" />.</div>
              <div><strong>c)</strong> Is it invertible? Justify using both <MathTex tex="\ker(T)" /> and <MathTex tex="\det(A)" />.</div>
            </div>
          </>
        }
        hint="Write the rows of A from the three components of T(x,y,z), then check whether row 3 equals a combination of rows 1 and 2."
        steps={[
          {
            title: "a) Standard matrix A",
            body: "Notice row 3 = row 1 + row 2: (x+y) + (y+z) = x+2y+z!",
            math: "A = \\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 2 & 1 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}",
          },
          {
            title: "b) ker(T) and Im(T)",
            body: "From Ax = 0: y = -z, x = -y = z ⇒ ker(T) = span{(1,-1,1)}, dim = 1. Pivot cols 1 & 2 of original A give basis of Im(T) = {(1,0,1), (1,1,2)}, dim = 2. Check: 1 + 2 = 3 ✓.",
          },
          {
            title: "c) Invertible?",
            body: "No: det(A) = 0, and equivalently ker(T) ≠ {0} (neither injective nor surjective).",
          },
        ]}
        answer={
          <>
            <MathTex tex="\mathcal{B}_{\ker T}=\{(1,-1,1)\}" />,{" "}
            <MathTex tex="\mathcal{B}_{\operatorname{Im} T}=\{(1,0,1),(1,1,2)\}" />.{" "}
            <strong>Not invertible</strong> (<MathTex tex="\det A = 0" />).
          </>
        }
      />

      <BlockCheckpoint id="d6-3" />

      <Callout variant="note" title="One 10-second habit for Dec 10">
        Whenever you finish a change-of-basis or inverse problem,{" "}
        <strong>run one quick check</strong>:{" "}
        <MathTex tex="A \cdot A^{-1} = I" /> or{" "}
        <MathTex tex="P_{\mathcal{B}_c}^{\mathcal{B}} [u]_{\mathcal{B}_c} = [u]_{\mathcal{B}}" />.
        Checking one vector catches almost every arithmetic slip under exam
        pressure.
      </Callout>

      <BlockCheckpoint id="d6-4" />
    </>
  );
}
