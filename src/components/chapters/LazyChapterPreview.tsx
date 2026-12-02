"use client";

import React from "react";
import { Day1Content } from "@/components/chapters/Day1Content";
import { Day2Content } from "@/components/chapters/Day2Content";
import { Day3Content } from "@/components/chapters/Day3Content";
import { Day4Content } from "@/components/chapters/Day4Content";
import { Day5Content } from "@/components/chapters/Day5Content";
import { Day6Content } from "@/components/chapters/Day6Content";

/** Direct zero-waterfall chapter body renderer so peek & scroll transitions never wait on network chunks */
export function LazyChapterBody({ dayNumber }: { dayNumber: number }) {
  switch (dayNumber) {
    case 1:
      return <Day1Content />;
    case 2:
      return <Day2Content />;
    case 3:
      return <Day3Content />;
    case 4:
      return <Day4Content />;
    case 5:
      return <Day5Content />;
    case 6:
      return <Day6Content />;
    default:
      return null;
  }
}
