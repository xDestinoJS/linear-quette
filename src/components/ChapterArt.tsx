"use client";

import React from "react";
import { motion } from "framer-motion";
import { CHAPTERS, StudyChapterMeta } from "@/data/chapters";
import { HexBuddy3D, MascotTheme, themeForDay } from "@/components/HexBuddy3D";

/** Small crisp vector glyph for each study day (1-6) */
export function ChapterGlyph({
  dayNumber,
  className = "w-5 h-5",
}: {
  dayNumber: number;
  className?: string;
}) {
  switch (dayNumber) {
    case 1:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M5 19L19 19M5 19L5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M5 19L16 8M16 8H10.5M16 8V13.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="18" r="2" fill="currentColor" />
          <path d="M12 16V5M12 5L9.5 7.5M12 5L14.5 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10.5 16.8L5 11.5M5 11.5L5.5 14.5M5 11.5L8 11.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.5 16.8L19 11.5M19 11.5L18.5 14.5M19 11.5L16 11.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M4 17L9 7H20L15 17H4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M9.5 17L14.5 7M6.5 12H17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M7 5H5V19H7M17 5H19V19H17" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9.5" cy="9.5" r="1.4" fill="currentColor" />
          <circle cx="14.5" cy="9.5" r="1.4" fill="currentColor" />
          <circle cx="9.5" cy="14.5" r="1.4" fill="currentColor" />
          <circle cx="14.5" cy="14.5" r="1.4" fill="currentColor" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <ellipse cx="6.5" cy="12" rx="3.2" ry="6" stroke="currentColor" strokeWidth="1.9" />
          <ellipse cx="17.5" cy="12" rx="3.2" ry="6" stroke="currentColor" strokeWidth="1.9" />
          <path d="M9.8 10L14.2 10M12.7 8.5L14.2 10L12.7 11.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.8 14.5L14.2 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="2 2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M12 3.8L14.35 8.75L19.8 9.45L15.8 13.25L16.85 18.65L12 16L7.15 18.65L8.2 13.25L4.2 9.45L9.65 8.75L12 3.8Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        </svg>
      );
  }
}

