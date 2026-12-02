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
      <H2>1. What makes a function linear?</H2>
      <P>
        A <strong className="font-medium text-[#1a1817]"><Term es="transformación lineal / aplicación lineal">linear transformation</Term></strong>{" "}
        <MathExplain id="linear-map-t">
          <MathTex tex="T : V \to W" />
        </MathExplain>{" "}
        is a function that moves or reshapes vectors without bending lines or
        moving the origin — think rotations, reflections, stretching, or casting
        a 3D shadow onto a 2D floor. Formally, it just means the function plays
        nicely with addition and scaling:
      </P>
      <MathTex tex="1)\; T(u + v) = T(u) + T(v) \qquad \text{and} \qquad 2)\; T(\alpha u) = \alpha T(u)" block />
      <P>
        Geometrically in <MathTex tex="\mathbb{R}^2" />, a linear map obeys two simple visual rules:
      </P>
      <ul className="my-3 space-y-1.5 pl-1 text-[15.5px] leading-[1.7] text-[#635d58]">
        <li className="flex items-start gap-2.5">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DB2777]" />
          <span>The origin stays pinned (<MathTex tex="T(0) = 0" /> — no translations).</span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DB2777]" />
          <span>Straight parallel grid lines stay straight and evenly spaced (no bending or squaring).</span>
        </li>
      </ul>

      <Callout variant="ojo" title="The #1 Linearity Trap: T(0) = 0 only proves failure, not success">
        <p className="mb-1.5">
          • If <MathTex tex="T(0) \neq 0" /> (e.g. <MathTex tex="F(x)=(x,2)" />{" "}
          or <MathTex tex="T(x,y)=(0,1)" />), you can <strong>immediately</strong>{" "}
          stop — it is NOT linear.
        </p>
        <p>
          • <strong>Careful:</strong> <MathTex tex="T(0)=0" /> alone does{" "}
          <strong>not prove</strong> linearity. Counterexample:{" "}
          <MathTex tex="T(x,y) = (x^2+y^2, x)" /> sends{" "}
          <MathTex tex="(0,0)" /> to <MathTex tex="(0,0)" />, yet fails{" "}
          <MathTex tex="T(u+v)=T(u)+T(v)" /> because of the squared terms (try{" "}
          <MathTex tex="u = v = (1,0)" />: <MathTex tex="T(2,0)=(4,2) \neq (2,2) = T(1,0)+T(1,0)" />).
        </p>
      </Callout>

      <BlockCheckpoint id="d4-1" />

      <H2>2. Seeing matrices as motion</H2>
      <P>
        Here&apos;s the magic link between functions and matrices:{" "}
        <strong>every linear transformation</strong> from an{" "}
        <MathTex tex="n" />-dimensional space to an <MathTex tex="m" />-dimensional
        space can be written as one unique <MathTex tex="m \times n" /> matrix
        (once you pick bases).
      </P>
      <P>
        In the <Term es="base canónica">standard basis</Term>, reading a matrix
        is effortless:{" "}
        <strong className="font-medium text-[#1a1817]">
          column 1 is where <MathTex tex="e_1 = (1,0)" /> lands, and column 2 is
          where <MathTex tex="e_2 = (0,1)" /> lands
        </strong>
        . Try the exact examples from class below:
      </P>

      <MatrixTransformLab />
      <HandNote>
        ↑ Hit “Animate I → A” on the Shear and Rotation presets — once you watch e₁ and e₂ move, matrix columns click immediately.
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
        hint="Plug (1,1) and (1,-1) into T, read coefficients in order (t², t, 1), and write them as columns."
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
        hint="Evaluate T on each of the 4 standard matrices (setting one variable to 1 and the rest to 0) and read entries in order (11, 12, 21, 22)."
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
            body: "Notice each row simply lists the coefficients of each output entry:",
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
