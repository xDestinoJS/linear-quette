"use client";

import React, { useState } from "react";

interface TermProps {
  /** English technical term displayed inline */
  children: React.ReactNode;
  /** Exact Spanish exam term shown on hover */
  es: string;
  /** Optional short extra exam hint (e.g. notation) */
  note?: string;
}

/**
 * Subtle dotted-underline technical term with a `?` help cursor.
 * Hovering (or tapping on touch devices) reveals the exact Spanish exam terminology.
 */
export function Term({ children, es, note }: TermProps) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className="relative inline-block cursor-help"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onClick={() => setOpen((v) => !v)}
    >
      <span className="border-b border-dotted border-[#a8a19a] pb-[1px] text-[#1a1817] transition-colors hover:border-[#1a1817]">
        {children}
      </span>

      {open && (
        <span
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#1a1817] px-2.5 py-1.5 text-[12px] font-normal leading-none text-white shadow-[0_8px_20px_rgba(26,24,23,0.22)] animate-in fade-in zoom-in-95 duration-150"
        >
          <span className="mr-1.5 rounded bg-white/15 px-1 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#d6d0ca]">
            ES
          </span>
          <span className="font-medium">{es}</span>
          {note && <span className="ml-1.5 font-mono text-[11px] text-[#b8b1aa]">· {note}</span>}
          <span
            aria-hidden
            className="absolute left-1/2 top-full -translate-x-1/2 border-[5px] border-transparent border-t-[#1a1817]"
          />
        </span>
      )}
    </span>
  );
}