/** Pastel squircle chapter badge (agentiquette.dev signature style) */
export function ChapterBadge({
  chapter,
  size = "md",
  completed = false,
}: {
  chapter: StudyChapterMeta;
  size?: "sm" | "md" | "lg";
  completed?: boolean;
}) {
  const dims =
    size === "sm"
      ? "w-7 h-7 rounded-full"
      : size === "lg"
      ? "w-14 h-14 rounded-[18px]"
      : "w-12 h-12 rounded-[15px]";

  const glyphSize =
    size === "sm" ? "w-3.5 h-3.5" : size === "lg" ? "w-6 h-6" : "w-5 h-5";

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-transform duration-200 ${dims}`}
      style={{
        backgroundColor: size === "sm" ? chapter.badgeIconBg : chapter.badgeBg,
        color: "#ffffff",
      }}
    >
      <div
        className={`flex items-center justify-center rounded-full ${
          size === "sm" ? "" : "w-8 h-8 bg-white/25 backdrop-blur-[1px]"
        }`}
      >
        <ChapterGlyph dayNumber={chapter.dayNumber} className={glyphSize} />
      </div>
      {completed && size !== "sm" && (
        <span
          className="absolute -right-1 -top-1 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#1a1817] text-[10px] font-semibold text-white ring-2 ring-white"
          title="Día completado"
        >
          ✓
        </span>
      )}
    </div>
  );
}

/** Interactive playful 3D flat-shaded hex mascot (adapts color to background/chapter & spins in real 3D!) */
export function VectorMascot({
  size = 76,
  theme = "orange",
  interactive = true,
  className = "",
}: {
  size?: number;
  theme?: MascotTheme;
  interactive?: boolean;
  className?: string;
}) {
  return (
    <HexBuddy3D
      size={size}
      theme={theme}
      interactive={interactive}
      className={className}
    />
  );
}

/** Animated pastel arc of the 6 study-day badges for the Home hero */
export function ChapterBadgeArc({
  completedDays,
  onSelect,
  onHoverDay,
}: {
  completedDays: number[];
  onSelect: (slug: string) => void;
  onHoverDay?: (dayNumber: number | null) => void;
}) {
  const total = CHAPTERS.length;

  return (
    <div className="relative mx-auto flex h-[126px] w-full max-w-[460px] items-end justify-center pt-4">
      {CHAPTERS.map((ch, idx) => {
        const t = (idx - (total - 1) / 2) / ((total - 1) / 2);
        const angle = t * 18;
        const xOffset = t * 144;
        const yOffset = Math.pow(t, 2) * 28;
        const done = completedDays.includes(ch.dayNumber);

        return (
          <motion.button
            key={ch.slug}
            type="button"
            onClick={() => onSelect(ch.slug)}
            onMouseEnter={() => onHoverDay?.(ch.dayNumber)}
            onMouseLeave={() => onHoverDay?.(null)}
            initial={{ opacity: 0, y: 20, scale: 0.85 }}
            animate={{
              opacity: 1,
              x: xOffset,
              y: yOffset,
              rotate: angle,
              scale: 1,
            }}
            whileHover={{
              y: yOffset - 12,
              scale: 1.12,
              zIndex: 30,
              transition: { type: "spring", stiffness: 420, damping: 22 },
            }}
            whileTap={{ scale: 0.96 }}
            transition={{
              delay: idx * 0.05,
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ zIndex: 10 + (3 - Math.abs(idx - 2.5)) }}
            className="group absolute bottom-3 flex flex-col items-center focus:outline-none cursor-pointer"
            title={`Día ${ch.dayNumber}: ${ch.shortTitle}`}
          >
            <div className="rounded-[18px] p-0.5 ring-2 ring-white shadow-[0_6px_18px_rgba(26,24,23,0.08)]">
              <ChapterBadge chapter={ch} size="lg" completed={done} />
            </div>
            <span className="pointer-events-none mt-1.5 rounded-full bg-[#1a1817] px-2 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 whitespace-nowrap">
              Day {ch.dayNumber}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

/**
 * 6 UNIQUE, topic-specific animated SVG hero illustrations — one per study day!
 * When `interactive={false}` (inside gliding preview sheets), stays cleanly static at its rest frame
 * so there is ZERO animation snap when the route swaps to the live chapter!
 */
export function ChapterHeroArtwork({
  chapter,
  interactive = true,
}: {
  chapter: StudyChapterMeta;
  interactive?: boolean;
}) {
  const anim = <T,>(val: T) => (interactive ? val : undefined);

  const renderScene = () => {
    switch (chapter.dayNumber) {
      /* DAY 1: Subspace plane through origin (0,0) + span parallelogram */
      case 1:
        return (
          <svg viewBox="0 0 440 148" fill="none" className="h-full w-full overflow-visible" aria-hidden>
            <motion.polygon
              points="100,104 224,42 352,70 228,132"
              fill="#FFEDD5"
              stroke="#FDBA74"
              strokeWidth="1.6"
              initial={false}
              animate={anim({ opacity: [0.82, 0.96, 0.82] })}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <line x1="162" y1="73" x2="290" y2="101" stroke="#FDBA74" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="164" y1="118" x2="288" y2="56" stroke="#FDBA74" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="66" y1="88" x2="386" y2="88" stroke="#E5E0DA" strokeWidth="1.4" />
            <line x1="220" y1="16" x2="220" y2="138" stroke="#E5E0DA" strokeWidth="1.4" />

            <motion.g
              initial={false}
              animate={anim({ x: [0, 6, 0], y: [0, -3, 0] })}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <line x1="220" y1="88" x2="312" y2="54" stroke="#EA580C" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M302 52L314 53.5L306 62" stroke="#EA580C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="318" y="39" width="38" height="20" rx="10" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.2" />
              <text x="337" y="52.5" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="600" fill="#C2410C">α·v₁</text>
            </motion.g>

            <motion.g
              initial={false}
              animate={anim({ x: [0, -5, 0], y: [0, 3, 0] })}
              transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <line x1="220" y1="88" x2="128" y2="62" stroke="#D97706" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M137 59L126 61.5L134 69" stroke="#D97706" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="82" y="45" width="38" height="20" rx="10" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="1.2" />
              <text x="101" y="58.5" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="600" fill="#B45309">β·v₂</text>
            </motion.g>

            <circle cx="220" cy="88" r="14" fill="#FB923C" opacity="0.18" />
            <circle cx="220" cy="88" r="5" fill="#EA580C" />
            <rect x="230" y="102" width="54" height="20" rx="10" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="1.2" />
            <text x="257" y="115.5" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#EA580C">0 ∈ W</text>
          </svg>
        );

      /* DAY 2: 3D basis vectors fanning out + dimension chips */
      case 2:
        return (
          <svg viewBox="0 0 440 148" fill="none" className="h-full w-full overflow-visible" aria-hidden>
            <circle cx="220" cy="86" r="52" stroke="#DBEAFE" strokeWidth="1.5" strokeDasharray="5 5" />
            <circle cx="220" cy="86" r="28" fill="#EFF6FF" />

            <motion.g initial={false} animate={anim({ y: [0, -4, 0] })} transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}>
              <line x1="220" y1="86" x2="220" y2="20" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M214 28L220 18L226 28" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </motion.g>

            <motion.g initial={false} animate={anim({ x: [0, -4, 0], y: [0, 2, 0] })} transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}>
              <line x1="220" y1="86" x2="144" y2="116" stroke="#3B82F6" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M153 118L142 117L149 108" stroke="#3B82F6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </motion.g>

            <motion.g initial={false} animate={anim({ x: [0, 4, 0], y: [0, 2, 0] })} transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}>
              <line x1="220" y1="86" x2="296" y2="116" stroke="#6366F1" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M291 108L298 117L287 118" stroke="#6366F1" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </motion.g>

            <motion.g initial={false} animate={anim({ y: [0, -5, 0] })} transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}>
              <rect x="86" y="34" width="66" height="24" rx="12" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.3" />
              <text x="119" y="50" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="600" fill="#1D4ED8">det ≠ 0</text>
            </motion.g>

            <motion.g initial={false} animate={anim({ y: [0, 5, 0] })} transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut" }}>
              <rect x="292" y="36" width="68" height="24" rx="12" fill="#EEF2FF" stroke="#A5B4FC" strokeWidth="1.3" />
              <text x="326" y="52" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="600" fill="#4338CA">dim = n</text>
            </motion.g>

            <rect x="304" y="96" width="58" height="22" rx="11" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.2" />
            <text x="333" y="110.5" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="600" fill="#2563EB">Basis B</text>
          </svg>
        );

      /* DAY 3: Twin coordinate grids (canonical vs skewed B') */
      case 3:
        return (
          <svg viewBox="0 0 440 148" fill="none" className="h-full w-full overflow-visible" aria-hidden>
            <g transform="translate(86, 30)" opacity="0.9">
              <rect x="0" y="0" width="84" height="84" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.4" />
              {[28, 56].map((p) => (
                <g key={p}>
                  <line x1={p} y1="6" x2={p} y2="78" stroke="#E2E8F0" strokeWidth="1.2" />
                  <line x1="6" y1={p} x2="78" y2={p} stroke="#E2E8F0" strokeWidth="1.2" />
                </g>
              ))}
              <line x1="16" y1="68" x2="64" y2="26" stroke="#1A1817" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="64" cy="26" r="3" fill="#1A1817" />
              <text x="42" y="102" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#64748B">[v]_Bc</text>
            </g>

            <g transform="translate(274, 30)">
              <motion.g initial={false} animate={anim({ x: [0, 3, 0] })} transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}>
                <polygon points="18,0 96,0 78,84 0,84" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.5" />
                <line x1="44" y1="0" x2="26" y2="84" stroke="#A7F3D0" strokeWidth="1.2" />
                <line x1="70" y1="0" x2="52" y2="84" stroke="#A7F3D0" strokeWidth="1.2" />
                <line x1="12" y1="28" x2="90" y2="28" stroke="#A7F3D0" strokeWidth="1.2" />
                <line x1="6" y1="56" x2="84" y2="56" stroke="#A7F3D0" strokeWidth="1.2" />
                <line x1="20" y1="68" x2="68" y2="26" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="68" cy="26" r="3" fill="#059669" />
                <text x="48" y="102" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#047857">[v]_B&apos;</text>
              </motion.g>
            </g>

            <path d="M176 62C200 44 242 44 268 62" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
            <rect x="192" y="16" width="56" height="22" rx="11" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.2" />
            <text x="220" y="30.5" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="600" fill="#047857">P · [v]</text>
          </svg>
        );

      /* DAY 4: Matrix Machine — unit square -> [A] -> transformed parallelogram */
      case 4:
        return (
          <svg viewBox="0 0 440 148" fill="none" className="h-full w-full overflow-visible" aria-hidden>
            <g transform="translate(68, 44)">
              <rect x="0" y="0" width="56" height="56" rx="10" fill="#FDF2F8" stroke="#F9A8D4" strokeWidth="1.6" />
              <line x1="0" y1="56" x2="56" y2="56" stroke="#DB2777" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="0" y1="56" x2="0" y2="0" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" />
              <text x="28" y="74" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#9D174D">e₁, e₂</text>
            </g>

            <path d="M178 24H164V124H178" stroke="#DB2777" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M262 24H276V124H262" stroke="#DB2777" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="172" y="30" width="96" height="88" rx="14" fill="#FDF2F8" opacity="0.65" />

            <path d="M132 72H156M151 67L157 72L151 77" stroke="#F472B6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M284 72H308M303 67L309 72L303 77" stroke="#F472B6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

            <g transform="translate(316, 40)">
              <motion.g
                initial={false}
                animate={anim({ skewX: [0, -10, 0] })}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <polygon points="14,6 68,6 54,64 0,64" fill="#FCE7F3" stroke="#EC4899" strokeWidth="1.8" />
                <line x1="0" y1="64" x2="54" y2="64" stroke="#DB2777" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="0" y1="64" x2="14" y2="6" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" />
                <text x="34" y="82" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#BE185D">T(v)=Av</text>
              </motion.g>
            </g>
          </svg>
        );

      /* DAY 5: Domain V (ker T) -> Codomain W (Im T, 0) */
      case 5:
        return (
          <svg viewBox="0 0 440 148" fill="none" className="h-full w-full overflow-visible" aria-hidden>
            <ellipse cx="114" cy="76" rx="46" ry="54" fill="#F5F3FF" stroke="#C4B5FD" strokeWidth="1.8" />
            <text x="114" y="14" textAnchor="middle" fontSize="11.5" fontFamily="monospace" fontWeight="600" fill="#6D28D9">Input V</text>
            <ellipse cx="114" cy="96" rx="22" ry="16" fill="#FFE4E6" stroke="#FDA4AF" strokeWidth="1.4" />
            <text x="114" y="100" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="600" fill="#BE123C">ker T</text>

            <ellipse cx="326" cy="76" rx="46" ry="54" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.8" />
            <text x="326" y="14" textAnchor="middle" fontSize="11.5" fontFamily="monospace" fontWeight="600" fill="#047857">Output W</text>
            <ellipse cx="326" cy="64" rx="26" ry="24" fill="#D1FAE5" stroke="#34D399" strokeWidth="1.4" />
            <text x="326" y="68" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="600" fill="#065F46">Im T</text>
            <circle cx="326" cy="106" r="5" fill="#E11D48" />
            <text x="342" y="109" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#BE123C">0</text>

            <motion.path
              d="M150 52C195 30 245 30 296 52"
              stroke="#7C3AED"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="6 4"
              initial={false}
              animate={anim({ strokeDashoffset: [20, 0] })}
              transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M138 98C196 116 254 116 318 106"
              stroke="#FB7185"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="4 4"
              initial={false}
              animate={anim({ strokeDashoffset: [16, 0] })}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        );

      /* DAY 6: Mock Exam 3 — floating flashcards & sparkles */
      default:
        return (
          <svg viewBox="0 0 440 148" fill="none" className="h-full w-full overflow-visible" aria-hidden>
            <circle cx="220" cy="78" r="54" fill="#FFF1F2" />
            <circle cx="220" cy="78" r="42" stroke="#FECDD3" strokeWidth="1.5" strokeDasharray="5 5" />

            <motion.g
              initial={false}
              animate={anim({ y: [0, -5, 0], rotate: [-7, -5, -7] })}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect x="74" y="34" width="76" height="44" rx="12" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="1.5" />
              <text x="112" y="54" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#E11D48">T / F</text>
              <text x="112" y="69" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#9F1239">10 traps</text>
            </motion.g>

            <motion.g
              initial={false}
              animate={anim({ y: [0, 5, 0], rotate: [6, 8, 6] })}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect x="290" y="32" width="78" height="44" rx="12" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="1.5" />
              <text x="329" y="52" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#E11D48">DEC 10</text>
              <text x="329" y="67" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#9F1239">Taller 3</text>
            </motion.g>

            <motion.g initial={false} animate={anim({ y: [0, -4, 0] })} transition={{ duration: 3.9, repeat: Infinity, ease: "easeInOut" }}>
              <rect x="94" y="96" width="64" height="24" rx="12" fill="#FFE4E6" />
              <text x="126" y="111.5" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#BE123C">60 min</text>
            </motion.g>

            <motion.g initial={false} animate={anim({ y: [0, 4, 0] })} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}>
              <rect x="284" y="96" width="70" height="24" rx="12" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.2" />
              <text x="319" y="111.5" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#047857">A·A⁻¹=I</text>
            </motion.g>

            <path d="M180 22L182.5 28L188.5 30.5L182.5 33L180 39L177.5 33L171.5 30.5L177.5 28L180 22Z" fill="#FB7185" />
            <path d="M264 20L266 24.5L270.5 26.5L266 28.5L264 33L262 28.5L257.5 26.5L262 24.5L264 20Z" fill="#FBBF24" />
          </svg>
        );
    }
  };

  return (
    <div className="relative mx-auto mb-5 flex h-[152px] w-full max-w-[440px] items-center justify-center overflow-visible">
      {renderScene()}

      {/* Center 3D flat-shaded hex mascot adapting its color to this chapter! */}
      <div className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2">
        <VectorMascot
          size={80}
          theme={themeForDay(chapter.dayNumber)}
          interactive={interactive}
        />
      </div>
    </div>
  );
}
