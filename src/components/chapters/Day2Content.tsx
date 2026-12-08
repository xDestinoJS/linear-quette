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
import { BasisRankLab } from "@/components/playgrounds/BasisRankLab";

export function Day2Content() {
  return (
    <>
      <H2 id="1-what-linear-independence-actually-measures">1. What linear independence actually measures</H2>
      <P>
        A set of vectors <MathTex tex="\{v_1, \dots, v_k\}" /> is{" "}
        <strong className="font-medium text-[#1a1817]">
          <Term es="linealmente independiente (l.i.)">linearly independent</Term>
        </strong>{" "}
        when none of the vectors repeats what the others already do. That means
        the only way to combine them into zero is to set every weight to zero:
      </P>
      <MathTex tex="c_1 v_1 + c_2 v_2 + \cdots + c_k v_k = 0 \implies c_1 = c_2 = \cdots = c_k = 0" block />
      <P>
        If there is another way to cancel out to zero (where at least one{" "}
        <MathTex tex="c_i \neq 0" />), then you can solve for that vector in
        terms of the others. That makes the set{" "}
        <strong className="font-medium text-[#1a1817]">
          <Term es="linealmente dependiente (l.d.)">linearly dependent</Term>
        </strong>
        . Put the vectors side by side as columns of a matrix <MathTex tex="A" />{" "}
        to test this quickly:
      </P>

      <Callout variant="recipe" title="Fast exam shortcuts">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Same number of vectors as components</strong> (square{" "}
            <MathTex tex="n\times n" /> matrix): linearly independent{" "}
            <MathExplain id="iff">
              <MathTex tex="\iff" />
            </MathExplain>{" "}
            <MathExplain id="det-nonzero">
              <MathTex tex="\det(A) \neq 0" />
            </MathExplain>
            .
          </li>
          <li>
            <strong>Any shape</strong> (<MathTex tex="k" /> vectors): row-reduce{" "}
            <MathTex tex="A" /> by Gauss. Linearly independent{" "}
            <MathTex tex="\iff" />{" "}
            <MathExplain id="rank-rg">
              <MathTex tex="\operatorname{rg}(A) = k" />
            </MathExplain>
            , meaning its <Term es="rango">rank</Term> (count of surviving independent columns) equals{" "}
            <MathTex tex="k" /> so every column gets a{" "}
            <Term es="pivote">pivot</Term> (first non-zero entry leading a simplified row) and{" "}
            <MathTex tex="N(A)=\{0\}" />.
          </li>
          <li>
            <strong>Instant LD red flags (no math needed):</strong>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[14px]">
              <li>the zero vector is in the list,</li>
              <li>one vector is just a scaled copy of another, or</li>
              <li>
                you have more vectors than the space&apos;s dimension (
                <MathTex tex="k > \dim V" />).
              </li>
              <li>
                a subset of an <Term es="linealmente independiente (l.i.)">l.i.</Term>{" "}
                set is always l.i.; any superset containing an l.d. set is l.d.
              </li>
            </ul>
          </li>
          <li>
            <strong>Rouché–Frobenius link:</strong>{" "}
            <MathTex tex="Ax = b" /> has a solution iff{" "}
            <MathTex tex="\operatorname{rg}(A) = \operatorname{rg}(\bar{A})" />{" "}
            (augmenting by <MathTex tex="b" /> adds no new pivot).
          </li>
        </ul>
      </Callout>

      <BlockCheckpoint id="d2-1" />

      <BasisRankLab />
      <HandNote>
        ↑ Slide v₁ and v₂ until they line up: watch det(A) hit 0 and the whole plane collapse into a 1D line.
      </HandNote>

      <BlockCheckpoint id="d2-2" />

      <H2 id="2-basis-dimension-the-4-golden-shortcuts">2. Basis, dimension &amp; the 4 golden shortcuts</H2>
      <P>
        Think of a{" "}
        <strong className="font-medium text-[#1a1817]"><Term es="base">basis</Term></strong>{" "}
        <MathTex tex="\mathcal{B}" /> as the minimal toolkit you need to build an
        entire space. Officially, it is a{" "}
        <Term es="conjunto independiente maximal">maximal independent set</Term>{" "}
        (no duplicate tools) and a{" "}
        <Term es="conjunto generador minimal">minimal spanning set</Term>{" "}
        (reaches every vector). The{" "}
        <strong className="font-medium text-[#1a1817]">dimension</strong>{" "}
        <MathTex tex="\dim(V)" /> counts how many vectors sit in that toolkit.
        Watch out: <strong>order counts</strong>, so swapping{" "}
        <MathTex tex="\{1, x, x^2\}" /> into <MathTex tex="\{x^2, x, 1\}" />{" "}
        reverses every vector&apos;s coordinates.
      </P>

      <P>
        Before using any shortcut, count the dimension (the magic number{" "}
        <MathTex tex="n" />) of the space you&apos;re working in:
      </P>

      <div className="my-5 grid gap-2.5 sm:grid-cols-3 text-left text-[13px]">
        <div className="rounded-xl border border-[#eceae7] bg-[#faf9f8] p-3.5">
          <div className="font-mono text-[10.5px] uppercase tracking-wide text-[#8a847e]">
            Regular vectors
          </div>
          <div className="mt-1"><MathTex tex="\dim(\mathbb{R}^n) = n" /></div>
          <p className="mt-1.5 text-[12px] leading-snug text-[#635d58]">
            Just count the entries. <MathTex tex="\mathbb{R}^3" /> has dimension 3.
          </p>
        </div>
        <div className="rounded-xl border border-[#eceae7] bg-[#faf9f8] p-3.5">
          <div className="font-mono text-[10.5px] uppercase tracking-wide text-[#8a847e]">
            Matrices
          </div>
          <div className="mt-1"><MathTex tex="\dim(M_{m\times n}) = mn" /></div>
          <p className="mt-1.5 text-[12px] leading-snug text-[#635d58]">
            Multiply rows × cols. A <MathTex tex="2\times 3" /> matrix has 6 slots, so dim = 6.
          </p>
        </div>
        <div className="rounded-xl border border-[#eceae7] bg-[#faf9f8] p-3.5">
          <div className="font-mono text-[10.5px] uppercase tracking-wide text-[#8a847e]">
            Polynomials
          </div>
          <div className="mt-1"><MathTex tex="\dim(\mathcal{P}_{\mathbb{R}}^n) = n+1" /></div>
          <p className="mt-1.5 text-[12px] leading-snug text-[#635d58]">
            Highest power + 1 (for the constant). <MathTex tex="ax^2+bx+c" /> has dim = 3.
          </p>
        </div>
      </div>

      <Callout variant="theorem" title="The 4 Golden Shortcuts (The “Goldilocks” Rule)">
        <p className="mb-2.5 text-[14.5px]">
          Once you know the dimension is <MathTex tex="n" /> (say,{" "}
          <MathTex tex="n = 3" /> for <MathTex tex="\mathbb{R}^3" />), you can
          save half the work on exams:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Too few (<MathTex tex="< n" /> vectors):</strong> they can{" "}
            <em>never</em> span the whole space, because you do not have enough
            building blocks to reach every direction.
          </li>
          <li>
            <strong>Too many (<MathTex tex="> n" /> vectors):</strong> they
            must be <em>linearly dependent</em>, because at least one vector is
            a blend of the others.
          </li>
          <li>
            <strong>Just right (<MathTex tex="= n" /> vectors, 2-for-1 deal):</strong>{" "}
            if <MathTex tex="n" /> vectors are independent, they also span the
            space (so they form a basis). If <MathTex tex="n" /> vectors span,
            they are also independent (basis!). You only need to check{" "}
            <strong>one</strong> property.
          </li>
        </ul>
      </Callout>

      <Callout variant="ojo" title="2 True/False traps that catch almost everyone">
        <div className="space-y-3">
          <p>
            <strong>1) A set is NOT the same thing as its span:</strong> take
            all vectors in <MathTex tex="\mathbb{R}^3" /> with strictly positive
            numbers (<MathTex tex="x>0, y>0, z>0" />). That set is{" "}
            <strong>not a subspace</strong> because it misses{" "}
            <MathTex tex="(0,0,0)" /> and negatives. <em>However</em>, when you
            take its <MathTex tex="\operatorname{span}" />, you can multiply by
            negative scalars too: grab 3 independent positive vectors like{" "}
            <MathTex tex="(1,1,1), (2,1,1), (1,2,1)" /> and their combinations
            fill <strong>all of <MathTex tex="\mathbb{R}^3" /></strong>.
          </p>
          <p>
            <strong>2) All columns of a matrix vs. a basis of its column space:</strong>{" "}
            the combinations of vectors in <MathTex tex="A" /> form
            its <Term es="espacio columna">column space</Term>{" "}
            <MathTex tex="C(A)" /> (covered on Day 3). Look at{" "}
            <MathTex tex="A = \begin{pmatrix}1 & 2\\ 3 & 6\end{pmatrix}" />:
            column 2 is just <MathTex tex="2 \times" /> column 1. Both columns
            together span the exact same line <MathTex tex="C(A)" />. Yet they
            are <strong>not a basis</strong> because column 2 is a duplicate, so
            drop it and keep only the pivot column{" "}
            <MathTex tex="\begin{pmatrix}1\\ 3\end{pmatrix}" />.
          </p>
        </div>
      </Callout>

      <QuickCheck
        question={
          <>
            In <MathTex tex="\mathcal{P}_{\mathbb{R}}^2[x]" /> (polynomials of
            degree ≤ 2), you&apos;re given 3 polynomials and verify they are
            linearly independent. What can you conclude immediately?
          </>
        }
        options={[
          { label: "Nothing yet: you still have to prove they span all degree ≤ 2 polynomials." },
          { label: "They are automatically a basis of P²[x], because dim(P²[x]) = 3." },
          { label: "They must be l.d. because the max degree is 2." },
        ]}
        correctIndex={1}
        explanation={
          <>
            Watch out for the +1! The{" "}
            <Term es="base canónica">standard basis</Term> of{" "}
            <MathTex tex="\mathcal{P}_{\mathbb{R}}^2[x]" /> is{" "}
            <MathTex tex="\{x^2, x, 1\}" />, so its dimension is 3 (not 2). By
            the “just right” 2-for-1 rule, 3 independent vectors in a 3D space
            are automatically a basis.
          </>
        }
      />

      <H2 id="3-basis-extension-exam-problems">3. Basis extension &amp; exam problems</H2>
      <P>
        Sometimes an exam asks you to do a{" "}
        <Term es="ampliación de bases">basis extension</Term>, where you start
        with <MathTex tex="k" /> independent vectors and add more until they
        fill all of <MathTex tex="\mathbb{R}^n" />. Append simple standard
        vectors (<MathTex tex="e_1, e_2, \dots, e_n" />) one at a time, and
        verify that the <Term es="rango">rank</Term> goes up each time until you
        reach <MathTex tex="n" /> (or until the final square determinant is{" "}
        <MathTex tex="\neq 0" />).
      </P>

      <BlockCheckpoint id="d2-3" />

      <WorkedProblem
        id="d2-listado-1"
        source="EV Sheet · #1"
        title="Is B a basis of S? Find a basis and extend to ℝ⁴"
        prompt={
          <>
            Let <MathTex tex="S \subset \mathbb{R}^4" /> be the subspace spanned
            by{" "}
            <MathTex tex="\mathcal{B} = \{(-1,0,-1,1),\; (0,1,0,-1),\; (-1,1,-1,0)\}" />.
            Is <MathTex tex="\mathcal{B}" /> a basis of <MathTex tex="S" />? If
            not, find a basis of <MathTex tex="S" /> and extend it to a basis of{" "}
            <MathTex tex="\mathbb{R}^4" />.
          </>
        }
        hint="Add the first two vectors entry-by-entry before setting up a matrix, and compare the sum with the third vector."
        steps={[
          {
            title: "Check linear independence of B",
            body: "Notice immediately that v₁ + v₂ = (-1,0,-1,1) + (0,1,0,-1) = (-1,1,-1,0) = v₃. So v₃ is redundant ⇒ B is l.d. and NOT a basis of S.",
            math: "v_3 = v_1 + v_2 \\implies \\mathcal{B} \\text{ is l.d.}",
          },
          {
            title: "Keep an independent basis of S",
            body: "Drop the redundant vector v₃. The remaining two v₁=(-1,0,-1,1) and v₂=(0,1,0,-1) are not multiples of each other, so they are l.i. and span S:",
            math: "\\mathcal{B}_S = \\{(-1,0,-1,1),\\; (0,1,0,-1)\\}, \\qquad \\dim(S) = 2",
          },
          {
            title: "Extend to a basis of ℝ⁴",
            body: "We need 2 more vectors to hit rank 4. Try e₃=(0,0,1,0) and e₄=(0,0,0,1) as columns:",
            math: "\\det \\begin{pmatrix} -1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ -1 & 0 & 1 & 0 \\\\ 1 & -1 & 0 & 1 \\end{pmatrix} = (-1)(1)(1)(1) = -1 \\neq 0",
          },
        ]}
        answer={
          <>
            Not a basis of <MathTex tex="S" />. Basis of <MathTex tex="S" />:{" "}
            <MathTex tex="\{(-1,0,-1,1),(0,1,0,-1)\}" />. Extended to{" "}
            <MathTex tex="\mathbb{R}^4" />:{" "}
            <MathTex tex="\{(-1,0,-1,1),(0,1,0,-1),(0,0,1,0),(0,0,0,1)\}" />.
          </>
        }
      />

      <WorkedProblem
        id="d2-listado-2"
        source="EV Sheet · #2"
        title="Prove 4 vectors form a basis of ℝ⁴"
        prompt={
          <>
            Show that{" "}
            <MathTex tex="\mathcal{B} = \{(1,1,1,1),\; (1,1,1,0),\; (1,1,0,0),\; (1,0,0,0)\}" />{" "}
            forms a <Term es="base">basis</Term> of <MathTex tex="\mathbb{R}^4" />.
          </>
        }
        hint="Use the 4-vectors-in-ℝ⁴ shortcut: once you prove linear independence (4 pivots or nonzero determinant), spanning comes free."
        steps={[
          {
            title: "Count vectors against dim(ℝ⁴)",
            body: "We have 4 vectors inside ℝ⁴ (dim = 4), so proving linear independence automatically proves they span ℝ⁴.",
          },
          {
            title: "Put the vectors as columns and find det",
            body: "Put the 4 vectors into a 4×4 matrix and look at the anti-diagonal (all 1s above the anti-diagonal, 0s below):",
            math: "A = \\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & 1 & 1 & 0 \\\\ 1 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\end{pmatrix}",
          },
          {
            title: "Swap rows to make it lower-triangular",
            body: "Two row swaps (R₁↔R₄ and R₂↔R₃) put 1s along the main diagonal with 0s above, keeping the determinant sign positive (+1):",
            math: "\\det(A) = (+1)\\cdot 1\\cdot 1\\cdot 1\\cdot 1 = 1 \\neq 0 \\implies 4\\text{ pivots (l.i.)}",
          },
        ]}
        answer={
          <>
            Since <MathTex tex="\det(A) = 1 \neq 0" />, the 4 vectors are l.i. in{" "}
            <MathTex tex="\mathbb{R}^4" />, hence a{" "}
            <strong>basis of <MathTex tex="\mathbb{R}^4" /></strong>.
          </>
        }
      />

      <WorkedProblem
        id="d2-listado-3a"
        source="EV Sheet · #3a"
        title="4 vectors in ℝ³ + implicit equation of span"
        prompt={
          <>
            Test linear independence, find a basis of the{" "}
            <Term es="subespacio generado">span</Term>, compute its dimension,
            and write the <strong>cartesian equation</strong> of{" "}
            <MathTex tex="S = \operatorname{span}\{(1,1,1),\; (1,3,2),\; (1,-1,0),\; (3,5,4)\}" />.
          </>
        }
        hint="4 vectors in ℝ³ can never be l.i. Row-reduce them in an augmented matrix (A | x,y,z) to extract the basis and the implicit plane equation."
        steps={[
          {
            title: "Spot LD immediately (4 > 3)",
            body: "We have 4 vectors inside 3D space (dim = 3), so they must be linearly dependent without doing any algebra.",
          },
          {
            title: "Row-reduce columns with target (x, y, z) on the right",
            body: "Write the 4 vectors as columns and track what keeps (x, y, z) consistent:",
            math: "\\left(\\begin{array}{cccc|c} 1 & 1 & 1 & 3 & x \\\\ 1 & 3 & -1 & 5 & y \\\\ 1 & 2 & 0 & 4 & z \\end{array}\\right) \\xrightarrow{R_2-R_1,\\;R_3-R_1} \\left(\\begin{array}{cccc|c} 1 & 1 & 1 & 3 & x \\\\ 0 & 2 & -2 & 2 & y-x \\\\ 0 & 1 & -1 & 1 & z-x \\end{array}\\right)",
          },
          {
            title: "Eliminate the last row for the cartesian equation",
            body: "Take R₃ − ½R₂ to clear row 3 on the left. For (x,y,z) to stay in the span, the right side must also equal 0:",
            math: "(z - x) - \\tfrac{1}{2}(y - x) = 0 \\iff x + y - 2z = 0",
          },
        ]}
        answer={
          <>
            <strong>L.d.</strong> (<MathTex tex="4 > 3" />). Basis{" "}
            <MathTex tex="\{(1,1,1),(1,3,2)\}" />, <MathTex tex="\dim(S)=2" />,
            cartesian equation <MathTex tex="x + y - 2z = 0" />.
          </>
        }
      />

      <WorkedProblem
        id="d2-listado-3bc"
        source="EV Sheet · #3b & #3c"
        title="Independence, span & dimension in matrices and polynomials"
        prompt={
          <>
            Check whether each set is linearly independent, find its span, and compute its dimension:
            <div className="mt-2 space-y-1.5">
              <div>
                <strong>b)</strong>{" "}
                <MathTex tex="\mathcal{B} = \left\{\begin{pmatrix}2 & 1\\ 0 & 0\end{pmatrix},\; \begin{pmatrix}0 & 0\\ 2 & 1\end{pmatrix},\; \begin{pmatrix}3 & -1\\ 0 & 0\end{pmatrix}\right\} \subset M_{2\times 2}(\mathbb{R})" />
              </div>
              <div>
                <strong>c)</strong>{" "}
                <MathTex tex="\mathcal{B} = \{1-x,\; 2-x^2,\; x+x^2\} \subset \mathcal{P}_{\mathbb{R}}^2[x]" />
              </div>
            </div>
          </>
        }
        hint="Flatten each 2×2 matrix into a column of ℝ⁴ (row-by-row) and each polynomial into ℝ³ using {x², x, 1}."
        steps={[
          {
            title: "Part b): Matrices in ℝ⁴",
            body: "Flatten (a, b, c, d) into columns: (2,1,0,0), (0,0,2,1), (3,-1,0,0). For the 1st and 3rd matrices, det[[2,3],[1,-1]] = -5 ≠ 0, and the 2nd lives solely in the bottom row (c,d) where the other two have zeros. All 3 are l.i.!",
            math: "\\text{Span: } \\left\\{\\begin{pmatrix} a & b \\\\ 2t & t \\end{pmatrix} : a,b,t \\in \\mathbb{R}\\right\\}, \\quad \\dim = 3",
          },
          {
            title: "Part c): Polynomials in {x², x, 1}",
            body: "Write coefficients as columns: 1-x → (0,-1,1), 2-x² → (-1,0,2), x+x² → (1,1,0). Compute the determinant:",
            math: "\\det \\begin{pmatrix} 0 & -1 & 1 \\\\ -1 & 0 & 1 \\\\ 1 & 2 & 0 \\end{pmatrix} = -(-1)(0-1) + 1(-2-0) = -1 - 2 = -3 \\neq 0",
          },
          {
            title: "Conclusion for part c)",
            body: "3 linearly independent polynomials in a 3D space form a full basis of P²[x].",
          },
        ]}
        answer={
          <>
            <strong>b)</strong> L.i., <MathTex tex="\dim = 3" />, matrices whose
            bottom row satisfies <MathTex tex="a_{21} = 2a_{22}" />.{" "}
            <strong>c)</strong> L.i., spans all of{" "}
            <MathTex tex="\mathcal{P}_{\mathbb{R}}^2[x]" />,{" "}
            <MathTex tex="\dim = 3" />.
          </>
        }
      />

      <WorkedProblem
        id="d2-c16-2"
        source="C16 · Prob 2"
        title="Columns of an upper-triangular matrix U"
        prompt={
          <>
            Prove that if <MathTex tex="a=0" />, <MathTex tex="d=0" />, or{" "}
            <MathTex tex="f=0" />, the columns of{" "}
            <MathTex tex="U = \begin{pmatrix}a & b & c\\ 0 & d & e\\ 0 & 0 & f\end{pmatrix}" />{" "}
            are linearly dependent. Conversely, if{" "}
            <MathTex tex="a,d,f \neq 0" />, show they are linearly independent.
          </>
        }
        hint="Use the determinant of an upper-triangular matrix (product of diagonal entries) or back-substitute Ux = 0."
        steps={[
          {
            title: "Case a = 0, d = 0, or f = 0",
            body: "For any triangular matrix, det(U) = a·d·f. If any diagonal entry is 0, det(U) = 0, so rank(U) ≤ 2 < 3 and Ux = 0 has infinitely many solutions ⇒ columns are l.d.",
            math: "\\det(U) = a \\cdot d \\cdot f = 0 \\implies \\text{columns are l.d.}",
          },
          {
            title: "Case a ≠ 0, d ≠ 0, and f ≠ 0",
            body: "Solve Ux = 0 from bottom up: f·x₃ = 0 ⇒ x₃ = 0; d·x₂ + e·0 = 0 ⇒ x₂ = 0; a·x₁ = 0 ⇒ x₁ = 0. Only the trivial solution exists ⇒ columns are l.i.",
          },
        ]}
        answer={
          <>
            Since <MathTex tex="\det(U)=adf" />, the columns of{" "}
            <MathTex tex="U" /> are l.i. iff{" "}
            <MathTex tex="a \neq 0,\; d \neq 0,\; f \neq 0" />.
          </>
        }
      />

      <BlockCheckpoint id="d2-4" />
    </>
  );
}
