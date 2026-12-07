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
import { SubspaceSpanLab } from "@/components/playgrounds/SubspaceSpanLab";

export function Day1Content() {
  return (
    <>
      <H2 id="1-the-big-idea-not-just-arrows-in">1. What counts as a “vector” in this course?</H2>
      <P>
        A <strong className="font-medium text-[#1a1817]">vector space</strong>{" "}
        is a collection of objects that you can <strong>add together</strong> and{" "}
        <strong>scale by real numbers</strong> (
        <MathExplain id="k-equals-r">
          <MathTex tex="K = \mathbb{R}" />
        </MathExplain>
        ) without ever leaving the collection. In this course, a “vector” can
        be more than an arrow on a graph. On Taller 3, you will work with four
        concrete{" "}
        <Term es="espacios vectoriales">vector spaces</Term> (click any
        highlighted symbol for a quick visual):
      </P>

      <ul className="my-4 space-y-2.5 pl-1 text-[15.5px] leading-[1.7] text-[#635d58]">
        <li className="flex items-start gap-2.5">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA580C]" />
          <span>
            <strong className="font-medium text-[#1a1817]">Tuples</strong>{" "}
            <MathExplain id="rn-tuples">
              <MathTex tex="\mathbb{R}^n" />
            </MathExplain>
            {" "}— ordered lists of <MathTex tex="n" /> real numbers like{" "}
            <MathTex tex="(x, y, z)" />. Zero vector: <MathTex tex="(0, \dots, 0)" />.
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA580C]" />
          <span>
            <strong className="font-medium text-[#1a1817]">Matrices</strong>{" "}
            <MathExplain id="matrices-mn">
              <MathTex tex="M_{m\times n}(\mathbb{R})" />
            </MathExplain>
            {" "}— grids with <MathTex tex="m" /> rows and <MathTex tex="n" /> columns.
            Zero vector: the all-zero matrix.
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA580C]" />
          <span>
            <strong className="font-medium text-[#1a1817]">Polynomials of degree ≤ n</strong>{" "}
            <MathExplain id="polynomials-pn">
              <MathTex tex="\mathcal{P}_{\mathbb{R}}^n[t]" />
            </MathExplain>
            {" "}— expressions like <MathTex tex="at^2 + bt + c" />. Zero vector:{" "}
            <MathTex tex="0t^2 + 0t + 0" />.
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA580C]" />
          <span>
            <strong className="font-medium text-[#1a1817]">The trivial space</strong>{" "}
            <MathExplain id="trivial-space">
              <MathTex tex="\{0\}" />
            </MathExplain>
            {" "}— contains only the{" "}
            <Term es="vector nulo">zero vector</Term> (dimension 0).
          </span>
        </li>
      </ul>

      <P>
        The habit that saves most exam time is simple:{" "}
        <strong className="font-medium text-[#1a1817]">
          always identify what the zero vector looks like in your space first
        </strong>
        .
      </P>

      <H2 id="2-the-fast-3-step-subspace-test">2. The 3-step subspace test</H2>
      <P>
        A <strong className="font-medium text-[#1a1817]"><Term es="subespacio vectorial">subspace</Term></strong>{" "}
        is a smaller vector space living inside a bigger one. Picture a flat
        sheet of paper that passes through the origin inside 3D space. If you
        pick vectors on that sheet, add them together, or stretch and flip
        them, the result never leaves the sheet.
      </P>
      <P>
        To prove a smaller set{" "}
        <MathExplain id="w-subset-v">
          <MathTex tex="W \subset V" />
        </MathExplain>{" "}
        is a subspace, you do not have to re-check all 8 arithmetic rules,
        because those rules already hold inside <MathTex tex="V" />. You only
        check these 3 things:
      </P>

      <Callout variant="recipe" title="The 3-step subspace test">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            <strong>Has zero (always check first):</strong> check that{" "}
            <MathTex tex="0_V \in W" />. If zero is missing, you can stop right
            away because <MathTex tex="W" /> cannot be a subspace.
          </li>
          <li>
            <strong>Stays inside when you add:</strong> pick any two vectors{" "}
            <MathTex tex="u, v \in W" /> and check that{" "}
            <MathTex tex="u + v" /> is still in <MathTex tex="W" />.
          </li>
          <li>
            <strong>
              Stays inside when you{" "}
              <Term es="multiplicación por un escalar">scale</Term>:
            </strong>{" "}
            pick any <MathTex tex="u \in W" /> and any real number{" "}
            <MathTex tex="\alpha \in \mathbb{R}" />, and check that{" "}
            <MathTex tex="\alpha u" /> is still in <MathTex tex="W" />.
          </li>
        </ol>
      </Callout>

      <Callout variant="ojo" title="The 3 classic counterexamples that always fail">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Nonzero constants in equations:</strong>{" "}
            <MathTex tex="x + y = 2" /> or <MathTex tex="x = y + 1" /> → fails{" "}
            <MathTex tex="0 \in S" /> immediately (plugging in{" "}
            <MathTex tex="0,0" /> gives <MathTex tex="0 = 2" />).
          </li>
          <li>
            <strong>Matrices with fixed nonzero entries:</strong>{" "}
            <Term es="matrices triangulares inferiores">lower-triangular matrices</Term>{" "}
            like <MathTex tex="\begin{pmatrix}1 & 0\\ a & 1\end{pmatrix}" /> →
            misses the zero matrix, and adding two of them turns the diagonal
            into 2s instead of 1s.
          </li>
          <li>
            <strong>Inequalities / sign restrictions:</strong> strictly positive
            components <MathTex tex="x>0, y>0, z>0" /> → fails{" "}
            <MathTex tex="0 \in S" /> and breaks as soon as you scale by{" "}
            <MathTex tex="\alpha = -1" />.
          </li>
        </ul>
      </Callout>

      <BlockCheckpoint id="d1-1" />

      <SubspaceSpanLab />
      <HandNote>
        ↑ Visual shortcut: in ℝ² or ℝ³, every subspace passes through the origin (0,0). Spot a “+1” or “= 2”? Not a subspace.
      </HandNote>

      <QuickCheck
        question={
          <>
            Which of these subsets of <MathTex tex="M_{2\times 2}(\mathbb{R})" />{" "}
            <strong>IS</strong> a valid{" "}
            <Term es="subespacio vectorial">subspace</Term>?
          </>
        }
        options={[
          { label: <MathTex tex="S_1 = \left\{\begin{pmatrix} a & b \\ c & d \end{pmatrix} : a + d = 0\right\} \text{ (diagonal adds to 0)}" /> },
          { label: <MathTex tex="S_2 = \left\{\begin{pmatrix} 1 & 0 \\ a & 1 \end{pmatrix} : a \in \mathbb{R}\right\}" /> },
          { label: <MathTex tex="S_3 = \left\{\begin{pmatrix} a & b \\ c & d \end{pmatrix} : \det = 1\right\}" /> },
        ]}
        correctIndex={0}
        explanation={
          <>
            In <MathTex tex="S_1" />, <MathTex tex="a_{11} = -a_{22}" /> has no
            leftover constant (it equals 0): the zero matrix works (
            <MathTex tex="0=-0" />), adding two keeps{" "}
            <MathTex tex="a_1+a_2=-(d_1+d_2)" />, and scaling keeps{" "}
            <MathTex tex="\alpha a = -(\alpha d)" />. Neither{" "}
            <MathTex tex="S_2" /> nor <MathTex tex="S_3" /> even includes the
            zero matrix.
          </>
        }
      />

      <BlockCheckpoint id="d1-2" />

      <H2 id="3-linear-combinations-span">3. Building vectors &amp; span (Linear combinations)</H2>
      <P>
        A <strong className="font-medium text-[#1a1817]"><Term es="combinación lineal">linear combination</Term></strong>{" "}
        is a recipe made from starting vectors. You multiply each starting
        vector <MathTex tex="v_1, \dots, v_k" /> by some real number{" "}
        <MathTex tex="c_1, \dots, c_k" /> and add them up to build a target
        vector <MathTex tex="u" />:
      </P>
      <MathTex tex="c_1 v_1 + c_2 v_2 + \cdots + c_k v_k = u" block />
      <P>
        When numbers get messy, you cannot guess those weights{" "}
        <MathTex tex="c_1, \dots, c_k" /> in your head. So you turn the
        equation into a{" "}
        <Term es="sistema de ecuaciones lineales (SEL)">system of equations</Term>{" "}
        and run <Term es="eliminación gaussiana">Gaussian elimination</Term>. If
        you find at least one solution, the system is{" "}
        <Term es="compatible">consistent</Term>, which means you can build{" "}
        <MathTex tex="u" />. If row reduction hits a contradiction (like{" "}
        <MathTex tex="0 = 5" />), it is <Term es="incompatible">inconsistent</Term>,
        which means <MathTex tex="u" /> is out of reach.
      </P>
      <P>
        The set of <em>all</em> vectors you can build out of{" "}
        <MathTex tex="v_1, \dots, v_k" /> is called their{" "}
        <strong className="font-medium text-[#1a1817]">
          <Term es="subespacio generado">span</Term>
        </strong>
        , written{" "}
        <MathExplain id="span">
          <MathTex tex="\operatorname{span}\{v_1, \dots, v_k\}" />
        </MathExplain>
        . The span of any list of vectors always forms a valid subspace: setting
        all weights to 0 gives you the zero vector, and adding or scaling two
        recipes gives you another recipe using the same starting vectors.
      </P>

      <BlockCheckpoint id="d1-3" />

      <H2>4. Key class problems (pen & paper)</H2>
      <P>
        Try each problem on paper for 3 minutes before revealing the steps. These
        are the exact ones Prof. León flagged for Taller practice in C12, C14,
        and the EV Sheet.
      </P>

      <WorkedProblem
        id="d1-c12-1b-2d"
        source="C12 & C14 · Taller"
        title="Matrix subspaces (triangular with 1s vs. parametric)"
        prompt={
          <>
            Determine whether each set is a{" "}
            <Term es="subespacio vectorial">subspace</Term>:
            <div className="mt-2 space-y-1.5">
              <div>
                <strong>a)</strong> All <MathTex tex="3\times 3" /> matrices of
                the form{" "}
                <MathTex tex="\begin{pmatrix}1 & 0 & 0\\ a & 1 & 0\\ b & c & 1\end{pmatrix}" />.
              </div>
              <div>
                <strong>b)</strong>{" "}
                <MathTex tex="\mathbb{S} = \left\{\begin{pmatrix} a & 2a & 0 \\ 0 & a & 2a \end{pmatrix} : a \in \mathbb{R}\right\} \subset M_{2\times 3}(\mathbb{R})" />.
              </div>
            </div>
          </>
        }
        hint="Always check first whether setting a = b = c = 0 produces the zero matrix."
        steps={[
          {
            title: "Check part a)",
            body: "Setting a = b = c = 0 gives the identity matrix I₃, NOT the zero matrix. Adding two matrices also turns the diagonal into (2, 2, 2) ≠ (1, 1, 1).",
            math: "\\begin{pmatrix}1 & 0 & 0\\\\ a & 1 & 0\\\\ b & c & 1\\end{pmatrix} + \\begin{pmatrix}1 & 0 & 0\\\\ a' & 1 & 0\\\\ b' & c' & 1\\end{pmatrix} = \\begin{pmatrix}2 & 0 & 0\\\\ a+a' & 2 & 0\\\\ b+b' & c+c' & 2\\end{pmatrix} \\notin S",
          },
          {
            title: "Check part b)",
            body: "Factor out the parameter a — every matrix in S is a scalar multiple of one fixed matrix:",
            math: "A(a) = a \\begin{pmatrix} 1 & 2 & 0 \\\\ 0 & 1 & 2 \\end{pmatrix} \\implies S = \\operatorname{span}\\left\\{\\begin{pmatrix}1 & 2 & 0\\\\ 0 & 1 & 2\\end{pmatrix}\\right\\}",
          },
          {
            title: "Verify the 3 subspace conditions in b)",
            body: "1) a = 0 gives the zero matrix ∈ S. 2) A(a₁) + A(a₂) = A(a₁ + a₂) ∈ S. 3) α·A(a) = A(αa) ∈ S.",
          },
        ]}
        answer={
          <>
            <strong>a) Not a subspace</strong> (fails zero, addition & scaling).{" "}
            <strong>b) Subspace</strong> (dimension 1).
          </>
        }
      />

      <WorkedProblem
        id="d1-c12-6"
        source="C12 Prob 6 · C14 Prob 4"
        title="Linear combination in polynomials P₃[t]"
        prompt={
          <>
            Determine which of the following polynomials is a{" "}
            <Term es="combinación lineal">linear combination</Term> of{" "}
            <MathTex tex="\{t^3+t^2,\; t^3+t,\; t^2+t\}" />:
            <div className="mt-1.5">
              <strong>a)</strong> <MathTex tex="t^3 + t^2 + t" />{" "}
              &nbsp;&nbsp;|&nbsp;&nbsp; <strong>b)</strong>{" "}
              <MathTex tex="2t^2 + 1" />
            </div>
          </>
        }
        hint="Match coefficients power-by-power: t³, t², t, and the constant term."
        steps={[
          {
            title: "Set up a mix of the three polynomials",
            body: "We want numbers c₁, c₂, c₃ so that c₁(t³+t²) + c₂(t³+t) + c₃(t²+t) matches the target:",
            math: "(c_1 + c_2)t^3 + (c_1 + c_3)t^2 + (c_2 + c_3)t + 0 = p(t)",
          },
          {
            title: "Part a): p(t) = t³ + t² + t",
            body: "Match the numbers in front of t³, t², t: c₁+c₂=1, c₁+c₃=1, c₂+c₃=1. Add all three equations: 2(c₁+c₂+c₃)=3 ⇒ c₁+c₂+c₃ = 3/2.",
            math: "c_1 = \\tfrac{1}{2},\\quad c_2 = \\tfrac{1}{2},\\quad c_3 = \\tfrac{1}{2}",
          },
          {
            title: "Part b): p(t) = 2t² + 1",
            body: "Look at the constant term: none of the three generators has a constant term (all have 0), so no linear combination can ever produce “+1”.",
            math: "0 = 1 \\quad (\\text{contradiction} \\Rightarrow \\text{inconsistent system})",
          },
        ]}
        answer={
          <>
            <strong>a) YES</strong> with{" "}
            <MathTex tex="c_1=c_2=c_3=\tfrac{1}{2}" />. <strong>b) NO</strong>{" "}
            (impossible constant term).
          </>
        }
      />

      <WorkedProblem
        id="d1-listado-4"
        source="EV Sheet · #4"
        title="Plane subspace S in ℝ³ and complementary subspace Q"
        prompt={
          <>
            Let <MathTex tex="S = \{(x,y,z) \in \mathbb{R}^3 \mid x - y + z = 0\}" />.
            <div className="mt-1.5 space-y-1">
              <div>
                <strong>a)</strong> Prove <MathTex tex="S" /> is a subspace of{" "}
                <MathTex tex="\mathbb{R}^3" /> and find a{" "}
                <Term es="base">basis</Term> for <MathTex tex="S" />.
              </div>
              <div>
                <strong>b)</strong> Find a subspace <MathTex tex="Q" /> of{" "}
                <MathTex tex="\mathbb{R}^3" /> such that{" "}
                <MathTex tex="S + Q = \mathbb{R}^3" />. Is it unique?
              </div>
            </div>
          </>
        }
        hint="Solve for one variable (y = x + z) to extract basis vectors of S. For Q, just pick any vector NOT on the plane S."
        steps={[
          {
            title: "Prove S is a subspace",
            body: "1) (0,0,0) satisfies 0 - 0 + 0 = 0. 2) If u, v ∈ S then (x₁+x₂)-(y₁+y₂)+(z₁+z₂) = (x₁-y₁+z₁)+(x₂-y₂+z₂) = 0+0 = 0. 3) αx - αy + αz = α(x-y+z) = 0.",
          },
          {
            title: "Find a basis of S",
            body: "Solve y = x + z with free variables x, z ∈ ℝ:",
            math: "(x, y, z) = (x, x+z, z) = x(1,1,0) + z(0,1,1) \\implies \\mathcal{B}_S = \\{(1,1,0),\\,(0,1,1)\\}",
          },
          {
            title: "Build Q such that S + Q = ℝ³",
            body: "Since dim(S) = 2, pick any vector w ∉ S (failing x - y + z = 0), e.g. w = (1,0,0) (since 1 - 0 + 0 = 1 ≠ 0), and set Q = span{(1,0,0)}. The 3 vectors {(1,1,0), (0,1,1), (1,0,0)} have det = -1 ≠ 0, so they span ℝ³.",
            math: "Q = \\operatorname{span}\\{(1,0,0)\\} = \\{(t,0,0) : t \\in \\mathbb{R}\\}",
          },
          {
            title: "Is Q unique?",
            body: "NO — any line not lying inside plane S (such as span{(0,1,0)} or span{(0,0,1)}) works for S ⊕ Q = ℝ³, and even a different plane or Q = ℝ³ works for S + Q = ℝ³.",
          },
        ]}
        answer={
          <>
            <MathTex tex="\mathcal{B}_S = \{(1,1,0),(0,1,1)\}" />,{" "}
            <MathTex tex="Q = \operatorname{span}\{(1,0,0)\}" /> (and{" "}
            <strong>not unique</strong>).
          </>
        }
      />

      <BlockCheckpoint id="d1-4" />
    </>
  );
}
