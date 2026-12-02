"use client";

import React, { useMemo } from "react";
import katex from "katex";

interface MathProps {
  tex: string;
  block?: boolean;
  className?: string;
}

export function MathTex({ tex, block = false, className = "" }: MathProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: block,
        throwOnError: false,
        strict: "ignore",
      });
    } catch {
      return tex;
    }
  }, [tex, block]);

  if (block) {
    return (
      <div
        className={`my-4 rounded-2xl border border-[#eceae7] bg-[#faf9f8] px-4 py-3.5 text-center overflow-x-auto ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`inline-block align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
