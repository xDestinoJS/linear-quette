export const BANNED_SLOP_WORDS = [
  "delve",
  "delving",
  "tapestry",
  "testament",
  "seamless",
  "seamlessly",
  "game-changer",
  "crucial",
  "pivotal",
  "landscape",
  "foster",
  "underscore",
  "underscores",
  "leverage",
  "unpack",
  "realm",
  "embark",
  "myriad",
  "plethora",
  "paramount",
  "holistic",
  "synergy",
  "nuance",
  "nuanced",
  "comprehensive",
  "elevate",
  "unlock",
  "unleash",
  "transformative",
  "cornerstone",
  "beacon",
  "intricate",
  "meticulous",
  "leveraging",
] as const;

export const BANNED_SLOP_PHRASES = [
  "it is worth noting that",
  "it's worth noting that",
  "it is important to note that",
  "it's important to note that",
  "plays a pivotal role",
  "plays a crucial role",
  "at its core",
  "in today's world",
  "serves as a",
  "a testament to",
  "let's dive in",
  "let us dive in",
  "let's dive into",
  "in essence,",
  "in conclusion,",
  "to summarize,",
] as const;

export const DISMISSIVE_MINIMIZERS = [
  "simply",
  "effortless",
  "effortlessly",
  "trivial",
  "trivially",
  "obviously",
  "piece of cake",
  "no-brainer",
  "straightforward",
] as const;

export const HIDDEN_MEANING_IDIOMS: { pattern: RegExp; label: string; tip: string }[] = [
  {
    pattern: /\bread\s+off\b/gi,
    label: "read off",
    tip: 'Describe the literal action on the page (e.g. "count how many non-zero rows are left" or "copy the numbers in front of y and z").',
  },
  {
    pattern: /\bfalls\s+(?:right\s+)?out(?:\s+of)?\b/gi,
    label: "falls out of",
    tip: "Show the exact step that produces the answer instead of saying it 'falls out'.",
  },
  {
    pattern: /\bby\s+inspection\b/gi,
    label: "by inspection",
    tip: "Tell the student exactly what to look at with their eyes (e.g. 'notice row 2 is twice row 1').",
  },
  {
    pattern: /\b(?:without loss of generality|wlog)\b/gi,
    label: "without loss of generality",
    tip: "Explain in one plain sentence why the same steps work for all cases.",
  },
  {
    pattern: /\b(?:vanishes|drops\s+out)\b/gi,
    label: "vanishes / drops out",
    tip: 'Say "equals 0" or "cancels out to 0" literally.',
  },
  {
    pattern: /\b(?:plays\s+nicely\s+with|well-behaved)\b/gi,
    label: "plays nicely / well-behaved",
    tip: "Name the exact rule that works (e.g. 'respects adding and multiplying').",
  },
  {
    pattern: /\b(?:hence|thus|it follows that)\b/gi,
    label: "hence / thus / it follows that",
    tip: 'Use plain connectors like "so" or "which means".',
  },
  {
    pattern: /\bpull\s+out\b/gi,
    label: "pull out",
    tip: 'Say the literal algebra step (e.g. "factor y and z in front of their own vectors").',
  },
  {
    pattern: /\b(?:crush(?:ed|es|ing)?|squash(?:ed|es|ing)?)\b|\b(?:kill(?:ed|s|ing)?|destroy(?:ed|s|ing)?)\s+(?:to\s+(?:0|zero)|the\s+(?:vector|direction|dimension|area|plane)|a\s+direction)\b/gi,
    label: "vague action metaphor (crushed / squashed)",
    tip: 'State the literal mathematical result instead (e.g. "produces Ax = 0", "maps to zero", or "outputs (x, 0)").',
  },
];

export const JARGON_GLOSS_HINTS: Record<string, string> = {
  rank: 'count of non-zero rows left after simplifying the matrix',
  pivot: 'first non-zero number at the start of a row',
  echelon: 'staircase pattern of zeros in the bottom-left corner',
  homogeneous: 'every equation equals 0 on the right side',
  consistent: 'has at least one working solution (no impossible row like 0 = 5)',
  invertible: 'can be reversed cleanly without losing information',
  kernel: 'all inputs that get turned into 0',
  orthogonal: 'meets at a 90-degree angle (dot product = 0)',
  eigenvalue: 'stretch factor along a direction that does not rotate',
  eigenspace: 'the whole line or plane of vectors sharing one stretch factor',
  'characteristic equation': "the matrix's fingerprint equation whose roots lock in its exact stretch factors",
  carbocation: 'a carbon atom missing electrons with a +1 charge',
  aprotic: 'a solvent with no O-H or N-H bonds',
  bipartite: 'vertices can be split into two color groups with edges only between groups',
};

