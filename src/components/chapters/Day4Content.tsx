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
import { MatrixTransformLab } from "@/components/playgrounds/MatrixTransformLab";

export function Day4Content() {
  return (
    <>
      <H2 id="1-what-makes-a-function-linear">1. What makes a function linear?</H2>
      <P>
        A <strong className="font-medium text-[#1a1817]"><Term es="transformación lineal / aplicación lineal">linear transformation</Term></strong>{" "}
        <MathExplain id="linear-map-t">
          <MathTex tex="T : V \to W" />
        </MathExplain>{" "}
        is a function that moves or reshapes vectors without bending straight
        lines or moving the origin. Examples include rotations, reflections,
        stretches, or projecting a 3D point onto a 2D floor. In algebra, it
        means that the function respects adding and scaling:
      </P>
      <MathTex tex="1)\; T(u + v) = T(u) + T(v) \qquad \text{and} \qquad 2)\; T(\alpha u) = \alpha T(u)" block />
      <P>
        Slides (C21) also merge both checks into a <strong>1-step rule</strong>:{" "}
        <MathTex tex="T(\alpha u + v) = \alpha T(u) + T(v)" />. Watch for four
        morphism names on exams. Any linear map in <MathTex tex="\mathcal{L}(V,W)" />{" "}
        is a <Term es="homomorfismo">homomorphism</Term>, and when{" "}
        <MathTex tex="V=W" /> it is an <Term es="endomorfismo">endomorphism</Term>{" "}
        (<MathTex tex="\mathcal{L}(V)" />). A bijective linear map is an{" "}
        <Term es="isomorfismo">isomorphism</Term>, and a bijective endomorphism
        is an <Term es="automorfismo">automorphism</Term>.
      </P>
      <P>
        On a 2D grid, a linear map obeys two visual rules:
      </P>
      <ul className="my-3 space-y-1.5 pl-1 text-[15.5px] leading-[1.7] text-[#635d58]">
        <li className="flex items-start gap-2.5">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DB2777]" />
          <span>The origin stays fixed (<MathTex tex="T(0) = 0" />, so no shifts or translations).</span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DB2777]" />
          <span>Parallel grid lines stay straight and evenly spaced, with no curves or squaring.</span>
        </li>
      </ul>

      <Callout variant="ojo" title="The #1 Linearity Trap: T(0) = 0 only proves failure, not success">
        <p className="mb-1.5">
          • If <MathTex tex="T(0) \neq 0" /> (for example <MathTex tex="F(x)=(x,2)" />{" "}
          or <MathTex tex="T(x,y)=(0,1)" />), you can stop right away because it
          is <strong>not</strong> linear.
        </p>
        <p>
          • <strong>Careful:</strong> <MathTex tex="T(0)=0" /> alone does{" "}
          <strong>not prove</strong> linearity. Counterexample:{" "}
          <MathTex tex="T(x,y) = (x^2+y^2, x)" /> sends{" "}
          <MathTex tex="(0,0)" /> to <MathTex tex="(0,0)" />, yet the squared
          terms break additivity. For <MathTex tex="u = (1, 0)" />,{" "}
          <MathTex tex="T(2u) = (4, 2)" />, while{" "}
          <MathTex tex="2T(u) = (2, 2)" /> (not equal).
        </p>
      </Callout>

      <div className="my-5 rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4">
        <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#7c7670]">
          Visual contrast · Linear grid vs. curved nonlinear map
        </div>
        <svg viewBox="0 0 600 130" className="w-full max-w-[580px] mx-auto block" role="img" aria-label="Linear map keeps parallel lines straight and spaced evenly; nonlinear map (x^2+y^2, x) bends grid lines into curves">
          {/* Left: Linear sheared straight grid */}
          <rect x="20" y="14" width="245" height="96" rx="6" fill="#ffffff" stroke="#eceae7" />
          <line x1="50" y1="95" x2="90" y2="25" stroke="#059669" strokeWidth="1.5" />
          <line x1="100" y1="95" x2="140" y2="25" stroke="#059669" strokeWidth="1.5" />
          <line x1="150" y1="95" x2="190" y2="25" stroke="#059669" strokeWidth="1.5" />
          <line x1="40" y1="78" x2="230" y2="78" stroke="#059669" strokeWidth="1.5" />
          <line x1="55" y1="50" x2="245" y2="50" stroke="#059669" strokeWidth="1.5" />
          <text x="142" y="124" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#047857" fontFamily="monospace">Linear: parallel lines stay straight</text>

          {/* Right: Nonlinear curved grid */}
          <rect x="335" y="14" width="245" height="96" rx="6" fill="#ffffff" stroke="#eceae7" />
          <path d="M 365 95 Q 420 65 440 22" fill="none" stroke="#be123c" strokeWidth="1.6" />
          <path d="M 410 95 Q 465 55 495 22" fill="none" stroke="#be123c" strokeWidth="1.6" />
          <path d="M 455 95 Q 515 45 550 22" fill="none" stroke="#be123c" strokeWidth="1.6" />
          <path d="M 355 82 Q 455 68 555 42" fill="none" stroke="#be123c" strokeWidth="1.6" />
          <text x="458" y="124" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#be123c" fontFamily="monospace">Nonlinear (x²): bends grid &amp; scales wrong</text>
        </svg>
      </div>

      <BlockCheckpoint id="d4-1" />

      <H2 id="2-seeing-matrices-as-motion">2. Seeing matrices as motion</H2>
      <P>
        Every linear transformation from an <MathTex tex="n" />-dimensional
        space to an <MathTex tex="m" />-dimensional space can be written as one{" "}
        <MathTex tex="m \times n" /> matrix once you pick your input and output
        bases. Two common formulas from C18 are{" "}
        <Term es="dilatación / escalado">scaling</Term> <MathTex tex="cI" /> and
        general angle rotation{" "}
        <MathTex tex="R(\theta) = \begin{pmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{pmatrix}" />.
      </P>
      <P>
        In the <Term es="base canónica">standard basis</Term>, each column of a
        2×2 matrix records an output directly:{" "}
        <strong className="font-medium text-[#1a1817]">
          column 1 shows where <MathTex tex="e_1 = (1,0)" /> lands, and column 2
          shows where <MathTex tex="e_2 = (0,1)" /> lands
        </strong>
        . Try the presets from class below:
      </P>

      <MatrixTransformLab />
      <HandNote>
        ↑ Hit “Animate I → A” on Shear and Rotation. Watching e₁ and e₂ move makes matrix columns make sense.
      </HandNote>

      <BlockCheckpoint id="d4-2" />

      <H2>3. The exact recipe for A_B^C</H2>
      <P>
        Pick an input basis <MathTex tex="\mathcal{B} = \{v_1,\dots,v_n\}" /> in
        the <Term es="espacio de partida / dominio">input space</Term>{" "}
        <MathTex tex="V" /> and an output basis{" "}
        <MathTex tex="\mathcal{C} = \{w_1,\dots,w_m\}" /> in the{" "}
        <Term es="espacio de llegada / codominio">output space</Term>{" "}
        <MathTex tex="W" />. The{" "}
        <Term es="representación matricial / matriz asociada">associated matrix</Term>{" "}
        <MathExplain id="matrix-abc">
          <MathTex tex="A_{\mathcal{B}}^{\mathcal{C}}" />
        </MathExplain>{" "}
        (also written <MathTex tex="M_{\mathcal{B}}^{\mathcal{C}}" />) works like
        this:
      </P>
      <MathTex tex="A_{\mathcal{B}}^{\mathcal{C}}\, [u]_{\mathcal{B}} = [T(u)]_{\mathcal{C}}" block />

      <Callout variant="recipe" title="Three steps that work in every space">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>
            <strong>Evaluate <MathTex tex="T" /></strong> on every vector of the
            input basis <MathTex tex="\mathcal{B}" />:{" "}
            <MathTex tex="T(v_1), T(v_2), \dots, T(v_n)" />.
          </li>
          <li>
            <strong>Write each image in coordinates</strong> relative to the
            output basis <MathTex tex="\mathcal{C}" />:{" "}
            <MathTex tex="[T(v_j)]_{\mathcal{C}}" />.
          </li>
          <li>
            <strong>Stack each coordinate vector as column</strong>{" "}
            <MathTex tex="j" /> of <MathTex tex="A_{\mathcal{B}}^{\mathcal{C}}" />.
          </li>
        </ol>
      </Callout>

      <Callout variant="note" title="Check polynomial basis order on the exam!">
        In your professor&apos;s exam problems, the standard basis of{" "}
        <MathTex tex="\mathcal{P}_{\mathbb{R}}^2" /> is usually ordered{" "}
        <strong>descending</strong> as <MathTex tex="\mathcal{C} = \{t^2, t, 1\}" />{" "}
        (though occasionally ascending <MathTex tex="\{1, x, x^2\}" />). Always
        check the exact order written in the problem before filling in columns!
      </Callout>

      <QuickCheck
        question={
          <>
            Let <MathTex tex="T : \mathbb{R}^3 \to \mathcal{P}_{\mathbb{R}}^2" />{" "}
            be a linear map. What is the size (rows × cols) of its associated
            matrix?
          </>
        }
        options={[
          { label: "2 × 3" },
          { label: "3 × 3 (since dim ℝ³ = 3 and dim P² = 3)" },
          { label: "3 × 2" },
        ]}
        correctIndex={1}
        explanation={
          <>
            Matrix size is always <MathTex tex="\dim(\text{output}) \times \dim(\text{input})" />.
            Since <MathTex tex="\dim(\mathcal{P}_{\mathbb{R}}^2) = 3" /> (basis{" "}
            <MathTex tex="\{t^2,t,1\}" />) and <MathTex tex="\dim(\mathbb{R}^3)=3" />,
            the matrix is <MathTex tex="3 \times 3" />.
          </>
        }
      />

      <BlockCheckpoint id="d4-3" />

      <H2>4. Key exam problems</H2>

      <WorkedProblem
        id="d4-listado-2"
        source="TL Sheet · #2 (cf. C20 Prob 4)"
        title="Reconstruct F(x, y) from its values on a non-standard basis"
        prompt={
          <>
            Given that <MathTex tex="F : \mathbb{R}^2 \to \mathbb{R}^2" /> is
            linear with <MathTex tex="F(1,2) = (3,-1)" /> and{" "}
            <MathTex tex="F(0,1) = (1,2)" />, find <MathTex tex="F(x,y)" /> for
            a generic vector <MathTex tex="(x,y) \in \mathbb{R}^2" />.
          </>
        }
        hint="Write (x, y) = α₁(1, 2) + α₂(0, 1), then use linearity: F(x,y) = α₁F(1,2) + α₂F(0,1)."
        steps={[
          {
            title: "Verify {(1,2), (0,1)} is a basis and find α₁, α₂",
            body: "det[[1,0],[2,1]] = 1 ≠ 0, so it's a basis of ℝ². Express (x,y) in this basis:",
            math: "\\begin{pmatrix}x\\\\y\\end{pmatrix} = \\alpha_1\\begin{pmatrix}1\\\\2\\end{pmatrix} + \\alpha_2\\begin{pmatrix}0\\\\1\\end{pmatrix} \\implies \\alpha_1 = x,\\quad \\alpha_2 = y - 2x",
          },
          {
            title: "Apply linearity of F",
            body: "Plug α₁, α₂ and the known outputs into F(x,y) = α₁F(1,2) + α₂F(0,1):",
            math: "F(x,y) = x(3,-1) + (y-2x)(1,2) = (3x + y - 2x,\\; -x + 2y - 4x)",
          },
          {
            title: "Simplify & sanity-check",
            body: "F(x,y) = (x + y, -5x + 2y). Check: F(1,2)=(3,-1) ✓ and F(0,1)=(1,2) ✓.",
          },
        ]}
        answer={<MathTex tex="F(x,y) = (x + y,\; -5x + 2y)" />}
      />

      <WorkedProblem
        id="d4-listado-3"
        source="TL Sheet · #3"
        title="Prove F(X) = P⁻¹ X P is linear on matrices"
        prompt={
          <>
            Let <MathTex tex="P \in M_{n\times n}(\mathbb{R})" /> be an{" "}
            <Term es="matriz invertible">invertible matrix</Term>. Show that{" "}
            <MathTex tex="F : M_{n\times n}(\mathbb{R}) \to M_{n\times n}(\mathbb{R})" />{" "}
            given by <MathTex tex="F(X) = P^{-1} X P" /> is a linear
            transformation.
          </>
        }
        hint="Just expand the brackets and remember plain numbers can slide right out in front of matrix products."
        steps={[
          {
            title: "1) Preserves addition: F(X + Y) = F(X) + F(Y)",
            body: "For any two matrices X, Y ∈ M_{n×n}(ℝ):",
            math: "F(X + Y) = P^{-1}(X + Y)P = P^{-1}(XP + YP) = P^{-1}XP + P^{-1}YP = F(X) + F(Y)",
          },
          {
            title: "2) Preserves scaling: F(αX) = αF(X)",
            body: "For any real number α and matrix X, you can pull α straight to the front:",
            math: "F(\\alpha X) = P^{-1}(\\alpha X)P = \\alpha (P^{-1} X P) = \\alpha F(X)",
          },
        ]}
        answer="Both rules hold, so F is a linear transformation."
      />

      <WorkedProblem
        id="d4-listado-7"
        source="TL Sheet · #7 (cf. C22 Prob 2)"
        title="Matrix of T : ℝ² → P² with non-standard domain basis"
        prompt={
          <>
            Find the matrix representation relative to{" "}
            <MathTex tex="\mathcal{B} = \{(1,1); (1,-1)\}" /> in{" "}
            <MathTex tex="\mathbb{R}^2" /> and{" "}
            <MathTex tex="\mathcal{C} = \{t^2, t, 1\}" /> in{" "}
            <MathTex tex="\mathcal{P}_{\mathbb{R}}^2" /> for{" "}
            <MathTex tex="T\begin{pmatrix}a\\b\end{pmatrix} = 2at^2 + (a+b)t + 3b" />.
          </>
        }
        hint="Plug (1,1) and (1,-1) into T, list coefficients in order (t², t, 1), and write them as columns."
        steps={[
          {
            title: "Image of 1st basis vector (1, 1)",
            body: "Set a = 1, b = 1:",
            math: "T\\begin{pmatrix}1\\\\1\\end{pmatrix} = 2t^2 + 2t + 3 \\longleftrightarrow \\begin{pmatrix}2\\\\2\\\\3\\end{pmatrix}_{\\mathcal{C}}",
          },
          {
            title: "Image of 2nd basis vector (1, -1)",
            body: "Set a = 1, b = -1:",
            math: "T\\begin{pmatrix}1\\\\-1\\end{pmatrix} = 2t^2 + 0\\cdot t - 3 \\longleftrightarrow \\begin{pmatrix}2\\\\0\\\\-3\\end{pmatrix}_{\\mathcal{C}}",
          },
          {
            title: "Assemble the 3×2 matrix column-by-column",
            body: "Place both coordinate vectors as column 1 and column 2:",
            math: "A_{\\mathcal{B}}^{\\mathcal{C}} = \\begin{pmatrix} 2 & 2 \\\\ 2 & 0 \\\\ 3 & -3 \\end{pmatrix}",
          },
        ]}
        answer={
          <MathTex tex="A_{\mathcal{B}}^{\mathcal{C}} = \begin{pmatrix} 2 & 2 \\ 2 & 0 \\ 3 & -3 \end{pmatrix}" />
        }
      />

      <WorkedProblem
        id="d4-listado-8c"
        source="TL Sheet · #8c"
        title="Matrix of T : P² → P³ multiplying polynomials by t"
        prompt={
          <>
            Find the matrix of{" "}
            <MathTex tex="T : \mathcal{P}_{\mathbb{R}}^2 \to \mathcal{P}_{\mathbb{R}}^3" />{" "}
            defined by <MathTex tex="T(at^2 + bt + c) = t(at^2 + bt + c)" />{" "}
            relative to <MathTex tex="\mathcal{B} = \{t^2, t, 1\}" /> and{" "}
            <MathTex tex="\mathcal{C} = \{t^3, t^2, t, 1\}" />.
          </>
        }
        hint="Apply T to each input basis polynomial in B, write the result in order (t³, t², t, 1), and stack as columns."
        steps={[
          {
            title: "Evaluate T on each polynomial in B",
            body: "Multiply each element of {t², t, 1} by t:",
            math: "T(t^2)=t^3,\\qquad T(t)=t^2,\\qquad T(1)=t",
          },
          {
            title: "Write coordinates in C = {t³, t², t, 1}",
            body: "Read coefficients in descending power order:",
            math: "[t^3]_{\\mathcal{C}}=(1,0,0,0)^T,\\quad [t^2]_{\\mathcal{C}}=(0,1,0,0)^T,\\quad [t]_{\\mathcal{C}}=(0,0,1,0)^T",
          },
          {
            title: "Stack the 4×3 matrix",
            body: "Dim(output) × dim(input) = 4 × 3:",
            math: "A_{\\mathcal{B}}^{\\mathcal{C}} = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}",
          },
        ]}
        answer={
          <MathTex tex="A_{\mathcal{B}}^{\mathcal{C}} = \begin{pmatrix}1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1\\ 0 & 0 & 0\end{pmatrix}" />
        }
      />

      <WorkedProblem
        id="d4-c18-deriv"
        source="C18 · Slides 18 & 32"
        title="The derivative map d/dt on polynomials P² → P¹"
        prompt={
          <>
            Consider <MathTex tex="D : \mathcal{P}_{\mathbb{R}}^2 \to \mathcal{P}_{\mathbb{R}}^1" />{" "}
            given by <MathTex tex="D(p(t)) = p'(t)" />. Find its matrix
            relative to <MathTex tex="\mathcal{B} = \{1, t, t^2\}" /> and{" "}
            <MathTex tex="\mathcal{C} = \{1, t\}" />, plus{" "}
            <MathTex tex="\ker(D)" />.
          </>
        }
        hint="Differentiate 1, t, t² carefully in the ASCENDING order given, then check which polynomials differentiate to zero."
        steps={[
          {
            title: "Differentiate each basis polynomial",
            body: "Compute D on B = {1, t, t²} in that ascending order:",
            math: "D(1) = 0 = (0,0)_{\\mathcal{C}},\\quad D(t) = 1 = (1,0)_{\\mathcal{C}},\\quad D(t^2) = 2t = (0,2)_{\\mathcal{C}}",
          },
          {
            title: "Build the 2×3 matrix and kernel",
            body: "Stack the columns, and set (at²+bt+c)' = 2at + b = 0 ⇒ a = b = 0 while c is free (constant polynomials):",
            math: "M_{\\mathcal{B}}^{\\mathcal{C}}(D) = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}, \\qquad \\ker(D) = \\operatorname{span}\\{1\\}",
          },
        ]}
        answer={
          <>
            <MathTex tex="M = \begin{pmatrix}0 & 1 & 0\\ 0 & 0 & 2\end{pmatrix}" />,{" "}
            <MathTex tex="\ker(D) = \{\text{constants}\}" />.
          </>
        }
      />

      <WorkedProblem
        id="d4-c22-3"
        source="C22 · Prob 3"
        title="4×4 matrix of a linear operator M₂ₓ₂ → M₂ₓ₂"
        prompt={
          <>
            Find the matrix relative to the standard basis{" "}
            <MathTex tex="\mathcal{B}_{M_{2\times 2}} = \{E_{11}, E_{12}, E_{21}, E_{22}\}" />{" "}
            of{" "}
            <MathTex tex="T\begin{pmatrix}a & b\\ c & d\end{pmatrix} = \begin{pmatrix}a+2b+3c & 2b-3c+4d\\ 3a-4b-5d & 0\end{pmatrix}" />.
          </>
        }
        hint="Evaluate T on each of the 4 standard matrices (setting one variable to 1 and the rest to 0) and collect entries in order (11, 12, 21, 22)."
        steps={[
          {
            title: "Evaluate T on E₁₁ (a=1) and E₁₂ (b=1)",
            body: "T(E₁₁) = [[1,0],[3,0]] → col (1, 0, 3, 0)ᵀ. T(E₁₂) = [[2,2],[-4,0]] → col (2, 2, -4, 0)ᵀ.",
          },
          {
            title: "Evaluate T on E₂₁ (c=1) and E₂₂ (d=1)",
            body: "T(E₂₁) = [[3,-3],[0,0]] → col (3, -3, 0, 0)ᵀ. T(E₂₂) = [[0,4],[-5,0]] → col (0, 4, -5, 0)ᵀ.",
          },
          {
            title: "Stack the 4 columns into a 4×4 matrix",
            body: "Notice each row lists the coefficients of each output entry:",
            math: "A_{\\mathcal{B}}^{\\mathcal{B}} = \\begin{pmatrix} 1 & 2 & 3 & 0 \\\\ 0 & 2 & -3 & 4 \\\\ 3 & -4 & 0 & -5 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}",
          },
        ]}
        answer={
          <MathTex tex="A = \begin{pmatrix}1 & 2 & 3 & 0\\ 0 & 2 & -3 & 4\\ 3 & -4 & 0 & -5\\ 0 & 0 & 0 & 0\end{pmatrix}" />
        }
      />

      <BlockCheckpoint id="d4-4" />
    </>
  );
}
