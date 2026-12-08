"use client";

import React from "react";
import { MathTex } from "@/components/Math";
import { MathExplain } from "@/components/MathExplain";
import { Term } from "@/components/Term";
import {
  AlgebraStack,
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
            : ordered lists of <MathTex tex="n" /> real numbers such as{" "}
            <MathTex tex="(1, -2, 5)" /> in <MathTex tex="\mathbb{R}^3" />. Zero vector:{" "}
            <MathTex tex="(0, \dots, 0)" />.
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA580C]" />
          <span>
            <strong className="font-medium text-[#1a1817]">Matrices</strong>{" "}
            <MathExplain id="matrices-mn">
              <MathTex tex="M_{m\times n}(\mathbb{R})" />
            </MathExplain>
            : rectangular <MathTex tex="m" />-by-<MathTex tex="n" /> grids like{" "}
            <MathTex tex="\begin{pmatrix}1 & 2\\ 0 & -3\end{pmatrix}" /> in{" "}
            <MathTex tex="M_{2\times 2}(\mathbb{R})" />. Zero vector: the all-zero grid.
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA580C]" />
          <span>
            <strong className="font-medium text-[#1a1817]">Polynomials of degree ≤ n</strong>{" "}
            <MathExplain id="polynomials-pn">
              <MathTex tex="\mathcal{P}_{\mathbb{R}}^n[t]" />
            </MathExplain>
            : expressions such as <MathTex tex="3t^2 - 2t + 5" /> in{" "}
            <MathTex tex="\mathcal{P}_{\mathbb{R}}^2[t]" />. Zero vector:{" "}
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
            : contains only the <Term es="vector nulo">zero vector</Term> (dimension 0).
          </span>
        </li>
      </ul>

      <P>
        One habit saves the most exam time:{" "}
        <strong className="font-medium text-[#1a1817]">
          always identify what the zero vector looks like in your space first
        </strong>
        .
      </P>

      <H2 id="2-the-fast-3-step-subspace-test">2. The 3-step subspace test</H2>
      <P>
        A <strong className="font-medium text-[#1a1817]"><Term es="subespacio vectorial">subspace</Term></strong>{" "}
        is a smaller vector space living inside a bigger one, such as a flat
        plane through the origin inside 3D space. Pick any vectors on that
        plane, add them, or stretch and flip them, and the result stays on the
        same plane.
      </P>

      <div className="my-5 rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4">
        <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#7c7670]">
          Visual contrast · Subspace vs. non-subspace in ℝ²
        </div>
        <svg viewBox="0 0 600 165" className="w-full max-w-[580px] mx-auto block" role="img" aria-label="Line y=2x passes through (0,0) as a valid subspace, x+y=2 misses (0,0), and x>0,y>0 breaks on negative scaling">
          {/* Axes */}
          <line x1="20" y1="115" x2="290" y2="115" stroke="#c8c3bd" strokeWidth="1.2" />
          <line x1="120" y1="14" x2="120" y2="152" stroke="#c8c3bd" strokeWidth="1.2" />
          {/* Valid line y = 2x through origin (120,115) */}
          <line x1="78" y1="150" x2="168" y2="18" stroke="#059669" strokeWidth="2.4" />
          <circle cx="120" cy="115" r="4" fill="#059669" />
          <text x="174" y="30" fontSize="11" fontWeight="700" fill="#047857" fontFamily="monospace">y = 2x (passes (0,0))</text>
          {/* Misses origin x + y = 2 */}
          <line x1="88" y1="22" x2="245" y2="145" stroke="#dc2626" strokeWidth="2" strokeDasharray="5 4" />
          <text x="200" y="103" fontSize="11" fontWeight="600" fill="#be123c" fontFamily="monospace">x + y = 2 (misses 0)</text>

          {/* Right panel: first quadrant x>0, y>0 */}
          <line x1="330" y1="115" x2="580" y2="115" stroke="#c8c3bd" strokeWidth="1.2" />
          <line x1="440" y1="14" x2="440" y2="152" stroke="#c8c3bd" strokeWidth="1.2" />
          <rect x="440" y="20" width="130" height="95" fill="#f59e0b" fillOpacity="0.12" stroke="#d97706" strokeDasharray="4 3" />
          <circle cx="485" cy="70" r="3.5" fill="#d97706" />
          <line x1="440" y1="115" x2="485" y2="70" stroke="#d97706" strokeWidth="2" />
          <line x1="440" y1="115" x2="405" y2="150" stroke="#dc2626" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="405" cy="150" r="3.5" fill="#dc2626" />
          <text x="505" y="42" fontSize="10.5" fontWeight="700" fill="#b45309" fontFamily="monospace">x&gt;0, y&gt;0</text>
          <text x="336" y="148" fontSize="10.5" fontWeight="600" fill="#be123c" fontFamily="monospace">-1·u exits</text>
        </svg>
        <div className="mt-2 flex flex-wrap gap-3 text-[12px] text-[#544f4b]">
          <span><span className="font-semibold text-emerald-700">● y = 2x:</span> hits (0,0), closed</span>
          <span><span className="font-semibold text-rose-700">● x + y = 2:</span> misses (0,0)</span>
          <span><span className="font-semibold text-amber-700">● x &gt; 0, y &gt; 0:</span> -1·u breaks scaling</span>
        </div>
      </div>
      <P>
        To prove a smaller set{" "}
        <MathExplain id="w-subset-v">
          <MathTex tex="W \subset V" />
        </MathExplain>{" "}
        is a subspace, you do not have to re-check all 8 arithmetic rules,
        because those rules already hold inside <MathTex tex="V" />. You only
        check these 3 things:
      </P>

      <Callout variant="recipe" title="The 3-step subspace test (or compact 2-step form)">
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
        <p className="mt-2.5 text-[13.5px] text-[#5c5651]">
          Lecture slides (C11/C13) also merge steps 2 and 3 into one check:{" "}
          <MathTex tex="0_V \in W" /> and{" "}
          <MathTex tex="\alpha u + \beta v \in W" /> for all{" "}
          <MathTex tex="\alpha,\beta \in \mathbb{R}" />.
        </p>
      </Callout>

      <Callout variant="ojo" title="The 4 classic subspace traps that always fail">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Nonzero constants or fixed matrix entries:</strong>{" "}
            <MathTex tex="x + y = 2" />, <MathTex tex="x = y + 1" />, or{" "}
            <Term es="matrices triangulares inferiores">lower-triangular matrices</Term>{" "}
            with 1s on the diagonal fail <MathTex tex="0 \in S" /> at once (adding two also turns 1s into 2s).
          </li>
          <li>
            <strong>Quadrant signs (<MathTex tex="x \ge 0, y \ge 0" />):</strong>{" "}
            non-strict inequalities hold zero and pass addition, then fail as soon
            as you scale by <MathTex tex="\alpha = -1" />. (Strict{" "}
            <MathTex tex="x > 0" /> fails zero right away.)
          </li>
          <li>
            <strong>Exact degree <MathTex tex="n" /> polynomials (<MathTex tex="\mathbb{P}_{\mathbb{R}}^{n*}[x]" />):</strong>{" "}
            multiplying a degree-<MathTex tex="n" /> polynomial by{" "}
            <MathTex tex="0" /> gives <MathTex tex="0" />, which loses degree{" "}
            <MathTex tex="n" />. Always use degree{" "}
            <MathTex tex="\le n" /> (<MathTex tex="\mathbb{P}_{\mathbb{R}}^n[x]" />).
          </li>
          <li>
            <strong>Product-zero or <MathTex tex="\det(A)=0" /> traps:</strong>{" "}
            sets like <MathTex tex="\{x_1 x_2 x_3 = 0\}" /> or{" "}
            <MathTex tex="\{\det A = 0\}" /> pass zero and scaling, then break
            on sums: adding two rank-1 matrices can give <MathTex tex="I_2" />{" "}
            (det 1), and (1,0,0) + (0,1,1) lands at (1,1,1).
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
        Take two starting vectors in <MathTex tex="\mathbb{R}^3" />,{" "}
        <MathTex tex="v_1 = (1, 2, 1)" /> and <MathTex tex="v_2 = (0, 1, 2)" />.
        Scaling <MathTex tex="v_1" /> by 2 and <MathTex tex="v_2" /> by 1 and
        adding gives <MathTex tex="(2, 5, 4)" />. A{" "}
        <strong className="font-medium text-[#1a1817]">
          <Term es="combinación lineal">linear combination</Term>
        </strong>{" "}
        is any target <MathTex tex="u" /> built by scaling starting vectors by
        numbers <MathTex tex="c_1, \dots, c_k" /> and adding them up:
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
        </strong>{" "}
        (the full reach bridged by those starting blocks), written{" "}
        <MathExplain id="span">
          <MathTex tex="\operatorname{span}\{v_1, \dots, v_k\}" />
        </MathExplain>
        . Setting all weights to 0 puts the zero vector inside the span. Adding
        or scaling two combinations produces another valid combination of the
        same starting vectors, so any span is automatically a subspace (in fact,
        the smallest subspace containing them). Slides also write{" "}
        <MathTex tex="\langle v_1, \dots, v_k \rangle" />.
      </P>

      <Callout variant="ojo" title="Dimension-mismatch trap (C12 #4c · Taller)">
        <p>
          Before solving <MathTex tex="c_1 v_1 + \dots + c_k v_k = u" />, verify
          that <MathTex tex="u" /> belongs to the exact same space as the{" "}
          <MathTex tex="v_i" />. For instance,{" "}
          <MathTex tex="(2, -5) \in \mathbb{R}^2" /> can <strong>never</strong>{" "}
          be built from vectors in <MathTex tex="\mathbb{R}^3" />, because their
          sizes do not match.
        </p>
      </Callout>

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
            body: "Factor out the parameter a so every matrix in S becomes a scalar multiple of one fixed matrix:",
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
        hint="Rewrite x - y + z = 0 for one variable in terms of the other two so free weights remain. For Q, test a simple vector outside the plane S."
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
            body: "No: any line not lying inside plane S (such as span{(0,1,0)} or span{(0,0,1)}) works for S ⊕ Q = ℝ³, and any different plane or ℝ³ itself satisfies S + Q = ℝ³.",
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
