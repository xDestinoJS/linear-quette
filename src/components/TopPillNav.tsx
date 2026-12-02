"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function TopPillNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isPlan = pathname === "/plan";
  const isSettings = pathname === "/settings";

  return (
    <nav
      aria-label="Main navigation"
      className="flex items-center justify-center gap-1 pt-8 pb-2"
    >
      <Link
        href="/"
        className={`rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors ${
          isHome
            ? "bg-[#f2f1ef] text-[#1a1817]"
            : "text-[#7a746e] hover:text-[#1a1817]"
        }`}
      >
        Chapters
      </Link>
      <Link
        href="/plan"
        className={`rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors ${
          isPlan
            ? "bg-[#f2f1ef] text-[#1a1817]"
            : "text-[#7a746e] hover:text-[#1a1817]"
        }`}
      >
        6-Day Plan
      </Link>
      <Link
        href="/settings"
        className={`rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors ${
          isSettings
            ? "bg-[#f2f1ef] text-[#1a1817]"
            : "text-[#7a746e] hover:text-[#1a1817]"
        }`}
      >
        Settings
      </Link>
    </nav>
  );
}
