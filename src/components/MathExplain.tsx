"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";

export type MathExplainId =
  | "k-equals-r"
  | "w-subset-v"
  | "rn-tuples"
  | "matrices-mn"
  | "polynomials-pn"
  | "trivial-space"
  | "span"
  | "det-nonzero"
  | "rank-rg"
  | "four-subspaces"
  | "direct-sum"
  | "change-of-basis-p"
  | "linear-map-t"
  | "matrix-abc"
  | "basis-change-dac"
  | "ker-im"
  | "iff";

interface ExplainerSpec {
  badge: string;
  title: string;
  readAloud: string;
  summary: string;
  example: string;
  renderDiagram: () => React.ReactNode;
}

const EXPLAINERS: Record<MathExplainId, ExplainerSpec> = {
  "k-equals-r": {
    badge: "Notation",
    title: "What does K = ℝ mean?",
    readAloud: "“You're only multiplying vectors by regular real numbers.”",
    summary:
      "When you scale a vector (like 3v or −½v), K just names what type of numbers you're allowed to use. Here K = ℝ simply means ordinary real numbers — no imaginary/complex numbers like 2 + 3i.",
    example: "Allowed: −3, 0, ½, √2, π. Not used in this course: i = √−1.",
    renderDiagram: () => (
      <svg viewBox="0 0 280 96" className="h-[96px] w-full">
        {/* Number line */}
        <line x1="20" y1="54" x2="260" y2="54" stroke="#8a847e" strokeWidth="2" />
        <polygon points="260,54 252,49 252,59" fill="#8a847e" />
        <polygon points="20,54 28,49 28,59" fill="#8a847e" />
        {[
          { x: 52, t: "-2" },
          { x: 100, t: "0" },
          { x: 148, t: "½" },
          { x: 196, t: "√2" },
          { x: 234, t: "π" },
        ].map((p) => (
          <g key={p.t}>
            <circle cx={p.x} cy="54" r="4.5" fill="#EA580C" />
            <text x={p.x} y="75" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#5c5651">
              {p.t}
            </text>
          </g>
        ))}
        <rect x="64" y="10" width="152" height="24" rx="12" fill="#faf9f8" stroke="#eceae7" />
        <text x="140" y="26" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#1a1817">
          α ∈ K = ℝ (real scalars)
        </text>
      </svg>
    ),
  },

  "w-subset-v": {
    badge: "Symbol",
    title: "What does W ⊂ V mean?",
    readAloud: "“W sits inside the bigger space V.”",
    summary:
      "The sideways-U (⊂) just means “inside of”. Everything in W already lives in V — like a flat plane (W) sitting inside 3D space (V = ℝ³). A subspace test checks whether W behaves like its own mini space without leaking out.",
    example: "A line through (0,0) inside ℝ² is a subset W ⊂ ℝ².",
    renderDiagram: () => (
      <svg viewBox="0 0 280 104" className="h-[104px] w-full">
        {/* Outer big space V */}
        <rect x="18" y="12" width="244" height="80" rx="22" fill="#faf9f8" stroke="#d4d0cb" strokeWidth="1.8" strokeDasharray="5 4" />
        <text x="34" y="31" fontSize="11.5" fontFamily="monospace" fontWeight="600" fill="#7c7670">
          V (bigger space, e.g. ℝ³)
        </text>
        {/* Inner subspace W */}
        <rect x="74" y="40" width="166" height="42" rx="14" fill="#fff7ed" stroke="#EA580C" strokeWidth="2" />
        <circle cx="96" cy="61" r="4" fill="#059669" />
        <text x="106" y="65" fontSize="11.5" fontFamily="monospace" fontWeight="600" fill="#1a1817">
          0 ∈ W ⊂ V
        </text>
        <text x="186" y="65" fontSize="10.5" fontFamily="monospace" fill="#EA580C">
          (closed!)
        </text>
      </svg>
    ),
  },

  "rn-tuples": {
    badge: "Space",
    title: "What is ℝⁿ?",
    readAloud: "“An ordered list of n real numbers.”",
    summary:
      "ℝ² is 2D points (x, y), ℝ³ is 3D points (x, y, z), and ℝⁿ is the exact same idea with n numbers in a row. Order matters: (1, 2) ≠ (2, 1).",
    example: "In ℝ⁴, v = (−1, 0, 3, 2) is just one vector with 4 numbers.",
    renderDiagram: () => (
      <svg viewBox="0 0 280 96" className="h-[96px] w-full">
        <g transform="translate(22, 16)">
          <rect x="0" y="0" width="66" height="62" rx="12" fill="#faf9f8" stroke="#eceae7" />
          <line x1="12" y1="48" x2="54" y2="48" stroke="#d4d0cb" strokeWidth="1.5" />
          <line x1="20" y1="54" x2="20" y2="14" stroke="#d4d0cb" strokeWidth="1.5" />
          <line x1="20" y1="48" x2="48" y2="22" stroke="#EA580C" strokeWidth="2.5" />
          <circle cx="48" cy="22" r="3" fill="#EA580C" />
          <text x="33" y="76" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#6b655f">ℝ² (x,y)</text>
        </g>
        <text x="102" y="50" fontSize="14" fill="#8a847e">→</text>
        <g transform="translate(122, 18)">
          <rect x="0" y="6" width="136" height="44" rx="12" fill="#faf9f8" stroke="#EA580C" strokeWidth="1.6" />
          <text x="68" y="33" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="600" fill="#1a1817">
            (x₁, x₂, …, xₙ)
          </text>
          <text x="68" y="72" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#6b655f">
            n slots = ℝⁿ (dim = n)
          </text>
        </g>
      </svg>
    ),
  },

  "matrices-mn": {
    badge: "Space",
    title: "What is M_{m×n}(ℝ)?",
    readAloud: "“All m-by-n grids of real numbers.”",
    summary:
      "First number m = rows, second number n = columns. Since you can add two grids slot-by-slot and multiply them by any number, a matrix works just like a vector with m·n numbers.",
    example: "M₂ₓ₃(ℝ) has 2 rows and 3 columns → 6 free numbers (dimension 6).",
    renderDiagram: () => (
      <svg viewBox="0 0 280 96" className="h-[96px] w-full">
        <text x="160" y="18" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#2563EB">
          n = 3 columns →
        </text>
        <text x="54" y="54" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#EA580C">
          m = 2
        </text>
        <text x="54" y="67" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#EA580C">
          rows ↓
        </text>
        <g transform="translate(96, 26)">
          {[0, 1].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={c * 42}
                y={r * 28}
                width="36"
                height="22"
                rx="6"
                fill="#faf9f8"
                stroke="#d4d0cb"
                strokeWidth="1.4"
              />
            ))
          )}
          <text x="18" y="15" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#1a1817">a₁₁</text>
          <text x="60" y="15" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#1a1817">a₁₂</text>
          <text x="102" y="15" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#1a1817">a₁₃</text>
          <text x="18" y="43" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#1a1817">a₂₁</text>
          <text x="60" y="43" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#1a1817">a₂₂</text>
          <text x="102" y="43" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#1a1817">a₂₃</text>
        </g>
        <text x="158" y="90" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#7c7670">
          dim = m · n = 6 entries
        </text>
      </svg>
    ),
  },

  "polynomials-pn": {
    badge: "Space",
    title: "What is P_ℝ^n[t]?",
    readAloud: "“Polynomials in t up to power n.”",
    summary:
      "P = polynomials, ℝ = real numbers in front, n = highest allowed power (lower powers and 0 are included), and [t] = the variable letter. Watch the +1 trap: going up to t² uses 3 numbers (for t², t, and the constant), so dim = n + 1.",
    example: "In P²[t], 3t² − t + 5 just acts like the 3-number vector (3, −1, 5).",
    renderDiagram: () => (
      <svg viewBox="0 0 280 100" className="h-[100px] w-full">
        <rect x="20" y="14" width="240" height="36" rx="12" fill="#faf9f8" stroke="#eceae7" />
        <text x="62" y="37" textAnchor="middle" fontSize="14" fontFamily="monospace" fontWeight="700" fill="#EA580C">a</text>
        <text x="80" y="37" fontSize="13" fontFamily="monospace" fill="#5c5651">t² +</text>
        <text x="128" y="37" textAnchor="middle" fontSize="14" fontFamily="monospace" fontWeight="700" fill="#2563EB">b</text>
        <text x="144" y="37" fontSize="13" fontFamily="monospace" fill="#5c5651">t +</text>
        <text x="184" y="37" textAnchor="middle" fontSize="14" fontFamily="monospace" fontWeight="700" fill="#059669">c</text>
        <text x="206" y="37" fontSize="11" fontFamily="monospace" fill="#7c7670">· 1</text>

        <path d="M62,54 L62,68" stroke="#EA580C" strokeWidth="1.5" />
        <path d="M128,54 L128,68" stroke="#2563EB" strokeWidth="1.5" />
        <path d="M184,54 L184,68" stroke="#059669" strokeWidth="1.5" />

        <text x="140" y="84" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#1a1817">
          Acts just like (a, b, c) ∈ ℝ³ → dim = n + 1
        </text>
      </svg>
    ),
  },

  "trivial-space": {
    badge: "Edge Case",
    title: "What is {0}?",
    readAloud: "“The smallest possible space — literally just the zero vector.”",
    summary:
      "Just a single dot at the origin. It still counts as a valid subspace because 0 + 0 = 0 and scaling 0 stays 0. Its dimension is 0.",
    example: "When x = 0 is the only solution to Ax = 0, we write N(A) = {0}.",
    renderDiagram: () => (
      <svg viewBox="0 0 280 88" className="h-[88px] w-full">
        <line x1="60" y1="44" x2="220" y2="44" stroke="#e5e2de" strokeWidth="1.5" />
        <line x1="140" y1="10" x2="140" y2="78" stroke="#e5e2de" strokeWidth="1.5" />
        <circle cx="140" cy="44" r="16" fill="none" stroke="#EA580C" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="140" cy="44" r="5" fill="#EA580C" />
        <text x="164" y="39" fontSize="11.5" fontFamily="monospace" fontWeight="600" fill="#1a1817">
          Only 0 lives here
        </text>
        <text x="164" y="54" fontSize="10.5" fontFamily="monospace" fill="#7c7670">
          dim({"{0}"}) = 0
        </text>
      </svg>
    ),
  },

  span: {
    badge: "Core Idea",
    title: "What is span{v₁, …, vₖ}?",
    readAloud: "“Everywhere you can reach by scaling and adding these vectors.”",
    summary:
      "Picture v₁ and v₂ as allowed directions you can walk in. Their span is the whole region you can reach by taking any mix of steps along them (forwards, backwards, or zero).",
    example: "1 nonzero vector gives a line; 2 arrows pointing in different directions give a flat plane; 2 parallel arrows still only give a line.",
    renderDiagram: () => (
      <svg viewBox="0 0 280 100" className="h-[100px] w-full">
        <polygon points="48,74 114,22 232,26 166,78" fill="#fdba74" opacity="0.28" stroke="#EA580C" strokeWidth="1.4" />
        <circle cx="122" cy="54" r="3.5" fill="#1a1817" />
        <line x1="122" y1="54" x2="188" y2="38" stroke="#EA580C" strokeWidth="2.5" />
        <line x1="122" y1="54" x2="88" y2="34" stroke="#2563EB" strokeWidth="2.5" />
        <text x="194" y="41" fontSize="11" fontFamily="monospace" fontWeight="600" fill="#EA580C">v₁</text>
        <text x="72" y="34" fontSize="11" fontFamily="monospace" fontWeight="600" fill="#2563EB">v₂</text>
        <text x="140" y="93" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#6b655f">
          All c₁v₁ + c₂v₂ sweep out the shaded plane
        </text>
      </svg>
    ),
  },

  "det-nonzero": {
    badge: "Shortcut",
    title: "Why does det(A) ≠ 0 mean independent?",
    readAloud: "“The area or volume didn't get squashed to zero.”",
    summary:
      "The determinant measures the area (2D) or volume (3D) built by the columns of A. If det(A) = 0, the shape got flattened — meaning at least one column is redundant and can be built from the others.",
    example: "Only works on square matrices (2×2, 3×3…). For rectangular ones, check rank instead.",
    renderDiagram: () => (
      <svg viewBox="0 0 280 96" className="h-[96px] w-full">
        {/* Left: det != 0 (parallelogram with area) */}
        <g transform="translate(18, 12)">
          <polygon points="18,56 68,56 90,20 40,20" fill="#34d399" opacity="0.25" stroke="#059669" strokeWidth="1.8" />
          <line x1="18" y1="56" x2="68" y2="56" stroke="#059669" strokeWidth="2.4" />
          <line x1="18" y1="56" x2="40" y2="20" stroke="#2563EB" strokeWidth="2.4" />
          <text x="54" y="74" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#059669">det ≠ 0 (area &gt; 0)</text>
        </g>
        {/* Right: det = 0 (collapsed line) */}
        <g transform="translate(154, 12)">
          <line x1="14" y1="52" x2="96" y2="22" stroke="#E11D48" strokeWidth="2.6" />
          <line x1="14" y1="52" x2="58" y2="36" stroke="#2563EB" strokeWidth="2.6" strokeDasharray="4 2" />
          <text x="56" y="74" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#E11D48">det = 0 (squashed)</text>
        </g>
      </svg>
    ),
  },

  "rank-rg": {
    badge: "Notation",
    title: "What is rg(A)?",
    readAloud: "“Rank of A — how many non-redundant directions it actually has.”",
    summary:
      "Your professor writes rg(A) (from Spanish rango). Row-reduce A with Gauss and count how many rows aren't all zeros. That number is rg(A) — it tells you how many independent columns (and rows) you have.",
    example: "If a 3-column matrix ends up with 2 nonzero rows after Gauss, rg(A) = 2: one column was a duplicate mix of the other two.",
    renderDiagram: () => (
      <svg viewBox="0 0 280 94" className="h-[94px] w-full">
        <rect x="34" y="12" width="112" height="68" rx="10" fill="#faf9f8" stroke="#eceae7" />
        {/* Pivot circles */}
        <circle cx="54" cy="28" r="8" fill="#059669" opacity="0.22" stroke="#059669" strokeWidth="1.5" />
        <circle cx="88" cy="48" r="8" fill="#059669" opacity="0.22" stroke="#059669" strokeWidth="1.5" />
        <text x="54" y="32" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#059669">1</text>
        <text x="88" y="32" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#7c7670">2</text>
        <text x="122" y="32" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#7c7670">3</text>
        <text x="54" y="52" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#968f89">0</text>
        <text x="88" y="52" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#059669">1</text>
        <text x="122" y="52" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#7c7670">4</text>
        <text x="54" y="70" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#968f89">0</text>
        <text x="88" y="70" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#968f89">0</text>
        <text x="122" y="70" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#968f89">0</text>

        <text x="160" y="42" fontSize="11.5" fontFamily="monospace" fontWeight="600" fill="#059669">2 pivots</text>
        <text x="160" y="59" fontSize="11" fontFamily="monospace" fill="#5c5651">⇒ rg(A) = 2</text>
      </svg>
    ),
  },

  "four-subspaces": {
    badge: "Cheat Picture",
    title: "Where do the 4 subspaces live?",
    readAloud: "“An m×n matrix takes n-number inputs and gives m-number outputs.”",
    summary:
      "Easy way not to mix up m and n: inputs x have n slots (so N(A) and C(Aᵀ) live in ℝⁿ), and outputs Ax have m slots (so C(A) and N(Aᵀ) live in ℝᵐ).",
    example: "For a 3×4 matrix (m=3, n=4): input side adds up to 4, output side adds up to 3.",
    renderDiagram: () => (
      <svg viewBox="0 0 280 100" className="h-[100px] w-full">
        {/* Left box: R^n */}
        <rect x="14" y="18" width="96" height="68" rx="12" fill="#faf9f8" stroke="#d4d0cb" />
        <text x="62" y="12" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#1a1817">Input ℝⁿ</text>
        <rect x="22" y="25" width="80" height="24" rx="7" fill="#ecfdf5" stroke="#059669" />
        <text x="62" y="41" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#059669">C(Aᵀ) · r</text>
        <rect x="22" y="55" width="80" height="24" rx="7" fill="#eff6ff" stroke="#2563EB" />
        <text x="62" y="71" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#2563EB">N(A) · n−r</text>

        {/* Arrow A */}
        <line x1="116" y1="52" x2="160" y2="52" stroke="#1a1817" strokeWidth="2" />
        <polygon points="164,52 156,47 156,57" fill="#1a1817" />
        <text x="140" y="43" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#1a1817">A</text>

        {/* Right box: R^m */}
        <rect x="170" y="18" width="96" height="68" rx="12" fill="#faf9f8" stroke="#d4d0cb" />
        <text x="218" y="12" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#1a1817">Output ℝᵐ</text>
        <rect x="178" y="25" width="80" height="24" rx="7" fill="#ecfdf5" stroke="#059669" />
        <text x="218" y="41" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#059669">C(A) · r</text>
        <rect x="178" y="55" width="80" height="24" rx="7" fill="#fff1f2" stroke="#E11D48" />
        <text x="218" y="71" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#E11D48">N(Aᵀ) · m−r</text>
      </svg>
    ),
  },

  "direct-sum": {
    badge: "Symbol",
    title: "What does ⊕ mean?",
    readAloud: "“Direct sum: W₁ and W₂ build all of V without overlapping.”",
    summary:
      "A plain sum W₁ + W₂ can overlap (like two planes crossing along a line). The circled plus W₁ ⊕ W₂ means they only touch at 0, so every vector splits into a W₁ piece + a W₂ piece in exactly one way.",
    example: "In 3D, the flat xy-floor (dim 2) and vertical z-axis (dim 1) only meet at (0,0,0), so ℝ³ = W₁ ⊕ W₂.",
    renderDiagram: () => (
      <svg viewBox="0 0 280 96" className="h-[96px] w-full">
        {/* Plane W1 */}
        <polygon points="56,64 114,44 224,52 166,72" fill="#6ee7b7" opacity="0.32" stroke="#059669" strokeWidth="1.6" />
        <text x="206" y="76" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#059669">W₁ (dim 2)</text>
        {/* Line W2 piercing origin */}
        <line x1="140" y1="12" x2="140" y2="84" stroke="#7C3AED" strokeWidth="2.4" />
        <text x="148" y="23" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#7C3AED">W₂ (dim 1)</text>
        {/* Origin intersection */}
        <circle cx="140" cy="58" r="4.5" fill="#E11D48" />
        <text x="48" y="34" fontSize="10" fontFamily="monospace" fill="#E11D48">meet only at 0</text>
      </svg>
    ),
  },

  "change-of-basis-p": {
    badge: "Exam Notation",
    title: "How to read P_{B'}^{B}",
    readAloud: "“Converts coordinates from bottom basis B' to top basis B.”",
    summary:
      "Always read it bottom → top: you feed in coordinates written in the bottom basis B', and multiplying by P gives you coordinates in the top basis B. Each column is just a vector from B' written using B.",
    example: "Going from a custom basis B' to the normal basis Bc? Just drop B's vectors in as columns.",
    renderDiagram: () => (
      <svg viewBox="0 0 280 96" className="h-[96px] w-full">
        <rect x="20" y="30" width="68" height="34" rx="10" fill="#faf9f8" stroke="#059669" strokeWidth="1.6" />
        <text x="54" y="51" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="600" fill="#059669">[w]_B&apos;</text>

        <line x1="94" y1="47" x2="180" y2="47" stroke="#1a1817" strokeWidth="2" />
        <polygon points="184,47 176,42 176,52" fill="#1a1817" />
        <rect x="112" y="14" width="54" height="24" rx="8" fill="#faf9f8" stroke="#eceae7" />
        <text x="139" y="30" textAnchor="middle" fontSize="11.5" fontFamily="monospace" fontWeight="700" fill="#1a1817">P_B&apos;^B</text>
        <text x="139" y="68" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#7c7670">bottom → top</text>

        <rect x="190" y="30" width="70" height="34" rx="10" fill="#faf9f8" stroke="#2563EB" strokeWidth="1.6" />
        <text x="225" y="51" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="600" fill="#2563EB">[w]_B</text>
      </svg>
    ),
  },

  "linear-map-t": {
    badge: "Notation",
    title: "What does T : V → W mean?",
    readAloud: "“T takes a vector from V and turns it into a vector in W.”",
    summary:
      "V is the input space and W is the output space. They don't even have to be the same kind of object — T can take a polynomial and output a 2D vector.",
    example: "T : ℝ³ → ℝ² takes 3 numbers (x, y, z) and spits out 2 numbers like (x + y, 2x − z).",
    renderDiagram: () => (
      <svg viewBox="0 0 280 94" className="h-[94px] w-full">
        <ellipse cx="64" cy="48" rx="46" ry="32" fill="#fdf2f8" stroke="#DB2777" strokeWidth="1.6" />
        <text x="64" y="44" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#DB2777">V</text>
        <text x="64" y="59" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#6b655f">input (n)</text>

        <path d="M114,48 C130,32 150,32 164,48" fill="none" stroke="#1a1817" strokeWidth="2" />
        <polygon points="168,49 159,44 162,53" fill="#1a1817" />
        <text x="140" y="29" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#1a1817">T</text>

        <ellipse cx="216" cy="48" rx="46" ry="32" fill="#f5f3ff" stroke="#7C3AED" strokeWidth="1.6" />
        <text x="216" y="44" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#7C3AED">W</text>
        <text x="216" y="59" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#6b655f">output (m)</text>
      </svg>
    ),
  },

  "matrix-abc": {
    badge: "Matrix Notation",
    title: "What is A_B^C (or M_B^C)?",
    readAloud: "“Matrix of T: B-coordinates go in, C-coordinates come out.”",
    summary:
      "Same bottom → top rule: bottom B is the input basis, top C is the output basis. Size is always (output dim) × (input dim).",
    example: "To get column j: plug the j-th input basis vector into T, then write the result in basis C.",
    renderDiagram: () => (
      <svg viewBox="0 0 280 96" className="h-[96px] w-full">
        <rect x="16" y="30" width="66" height="34" rx="10" fill="#faf9f8" stroke="#DB2777" strokeWidth="1.6" />
        <text x="49" y="51" textAnchor="middle" fontSize="11.5" fontFamily="monospace" fontWeight="600" fill="#DB2777">[u]_B</text>

        <line x1="88" y1="47" x2="180" y2="47" stroke="#1a1817" strokeWidth="2" />
        <polygon points="184,47 176,42 176,52" fill="#1a1817" />
        <rect x="108" y="14" width="56" height="24" rx="8" fill="#faf9f8" stroke="#eceae7" />
        <text x="136" y="30" textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#1a1817">A_B^C</text>
        <text x="136" y="69" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#7c7670">cols = [T(vⱼ)]_C</text>

        <rect x="190" y="30" width="76" height="34" rx="10" fill="#faf9f8" stroke="#7C3AED" strokeWidth="1.6" />
        <text x="228" y="51" textAnchor="middle" fontSize="11.5" fontFamily="monospace" fontWeight="600" fill="#7C3AED">[T(u)]_C</text>
      </svg>
    ),
  },

  "basis-change-dac": {
    badge: "Order Trick",
    title: "Why A' = D · A · C goes right-to-left",
    readAloud: "“Translate in (C) → run map (A) → translate out (D).”",
    summary:
      "When you multiply matrices on a vector, the rightmost one hits the vector first. So C converts your new input into the old basis, A runs T, and D converts the answer into the new output basis.",
    example: "Same space V = W using one custom basis B? Then C = P and D = P⁻¹, so A_B = P⁻¹ A_c P.",
    renderDiagram: () => (
      <svg viewBox="0 0 280 102" className="h-[102px] w-full">
        {/* Top row: old bases */}
        <rect x="24" y="10" width="58" height="24" rx="7" fill="#faf9f8" stroke="#d4d0cb" />
        <text x="53" y="26" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#1a1817">B_V (old)</text>
        <line x1="86" y1="22" x2="190" y2="22" stroke="#1a1817" strokeWidth="1.8" />
        <polygon points="194,22 186,18 186,26" fill="#1a1817" />
        <text x="140" y="16" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill="#EA580C">2. A</text>
        <rect x="198" y="10" width="58" height="24" rx="7" fill="#faf9f8" stroke="#d4d0cb" />
        <text x="227" y="26" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#1a1817">B_W (old)</text>

        {/* Vertical arrows */}
        <line x1="53" y1="68" x2="53" y2="38" stroke="#2563EB" strokeWidth="1.8" />
        <polygon points="53,35 49,42 57,42" fill="#2563EB" />
        <text x="30" y="55" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#2563EB">1. C</text>

        <line x1="227" y1="36" x2="227" y2="66" stroke="#059669" strokeWidth="1.8" />
        <polygon points="227,69 223,62 231,62" fill="#059669" />
        <text x="246" y="55" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#059669">3. D</text>

        {/* Bottom row: new bases */}
        <rect x="24" y="70" width="58" height="24" rx="7" fill="#f5f3ff" stroke="#7C3AED" />
        <text x="53" y="86" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#7C3AED">B&apos;_V</text>
        <line x1="86" y1="82" x2="190" y2="82" stroke="#7C3AED" strokeWidth="1.8" strokeDasharray="4 3" />
        <polygon points="194,82 186,78 186,86" fill="#7C3AED" />
        <text x="140" y="76" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill="#7C3AED">A&apos; = D·A·C</text>
        <rect x="198" y="70" width="58" height="24" rx="7" fill="#f5f3ff" stroke="#7C3AED" />
        <text x="227" y="86" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#7C3AED">B&apos;_W</text>
      </svg>
    ),
  },

  "ker-im": {
    badge: "Core Idea",
    title: "Kernel vs. Image in one picture",
    readAloud: "“Kernel = crushed to 0. Image = outputs you can actually reach.”",
    summary:
      "Every input dimension either survives into the output (Im T) or gets flattened to zero (ker T). Nothing vanishes — their dimensions always add up to dim(V).",
    example: "Flattening 3D space onto a 2D floor crushes the 1D z-axis (dim ker = 1) and fills the 2D floor (dim Im = 2): 1 + 2 = 3.",
    renderDiagram: () => (
      <svg viewBox="0 0 280 96" className="h-[96px] w-full">
        {/* Domain V */}
        <rect x="14" y="16" width="90" height="66" rx="14" fill="#faf9f8" stroke="#d4d0cb" />
        <text x="59" y="11" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#6b655f">Input V</text>
        <rect x="22" y="24" width="74" height="24" rx="8" fill="#fff1f2" stroke="#E11D48" />
        <text x="59" y="40" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#E11D48">ker(T)</text>
        <text x="59" y="69" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#5c5651">rest of V</text>

        {/* Arrows */}
        <path d="M98,36 C135,36 150,48 184,48" fill="none" stroke="#E11D48" strokeWidth="1.8" strokeDasharray="3 3" />
        <path d="M98,66 C135,66 150,64 184,64" fill="none" stroke="#059669" strokeWidth="2" />

        {/* Output W */}
        <rect x="176" y="16" width="90" height="66" rx="14" fill="#faf9f8" stroke="#d4d0cb" />
        <text x="221" y="11" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#6b655f">Output W</text>
        <rect x="184" y="34" width="74" height="40" rx="10" fill="#ecfdf5" stroke="#059669" />
        <circle cx="198" cy="48" r="3.5" fill="#E11D48" />
        <text x="206" y="51" fontSize="10" fontFamily="monospace" fill="#E11D48">0_W</text>
        <text x="221" y="67" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#059669">Im(T)</text>
      </svg>
    ),
  },

  iff: {
    badge: "Symbol",
    title: "What does ⇔ (iff) mean?",
    readAloud: "“If and only if — both sides are interchangeable.”",
    summary:
      "One arrow (⇒) only goes one direction. A double arrow (⇔) goes both ways: if the left side is true, the right side has to be true too — and backwards.",
    example: "Square matrix A is invertible ⇔ det(A) ≠ 0: proving either one automatically proves the other.",
    renderDiagram: () => (
      <svg viewBox="0 0 280 76" className="h-[76px] w-full">
        <rect x="20" y="20" width="88" height="34" rx="10" fill="#faf9f8" stroke="#2563EB" strokeWidth="1.6" />
        <text x="64" y="41" textAnchor="middle" fontSize="11.5" fontFamily="monospace" fontWeight="600" fill="#1a1817">Statement A</text>
        <text x="140" y="42" textAnchor="middle" fontSize="18" fontFamily="monospace" fontWeight="700" fill="#EA580C">⇔</text>
        <rect x="172" y="20" width="88" height="34" rx="10" fill="#faf9f8" stroke="#059669" strokeWidth="1.6" />
        <text x="216" y="41" textAnchor="middle" fontSize="11.5" fontFamily="monospace" fontWeight="600" fill="#1a1817">Statement B</text>
        <text x="140" y="68" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#7c7670">always true or false together</text>
      </svg>
    ),
  },
};

