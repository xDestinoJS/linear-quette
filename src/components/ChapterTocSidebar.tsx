"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface TocItem {
  id: string;
  label: string;
}

export function ChapterTocSidebar({
  items,
  hidden = false,
  interactive = true,
}: {
  items: TocItem[];
  hidden?: boolean;
  interactive?: boolean;
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [scrolledPastHeader, setScrolledPastHeader] = useState(false);

  useEffect(() => {
    if (!interactive || items.length === 0) return;

    let ticking = false;
    const updateActive = () => {
      ticking = false;
      setScrolledPastHeader(window.scrollY > 90);
      const offset = 150;
      let current = items[0]?.id ?? "";
      for (const item of items) {
        const node = document.getElementById(item.id);
        if (!node) continue;
        const top = node.getBoundingClientRect().top;
        if (top <= offset) {
          current = item.id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActive);
      }
    };

    const initialRaf = window.requestAnimationFrame(updateActive);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(initialRaf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [items, interactive]);

  if (items.length === 0) return null;

  const handleJump = (id: string) => {
    if (!interactive) return;
    const node = document.getElementById(id);
    if (!node) return;
    node.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside
      aria-label="Chapter sections"
      className={`${
        interactive ? "fixed" : "absolute"
      } left-6 top-16 z-20 hidden w-[180px] transition-opacity duration-200 xl:left-12 xl:w-[205px] lg:block ${
        hidden
          ? "pointer-events-none opacity-0"
          : scrolledPastHeader
          ? "opacity-100"
          : "opacity-85"
      }`}
    >
      {interactive ? (
        <Link
          href="/"
          className="mb-5 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#b4aea8] transition-colors hover:text-[#1a1817]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chapters
        </Link>
      ) : (
        <span className="mb-5 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#b4aea8]">
          <ArrowLeft className="h-3.5 w-3.5" />
          Chapters
        </span>
      )}

      <nav className="flex flex-col space-y-2.5">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleJump(item.id)}
              className={`text-left text-[13.5px] leading-[1.4] transition-colors duration-150 ${
                interactive ? "cursor-pointer" : "cursor-default"
              } ${
                isActive
                  ? "font-medium text-[#1a1817]"
                  : "font-normal text-[#9b9590] hover:text-[#4c4743]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
