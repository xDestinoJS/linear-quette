export type ChapterGroup = "Vector Spaces" | "Linear Transformations";

export interface StudyChapterMeta {
  slug: string;
  dayNumber: number;
  group: ChapterGroup;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  duration: string;
  sources: string;
  badgeBg: string;
  badgeIconBg: string;
  accent: string;
  accentSoft: string;
  ringColor: string;
  checklist: { id: string; label: string; minutes: string }[];
  toc: { id: string; label: string }[];
  copySummary: string;
}

export const CHAPTERS: StudyChapterMeta[] = [
  {
    slug: "espacios-subespacios",
    dayNumber: 1,
    group: "Vector Spaces",
    title: "Vector Spaces, Subspaces & Combinations",
    shortTitle: "Spaces & Subspaces",
    subtitle: "The 3-step subspace test, counterexamples & span.",
    description:
      "Learn the 3-step test to prove (or quickly disprove) whether a set is a subspace, and see how linear combinations turn into solving a system of equations.",
    duration: "55 min",
    sources: "C11 · C12 · C14 · EV Problem Sheet",
    badgeBg: "#FDBA74",
    badgeIconBg: "#EA580C",
    accent: "#EA580C",
    accentSoft: "#FFF7ED",
    ringColor: "#FB923C",
    checklist: [
      { id: "d1-1", label: "Master the 3-condition subspace test", minutes: "15 min" },
      { id: "d1-2", label: "Explore the interactive subspace & span lab", minutes: "10 min" },
      { id: "d1-3", label: "Connect linear combinations & span to linear systems", minutes: "15 min" },
      { id: "d1-4", label: "Work through C12 & EV Sheet #4 problems", minutes: "15 min" },
    ],
    toc: [
      { id: "1-the-big-idea-not-just-arrows-in", label: "Not just arrows in ℝⁿ" },
      { id: "2-the-fast-3-step-subspace-test", label: "The 3-step subspace test" },
      { id: "3-linear-combinations-span", label: "Linear combinations & span" },
      { id: "4-key-class-problems-pen-paper", label: "Key class problems" },
    ],
    copySummary: `# Day 1 — Vector Spaces, Subspaces & Linear Combinations (C11, C12, C14)

## 3-Step Subspace Test (W ⊂ V) [subespacio vectorial]
1. Zero vector: 0_V ∈ W (always check first — if it fails, NOT a subspace!).
2. Closed under addition: u, v ∈ W ⇒ u + v ∈ W.
3. Closed under scalar multiplication: u ∈ W, α ∈ ℝ ⇒ αu ∈ W.

## Classic Counterexamples (NOT subspaces)
- Lines/planes not through the origin: x + y = 2, x = y + 1.
- Matrices with fixed nonzero constants (e.g. 1s on the diagonal).
- Strictly positive components (x > 0, y > 0, z > 0): fails 0 ∈ W and α < 0.

## Linear Combination [combinación lineal]
u = c1·v1 + ... + ck·vk ⇔ linear system Ax = u is consistent (compatible).`,
  },
  {
    slug: "independencia-bases",
    dayNumber: 2,
    group: "Vector Spaces",
    title: "Linear Independence, Bases & Dimension",
    shortTitle: "Bases & Dimension",
    subtitle: "LI vs LD, rank shortcuts, basis extension & T/F traps.",
    description:
      "Learn how to tell if vectors are independent, pull a basis out of a spanning set, extend a small set into a full basis, and spot True/False exam traps.",
    duration: "60 min",
    sources: "C13 · C15 · C16 · EV Sheet #1–3",
    badgeBg: "#93C5FD",
    badgeIconBg: "#2563EB",
    accent: "#2563EB",
    accentSoft: "#EFF6FF",
    ringColor: "#60A5FA",
    checklist: [
      { id: "d2-1", label: "Master the rank & determinant shortcuts for LI/LD", minutes: "15 min" },
      { id: "d2-2", label: "Play with the visual LI & basis lab", minutes: "10 min" },
      { id: "d2-3", label: "Practice basis extension & the 4 dim(V)=n shortcuts", minutes: "15 min" },
      { id: "d2-4", label: "Solve EV Sheet #1, #2, #3 & C16 True/False traps", minutes: "20 min" },
    ],
    toc: [
      { id: "1-what-linear-independence-actually-measures", label: "Linear independence" },
      { id: "2-basis-dimension-the-4-golden-shortcuts", label: "Basis, dimension & 4 rules" },
      { id: "3-basis-extension-exam-problems", label: "Basis extension & problems" },
    ],
    copySummary: `# Day 2 — Linear Independence, Bases & Dimension (C13, C15, C16)

## Linear Independence [independencia lineal]
{v1,...,vk} is l.i. ⇔ c1v1 + ... + ckvk = 0 has ONLY the trivial solution c_i = 0
⇔ rank(A) = k (for square matrices: det(A) ≠ 0).

## 4 Golden Corollaries when dim(V) = n
1. n linearly independent vectors ⇒ automatically a basis.
2. More than n vectors ⇒ always linearly dependent.
3. Every spanning set [sistema generador] has at least n vectors.
4. n spanning vectors ⇒ automatically a basis.

## Exam Traps (C16)
- A set can FAIL to be a subspace (e.g. positive components) yet STILL span all of ℝ³.
- Columns of A always span C(A), but only pivot (l.i.) columns form a basis.`,
  },
  {
    slug: "cuatro-subespacios-cambio-base",
    dayNumber: 3,
    group: "Vector Spaces",
    title: "The 4 Subspaces & Change of Basis",
    shortTitle: "4 Subspaces & Change of Basis",
    subtitle: "C(A), N(A), Ax = b, direct sum & P_{B'}^{B}.",
    description:
      "See how Gaussian elimination connects to the four subspaces of a matrix, Grassmann's formula, and change-of-basis matrices in your professor's notation.",
    duration: "65 min",
    sources: "C13 · C17 · C19 · EV Sheet #5–10",
    badgeBg: "#6EE7B7",
    badgeIconBg: "#059669",
    accent: "#059669",
    accentSoft: "#ECFDF5",
    ringColor: "#34D399",
    checklist: [
      { id: "d3-1", label: "Memorize dimensions of the 4 subspaces of A (m×n)", minutes: "15 min" },
      { id: "d3-2", label: "Review Ax = b general solution & direct sum W₁ ⊕ W₂", minutes: "15 min" },
      { id: "d3-3", label: "Use the interactive change-of-basis grid switcher", minutes: "10 min" },
      { id: "d3-4", label: "Solve EV Sheet #5, #7, #10 & C16 Prob 1", minutes: "25 min" },
    ],
    toc: [
      { id: "1-the-4-fundamental-subspaces-of-a-matrix", label: "The 4 fundamental subspaces" },
      { id: "2-sum-of-subspaces-grassmann-s-formula", label: "Subspace sums & Grassmann" },
      { id: "3-coordinates-change-of-basis-matrix", label: "Coordinates & change of basis" },
      { id: "4-key-exam-problems", label: "Key exam problems" },
    ],
    copySummary: `# Day 3 — The 4 Subspaces, Sums & Change of Basis (C17, C19)

## 4 Fundamental Subspaces of A (m×n) with rank r
- Column space [espacio columna] C(A) ⊂ ℝᵐ, dim = r (pivot columns of ORIGINAL A).
- Null space [espacio nulo] N(A) ⊂ ℝⁿ, dim = n - r (solutions of Ax = 0).
- Row space [espacio fila] C(Aᵀ) ⊂ ℝⁿ, dim = r.
- Left null space [espacio nulo por la izquierda] N(Aᵀ) ⊂ ℝᵐ, dim = m - r.
- Rank-Nullity: rg(A) + dim N(A) = n  |  rg(Aᵀ) = rg(A).

## Grassmann & Direct Sum [suma directa]
dim(W1 + W2) = dim(W1) + dim(W2) - dim(W1 ∩ W2).
V = W1 ⊕ W2 ⇔ W1 + W2 = V and W1 ∩ W2 = {0}.

## Change of Basis [matriz de cambio de base]
[w]_B = P_{B'}^B · [w]_{B'}
Columns of P_{B'}^B = coordinates of vectors of B' expressed in B.`,
  },
  {
    slug: "transformaciones-matrices",
    dayNumber: 4,
    group: "Linear Transformations",
    title: "Linear Transformations & Matrix Form",
    shortTitle: "Transforms & Matrices",
    subtitle: "Linearity tests, uniqueness on bases & A_{B}^{C}.",
    description:
      "Check linearity without falling for the T(0)=0 trap, rebuild T(x,y) from any basis, and build matrices for ℝⁿ, polynomials {t²,t,1}, and 2×2 matrices.",
    duration: "60 min",
    sources: "C18 · C20 · C22 · TL Sheet #1–8",
    badgeBg: "#F9A8D4",
    badgeIconBg: "#DB2777",
    accent: "#DB2777",
    accentSoft: "#FDF2F8",
    ringColor: "#F472B6",
    checklist: [
      { id: "d4-1", label: "Check linearity & spot the T(0)=0 trap", minutes: "10 min" },
      { id: "d4-2", label: "Play with the 2×2 matrix transformation studio", minutes: "15 min" },
      { id: "d4-3", label: "Master the 3-step recipe for A_B^C (ℝⁿ, P₂[t], M₂ₓ₂)", minutes: "15 min" },
      { id: "d4-4", label: "Solve C20 Prob 4–6 & TL Sheet #2, #3, #7, C22 #3", minutes: "20 min" },
    ],
    toc: [
      { id: "1-what-makes-a-function-linear", label: "What makes a map linear?" },
      { id: "2-seeing-matrices-as-motion", label: "Seeing matrices as motion" },
      { id: "3-the-exact-recipe-for-a-b-c", label: "The 3-step recipe for A_B^C" },
      { id: "4-key-exam-problems", label: "Key exam problems" },
    ],
    copySummary: `# Day 4 — Linear Transformations & Matrix Representation (C18, C20)

## Definition [transformación lineal / aplicación lineal]
1. T(u + v) = T(u) + T(v)   2. T(αu) = αT(u).
TRAP: T(0) = 0 is NECESSARY, NOT sufficient (e.g. T(x,y) = (x²+y², x)).

## Uniqueness on a Basis
Knowing T(v1),...,T(vn) on a basis B uniquely determines T everywhere:
write v = Σ α_i v_i, then T(v) = Σ α_i T(v_i).

## Associated Matrix M_B^C (or A_B^C) [matriz asociada]
Column j = [T(v_j)]_C (apply T to input basis B, express in output basis C).`,
  },
  {
    slug: "nucleo-imagen-inversa",
    dayNumber: 5,
    group: "Linear Transformations",
    title: "Basis Change in T.L., Kernel, Image & Inverse",
    shortTitle: "Kernel, Image & Inverse",
    subtitle: "A' = D·A·C, ker(T), Im(T), injectivity & invertibility.",
    description:
      "The core of Taller 3: how a map's matrix changes when you switch bases, how to find ker(T) and Im(T), Rank-Nullity, and the 5 conditions for invertibility.",
    duration: "65 min",
    sources: "C21 · C22 · TL Sheet #9–13",
    badgeBg: "#C4B5FD",
    badgeIconBg: "#7C3AED",
    accent: "#7C3AED",
    accentSoft: "#F5F3FF",
    ringColor: "#A78BFA",
    checklist: [
      { id: "d5-1", label: "Trace the commutative diagram A' = D·A·C & P⁻¹AP", minutes: "15 min" },
      { id: "d5-2", label: "Visualize ker(T), Im(T) & rank in the lab", minutes: "10 min" },
      { id: "d5-3", label: "Lock in injective, surjective & invertible tests", minutes: "15 min" },
      { id: "d5-4", label: "Solve C22 Prob 1 & 4 and TL Sheet #10, #13", minutes: "25 min" },
    ],
    toc: [
      { id: "1-change-of-basis-for-a-linear-map", label: "Basis change for T (A' = DAC)" },
      { id: "2-kernel-ker-t-image-im-t-rank-nullity", label: "Kernel, Image & Rank-Nullity" },
      { id: "3-injective-surjective-bijective-invertible", label: "Injective, surjective & inverse" },
      { id: "4-key-exam-problems", label: "Key exam problems" },
    ],
    copySummary: `# Day 5 — Basis Change in T.L., ker(T), Im(T) & Inverse (C21, C22)

## Basis Change Formula
A' = D · A · C   where C = P_{B'_V}^{B_V}, D = P_{B_W}^{B'_W}.
For V = W (one basis B vs canonical Bc): A_B = P⁻¹ A_c P  ⇔  A_c = P A_B P⁻¹.

## Kernel [núcleo] & Image [imagen]
- ker(T) = {v ∈ V : T(v) = 0} ⇔ N(A) (solve Ax = 0).
- Im(T) = {T(v) : v ∈ V} ⇔ C(A) (spanned by T(basis of V)).
- Rank-Nullity: dim(V) = dim(ker T) + dim(Im T).

## Classification
- Injective [inyectiva] ⇔ ker(T) = {0} ⇔ rg(A) = dim(V). (Impossible if n > m.)
- Surjective [sobreyectiva] ⇔ Im(T) = W ⇔ rg(A) = dim(W). (Impossible if n < m.)
- Invertible [invertible] ⇔ Bijective [biyectiva] ⇔ det(A) ≠ 0 (when dim V = dim W), [T⁻¹] = A⁻¹.`,
  },
  {
    slug: "simulacro-taller-3",
    dayNumber: 6,
    group: "Linear Transformations",
    title: "Mock Taller 3 & Classic Exam Traps",
    shortTitle: "Mock Taller 3",
    subtitle: "10-question T/F sprint, 1-page cheat sheet & 60-min mock.",
    description:
      "Bring everything together before Thursday, Dec 10 with a 1-page formula sheet, a 10-question True/False drill from class slides, and a timed 5-problem mock exam.",
    duration: "60 min",
    sources: "Full Review · Taller Evaluable 3 (Dec 10)",
    badgeBg: "#FDA4AF",
    badgeIconBg: "#E11D48",
    accent: "#E11D48",
    accentSoft: "#FFF1F2",
    ringColor: "#FB7185",
    checklist: [
      { id: "d6-1", label: "Review the 1-page master formula sheet", minutes: "10 min" },
      { id: "d6-2", label: "Complete the 16-question True/False drill", minutes: "18 min" },
      { id: "d6-3", label: "Work through the timed 60-min Mock Taller 3 on paper", minutes: "30 min" },
      { id: "d6-4", label: "Grade your answers against the step-by-step rubrics", minutes: "10 min" },
    ],
    toc: [
      { id: "1-1-page-master-cheat-sheet-taller-3", label: "1-page master cheat sheet" },
      { id: "2-true-false-trap-sprint-16-real-class-questions", label: "True / False sprint (16)" },
      { id: "3-full-mock-taller-evaluable-3-60-min", label: "Full Mock Taller 3 (60 min)" },
    ],
    copySummary: `# Day 6 — Master Cheat Sheet for Taller Evaluable 3 (Dec 10)

1. Subspace [subespacio]: 0 ∈ W? u+v ∈ W? αu ∈ W?
2. Dimension n basis: n l.i. = basis = n spanning vectors.
3. 4 Subspaces (A is m×n, rank r): dim C(A)=r, dim N(A)=n-r, dim C(Aᵀ)=r, dim N(Aᵀ)=m-r.
4. Grassmann: dim(W1+W2) = dim W1 + dim W2 - dim(W1∩W2).
5. Change of basis: [w]_B = P_{B'}^B [w]_{B'}, columns of P = [v'_j]_B.
6. Matrix of T: columns of A_B^C = [T(v_j)]_C.
7. Basis change in T: A' = D · A · C.
8. Rank-Nullity: dim(V) = dim(ker T) + dim(Im T).
9. Invertible (dim V = dim W): det(A) ≠ 0 ⇔ ker(T)={0} ⇔ Im(T)=W ⇔ [T⁻¹]=A⁻¹.`,
  },
];