const SYCOPHANTIC_OPENER_RE =
  /^(?:great question|that(?:'s| is) a great(?: question)?|let(?:'s| us) dive(?: in| into)?|here(?:'s| is) a (?:quick )?breakdown|certainly|absolutely|of course|sure thing)[!.,:\-\s]*/i;

const BINARY_CONTRAST_RE =
  /\b(?:it(?:'s| is)|this is|that(?:'s| is)|they(?:'re| are))?\s*not\s+(?:just|only|merely|about)\b[^.?!]{2,80}[,;]\s*(?:it(?:'s| is)|but(?:\s+rather)?|they(?:'re| are))\b/gi;

const INANIMATE_AGENCY_RE =
  /\b(?:the|this|these|that|a|an)?\s*(?:theorem|equation|matrix|formula|concept|method|rule|system|algorithm|data|study block|guide|section|property|lemma|corollary)\s+(?:dictates|reveals|unlocks|empowers|ensures|demands|speaks|underscores|highlights|demonstrates|distills|drives|forces)\b/gi;

const BANNED_WORD_RE = new RegExp(`\\b(${BANNED_SLOP_WORDS.join("|")})\\b`, "gi");
const DISMISSIVE_RE = new RegExp(`\\b(${DISMISSIVE_MINIMIZERS.join("|")})\\b`, "gi");
const BOLD_BULLET_SKELETON_RE = /(?:^|\n)\s*[-*•]\s+\*\*[^*]{2,40}:\*\*/g;

const SPATIAL_POINTER_RE =
  /\b(?:columns?|rows?|matrix|matrices|entries|entry|pivots?|vertices|vertex|edges?|nodes?|indices|index|diagonals?|axes|axis)\b/gi;
const PROCEDURAL_ACTION_RE =
  /\b(?:note|find|check|copy|take|pick|grab|move|swap|multiply|reduce|simplify|substitute|extract|match|trace|compare|select|keep|count|read|solve)\b/gi;
const CHAIN_CONNECTOR_RE = /\b(?:and|then|before|after|while)\b/i;
const PARENTHETICAL_PROSE_RE = /\(([^()]{12,})\)/g;
const ABSTRACT_INDEX_VAR_RE = /\b[a-zA-Z]_(?:\{?[ijkmn]\}?)|[a-zA-Z][ᵢⱼₖₘₙ]/g;
const COORD_TUPLE_RE = /\(\s*-?\d+(?:\.\d+)?(?:\s*,\s*-?\d+(?:\.\d+)?)+\s*\)/g;
const MIND_INVENTION_RE =
  /\b(?:picture|imagine|envision|visualize)\s+(?:a|an|the|that|two|some|any|this|[a-z]+ing)\b/gi;
const SYMBOLIC_OP_SPAN_RE = /[=+\-*/]|\\(?:frac|cdot|times|to|mapsto)/;
const SIMPLE_COORD_ASSIGN_RE = /^[a-zA-Z0-9_\\{}\s]+\s*=\s*\([^)]*\d[^)]*\)$/;
// Concrete literals that contain '-' or '\times' without being symbolic derivations
const NON_EQUATION_MATH_SPAN_RE =
  /^(?:-?\d+(?:\.\d+)?|\(\s*-?\d+(?:\.\d+)?(?:\s*,\s*-?\d+(?:\.\d+)?)+\s*\)(?:\s*\\(?:in|notin)\s*[A-Za-z0-9_\\{}^]+)?|\d+\s*\\times\s*\d+|M_\{?[a-zA-Z0-9\s\\times]+\}?(?:\([^)]*\))?|\\begin\{[bpv]?matrix\}[\d\s&\\\-.,]+\\end\{[bpv]?matrix\})$/;

export const ANTI_SLOP_SYSTEM_BLOCK = `CRAMMY WRITER v4.3.1 — PEDAGOGY, GROUNDING & ANTI-SLOP RULES (CRITICAL):
- Priority order: 1) Mathematical & factual accuracy, 2) Clarity for a tired first-time reader, 3) Tight, natural human voice.
- CONCISE BUDGET (180-260 WORDS PER CONCEPT, 2-3 SENTENCES PER PARAGRAPH): Every sentence must carry new meaning. Cut repetitive restatements, throat-clearing, and motivational closings.
- CARRY EVERY EXAMPLE THROUGH (ZERO DRIVE-BY EXAMPLES): Whenever you introduce a concrete matrix, vector, or equation as an example, you MUST compute with that exact example in the very next 1-2 sentences (showing its product, output, or null-space check). Never drop a concrete matrix in sentence 1 and abandon it, and never jam an abstract shape ("m x n") and a concrete shape ("2-by-3") into the same noun phrase.
- SLOW TERM RAMP & NAME MOTIVATION (EARN EVERY EXAM WORD — Bai et al. §4): Keep every official exam term so the student recognizes it on exam day, but NEVER front-load 2+ formal terms in paragraph 1. Start with one concrete problem with real numbers, show what happens in plain words, then name ONE official term right after the reader sees what it does. When a term's name sounds arbitrary (like "characteristic equation", "determinant", or "eigenspace"), briefly explain WHY it has that name or what job it does (e.g. "called the characteristic equation because it acts as the matrix's fingerprint, locking in its exact stretch factors").
- MEANING BEFORE MECHANICS: Derive WHY a formula or step must hold (e.g. geometry of a missing 3x3 square, or why a collapsed matrix has 0 area) so the rule feels inevitable, not like an arbitrary recipe.
- 1 ALGEBRAIC IDEA PER PARAGRAPH & TAGGED STACKS (ZERO SYMBOL WALLS): Give each algebraic leap (like inserting the identity matrix I, OR setting det = 0) its OWN short 2-sentence paragraph with at most 2-3 inline equations per prose line. Never jam 4+ equations into one paragraph, and NEVER dump 2+ bare equations in a row without telling the reader where the first line came from and what each step does. Put multi-step algebra on short separate lines where EVERY line carries a 2-to-5 word action tag in brackets (e.g. "$(2 - \\lambda)(2 - \\lambda) - 1 = 0$ [area formula $ad - bc = 0$]", "$\\lambda^2 - 4\\lambda + 3 = 0$ [expand brackets]", "$(\\lambda - 3)(\\lambda - 1) = 0$ [factor to isolate $\\lambda$]").
- CONCRETE MICRO-EXAMPLE ON EVERY DEFINITION: Never define spatial objects with pure variables alone (like "m rows and n columns")—attach a tiny concrete numeric example right in the line (e.g. "2-by-2 grids like [[1, 0], [0, 2]]").
- VISUAL / GRAPH ANCHOR (KEEP GEOMETRY ALIVE): Whenever a topic involves space, curves, area, vectors, transformations, or distributions, include ONE concise inline visual cue (15-25 words) in the format "[GRAPH: ...]" naming the exact 2-3 plotted objects, axes, and what visually happens right before the algebra. Never tell the student to "picture", "imagine", or "visualize" in their head.
- LITERAL MATH OUTCOMES ONLY (NO VAGUE METAPHORS): Never write "crushed to zero", "squashed", "killed", "destroyed", "read off", "falls right out", "by inspection", "vanishes", or "hence". State the literal mathematical step or result ("produces Ax = 0", "maps to zero", "outputs (x, 0)").
- PLAIN HEADINGS FIRST: Write headings in plain English naming the concrete idea, with the official term in parentheses (e.g. "Why adding (b/2)^2 finishes a broken square (Completing the Square)").
- ACTIONABILITY OVER CHEERLEADING TONE (Bai et al., 2026, r = -0.49): Start directly with the concept. Zero filler openers ("Great question!", "Let's dive in"), zero mid-text praise ("Great effort!", "You're almost there!", "Good intuition"), zero cutesy metaphors, zero forced jokes, and zero robotic check-ins ("Has that become clearer?").
- CLEAN VOICE: Never use em dashes (—), binary contrast clichés ("not just X, it's Y"), inanimate human verbs ("this theorem dictates..."), dismissive words ("simply", "effortlessly", "trivial", "piece of cake"), or stock AI buzzwords (delve, tapestry, testament, seamless, crucial, pivotal, landscape, foster, leverage, unpack, myriad, paramount, holistic, nuance, elevate, unlock, cornerstone).
- CURRICULAR GROUNDING & REFUTATIONAL TRAPS (Bai et al. §4): Follow the source notation/method; in exam traps, name the exact faulty rule and refute it with a concrete numeric counterexample.
- NON-LEAKY HINTS & PERSONALIZED PACING (Reddig et al., 2025; Suh, 2025): For hints, state positively where to look (Orientation) or which property/formula to test (Method) and stop cleanly before giving any candidate answer vector, coordinate tuple, or simplified numeric value. If mastered topics are given, bridge in 3-5 words instead of re-teaching them.`;

export const HUMAN_STUDY_FEW_SHOT = `FEW-SHOT EXAMPLES OF CRAMMY WRITER v4.1 (TIGHT, EARNED TERMS, VISUAL ANCHOR, TAGGED ALGEBRA):

Example 1 (Slow Term Ramp + Name Motivation — ~190 words):
Heading: "Why a 90%-accurate positive test can still mean an 8% chance of being sick (Bayes' Theorem)"
Paragraph 1: "Suppose 1,000 people take a medical test. Only 10 actually have the disease (1%), while 990 are healthy (99%)."
Paragraph 2: "Before anyone takes a test, your starting chance of being sick is $10 / 1000 = 1\\%$. On exams, this starting rate is called the prior probability, written $P(D)$, because it comes prior to seeing any test evidence."
Paragraph 3: "Now run the test. It catches 90% of sick people, so 9 of the 10 sick people test positive. That hit rate when the disease is present is called the likelihood, written $P(+ \\mid D)$."
Paragraph 4: "The test also misfires on 10% of healthy people, flagging 99 of them as positive. Those wrong alarms are called false positives."
Paragraph 5: "Count everyone holding a positive test: 9 sick plus 99 healthy makes 108 positives total. Only 9 out of 108 (8.3%) are actually sick."
Paragraph 6: "That updated chance after seeing the test result is the posterior probability, written $P(D \\mid +)$. Writing true positives divided by all positives gives Bayes' Theorem: $P(D \\mid +) = \\frac{P(+ \\mid D)\\, P(D)}{P(+)}$. Here the bottom term $P(+)$ (all positives combined) is the marginal likelihood."

Example 2 (Visual Anchor + Tagged Algebra Stack — ~125 words):
Heading: "Where a parabola crosses the x-axis (Quadratic Formula & Discriminant)"
Paragraph 1: "Take $y = x^2 - 4x + 3$. You want the x-values where the curve hits height $y = 0$."
Visual: "[GRAPH: Parabola y = x^2 - 4x + 3 dipping below the x-axis with its lowest point at (2, -1), crossing the x-axis at x = 1 and x = 3]"
Paragraph 2: "Rewrite $x^2 - 4x$ as a square to isolate $x$:"
Steps:
$(x - 2)^2 - 4 + 3 = 0$ [complete the square for $x^2 - 4x$]
$(x - 2)^2 = 1$ [combine $-4 + 3$ and move to right side]
$x - 2 = \\pm 1$ [take square root of both sides]
$x = 3$ or $x = 1$ [add 2 to get both crossings]
Paragraph 3: "Notice the number $1$ inside the square root decides whether the parabola crosses twice (positive), touches once (zero), or misses the axis (negative). That is why $b^2 - 4ac$ is called the discriminant: it discriminates between those three crossing cases."`;

export type QualityQuadrant =
  | "Optimal (Clear & Deep)"
  | "Dense (Needs Simplifying)"
  | "Shallow Fluff"
  | "Vague & Dense";

export interface SlopIssue {
  kind:
    | "opener"
    | "em_dash"
    | "banned_word"
    | "banned_phrase"
    | "binary_contrast"
    | "inanimate_agency"
    | "dismissive"
    | "hidden_idiom"
    | "undefined_jargon"
    | "gloss_pileup"
    | "symbol_wall"
    | "abstract_procedure"
    | "bold_bullet"
    | "long_sentence"
    | "repetition_loop"
    | "sycophantic_praise"
    | "untagged_equation_stack";
  snippet: string;
  suggestion: string;
}

export interface SlopReport {
  wordCount: number;
  emDashCount: number;
  openerHits: number;
  bannedWords: string[];
  bannedPhrases: string[];
  contrastCliches: string[];
  inanimateAgencyHits: string[];
  dismissiveWords: string[];
  hiddenIdiomHits: string[];
  undefinedJargonHits: string[];
  glossPileupCount: number;
  symbolWallCount: number;
  untaggedEquationStackCount: number;
  abstractProcedureHits: string[];
  boldBulletSkeletons: number;
  longSentenceCount: number;
  repetitionLoopCount: number;
  sycophanticPraiseHits: string[];
  visualAnchorCount: number;
  sentenceBurstiness: number; // std-dev of sentence word lengths; higher = more human rhythm
  estimatedReadingSeconds: number; // ELI-WHY 14.69 ms/char benchmark
  fleschKincaidEase: number; // 0-100 syntactic fluency (higher = easier to parse)
  lexicalDensityRatio: number; // conceptual/STEM substance density (CAREC proxy)
  qualityQuadrant: QualityQuadrant;
  totalTells: number;
  tellsPer1000Words: number;
  needsRewrite: boolean;
  autoCleanedChanges: number;
  issues: SlopIssue[];
}

export interface HintLeakCheck {
  leaked: boolean;
  leakedTokens: string[];
}

export interface FidelityCheck {
  passed: boolean;
  missingMathSpans: string[];
  missingNumbers: string[];
}

/**
 * Splits text around $...$ and $$...$$ math spans so deterministic cleanup
 * never alters formulas, operators, or numbers inside LaTeX.
 */
function mapOutsideMath(text: string, fn: (segment: string) => string): string {
  const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)/g);
  return parts
    .map((part, idx) => (idx % 2 === 1 ? part : fn(part)))
    .join("");
}

