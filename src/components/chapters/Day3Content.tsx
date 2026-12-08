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
import { ChangeOfBasisLab } from "@/components/playgrounds/ChangeOfBasisLab";

export function Day3Content() {
  return (
    <>
      <H2 id="1-the-4-fundamental-subspaces-of-a-matrix">1. The 4 fundamental subspaces of a matrix</H2>
      <P>
        Start with the 2-by-3 matrix{" "}
        <MathTex tex="A = \begin{pmatrix}1 & 2 & 0\\ 0 & 0 & 1\end{pmatrix}" />{" "}
        (2 rows, 3 columns, and{" "}
        <Term es="rango">rank</Term>{" "}
        <MathExplain id="rank-rg">
          <MathTex tex="r = \operatorname{rg}(A) = 2" />
        </MathExplain>{" "}
        because columns 1 and 3 are independent). Multiplying <MathTex tex="A" />{" "}
        by an input <MathTex tex="x = (x_1, x_2, x_3)" /> produces{" "}
        <MathTex tex="Ax = (x_1 + 2x_2,\; x_3)" />.
      </P>
      <P>
        Solving <MathTex tex="Ax = b" /> asks two direct questions about that
        product. First, which 2-entry outputs <MathTex tex="Ax" /> can reach
        (all of <MathTex tex="\mathbb{R}^2" />, spanned by columns 1 and 3).
      </P>
      <P>
        Second, which 3-entry inputs <MathTex tex="x" /> produce{" "}
        <MathTex tex="Ax = (0, 0)" />. Setting{" "}
        <MathTex tex="x_1 + 2x_2 = 0" /> and <MathTex tex="x_3 = 0" /> gives
        multiples of <MathTex tex="(-2, 1, 0)" />.
      </P>
      <P>
        Turning rows into columns gives the 3-by-2 transpose{" "}
        <MathTex tex="A^T" />, which asks the same two questions for the 2 rows:
      </P>

      <div className="my-5 overflow-hidden rounded-2xl border border-[#eceae7]">
        <table className="w-full text-left text-[13.5px]">
          <thead className="bg-[#faf9f8] font-mono text-[11px] uppercase text-[#7c7670]">
            <tr>
              <th className="px-4 py-2.5">Subspace</th>
              <th className="px-3 py-2.5">Lives in</th>
              <th className="px-3 py-2.5">Dim</th>
              <th className="px-4 py-2.5">How to find a basis</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0eeeb] bg-white text-[#4c4743]">
            <tr>
              <td className="px-4 py-2.5 font-medium text-[#1a1817]">
                <Term es="espacio columna">Column space</Term> <MathTex tex="C(A)" />
              </td>
              <td className="px-3 py-2.5"><MathTex tex="\mathbb{R}^m" /></td>
              <td className="px-3 py-2.5 font-mono font-semibold text-emerald-700"><MathTex tex="r" /></td>
              <td className="px-4 py-2.5">
                Pivot columns (first non-zero entry per row, e.g. cols 1 and 3) of <strong>original A</strong>
              </td>
            </tr>
            <tr>
              <td className="px-4 py-2.5 font-medium text-[#1a1817]">
                <Term es="espacio nulo">Null space</Term> <MathTex tex="N(A)" />
              </td>
              <td className="px-3 py-2.5"><MathTex tex="\mathbb{R}^n" /></td>
              <td className="px-3 py-2.5 font-mono font-semibold text-blue-700"><MathTex tex="n - r" /></td>
              <td className="px-4 py-2.5">Solutions of <MathTex tex="Ax = 0" /> (<Term es="variables libres">free variables</Term>)</td>
            </tr>
            <tr>
              <td className="px-4 py-2.5 font-medium text-[#1a1817]">
                <Term es="espacio fila">Row space</Term> <MathTex tex="C(A^T)" />
              </td>
              <td className="px-3 py-2.5"><MathTex tex="\mathbb{R}^n" /></td>
              <td className="px-3 py-2.5 font-mono font-semibold text-emerald-700"><MathTex tex="r" /></td>
              <td className="px-4 py-2.5">Nonzero rows after row reduction</td>
            </tr>
            <tr>
              <td className="px-4 py-2.5 font-medium text-[#1a1817]">
                <Term es="espacio nulo por la izquierda">Left null space</Term> <MathTex tex="N(A^T)" />
              </td>
              <td className="px-3 py-2.5"><MathTex tex="\mathbb{R}^m" /></td>
              <td className="px-3 py-2.5 font-mono font-semibold text-rose-700"><MathTex tex="m - r" /></td>
              <td className="px-4 py-2.5">Solutions of <MathTex tex="A^T y = 0" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <MathTex tex="\operatorname{rg}(A) + \dim N(A) = n \qquad \text{and} \qquad \operatorname{rg}(A^T) = \operatorname{rg}(A)" block />

      <Callout variant="note" title="How this connects to solving Ax = b">
        The system <MathTex tex="Ax = b" /> has a solution iff{" "}
        <MathTex tex="b" /> is one of the outputs the matrix can actually reach
        (<MathTex tex="b \in C(A)" />). When a solution exists,{" "}
        <strong>every</strong> solution looks like{" "}
        <MathTex tex="x = x_{\text{particular}} + x_{\text{null}}" />: take any
        one working solution, then add any vector from <MathTex tex="N(A)" />{" "}
        (since <MathTex tex="A(x_p + x_n) = b + 0 = b" />!).
      </Callout>

      <Callout variant="ojo" title="Why RREF changes C(A) & key exam terms">
        <p className="mb-1.5">
          Row reduction combines existing rows (for example, turning{" "}
          <MathTex tex="\begin{pmatrix}1 & 2\\ 2 & 4\end{pmatrix}" /> into{" "}
          <MathTex tex="\begin{pmatrix}1 & 2\\ 0 & 0\end{pmatrix}" />). Notice
          that the nonzero bottom-free rows stay in the same{" "}
          <Term es="espacio fila">row space</Term> and keep the same null
          solutions, while column 1 flips from (1, 2) to (1, 0). That is why you
          always read column-space basis vectors from the{" "}
          <strong>original</strong> matrix <MathTex tex="A" />.
        </p>
        <p className="text-[14px] text-[#5c5651]">
          Exam terms to recognize: <Term es="nulidad">nullity</Term> means{" "}
          <MathTex tex="\dim N(A)" /> (<Term es="grados de libertad">degrees of freedom</Term>),
          and a <Term es="subespacio propio">proper subspace</Term> is any
          subspace <MathTex tex="W \subset V" /> besides zero or the full space.
        </p>
      </Callout>

      <BlockCheckpoint id="d3-1" />

      <H2>2. Sum of subspaces &amp; Grassmann&apos;s formula</H2>
      <P>
        Take two subspaces <MathTex tex="W_1" /> and <MathTex tex="W_2" /> inside <MathTex tex="V" />.
        Their sum collects all <MathTex tex="u + v" /> sums, and their
        intersection collects vectors shared by both. Just like counting two
        overlapping sets without counting the overlap twice, dimensions obey
        Grassmann&apos;s formula:
      </P>
      <MathTex tex="\dim(W_1 + W_2) = \dim(W_1) + \dim(W_2) - \dim(W_1 \cap W_2)" block />
      <P>
        For example, two distinct 2D planes through the origin in{" "}
        <MathTex tex="\mathbb{R}^3" /> overlap along a 1D line, so{" "}
        <MathTex tex="\dim(W_1 + W_2) = 2 + 2 - 1 = 3" /> (filling 3D space).
      </P>
      <P>
        When <MathTex tex="W_1 + W_2 = V" /> and they meet only at zero (
        <MathTex tex="W_1 \cap W_2 = \{0\}" />), the split is called a{" "}
        <strong className="font-medium text-[#1a1817]">
          <Term es="suma directa">direct sum</Term>
        </strong>{" "}
        <MathExplain id="direct-sum">
          <MathTex tex="V = W_1 \oplus W_2" />
        </MathExplain>
        . Every vector in <MathTex tex="V" /> then splits <em>uniquely</em>{" "}
        into one piece from <MathTex tex="W_1" /> plus one piece from{" "}
        <MathTex tex="W_2" />.
      </P>
      <HandNote>
        Trap: the intersection W₁ ∩ W₂ is always a subspace, whereas the union W₁ ∪ W₂ usually is not (take its span to get W₁ + W₂).
      </HandNote>

      <div className="my-5 rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4">
        <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#7c7670]">
          Visual contrast · Direct sum vs. shared overlap
        </div>
        <svg viewBox="0 0 600 132" className="w-full max-w-[580px] mx-auto block" role="img" aria-label="Left panel shows two lines meeting only at origin forming a direct sum; right panel shows two planes sharing a 1D overlap line">
          {/* Left: Direct sum (two lines crossing at origin only) */}
          <line x1="25" y1="68" x2="265" y2="68" stroke="#059669" strokeWidth="2.4" />
          <line x1="145" y1="12" x2="145" y2="118" stroke="#2563eb" strokeWidth="2.4" />
          <circle cx="145" cy="68" r="4.5" fill="#1a1817" />
          <text x="155" y="24" fontSize="10.5" fontWeight="700" fill="#1d4ed8" fontFamily="monospace">W2 (y-axis)</text>
          <text x="172" y="84" fontSize="10.5" fontWeight="700" fill="#047857" fontFamily="monospace">W1 (x-axis)</text>
          <text x="30" y="114" fontSize="10.5" fill="#047857" fontFamily="monospace">Direct sum: meet only at (0,0)</text>

          {/* Right: Two overlapping planes sharing a 1D line */}
          <polygon points="340,95 450,25 565,45 455,115" fill="#f59e0b" fillOpacity="0.14" stroke="#d97706" strokeWidth="1.6" />
          <polygon points="335,35 450,25 570,95 455,105" fill="#7c3aed" fillOpacity="0.12" stroke="#7c3aed" strokeWidth="1.6" />
          <line x1="365" y1="65" x2="540" y2="65" stroke="#be123c" strokeWidth="2.4" strokeDasharray="4 3" />
          <text x="415" y="122" fontSize="10.5" fill="#be123c" fontFamily="monospace">Overlap line: subtract dim 1</text>
        </svg>
      </div>

      <BlockCheckpoint id="d3-2" />

      <H2 id="3-coordinates-change-of-basis-matrix">3. Coordinates &amp; Change-of-Basis Matrix</H2>
      <P>
        The same arrow in space gets different coordinate numbers depending on
        which basis grid you measure it with. It works like measuring the same
        road in kilometers versus miles. A{" "}
        <Term es="matriz de cambio de base">change-of-basis matrix</Term>{" "}
        converts coordinates from one grid to the other.
      </P>
      <P>
        Pay close attention to Prof. León&apos;s subscript and superscript order,
        because half of all inversion mistakes happen here.{" "}
        <MathExplain id="change-of-basis-p">
          <MathTex tex="P_{\mathcal{B}'}^{\mathcal{B}}" />
        </MathExplain>{" "}
        converts coordinates{" "}
        <strong>
          from <MathTex tex="\mathcal{B}'" /> (bottom) to{" "}
          <MathTex tex="\mathcal{B}" /> (top)
        </strong>
        :
      </P>
      <MathTex tex="[w]_{\mathcal{B}} = P_{\mathcal{B}'}^{\mathcal{B}}\, [w]_{\mathcal{B}'}" block />

      <Callout variant="recipe" title="How to build P without guessing the direction">
        <p className="mb-2">
          Column <MathTex tex="j" /> of{" "}
          <MathTex tex="P_{\mathcal{B}'}^{\mathcal{B}}" /> holds the{" "}
          <Term es="coordenadas">coordinates</Term> of{" "}
          <MathTex tex="v'_j \in \mathcal{B}'" /> written in the target basis{" "}
          <MathTex tex="\mathcal{B}" />.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>From <MathTex tex="\mathcal{B}'" /> to the <Term es="base canónica">standard basis</Term> <MathTex tex="\mathcal{B}_c" />:</strong>{" "}
            you can build <MathTex tex="P_{\mathcal{B}'}^{\mathcal{B}_c}" /> right
            away by placing the vectors of <MathTex tex="\mathcal{B}'" /> in as
            columns.
          </li>
          <li>
            <strong>From <MathTex tex="\mathcal{B}_c" /> to <MathTex tex="\mathcal{B}'" />:</strong>{" "}
            invert that matrix to get{" "}
            <MathTex tex="P_{\mathcal{B}_c}^{\mathcal{B}'} = \left(P_{\mathcal{B}'}^{\mathcal{B}_c}\right)^{-1}" />{" "}
            (or solve directly for each standard vector <MathTex tex="[e_j]_{\mathcal{B}'}" />).
          </li>
          <li>
            <strong>Chained between two custom bases <MathTex tex="\mathcal{B}_1 \to \mathcal{B}_2" /> (C17):</strong>{" "}
            every change-of-basis matrix is invertible, and you can chain via{" "}
            <MathTex tex="\mathcal{B}_c" />:{" "}
            <MathTex tex="P_{\mathcal{B}_1}^{\mathcal{B}_2} = P_{\mathcal{B}_c}^{\mathcal{B}_2}\, P_{\mathcal{B}_1}^{\mathcal{B}_c}" />.
          </li>
        </ul>
      </Callout>

      <ChangeOfBasisLab />
      <HandNote>
        ↑ Toggle “Grid” above: the black arrow v stays still, and only its coordinate numbers change.
      </HandNote>

      <QuickCheck
        question={
          <>
            A <MathTex tex="4 \times 5" /> matrix <MathTex tex="A" /> has rank 3.
            What are <MathTex tex="\dim N(A)" /> and{" "}
            <MathTex tex="\dim N(A^T)" />?
          </>
        }
        options={[
          { label: "dim N(A) = 2  and  dim N(Aᵀ) = 1" },
          { label: "dim N(A) = 1  and  dim N(Aᵀ) = 2" },
          { label: "dim N(A) = 2  and  dim N(Aᵀ) = 2" },
        ]}
        correctIndex={0}
        explanation={
          <>
            With <MathTex tex="m=4, n=5, r=3" />: <MathTex tex="\dim N(A) = n - r = 5 - 3 = 2" />{" "}
            (free variables) and <MathTex tex="\dim N(A^T) = m - r = 4 - 3 = 1" />.
          </>
        }
      />

      <BlockCheckpoint id="d3-3" />

      <H2>4. Key exam problems</H2>

      <WorkedProblem
        id="d3-listado-5"
        source="EV Sheet #5 · C19 Prob 1"
        title="The all-in-one classic: Ax = b, N(A), C(A) & rg(Aᵀ)"
        prompt={
          <>
            Let <MathTex tex="A = \begin{pmatrix}1 & 2 & 0 & 3\\ 0 & 0 & 0 & 0\\ 2 & 4 & 0 & 1\end{pmatrix}" />.
            Find: <strong>a)</strong> conditions on <MathTex tex="b=(b_1,b_2,b_3)^T" /> so <MathTex tex="Ax=b" /> is solvable;{" "}
            <strong>b)</strong> a basis for <MathTex tex="N(A)" />;{" "}
            <strong>c)</strong> the general solution of <MathTex tex="Ax=b" />;{" "}
            <strong>d)</strong> a basis for <MathTex tex="C(A)" />;{" "}
            <strong>e)</strong> <MathTex tex="\operatorname{rg}(A^T)" />.
          </>
        }
        hint="Apply one row operation F₃ ← F₃ - 2F₁ on the augmented matrix [A | b]; all five parts solve from that reduced matrix."
        steps={[
          {
            title: "Gaussian elimination on [A | b]",
            body: "Subtract 2·F₁ from F₃:",
            math: "\\left(\\begin{array}{cccc|c} 1 & 2 & 0 & 3 & b_1 \\\\ 0 & 0 & 0 & 0 & b_2 \\\\ 0 & 0 & 0 & -5 & b_3 - 2b_1 \\end{array}\\right)",
          },
          {
            title: "Parts a) & d): Solvability condition and basis of C(A)",
            body: "Row 2 of zeros forces b₂ = 0. Once b₂ = 0, row 3 gives x₄ = (2b₁ - b₃)/5 with no constraints on b₁, b₃. Hence C(A) = {(b₁, 0, b₃)ᵀ} and a basis is {(1,0,0)ᵀ, (0,0,1)ᵀ} (or pivot cols 1 & 4 of original A: {(1,0,2)ᵀ, (3,0,1)ᵀ}).",
          },
          {
            title: "Part b): Basis of N(A) (set b = 0)",
            body: "With b = 0: -5x₄ = 0 ⇒ x₄ = 0, and x₁ = -2x₂. Free variables are x₂ and x₃ (pivots in cols 1 & 4):",
            math: "x = x_2\\begin{pmatrix}-2\\\\1\\\\0\\\\0\\end{pmatrix} + x_3\\begin{pmatrix}0\\\\0\\\\1\\\\0\\end{pmatrix} \\implies \\mathcal{B}_{N(A)} = \\{(-2,1,0,0),\\;(0,0,1,0)\\}",
          },
          {
            title: "Parts c) & e): General solution, C(Aᵀ), N(Aᵀ) & rg(Aᵀ)",
            body: "Substitute x₄ = (2b₁ - b₃)/5 into Row 1: x₁ = (-b₁ + 3b₃)/5 - 2x₂, with x₂, x₃ ∈ ℝ free. For the transpose spaces: nonzero echelon rows {(1,2,0,3), (0,0,0,-5)} form a basis of C(Aᵀ) with rg(Aᵀ) = 2, and solving Aᵀy = 0 (y₁+2y₃=0, 3y₁+y₃=0 ⇒ y₁=y₃=0) gives N(Aᵀ) = span{(0,1,0)} (dim 1).",
          },
        ]}
        answer={
          <>
            <strong>a)</strong> <MathTex tex="b_2=0" /> · <strong>b)</strong>{" "}
            <MathTex tex="\{(-2,1,0,0),(0,0,1,0)\}" /> · <strong>d)</strong>{" "}
            <MathTex tex="\{(1,0,0),(0,0,1)\}" /> · <strong>e)</strong>{" "}
            <MathTex tex="\operatorname{rg}(A^T)=2" />.
          </>
        }
      />

      <WorkedProblem
        id="d3-c17-sum-cap"
        source="C17 · Sum & Intersection"
        title="Compute bases of W₁ + W₂ and W₁ ∩ W₂ (Grassmann check)"
        prompt={
          <>
            In <MathTex tex="\mathbb{R}^3" />, let{" "}
            <MathTex tex="W_1 = \{(x,y,z) : x - z = 0\}" /> and{" "}
            <MathTex tex="W_2 = \{(x,y,z) : y + z = 0\}" />. Find bases and
            dimensions for <MathTex tex="W_1 \cap W_2" /> and{" "}
            <MathTex tex="W_1 + W_2" />, and verify Grassmann&apos;s formula.
          </>
        }
        hint="To find the intersection, put both defining equations into one homogeneous system. To find the sum, pool the two bases together and keep independent vectors."
        steps={[
          {
            title: "1) Find W₁ ∩ W₂ by combining the equations",
            body: "A vector sits in both planes iff x - z = 0 and y + z = 0 at the same time (giving x = z and y = -z):",
            math: "(x,y,z) = z(1,-1,1) \\implies \\mathcal{B}_{W_1\\cap W_2} = \\{(1,-1,1)\\},\\quad \\dim(W_1\\cap W_2)=1",
          },
          {
            title: "2) Find bases of W₁ and W₂ separately",
            body: "Each is a plane in ℝ³ (dim 2): W₁ has x=z so B₁ = {(1,0,1),(0,1,0)}; W₂ has y=-z so B₂ = {(1,0,0),(0,-1,1)}.",
          },
          {
            title: "3) Find W₁ + W₂ from B₁ ∪ B₂ & check Grassmann",
            body: "Stack the 4 generators as columns (or check first 3): det[(1,0,1),(0,1,0),(1,0,0)] = -1 ≠ 0, so they reach rank 3 and fill all of ℝ³.",
            math: "\\dim(W_1 + W_2) = 2 + 2 - 1 = 3 \\implies W_1 + W_2 = \\mathbb{R}^3",
          },
        ]}
        answer={
          <>
            <MathTex tex="W_1 \cap W_2 = \operatorname{span}\{(1,-1,1)\}" /> (dim 1) and{" "}
            <MathTex tex="W_1 + W_2 = \mathbb{R}^3" /> (dim 3).
          </>
        }
      />

      <WorkedProblem
        id="d3-c16-1"
        source="C14 Prob 6 · C16 Prob 1"
        title="Build a matrix from a target C(A) and N(A)"
        prompt={
          <>
            Construct a matrix <MathTex tex="A" /> whose{" "}
            <Term es="espacio columna">column space</Term> contains{" "}
            <MathTex tex="(1,1,5)^T" /> and <MathTex tex="(0,3,1)^T" />, and
            whose <Term es="espacio nulo">null space</Term> contains{" "}
            <MathTex tex="(1,1,2)^T" />.
          </>
        }
        hint="Since (1,1,2)ᵀ ∈ N(A) has 3 entries, A needs 3 columns. Put the two given vectors as col 1 and col 2, then solve 1·c₁ + 1·c₂ + 2·c₃ = 0 for col 3."
        steps={[
          {
            title: "Determine the shape of A",
            body: "Vectors in C(A) live in ℝ³ (3 rows) and x ∈ N(A) lives in ℝ³ (3 columns), so A is 3×3.",
          },
          {
            title: "Enforce Ax = 0 as a combination of columns",
            body: "Use the two given vectors as columns 1 and 2, and call column 3 c = (c₁, c₂, c₃)ᵀ:",
            math: "1\\begin{pmatrix}1\\\\1\\\\5\\end{pmatrix} + 1\\begin{pmatrix}0\\\\3\\\\1\\end{pmatrix} + 2\\begin{pmatrix}c_1\\\\c_2\\\\c_3\\end{pmatrix} = \\begin{pmatrix}0\\\\0\\\\0\\end{pmatrix}",
          },
          {
            title: "Solve for c₁, c₂, c₃",
            body: "1 + 2c₁ = 0 ⇒ c₁ = -1/2; 4 + 2c₂ = 0 ⇒ c₂ = -2; 6 + 2c₃ = 0 ⇒ c₃ = -3.",
            math: "A = \\begin{pmatrix} 1 & 0 & -\\tfrac{1}{2} \\\\ 1 & 3 & -2 \\\\ 5 & 1 & -3 \\end{pmatrix}",
          },
        ]}
        answer={
          <MathTex tex="A = \begin{pmatrix} 1 & 0 & -1/2 \\ 1 & 3 & -2 \\ 5 & 1 & -3 \end{pmatrix}" />
        }
      />

      <WorkedProblem
        id="d3-listado-7"
        source="EV Sheet #7 · C19 Prob 3"
        title="Same vector with coordinates in two different bases"
        prompt={
          <>
            A vector <MathTex tex="v \in \mathbb{R}^2" /> has coordinates{" "}
            <MathTex tex="(1, \alpha)" /> in{" "}
            <MathTex tex="\mathcal{B}_1 = \{(1,2); (4,-1)\}" /> and{" "}
            <MathTex tex="(6, \beta)" /> in{" "}
            <MathTex tex="\mathcal{B}_2 = \{(1,1); (1,-1)\}" />. Find the
            coordinates of <MathTex tex="v" /> in the{" "}
            <Term es="base canónica">standard basis</Term>.
          </>
        }
        hint="Reconstruct v in standard coordinates from both B₁ and B₂, then equate them."
        steps={[
          {
            title: "Write v from both bases",
            body: "It's the exact same geometric vector v, so:",
            math: "v = 1(1,2) + \\alpha(4,-1) = (1+4\\alpha,\\; 2-\\alpha) \\\\ v = 6(1,1) + \\beta(1,-1) = (6+\\beta,\\; 6-\\beta)",
          },
          {
            title: "Equate components and solve the 2×2 system",
            body: "4α - β = 5 and α - β = -4. Subtracting gives 3α = 9 ⇒ α = 3, β = 7.",
          },
          {
            title: "Plug back in to get [v]_{Bc}",
            body: "With α = 3: v = (1 + 12, 2 - 3) = (13, -1). Double-check with β = 7: (6+7, 6-7) = (13, -1) ✓.",
          },
        ]}
        answer={<MathTex tex="[v]_{\mathcal{B}_c} = (13,\; -1)" />}
      />

      <WorkedProblem
        id="d3-listado-10"
        source="EV Sheet #10 · C19 Prob 6"
        title="Coordinates & change-of-basis matrix from Bc to B in ℝ³"
        prompt={
          <>
            Given <MathTex tex="\mathcal{B} = \{(1,1,1), (0,1,1), (0,0,1)\}" />:
            <strong> a)</strong> prove it is a basis of <MathTex tex="\mathbb{R}^3" />;{" "}
            <strong>b)</strong> find <MathTex tex="[u]_{\mathcal{B}}" /> for{" "}
            <MathTex tex="u = (3,-2,5)" />;{" "}
            <strong>c)</strong> find <MathTex tex="P_{\mathcal{B}_c}^{\mathcal{B}}" />.
          </>
        }
        hint="P_B^{Bc} has the vectors of B as columns (lower-triangular ones). Its inverse is P_{Bc}^B."
        steps={[
          {
            title: "a) Prove B is a basis",
            body: "Put B's vectors as columns: it's lower-triangular with diagonal (1,1,1), so det = 1 ≠ 0. Three l.i. vectors in ℝ³ form a basis.",
          },
          {
            title: "b) Coordinates of u = (3, -2, 5) in B",
            body: "Solve α₁(1,1,1) + α₂(0,1,1) + α₃(0,0,1) = (3,-2,5):",
            math: "\\begin{cases} \\alpha_1 = 3 \\\\ \\alpha_1 + \\alpha_2 = -2 \\Rightarrow \\alpha_2 = -5 \\\\ \\alpha_1 + \\alpha_2 + \\alpha_3 = 5 \\Rightarrow \\alpha_3 = 7 \\end{cases}",
          },
          {
            title: "c) Change-of-basis matrix from Bc to B",
            body: "Express e₁=(1,0,0), e₂=(0,1,0), e₃=(0,0,1) in basis B (or invert the lower-triangular matrix):",
            math: "P_{\\mathcal{B}_c}^{\\mathcal{B}} = \\begin{pmatrix} 1 & 0 & 0 \\\\ -1 & 1 & 0 \\\\ 0 & -1 & 1 \\end{pmatrix}",
          },
          {
            title: "10-second exam sanity check",
            body: "Multiply P_{Bc}^B · (3,-2,5)ᵀ = (3, -3-2, 2+5)ᵀ = (3, -5, 7)ᵀ = [u]_B ✓.",
          },
        ]}
        answer={
          <>
            <MathTex tex="[u]_{\mathcal{B}} = (3,-5,7)" /> and{" "}
            <MathTex tex="P_{\mathcal{B}_c}^{\mathcal{B}} = \begin{pmatrix}1 & 0 & 0\\ -1 & 1 & 0\\ 0 & -1 & 1\end{pmatrix}" />.
          </>
        }
      />

      <BlockCheckpoint id="d3-4" />
    </>
  );
}