interface MathExplainProps {
  id: MathExplainId;
  children: React.ReactNode;
}

interface AnchorCoords {
  left: number;
  width: number;
  top?: number;
  bottom?: number;
  anchorX: number;
  placement: "above" | "below";
}

/**
 * Clickable inline math/concept highlighter that blooms directly from the clicked pill
 * with a tactile spring animation, custom SVG diagram, and plain-English breakdown.
 */
export function MathExplain({ id, children }: MathExplainProps) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<AnchorCoords | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const spec = EXPLAINERS[id];

  const computeAnchor = useCallback((): AnchorCoords | null => {
    const btn = triggerRef.current;
    if (!btn) return null;
    const rect = btn.getBoundingClientRect();
    const width = Math.min(340, window.innerWidth - 24);
    const spaceAbove = rect.top;
    const spaceBelow = window.innerHeight - rect.bottom;
    const placement: "above" | "below" =
      spaceBelow >= 330 || spaceBelow >= spaceAbove ? "below" : "above";

    const pillCenterX = rect.left + rect.width / 2;
    const left = Math.max(12, Math.min(pillCenterX - width / 2, window.innerWidth - width - 12));
    const anchorX = Math.max(22, Math.min(pillCenterX - left, width - 22));

    if (placement === "below") {
      return {
        left,
        width,
        top: Math.max(12, rect.bottom + 10),
        anchorX,
        placement,
      };
    }
    return {
      left,
      width,
      bottom: Math.max(12, window.innerHeight - rect.top + 10),
      anchorX,
      placement,
    };
  }, []);

  const handleToggle = () => {
    if (open) {
      setOpen(false);
      return;
    }
    const next = computeAnchor();
    if (next) {
      setCoords(next);
      setOpen(true);
    }
  };

  useEffect(() => {
    if (!open) return;

    const onViewportChange = () => {
      const next = computeAnchor();
      if (next) setCoords(next);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    window.addEventListener("scroll", onViewportChange, true);
    window.addEventListener("resize", onViewportChange);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("scroll", onViewportChange, true);
      window.removeEventListener("resize", onViewportChange);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open, computeAnchor]);

  if (!spec) return <>{children}</>;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        title={`Click to explain: ${spec.title}`}
        className={`math-explain-chip inline-flex items-baseline gap-0.5 rounded-md border px-1.5 py-[1px] align-baseline transition-all cursor-pointer ${
          open ? "math-explain-chip-open" : ""
        }`}
      >
        <span>{children}</span>
        <span
          aria-hidden
          className="ml-0.5 inline-flex h-[13px] w-[13px] -translate-y-[1px] items-center justify-center rounded-full bg-[#1a1817]/10 font-mono text-[9px] font-semibold leading-none text-[#635d58]"
        >
          ?
        </span>
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && coords && (
              <div
                style={{
                  position: "fixed",
                  left: coords.left,
                  width: coords.width,
                  top: coords.top,
                  bottom: coords.bottom,
                  zIndex: 90,
                }}
              >
                <motion.div
                  ref={popoverRef}
                  role="dialog"
                  aria-label={spec.title}
                  style={{
                    transformOrigin: `${coords.anchorX}px ${
                      coords.placement === "below" ? "0px" : "100%"
                    }`,
                  }}
                  initial={{
                    opacity: 0,
                    scale: 0.84,
                    y: coords.placement === "below" ? -8 : 8,
                    filter: "blur(3px)",
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    y: coords.placement === "below" ? -5 : 5,
                    filter: "blur(2px)",
                    transition: { duration: 0.14, ease: "easeIn" },
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 460,
                    damping: 28,
                    mass: 0.72,
                  }}
                  className="math-explain-popover relative rounded-2xl border border-[#e5e2de] bg-white p-4 shadow-[0_18px_48px_rgba(26,24,23,0.18)]"
                >
                  {/* Caret pointing directly to the clicked pill */}
                  <span
                    aria-hidden
                    style={{ left: coords.anchorX - 6 }}
                    className={`math-explain-caret pointer-events-none absolute h-3 w-3 rotate-45 border-[#e5e2de] bg-white ${
                      coords.placement === "below"
                        ? "-top-[7px] border-l border-t"
                        : "-bottom-[7px] border-b border-r"
                    }`}
                  />

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#f5f4f3] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-[#7c7670]">
                        <Sparkles className="h-2.5 w-2.5 text-[#EA580C]" />
                        {spec.badge}
                      </span>
                      <h4 className="mt-1.5 text-[14.5px] font-semibold leading-snug text-[#1a1817]">
                        {spec.title}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close explanation"
                      className="rounded-lg p-1 text-[#8a847e] transition-colors hover:bg-[#f5f4f3] hover:text-[#1a1817] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <p className="mt-1 font-mono text-[11px] text-[#7c7670]">{spec.readAloud}</p>

                  {/* Visual diagram */}
                  <div className="mt-2.5 overflow-hidden rounded-xl border border-[#eceae7] bg-[#faf9f8] px-2 py-1.5">
                    {spec.renderDiagram()}
                  </div>

                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#4c4743]">
                    {spec.summary}
                  </p>

                  <div className="mt-2.5 rounded-xl border border-[#eceae7] bg-[#faf9f8] px-3 py-2 text-[12px] leading-snug text-[#5c5651]">
                    <strong className="font-medium text-[#1a1817]">Example:</strong> {spec.example}
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