const SAFE_PHRASE_DELETIONS: [RegExp, string][] = [
  [/\b(?:it is|it's) (?:worth|important to) not(?:ing|e) that\s+/gi, ""],
  [/\bin essence,\s*/gi, ""],
  [/\bat its core,\s*/gi, ""],
  [/\bplays a (?:pivotal|crucial) role in\b/gi, "matters for"],
  [/\bserves as a\b/gi, "acts as a"],
  [/\bdelve(?:s|d|ing)? into\b/gi, "look at"],
  [/\bseamlessly\b/gi, "smoothly"],
  [/\bseamless\b/gi, "smooth"],
  [/\bleveraging\b/gi, "using"],
  [/\bleverage(?:s|d)?\b/gi, "use"],
  [/\bmyriad of\b/gi, "many"],
  [/\bplethora of\b/gi, "many"],
  [/\bparamount\b/gi, "important"],
  [/\bcrucial\b/gi, "key"],
  [/\bpivotal\b/gi, "key"],
  [/\bholistic\b/gi, "complete"],
  [/\bit follows that\s+/gi, "so "],
  [/\bhence,\s*/gi, "so, "],
  [/\bthus,\s*/gi, "so, "],
];

function cleanProseSegment(segment: string): { text: string; changes: number } {
  let out = segment;
  let changes = 0;

  // Replace em-dashes cleanly outside math
  const emDashes = (out.match(/\s*—\s*/g) ?? []).length;
  if (emDashes > 0) {
    out = out.replace(/\s+—\s+/g, ", ").replace(/—/g, ", ");
    changes += emDashes;
  }

  // Apply zero-risk deterministic slop phrase replacements
  for (const [re, replacement] of SAFE_PHRASE_DELETIONS) {
    const matches = out.match(re);
    if (matches && matches.length > 0) {
      out = out.replace(re, replacement);
      changes += matches.length;
    }
  }

  // Fix capitalization if phrase deletion started a sentence
  out = out.replace(/(^|[.!?]\s+)([a-z])/g, (_, prefix: string, ch: string) => prefix + ch.toUpperCase());

  return { text: out, changes };
}

export function cleanTextPreservingMath(
  text: string,
  stripOpener = false
): { text: string; changes: number; hadOpener: boolean } {
  if (!text) return { text, changes: 0, hadOpener: false };

  let current = text;
  let changes = 0;
  let hadOpener = false;

  if (stripOpener && SYCOPHANTIC_OPENER_RE.test(current)) {
    hadOpener = true;
    current = current.replace(SYCOPHANTIC_OPENER_RE, "").trimStart();
    if (current.length > 0) {
      current = current[0].toUpperCase() + current.slice(1);
    }
    changes += 1;
  }

  const cleaned = mapOutsideMath(current, (seg) => {
    const res = cleanProseSegment(seg);
    changes += res.changes;
    return res.text;
  });

  return {
    text: cleaned
      .replace(/[ \t]{2,}/g, " ")
      .replace(/[ \t]*\n[ \t]*/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim(),
    changes,
    hadOpener,
  };
}

export function extractMathAndNumbers(text: string): {
  mathSpans: string[];
  numbers: string[];
} {
  const mathSpans = Array.from(
    new Set(text.match(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g) ?? [])
  );
  const prose = text.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g, " ");
  const numbers = Array.from(new Set(prose.match(/\b\d+(?:\.\d+)?%?\b/g) ?? []));
  return { mathSpans, numbers };
}

function normalizeMathSpan(tex: string): string {
  return tex.replace(/\s+/g, "").trim();
}

/**
 * Verifies that any cleanup or LLM rewrite preserved every formula and number.
 * Compares normalized math spans and exact numeric tokens (not naive substrings).
 */
export function verifyFactualFidelity(original: string, rewritten: string): FidelityCheck {
  const before = extractMathAndNumbers(original);
  const after = extractMathAndNumbers(rewritten);
  const afterMathSet = new Set(after.mathSpans.map(normalizeMathSpan));
  const afterNumberSet = new Set(after.numbers);

  const missingMathSpans = before.mathSpans.filter(
    (m) => !afterMathSet.has(normalizeMathSpan(m))
  );
  const missingNumbers = before.numbers.filter((n) => !afterNumberSet.has(n));
  return {
    passed: missingMathSpans.length === 0 && missingNumbers.length === 0,
    missingMathSpans,
    missingNumbers,
  };
}

function hasRealNumericExample(text: string): boolean {
  const withoutLabels = text
    .replace(/\b(?:step|row|col|column|part|day|panel|sheet|prob|problem|box)\s*\d+\b/gi, " ")
    .replace(/\b[123]D\b/gi, " ");
  return /\d/.test(withoutLabels);
}

function splitSentencesPreservingMath(
  raw: string
): { rawSentence: string; proseSentence: string }[] {
  const mathTokens: string[] = [];
  const tokenized = raw.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g, (m) => {
    const idx = mathTokens.length;
    mathTokens.push(m);
    return ` __CRAMMY_MATH_${idx}__ `;
  });

  return tokenized
    .split(/(?:[.!?]+(?=\s|$)|\r?\n+)/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const proseSentence = part
        .replace(/__CRAMMY_MATH_\d+__/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      const rawSentence = part.replace(
        /__CRAMMY_MATH_(\d+)__/g,
        (_, idxStr: string) => mathTokens[Number(idxStr)] ?? ""
      );
      return { rawSentence, proseSentence };
    })
    .filter((item) => item.proseSentence.length > 0);
}

const REPETITION_LOOP_WORD_RE =
  /\b([a-z]{4,}|[a-z]{3,}(?:-[a-z]{3,})+)(?:[\s-]+\1\b)+/gi;
const REPETITION_LOOP_PHRASE_RE =
  /\b([a-z]{2,}\s+[a-z]{2,}\s+[a-z]{2,})\s+\1\b/gi;
// Bai et al. (2026, MRBench r = -0.49): mid-text cheerleading trades off against actionability
const SYCOPHANTIC_PRAISE_RE =
  /\b(?:great effort|nice try|good try|you(?:'re| are) (?:so close|almost there|on the right track)|good intuition|great intuition|close,?\s+just)\b/gi;
const HINT_FINAL_ANSWER_PHRASE_RE =
  /\b(?:therefore|thus|which gives|simplifies to|the (?:final )?answer is)\s*(?:=|\$|-?\d)/i;
const COMMON_LONG_WORDS = new Set([
  "everyone",
  "everything",
  "everybody",
  "understand",
  "important",
  "together",
  "another",
  "however",
  "actually",
  "basically",
  "different",
  "generally",
  "specifically",
  "already",
  "upcoming",
  "helpful",
  "possible",
  "remember",
  "following",
  "situation",
  "considered",
]);
const STEM_CONCEPT_WORD_RE =
  /^(?:matrix|matrices|vector|vectors|eigenvalue|eigenvalues|eigenvector|eigenvectors|determinant|orthogonal|orthonormal|projection|projections|subspace|subspaces|null|nullity|pivot|pivots|span|basis|rank|kernel|gradient|derivative|derivatives|integral|theorem|formula|equation|equations|variable|variables|coefficient|coefficients|polynomial|factor|factors|slope|area|volume|axis|axes|transform|transformation|invertible|scalar|scalars|product|magnitude|angle|unit|identity|row|rows|column|columns|dot|gram|schmidt|linear|independent|dependent)$/i;

function countSyllables(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!clean) return 0;
  if (clean.length <= 3) return 1;
  const trimmed = clean.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "");
  const matches = trimmed.match(/[aeiouy]{1,2}/g);
  return Math.max(1, matches ? matches.length : 1);
}

function computeReadabilityAndQuadrant(
  texts: string[],
  sentenceCount: number
): {
  estimatedReadingSeconds: number;
  fleschKincaidEase: number;
  lexicalDensityRatio: number;
  qualityQuadrant: QualityQuadrant;
} {
  const fullRaw = texts.join("\n").trim();
  const proseOnly = fullRaw.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g, " ").trim();
  const words = proseOnly.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // Joshi et al. (ACL 2025): human reading time scales at ~14.69 ms per character
  const estimatedReadingSeconds =
    fullRaw.length > 0 ? Number(((fullRaw.length * 14.69) / 1000).toFixed(1)) : 0;

  if (wordCount === 0) {
    return {
      estimatedReadingSeconds: 0,
      fleschKincaidEase: 0,
      lexicalDensityRatio: 0,
      qualityQuadrant: "Shallow Fluff",
    };
  }

  let totalSyllables = 0;
  let conceptTokens = 0;
  for (const rawW of words) {
    const alpha = rawW.toLowerCase().replace(/[^a-z]/g, "");
    const syl = countSyllables(rawW);
    totalSyllables += syl;
    if (!alpha || COMMON_LONG_WORDS.has(alpha)) continue;
    if (STEM_CONCEPT_WORD_RE.test(alpha) || syl >= 3) {
      conceptTokens += 1;
    }
  }

  // Inline and display math expressions carry dense conceptual information
  const mathSpanCount = (fullRaw.match(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g) ?? []).length;
  conceptTokens += mathSpanCount;

  const safeSentences = Math.max(1, sentenceCount);
  const rawFlesch =
    206.835 - 1.015 * (wordCount / safeSentences) - 84.6 * (totalSyllables / wordCount);
  const fleschKincaidEase = Number(Math.max(0, Math.min(100, rawFlesch)).toFixed(1));
  const lexicalDensityRatio = Number(Math.min(1, conceptTokens / wordCount).toFixed(2));

  // Reddig et al. (IJAIED 2025): 2x2 CAREC (conceptual precision) x CML2RI (fluency)
  const highFluency = fleschKincaidEase >= 55;
  const highDepth = lexicalDensityRatio >= 0.16;
  let qualityQuadrant: QualityQuadrant;
  if (highFluency && highDepth) {
    qualityQuadrant = "Optimal (Clear & Deep)";
  } else if (!highFluency && highDepth) {
    qualityQuadrant = "Dense (Needs Simplifying)";
  } else if (highFluency && !highDepth) {
    qualityQuadrant = "Shallow Fluff";
  } else {
    qualityQuadrant = "Vague & Dense";
  }

  return {
    estimatedReadingSeconds,
    fleschKincaidEase,
    lexicalDensityRatio,
    qualityQuadrant,
  };
}

