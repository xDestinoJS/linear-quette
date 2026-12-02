import React from "react";
import { notFound } from "next/navigation";
import { CHAPTERS, getChapterBySlug } from "@/data/chapters";
import { ChapterShell } from "@/components/ChapterShell";
import { Day1Content } from "@/components/chapters/Day1Content";
import { Day2Content } from "@/components/chapters/Day2Content";
import { Day3Content } from "@/components/chapters/Day3Content";
import { Day4Content } from "@/components/chapters/Day4Content";
import { Day5Content } from "@/components/chapters/Day5Content";
import { Day6Content } from "@/components/chapters/Day6Content";

export function generateStaticParams() {
  return CHAPTERS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);
  if (!chapter) return { title: "Linear-quette" };
  return {
    title: `Day ${chapter.dayNumber}: ${chapter.shortTitle} — Linear-quette`,
    description: chapter.description,
  };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);
  if (!chapter) notFound();

  const renderBody = () => {
    switch (chapter.dayNumber) {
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
  };

  return (
    <ChapterShell key={chapter.slug} chapter={chapter}>
      {renderBody()}
    </ChapterShell>
  );
}
