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
  QuickCheck,
  WorkedProblem,
} from "@/components/StudyBlocks";
import { KernelImageLab } from "@/components/playgrounds/KernelImageLab";

export function Day5Content() {
  return (
    <>
      <H2 id="1-change-of-basis-for-a-linear-map">1. Change of basis for a linear map</H2>
      <P>
        A reflection or stretch can look complicated in the standard grid, yet
        become much cleaner if you align your basis with the transformation.
        Suppose you already know the matrix{" "}
        <MathTex tex="A = M_{\mathcal{B}_V}^{\mathcal{B}_W}" /> of{" "}
        <MathTex tex="T : V \to W" /> in an “old” pair of bases (usually
        standard), and you want the matrix{" "}
        <MathTex tex="A' = M_{\mathcal{B}'_V}^{\mathcal{B}'_W}" /> in a “new”
        pair. You can take two routes:
      </P>
      <ul className="my-3 space-y-1.5 pl-1 text-[15.5px] leading-[1.7] text-[#635d58]">
        <li className="flex items-start gap-2.5">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C3AED]" />
          <span>
            <strong className="font-medium text-[#1a1817]">Direct:</strong>{" "}
            compute <MathTex tex="[T(v'_j)]_{\mathcal{B}'_W}" /> column by column.
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C3AED]" />
          <span>
            <strong className="font-medium text-[#1a1817]">3-step formula:</strong>{" "}
            chain the basis translators together with{" "}
            <MathExplain id="basis-change-dac">
              <MathTex tex="A' = D \cdot A \cdot C" />
            </MathExplain>
            .
          </span>
        </li>
      </ul>
      <MathTex tex="A' = D \cdot A \cdot C \qquad \text{where } C = P_{\mathcal{B}'_V}^{\mathcal{B}_V},\;\; D = P_{\mathcal{B}_W}^{\mathcal{B}'_W}" block />
      <P>
        For the common same-space case{" "}
        <MathTex tex="F : \mathbb{R}^n \to \mathbb{R}^n" /> switching between{" "}
        <MathTex tex="\mathcal{B}_c" /> and <MathTex tex="\mathcal{B}" /> (where{" "}
        <MathTex tex="P = P_{\mathcal{B}}^{\mathcal{B}_c}" /> has the vectors of{" "}
        <MathTex tex="\mathcal{B}" /> as columns):
      </P>
      <MathTex tex="A_{\mathcal{B}}^{\mathcal{B}} = P^{-1} A_{\mathcal{B}_c}^{\mathcal{B}_c} P \qquad \Longleftrightarrow \qquad A_{\mathcal{B}_c}^{\mathcal{B}_c} = P\, A_{\mathcal{B}}^{\mathcal{B}}\, P^{-1}" block />

      <BlockCheckpoint id="d5-1" />

      <H2 id="2-kernel-ker-t-image-im-t-rank-nullity">2. Which inputs map to zero, and which outputs exist? (Kernel, Image &amp; Rank-Nullity)</H2>
      <P>
        Take the 2-by-2 projection matrix{" "}
        <MathTex tex="A = \begin{pmatrix}1 & 0\\ 0 & 0\end{pmatrix}" />. It sends
        every horizontal vector <MathTex tex="(x, 0)" /> to itself and maps
        every vertical vector <MathTex tex="(0, y)" /> to{" "}
        <MathTex tex="(0, 0)" />. So for this <MathTex tex="A" />, the{" "}
        <strong className="font-medium text-[#1a1817]"><Term es="núcleo">kernel</Term></strong>{" "}
        (all input vectors that map to zero, <MathTex tex="T(v) = 0" />) is the
        y-axis, and the{" "}
        <strong className="font-medium text-[#1a1817]"><Term es="imagen">image</Term></strong>{" "}
        (all reachable outputs) is the x-axis.
      </P>
      <P>
        Those two subspaces match <MathTex tex="N(A)" /> and{" "}
        <MathTex tex="C(A)" /> from Day 3, while{" "}
        <Term es="rango">rank</Term> counts the dimension of the surviving image{" "}
        (how many independent output directions survive):
      </P>

      <div className="my-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-rose-200/80 bg-rose-50/50 p-4">
          <div className="font-mono text-[11px] font-semibold uppercase text-rose-700">
            Kernel · ker(T) ⊂ V
          </div>
          <div className="mt-1.5 text-[14.5px] leading-relaxed text-[#4c4743]">
            Input vectors that map to zero: <MathTex tex="T(v) = 0_W" />.
            Find it by solving{" "}
            <Term es="sistema homogéneo">the zero system</Term>{" "}
            <MathTex tex="Ax = 0" />.
          </div>
        </div>
        <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4">
          <div className="font-mono text-[11px] font-semibold uppercase text-emerald-700">
            Image · Im(T) ⊂ W
          </div>
          <div className="mt-1.5 text-[14.5px] leading-relaxed text-[#4c4743]">
            All reachable outputs: <MathTex tex="\{T(v) : v \in V\}" />.
            Spanned by <MathTex tex="T(\text{basis of } V)" /> (the columns of{" "}
            <MathTex tex="A" />).
          </div>
        </div>
      </div>

      <MathTex tex="\dim(V) = \dim(\ker T) + \dim(\operatorname{Im} T), \qquad \operatorname{rg}(T) = \dim(\operatorname{Im} T) = \operatorname{rg}(A)" block />
      <HandNote>
        Also useful on True/False theory questions (C18): for any subspace L ⊂ V, its image T(L) is a subspace of W and dim T(L) ≤ dim L.
      </HandNote>

      <KernelImageLab />
      <HandNote>
        ↑ Switch between “Kernel & Image” and the step-by-step A&apos; = D·A·C diagram so the multiplication order becomes second nature.
      </HandNote>

      <BlockCheckpoint id="d5-2" />

      <H2>3. When is a linear map reversible? (Injective, surjective, bijective &amp; invertible)</H2>

      <Callout variant="theorem" title="Fast classification rules for T : V → W (matrix A is m×n)">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong><Term es="inyectiva">Injective</Term> (no two inputs collide):</strong>{" "}
            <MathTex tex="\ker(T) = \{0\} \iff \dim(\ker T) = 0 \iff \operatorname{rg}(A) = \dim(V)" />.{" "}
            <span className="text-rose-700">
              Impossible if <MathTex tex="n > m" /> (e.g.{" "}
              <MathTex tex="\mathbb{R}^3 \to \mathbb{R}^2" /> always sends at
              least one nonzero direction to zero).
            </span>
          </li>
          <li>
            <strong><Term es="sobreyectiva">Surjective</Term> (hits every output in W):</strong>{" "}
            <MathTex tex="\operatorname{Im}(T) = W \iff \operatorname{rg}(A) = \dim(W)" />.{" "}
            <span className="text-rose-700">
              Impossible if <MathTex tex="n < m" /> (e.g.{" "}
              <MathTex tex="\mathbb{R}^2 \to \mathbb{R}^3" /> can only paint a
              flat 2D sheet inside 3D).
            </span>
          </li>
          <li>
            <strong>
              <Term es="invertible">Invertible</Term> (every output reverses
              uniquely back to one input when <MathTex tex="\dim V = \dim W" />):
            </strong>{" "}
            all 5 conditions mean the same thing (
            <MathExplain id="iff">
              <MathTex tex="\iff" />
            </MathExplain>
            ): injective ⇔ surjective ⇔{" "}
            <Term es="biyectiva">bijective</Term> ⇔{" "}
            <MathTex tex="\ker(T)=\{0\}" /> ⇔{" "}
            <MathExplain id="det-nonzero">
              <MathTex tex="\det(A) \neq 0" />
            </MathExplain>
            . Its inverse map has matrix <MathTex tex="[T^{-1}] = A^{-1}" />.
          </li>
          <li>
            <strong>Adjugate inverse (<MathTex tex="\operatorname{Adj}(A)" />):</strong>{" "}
            if asked to invert via{" "}
            <MathTex tex="A^{-1} = \frac{1}{\det A}\operatorname{Adj}(A)" />,
            build each cofactor <MathTex tex="(-1)^{i+j}\det(M_{ij})" /> and{" "}
            <strong>transpose</strong> the cofactor matrix.
          </li>
        </ul>
      </Callout>

      <QuickCheck
        question={
          <>
            With zero algebra, why can&apos;t{" "}
            <MathTex tex="T : \mathbb{R}^2 \to \mathbb{R}^3" /> given by{" "}
            <MathTex tex="T(v_1, v_2) = (v_1, v_2, v_1+v_2)" /> be invertible?
          </>
        }
        options={[
          { label: "Because it isn't injective (its kernel has dimension 1)." },
          { label: "Because n = 2 < m = 3: the image has dimension at most 2, so it can never fill ℝ³ (not surjective)." },
          { label: "Because T(0,0) ≠ (0,0,0)." },
        ]}
        correctIndex={1}
        explanation={
          <>
            It actually IS injective (<MathTex tex="\ker T = \{(0,0)\}" />), but
            since <MathTex tex="\dim(\operatorname{Im} T) \le 2 < 3 = \dim(\mathbb{R}^3)" />,
            it fails surjectivity and therefore cannot be bijective or invertible.
          </>
        }
      />

      <BlockCheckpoint id="d5-3" />

      <H2>4. Key exam problems</H2>

      <WorkedProblem
        id="d5-listado-10"
        source="TL Sheet · #10"
        title="Convert F's matrix from a custom basis B to the standard basis"
        prompt={
          <>
            Let <MathTex tex="F : \mathbb{R}^2 \to \mathbb{R}^2" /> have matrix{" "}
            <MathTex tex="A_{\mathcal{B}}^{\mathcal{B}} = \begin{pmatrix}1 & 0\\ 0 & 5\end{pmatrix}" />{" "}
            in basis <MathTex tex="\mathcal{B} = \{(1,1)^T, (1,-1)^T\}" />. Find
            the matrix of <MathTex tex="F" /> in the standard basis using the
            change-of-basis formula.
          </>
        }
        hint="P = P_B^{Bc} has B's vectors as columns. Path Bc → B → B → Bc multiplies right-to-left as A_c = P · A_B · P⁻¹."
        steps={[
          {
            title: "Write P (from B to Bc) and invert it for P⁻¹",
            body: "The columns of P are the vectors of B:",
            math: "P = \\begin{pmatrix}1 & 1\\\\ 1 & -1\\end{pmatrix}, \\qquad \\det(P) = -2 \\implies P^{-1} = \\frac{1}{2}\\begin{pmatrix}1 & 1\\\\ 1 & -1\\end{pmatrix}",
          },
          {
            title: "Compute A_{Bc} = P · A_B · P⁻¹",
            body: "Multiply step by step:",
            math: "A_{\\mathcal{B}_c} = \\begin{pmatrix}1 & 1\\\\ 1 & -1\\end{pmatrix}\\begin{pmatrix}1 & 0\\\\ 0 & 5\\end{pmatrix}\\cdot \\frac{1}{2}\\begin{pmatrix}1 & 1\\\\ 1 & -1\\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix}1 & 5\\\\ 1 & -5\\end{pmatrix}\\begin{pmatrix}1 & 1\\\\ 1 & -1\\end{pmatrix}",
          },
          {
            title: "Final matrix & quick check",
            body: "Multiplying gives [[6,-4],[-4,6]] / 2 = [[3,-2],[-2,3]]. Sanity check: A_c·(1,1)ᵀ = (1,1)ᵀ = 1·(1,1)ᵀ ✓ and A_c·(1,-1)ᵀ = (5,-5)ᵀ = 5·(1,-1)ᵀ ✓.",
            math: "A_{\\mathcal{B}_c}^{\\mathcal{B}_c} = \\begin{pmatrix} 3 & -2 \\\\ -2 & 3 \\end{pmatrix}",
          },
        ]}
        answer={
          <MathTex tex="A_{\mathcal{B}_c}^{\mathcal{B}_c} = \begin{pmatrix} 3 & -2 \\ -2 & 3 \end{pmatrix}" />
        }
      />

      <WorkedProblem
        id="d5-listado-8b"
        source="TL Sheet #8b · C21 Two-Method Check"
        title="Different-space A' = D·A·C when V ≠ W (ℝ³ → ℝ²)"
        prompt={
          <>
            Let <MathTex tex="T : \mathbb{R}^3 \to \mathbb{R}^2" /> be{" "}
            <MathTex tex="T(a,b,c)^T = (2a+3b-c,\; 4b+5c)^T" />. Find{" "}
            <MathTex tex="A_{\mathcal{B}}^{\mathcal{C}}" /> for{" "}
            <MathTex tex="\mathcal{B} = \{(1,0,0),(1,1,0),(1,1,1)\}" /> and{" "}
            <MathTex tex="\mathcal{C} = \{(1,1),(0,1)\}" /> using{" "}
            <MathTex tex="A' = D \cdot A \cdot C" /> (and verify directly).
          </>
        }
        hint="Write the 2×3 standard matrix A first. Then C converts B → Bc (put B in columns) and D = (P_C^{Bc})⁻¹ converts Bc → C."
        steps={[
          {
            title: "Build A, C, and D",
            body: "Here dim V = 3 ≠ dim W = 2, so C is 3×3 and D is 2×2:",
            math: "A = \\begin{pmatrix}2 & 3 & -1\\\\ 0 & 4 & 5\\end{pmatrix},\\quad C = \\begin{pmatrix}1 & 1 & 1\\\\ 0 & 1 & 1\\\\ 0 & 0 & 1\\end{pmatrix},\\quad D = \\begin{pmatrix}1 & 0\\\\ 1 & 1\\end{pmatrix}^{-1} = \\begin{pmatrix}1 & 0\\\\ -1 & 1\\end{pmatrix}",
          },
          {
            title: "Multiply A' = D · A · C",
            body: "First compute AC, then left-multiply by D:",
            math: "AC = \\begin{pmatrix}2 & 5 & 4\\\\ 0 & 4 & 9\\end{pmatrix} \\implies D(AC) = \\begin{pmatrix}2 & 5 & 4\\\\ -2 & -1 & 5\\end{pmatrix}",
          },
          {
            title: "Direct evaluation sanity check",
            body: "T(1,0,0)=(2,0)=2(1,1)-2(0,1); T(1,1,0)=(5,4)=5(1,1)-1(0,1); T(1,1,1)=(4,9)=4(1,1)+5(0,1) ✓.",
          },
        ]}
        answer={
          <MathTex tex="A_{\mathcal{B}}^{\mathcal{C}} = \begin{pmatrix}2 & 5 & 4\\ -2 & -1 & 5\end{pmatrix}" />
        }
      />

      <WorkedProblem
        id="d5-c21-polyker"
        source="C21 · Slides 17–18"
        title="Kernel & image on polynomials (P²[x] → ℝ²)"
        prompt={
          <>
            Let <MathTex tex="T : \mathcal{P}_{\mathbb{R}}^2[x] \to \mathbb{R}^2" />{" "}
            be defined by <MathTex tex="T(ax^2 + bx + c) = (2a,\; b-c)" />. Find
            bases and dimensions of <MathTex tex="\ker(T)" /> and{" "}
            <MathTex tex="\operatorname{Im}(T)" />, and classify <MathTex tex="T" />.
          </>
        }
        hint="Set (2a, b-c) = (0,0) for the kernel, and evaluate T on the basis {x², x, 1} for the image."
        steps={[
          {
            title: "Find ker(T)",
            body: "2a = 0 ⇒ a = 0 and b - c = 0 ⇒ b = c. Every polynomial in ker(T) looks like b(x + 1):",
            math: "\\ker(T) = \\operatorname{span}\\{x + 1\\},\\qquad \\dim(\\ker T) = 1",
          },
          {
            title: "Find Im(T) and check Rank-Nullity",
            body: "Evaluate T on {x², x, 1}: T(x²)=(2,0), T(x)=(0,1), T(1)=(0,-1). Since (2,0) and (0,1) have det = 2 ≠ 0, they span all of ℝ²:",
            math: "\\operatorname{Im}(T) = \\mathbb{R}^2 \\;(\\dim = 2),\\qquad \\dim(\\mathcal{P}^2) = 3 = 1 + 2 \\;\\checkmark",
          },
        ]}
        answer={
          <>
            <MathTex tex="\mathcal{B}_{\ker T}=\{x+1\}" /> (dim 1),{" "}
            <MathTex tex="\operatorname{Im} T = \mathbb{R}^2" /> (dim 2).{" "}
            <strong>Surjective, not injective.</strong>
          </>
        }
      />

      <WorkedProblem
        id="d5-c22-1"
        source="C22 · Prob 1 (classic exam question)"
        title="Standard matrix, ker(F), Im(F), injective & surjective"
        prompt={
          <>
            Let <MathTex tex="F : \mathbb{R}^3 \to \mathbb{R}^2" /> be{" "}
            <MathTex tex="F(x,y,z) = (x+y,\; 2x-y+z)" />. Find: its standard
            matrix, a basis & dimension of <MathTex tex="\ker(F)" />, a basis &
            dimension of <MathTex tex="\operatorname{Im}(F)" />, and whether it
            is injective or surjective.
          </>
        }
        hint="A is 2×3. Since n = 3 > m = 2, you already know before starting that it CANNOT be injective."
        steps={[
          {
            title: "Standard matrix A (2×3)",
            body: "Collect coefficients of x, y, z by row (or images F(e₁)=(1,2), F(e₂)=(1,-1), F(e₃)=(0,1) by column):",
            math: "A = \\begin{pmatrix} 1 & 1 & 0 \\\\ 2 & -1 & 1 \\end{pmatrix}",
          },
          {
            title: "Basis & dimension of ker(F)",
            body: "Solve F(x,y,z) = (0,0): x + y = 0 ⇒ y = -x; plug into 2x - y + z = 0 ⇒ 3x + z = 0 ⇒ z = -3x.",
            math: "\\ker(F) = \\{x(1,-1,-3) : x \\in \\mathbb{R}\\} \\implies \\mathcal{B}_{\\ker(F)} = \\{(1,-1,-3)\\},\\quad \\dim\\ker(F) = 1",
          },
          {
            title: "Basis & dimension of Im(F)",
            body: "Im(F) is spanned by the columns (1,2), (1,-1), (0,1). Since det[[1,1],[2,-1]] = -3 ≠ 0, the first two are already l.i. in ℝ² ⇒ they span all of ℝ².",
            math: "\\operatorname{Im}(F) = \\mathbb{R}^2, \\qquad \\mathcal{B}_{\\operatorname{Im}(F)} = \\{(1,2),\\,(1,-1)\\}, \\qquad \\dim\\operatorname{Im}(F) = 2",
          },
          {
            title: "Classification & Rank-Nullity check",
            body: "Not injective because ker(F) ≠ {0}. Surjective because Im(F) = ℝ². Check: dim(ℝ³) = 3 = 1 + 2 ✓.",
          },
        ]}
        answer={
          <>
            <MathTex tex="\mathcal{B}_{\ker F}=\{(1,-1,-3)\}" /> (dim 1),{" "}
            <MathTex tex="\mathcal{B}_{\operatorname{Im} F}=\{(1,2),(1,-1)\}" />{" "}
            (dim 2). <strong>Not injective; surjective.</strong>
          </>
        }
      />

      <WorkedProblem
        id="d5-c22-4"
        source="C22 · Prob 4"
        title="Prove invertibility and compute the inverse map T⁻¹"
        prompt={
          <>
            Consider <MathTex tex="T : \mathbb{R}^3 \to \mathbb{R}^3" /> given
            by <MathTex tex="T(x,y,z) = (x+2y+z,\; 3x+y+2z,\; 3x+2y+2z)" />.
            Prove it is invertible and find both the matrix and explicit formula
            for <MathTex tex="T^{-1}" />.
          </>
        }
        hint="Write the standard matrix A, verify det(A) ≠ 0, and compute A⁻¹ via Gauss-Jordan [A | I] → [I | A⁻¹] or adjugate."
        steps={[
          {
            title: "Associated matrix A and its determinant",
            body: "The standard matrix of T is:",
            math: "A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 3 & 1 & 2 \\\\ 3 & 2 & 2 \\end{pmatrix} \\implies \\det(A) = 1(2-4) - 2(6-6) + 1(6-3) = -2 + 0 + 3 = 1 \\neq 0",
          },
          {
            title: "Invertibility conclusion",
            body: "Because det(A) = 1 ≠ 0, A is invertible and therefore T : ℝ³ → ℝ³ is bijective and invertible.",
          },
          {
            title: "Compute A⁻¹ = [T⁻¹]",
            body: "Using Gauss-Jordan or Adj(A)/det(A) (notice F₃ - F₂ immediately gives (0,1,0)!):",
            math: "[T^{-1}] = A^{-1} = \\begin{pmatrix} -2 & -2 & 3 \\\\ 0 & -1 & 1 \\\\ 3 & 4 & -5 \\end{pmatrix}",
          },
          {
            title: "Explicit formula for T⁻¹(x, y, z)",
            body: "Multiply A⁻¹ · (x, y, z)ᵀ:",
            math: "T^{-1}(x,y,z) = (-2x-2y+3z,\\; -y+z,\\; 3x+4y-5z)",
          },
        ]}
        answer={
          <>
            <MathTex tex="\det(A)=1\neq 0" /> (invertible) and{" "}
            <MathTex tex="T^{-1}(x,y,z)=(-2x-2y+3z,\; -y+z,\; 3x+4y-5z)" />.
          </>
        }
      />

      <BlockCheckpoint id="d5-4" />
    </>
  );
}