export function scoreTextSlop(
  texts: string[],
  rawOpenerHits = 0,
  autoCleanedChanges = 0
): SlopReport {
  let wordCount = 0;
  let emDashCount = 0;
  let repetitionLoopCount = 0;
  const bannedSet: string[] = [];
  const bannedPhraseSet: string[] = [];
  const contrastSet: string[] = [];
  const inanimateSet: string[] = [];
  const dismissiveSet: string[] = [];
  const hiddenIdiomSet: string[] = [];
  const undefinedJargonSet: string[] = [];
  const abstractProcedureSet: string[] = [];
  const sycophanticPraiseSet: string[] = [];
  const seenJargon = new Set<string>();
  let glossPileupCount = 0;
  let symbolWallCount = 0;
  let untaggedEquationStackCount = 0;
  let boldBulletSkeletons = 0;
  let longSentenceCount = 0;
  let visualAnchorCount = 0;
  const proseTextsForReadability: string[] = [];
  const sentenceLengths: number[] = [];
  const issues: SlopIssue[] = [];

  if (rawOpenerHits > 0) {
    issues.push({
      kind: "opener",
      snippet: `${rawOpenerHits} filler opener(s) stripped`,
      suggestion: "Start directly with the concept or answer.",
    });
  }

  for (let textIdx = 0; textIdx < texts.length; textIdx++) {
    const raw = texts[textIdx];
    const trimmedRaw = raw.trim();
    if (/^\[(?:GRAPH|VISUAL|DIAGRAM):[\s\S]*\]$/i.test(trimmedRaw)) {
      visualAnchorCount += 1;
      continue;
    }
    proseTextsForReadability.push(raw);
    const nextParagraphSentences = texts[textIdx + 1]
      ? splitSentencesPreservingMath(texts[textIdx + 1])
      : [];
    const proseOnly = raw.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g, " ");
    const lower = proseOnly.toLowerCase();
    const words = proseOnly.trim().split(/\s+/).filter(Boolean);
    wordCount += words.length;

    const dashes = (proseOnly.match(/—/g) ?? []).length;
    emDashCount += dashes;
    if (dashes > 0) {
      issues.push({
        kind: "em_dash",
        snippet: `Found ${dashes} em-dash(es)`,
        suggestion: "Replace em-dashes with commas, periods, or explicit connectors.",
      });
    }

    for (const m of proseOnly.matchAll(REPETITION_LOOP_WORD_RE)) {
      repetitionLoopCount += 1;
      issues.push({
        kind: "repetition_loop",
        snippet: m[0],
        suggestion: "Collapse duplicated token/compound from decoding loop.",
      });
    }
    for (const m of proseOnly.matchAll(REPETITION_LOOP_PHRASE_RE)) {
      repetitionLoopCount += 1;
      issues.push({
        kind: "repetition_loop",
        snippet: m[0],
        suggestion: "Remove duplicated n-gram phrase and keep one clean statement.",
      });
    }
    for (const m of proseOnly.matchAll(SYCOPHANTIC_PRAISE_RE)) {
      sycophanticPraiseSet.push(m[0].toLowerCase());
      issues.push({
        kind: "sycophantic_praise",
        snippet: m[0],
        suggestion:
          "Cut hollow tutor cheerleading (Bai et al., 2026) and point directly to the exact symbol or next step.",
      });
    }

    for (const m of proseOnly.matchAll(BANNED_WORD_RE)) {
      const w = m[1].toLowerCase();
      bannedSet.push(w);
      issues.push({
        kind: "banned_word",
        snippet: m[0],
        suggestion: `Replace stock AI word "${w}" with plain everyday wording.`,
      });
    }

    for (const phrase of BANNED_SLOP_PHRASES) {
      if (lower.includes(phrase)) {
        bannedPhraseSet.push(phrase);
        issues.push({
          kind: "banned_phrase",
          snippet: phrase,
          suggestion: `Cut filler phrase "${phrase}" and state the fact directly.`,
        });
      }
    }

    for (const m of proseOnly.matchAll(BINARY_CONTRAST_RE)) {
      const hit = m[0].trim();
      contrastSet.push(hit);
      issues.push({
        kind: "binary_contrast",
        snippet: hit,
        suggestion: 'Avoid "not just X, it is Y" rhetoric; state what it actually is.',
      });
    }

    for (const m of proseOnly.matchAll(INANIMATE_AGENCY_RE)) {
      const hit = m[0].trim();
      inanimateSet.push(hit);
      issues.push({
        kind: "inanimate_agency",
        snippet: hit,
        suggestion: `Rewrite "${hit}" with "you" as the subject (e.g. "When you apply..., you see...").`,
      });
    }

    for (const m of proseOnly.matchAll(DISMISSIVE_RE)) {
      const w = m[1].toLowerCase();
      // Official linear-algebra terms like "trivial space" or "trivial solution" are not dismissive prose
      if (w === "trivial" && m.index !== undefined) {
        const after = proseOnly.slice(m.index, m.index + 32);
        if (/^trivial\s+(?:space|subspace|solution|vector|case|combination)\b/i.test(after)) {
          continue;
        }
      }
      dismissiveSet.push(w);
      issues.push({
        kind: "dismissive",
        snippet: m[0],
        suggestion: `Remove "${w}" so tough concepts never sound dismissive.`,
      });
    }

    for (const idiom of HIDDEN_MEANING_IDIOMS) {
      for (const m of proseOnly.matchAll(idiom.pattern)) {
        hiddenIdiomSet.push(m[0].trim());
        issues.push({
          kind: "hidden_idiom",
          snippet: m[0].trim(),
          suggestion: idiom.tip,
        });
      }
    }

    const isHeadingLine =
      textIdx === 0 &&
      texts.length > 1 &&
      words.length <= 16 &&
      !/[.!?]$/.test(raw.trim());

    if (!isHeadingLine) {
      for (const [term, gloss] of Object.entries(JARGON_GLOSS_HINTS)) {
        if (seenJargon.has(term)) continue;
        const re = new RegExp(`\\b${term}\\b`, "i");
        const match = re.exec(proseOnly);
        if (match) {
          seenJargon.add(term);
          const start = Math.max(0, match.index - 60);
          const end = Math.min(proseOnly.length, match.index + term.length + 75);
          const window = proseOnly.slice(start, end);
          const parenMatches = Array.from(window.matchAll(/\(([^()]{4,})\)/g)).map((pm) =>
            pm[1].trim()
          );
          const hasProseGlossParen = parenMatches.some(
            (inner) =>
              !/^or\s+/i.test(inner) && (inner.match(/[a-zA-Z]{2,}/g) ?? []).length >= 2
          );
          const hasNearbyGloss =
            hasProseGlossParen ||
            /\b(?:means|is a|is the|is its|is called|are called|called|known as|named|counts?|how many|number of|that is|because|fingerprint|sharing|stretch factor)\b|:/i.test(
              window
            );
          if (!hasNearbyGloss) {
            undefinedJargonSet.push(term);
            issues.push({
              kind: "undefined_jargon",
              snippet: `"${term}" used without plain-English meaning`,
              suggestion: `On first mention, add what "${term}" literally is (e.g. "${gloss}").`,
            });
          }
        }
      }
    }

    const boldHits = (proseOnly.match(BOLD_BULLET_SKELETON_RE) ?? []).length;
    if (boldHits >= 2) {
      boldBulletSkeletons += boldHits;
      issues.push({
        kind: "bold_bullet",
        snippet: `${boldHits} "**Bold:** ..." bullets`,
        suggestion: "Use natural paragraphs instead of bold-lead bullet walls.",
      });
    }

    const proseParens = Array.from(proseOnly.matchAll(PARENTHETICAL_PROSE_RE)).filter(
      (m) => (m[1].match(/[a-zA-Z]{2,}/g) ?? []).length >= 3
    );
    if (proseParens.length >= 3) {
      glossPileupCount += 1;
      issues.push({
        kind: "gloss_pileup",
        snippet: `${proseParens.length} parenthetical glosses in one paragraph`,
        suggestion:
          "Cap at 1-2 glosses per paragraph: cut redundant synonyms (like using both 'invertible' and 'singular') and weave plain meanings into the sentence.",
      });
    }

    // Check symbol_wall per prose line (so vertical equation stacks don't false-positive)
    const rawLines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    for (const line of rawLines) {
      const isDisplayOrBullet = /^\$\$|\$\$|(?:^[-*•]|^\d+\.)\s+/.test(line);
      if (isDisplayOrBullet) continue;
      const inlineMathSpans = Array.from(line.matchAll(/\$([^$\n]+)\$/g)).map((m) =>
        m[1].trim()
      );
      const symbolicOps = inlineMathSpans.filter(
        (tex) =>
          SYMBOLIC_OP_SPAN_RE.test(tex) &&
          !SIMPLE_COORD_ASSIGN_RE.test(tex) &&
          !NON_EQUATION_MATH_SPAN_RE.test(tex)
      );
      if (symbolicOps.length >= 4) {
        symbolWallCount += 1;
        issues.push({
          kind: "symbol_wall",
          snippet: `${symbolicOps.length} inline equations jammed into one paragraph`,
          suggestion:
            "Break multi-step symbol derivations onto separate short lines, put a 2-to-4 word action tag beside each line (e.g. '[expand brackets]'), and check with real numbers.",
        });
      }
    }

    // Detect untagged bare equation stacks (2+ consecutive equation lines with no prose/bracket action tag)
    if (rawLines.length >= 2) {
      let bareEqStreak = 0;
      let flaggedStack = false;
      for (const line of rawLines) {
        const hasEquals = /=/.test(line);
        const outsideMath = line.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g, " ");
        const proseWordCount = (outsideMath.match(/\b[a-zA-Z]{3,}\b/g) ?? []).length;
        const hasActionTag = /\[[^\[\]]*[a-zA-Z]{3,}[^\[\]]*\]/.test(line);
        const isBareEquationLine = hasEquals && !hasActionTag && proseWordCount < 2;
        if (isBareEquationLine) {
          bareEqStreak += 1;
          if (bareEqStreak >= 2 && !flaggedStack) {
            flaggedStack = true;
            untaggedEquationStackCount += 1;
            issues.push({
              kind: "untagged_equation_stack",
              snippet: `${bareEqStreak}+ bare equations stacked without step labels`,
              suggestion:
                "Add a 2-to-5 word action tag in brackets beside each stacked equation (e.g. '[area formula ad - bc = 0]', '[expand brackets]', '[factor to isolate lambda]').",
            });
          }
        } else {
          bareEqStreak = 0;
        }
      }
    }

    const sentenceItems = splitSentencesPreservingMath(raw);
    for (let i = 0; i < sentenceItems.length; i++) {
      const { rawSentence: rawS, proseSentence: s } = sentenceItems[i];
      const nextRawS =
        sentenceItems[i + 1]?.rawSentence ??
        nextParagraphSentences[0]?.rawSentence ??
        "";
      const len = s.split(/\s+/).filter(Boolean).length;
      if (len >= 3) sentenceLengths.push(len);
      if (len > 32) {
        longSentenceCount += 1;
        issues.push({
          kind: "long_sentence",
          snippet: `${s.slice(0, 64)}… (${len} words)`,
          suggestion: "Split into two shorter sentences so working memory can breathe.",
        });
      }

      // Sleepy-student guard: flag coordinate soup, abstract spatial procedures, or hanging indexed variables
      const hasConcreteNumber = hasRealNumericExample(rawS);
      let flaggedAbstract = false;

      const coordTuples = rawS.match(COORD_TUPLE_RE) ?? [];
      const isTaggedEquationStep =
        /=/.test(rawS) && /\[[^\[\]]*[a-zA-Z]{3,}[^\[\]]*\]/.test(rawS);
      if (coordTuples.length >= 4 && !isTaggedEquationStep) {
        flaggedAbstract = true;
        const preview = s.length > 78 ? `${s.slice(0, 78)}…` : s;
        abstractProcedureSet.push(preview);
        issues.push({
          kind: "abstract_procedure",
          snippet: preview,
          suggestion:
            "Too many coordinate tuples packed into one sentence. Draw a simple 2-object diagram instead, or split into short lines.",
        });
      }

      if (!flaggedAbstract && MIND_INVENTION_RE.test(s)) {
        MIND_INVENTION_RE.lastIndex = 0;
        flaggedAbstract = true;
        const preview = s.length > 78 ? `${s.slice(0, 78)}…` : s;
        abstractProcedureSet.push(preview);
        issues.push({
          kind: "abstract_procedure",
          snippet: preview,
          suggestion:
            'Do not tell the student to "picture" or "imagine" a rule/arrow in their head. Draw a simple 2-object diagram/ruler and point directly at what is on screen.',
        });
      }
      MIND_INVENTION_RE.lastIndex = 0;

      if (!flaggedAbstract && !hasConcreteNumber && len >= 10) {
        const spatialMatches = s.match(SPATIAL_POINTER_RE) ?? [];
        const actionMatches = s.match(PROCEDURAL_ACTION_RE) ?? [];
        const chainsActions =
          spatialMatches.length >= 2 &&
          actionMatches.length >= 2 &&
          CHAIN_CONNECTOR_RE.test(s);
        const spatialPileup = spatialMatches.length >= 3;

        if (chainsActions || spatialPileup) {
          flaggedAbstract = true;
          const preview = s.length > 78 ? `${s.slice(0, 78)}…` : s;
          abstractProcedureSet.push(preview);
          issues.push({
            kind: "abstract_procedure",
            snippet: preview,
            suggestion:
              "Show a tiny concrete example with real numbers first (e.g. a 2x3 matrix with boxed [1]s), then split into 1 tiny physical step per line.",
          });
        }
      }

      if (!flaggedAbstract && !hasConcreteNumber && len >= 6) {
        const indexVarMatches = rawS.match(ABSTRACT_INDEX_VAR_RE) ?? [];
        const nextHasConcreteNumber = hasRealNumericExample(nextRawS);
        if (indexVarMatches.length >= 2 && !nextHasConcreteNumber) {
          const preview = s.length > 78 ? `${s.slice(0, 78)}…` : s;
          abstractProcedureSet.push(preview);
          issues.push({
            kind: "abstract_procedure",
            snippet: preview,
            suggestion:
              "Do not leave abstract index letters (like v_k, u_j) hanging without a concrete mini-example right after them. Add a 1-line tiny number example in the very next sentence (e.g. 'For example, with u1 = (1, 0) and v2 = (3, 4), subtracting the sideways part (3, 0) leaves (0, 4)').",
          });
        }
      }
    }
  }

  let sentenceBurstiness = 0;
  if (sentenceLengths.length >= 2) {
    const mean = sentenceLengths.reduce((a, b) => a + b, 0) / sentenceLengths.length;
    const variance =
      sentenceLengths.reduce((acc, l) => acc + (l - mean) ** 2, 0) / sentenceLengths.length;
    sentenceBurstiness = Number(Math.sqrt(variance).toFixed(2));
  }

  const readability = computeReadabilityAndQuadrant(
    proseTextsForReadability,
    sentenceLengths.length
  );

  const totalTells =
    emDashCount +
    rawOpenerHits +
    bannedSet.length +
    bannedPhraseSet.length +
    contrastSet.length +
    inanimateSet.length +
    dismissiveSet.length +
    hiddenIdiomSet.length +
    undefinedJargonSet.length +
    glossPileupCount +
    symbolWallCount +
    untaggedEquationStackCount +
    abstractProcedureSet.length +
    boldBulletSkeletons +
    repetitionLoopCount +
    sycophanticPraiseSet.length;

  const tellsPer1000Words =
    wordCount > 0 ? Number(((totalTells / wordCount) * 1000).toFixed(2)) : 0;

  return {
    wordCount,
    emDashCount,
    openerHits: rawOpenerHits,
    bannedWords: Array.from(new Set(bannedSet)),
    bannedPhrases: Array.from(new Set(bannedPhraseSet)),
    contrastCliches: contrastSet,
    inanimateAgencyHits: Array.from(new Set(inanimateSet)),
    dismissiveWords: Array.from(new Set(dismissiveSet)),
    hiddenIdiomHits: Array.from(new Set(hiddenIdiomSet)),
    undefinedJargonHits: Array.from(new Set(undefinedJargonSet)),
    glossPileupCount,
    symbolWallCount,
    untaggedEquationStackCount,
    abstractProcedureHits: Array.from(new Set(abstractProcedureSet)),
    boldBulletSkeletons,
    longSentenceCount,
    repetitionLoopCount,
    sycophanticPraiseHits: Array.from(new Set(sycophanticPraiseSet)),
    visualAnchorCount,
    sentenceBurstiness,
    estimatedReadingSeconds: readability.estimatedReadingSeconds,
    fleschKincaidEase: readability.fleschKincaidEase,
    lexicalDensityRatio: readability.lexicalDensityRatio,
    qualityQuadrant: readability.qualityQuadrant,
    totalTells,
    tellsPer1000Words,
    needsRewrite:
      tellsPer1000Words > 3 ||
      contrastSet.length > 0 ||
      inanimateSet.length > 0 ||
      hiddenIdiomSet.length > 0 ||
      undefinedJargonSet.length > 0 ||
      glossPileupCount > 0 ||
      symbolWallCount > 0 ||
      untaggedEquationStackCount > 0 ||
      abstractProcedureSet.length > 0 ||
      repetitionLoopCount > 0 ||
      sycophanticPraiseSet.length > 0,
    autoCleanedChanges,
    issues: issues.slice(0, 28),
  };
}