export const EXAM_GLOSSARY: { en: string; es: string; topic: string }[] = [
  { en: "Vector space", es: "Espacio vectorial (e.v.)", topic: "Day 1" },
  { en: "Subspace", es: "Subespacio vectorial", topic: "Day 1" },
  { en: "Linear combination", es: "Combinación lineal", topic: "Day 1" },
  { en: "Span / Generated subspace", es: "Subespacio generado (span)", topic: "Day 1" },
  { en: "Spanning set", es: "Sistema generador", topic: "Day 2" },
  { en: "Linearly independent / dependent", es: "Linealmente independiente (l.i.) / dependiente (l.d.)", topic: "Day 2" },
  { en: "Basis / Standard basis", es: "Base / Base canónica (Bc)", topic: "Day 2" },
  { en: "Basis extension", es: "Ampliación de bases", topic: "Day 2" },
  { en: "Column space / Row space", es: "Espacio columna C(A) / Espacio fila C(Aᵀ)", topic: "Day 3" },
  { en: "Null space / Left null space", es: "Espacio nulo N(A) / Espacio nulo por la izquierda N(Aᵀ)", topic: "Day 3" },
  { en: "Gaussian elimination / Row echelon", es: "Eliminación gaussiana / Matriz escalonada", topic: "Day 3" },
  { en: "Consistent / Inconsistent system", es: "SEL compatible / incompatible", topic: "Day 3" },
  { en: "Direct sum", es: "Suma directa (W₁ ⊕ W₂)", topic: "Day 3" },
  { en: "Change-of-basis matrix", es: "Matriz de cambio de base", topic: "Day 3" },
  { en: "Linear transformation / Linear map", es: "Transformación lineal / Aplicación lineal", topic: "Day 4" },
  { en: "Matrix representation", es: "Representación matricial / Matriz asociada", topic: "Day 4" },
  { en: "Kernel / Image", es: "Núcleo ker(T) / Imagen Im(T)", topic: "Day 5" },
  { en: "Injective / Surjective / Bijective", es: "Inyectiva / Sobreyectiva / Biyectiva", topic: "Day 5" },
  { en: "Homomorphism / Endomorphism / Isomorphism / Automorphism", es: "Homomorfismo / Endomorfismo / Isomorfismo / Automorfismo", topic: "Day 4" },
  { en: "Rank / Rank-Nullity / Nullity", es: "Rango rg(A) / Teorema de la dimensión / Nulidad", topic: "Day 3 & 5" },
  { en: "Rouché–Frobenius condition", es: "Teorema de Rouché–Frobenius (rg A = rg Ā)", topic: "Day 2" },
  { en: "Adjugate matrix", es: "Matriz adjunta Adj(A)", topic: "Day 5" },
];

export function getChapterBySlug(slug: string): StudyChapterMeta | undefined {
  return CHAPTERS.find((c) => c.slug === slug);
}

export function getNextChapter(slug: string): StudyChapterMeta | undefined {
  const idx = CHAPTERS.findIndex((c) => c.slug === slug);
  if (idx === -1 || idx === CHAPTERS.length - 1) return undefined;
  return CHAPTERS[idx + 1];
}

export function getPrevChapter(slug: string): StudyChapterMeta | undefined {
  const idx = CHAPTERS.findIndex((c) => c.slug === slug);
  if (idx <= 0) return undefined;
  return CHAPTERS[idx - 1];
}