/**
 * Reddig et al. (IJAIED 2025): Verifies Orientation/Instrumental hints do not
 * leak exact multi-character coordinates, final formulas, or non-trivial values
 * from the final worked-problem answer.
 */
export function checkHintAnswerLeak(
  hint: string,
  answer: string,
  answerMath?: string,
  lastStepText?: string
): HintLeakCheck {
  const answerCombined = `${answer}\n${answerMath ?? ""}\n${lastStepText ?? ""}`;
  const normalize = (s: string) => s.replace(/\s+/g, "").toLowerCase();
  const normHint = normalize(hint);
  const leakedTokens: string[] = [];

  // 0. Bai et al. (2026): Catch explicit final-answer giveaway phrasing in hints
  const giveawayMatch = hint.match(HINT_FINAL_ANSWER_PHRASE_RE);
  if (giveawayMatch) {
    leakedTokens.push(giveawayMatch[0].trim());
  }

  // 1. Exact multi-char coordinate/vector tuples e.g. "(13, -1)" or "[1, 0, -2]"
  for (const m of answerCombined.matchAll(/\([^()\n]{2,}\)|\[[^\[\]\n]{2,}\]/g)) {
    const rawTok = m[0].trim();
    const normTok = normalize(rawTok);
    if (normTok.length >= 4 && normHint.includes(normTok)) {
      leakedTokens.push(rawTok);
    }
  }

  // 2. Non-trivial math spans inside answer/answerMath (len >= 4 normalized)
  for (const m of answerCombined.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$\n]+)\$/g)) {
    const inner = (m[1] ?? m[2] ?? "").trim();
    const normInner = normalize(inner);
    if (normInner.length >= 4 && normHint.includes(normInner)) {
      leakedTokens.push(inner);
    }
  }
  if (answerMath) {
    const normMath = normalize(answerMath);
    if (normMath.length >= 4 && normHint.includes(normMath)) {
      leakedTokens.push(answerMath.trim());
    }
  }

  // 3. Explicit negative numbers, multi-digit integers, decimals, or fractions
  const hintNumbers = new Set(
    (hint.match(/-?\d+(?:\/\d+|\.\d+)?/g) ?? []).map((n) => n.trim())
  );
  for (const rawNum of answerCombined.match(/-?\d+(?:\/\d+|\.\d+)?/g) ?? []) {
    const isNonTrivial =
      rawNum.startsWith("-") ||
      rawNum.includes("/") ||
      rawNum.includes(".") ||
      rawNum.length >= 2;
    if (isNonTrivial && hintNumbers.has(rawNum)) {
      leakedTokens.push(rawNum);
    }
  }

  const uniqueLeaks = Array.from(new Set(leakedTokens));
  return {
    leaked: uniqueLeaks.length > 0,
    leakedTokens: uniqueLeaks,
  };
}
