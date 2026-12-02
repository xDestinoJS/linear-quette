"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowUp, Check, Clock, Copy, Settings, Sparkles } from "lucide-react";
import { StudyChapterMeta, getNextChapter, getPrevChapter } from "@/data/chapters";
import { ChapterGlyph, ChapterHeroArtwork } from "@/components/ChapterArt";
import { ChapterTocSidebar } from "@/components/ChapterTocSidebar";
import { LazyChapterBody } from "@/components/chapters/LazyChapterPreview";
import { useStudyProgress } from "@/components/StudyProgressProvider";

const SKIP_RISE_KEY = "algebrita-skip-rise";
const RING_CIRCUMFERENCE = 69.12;
const SEAM_GAP = 96;
const PEEK_SHOW = 96;
const PULL_COMMIT_PX = 165;

interface ChapterShellProps {
  chapter: StudyChapterMeta;
  children: React.ReactNode;
}

function ChapterHeaderBlock({
  chapter,
  interactive = true,
  isDayDone,
  onToggleDone,
  copied,
  onCopy,
}: {
  chapter: StudyChapterMeta;
  interactive?: boolean;
  isDayDone?: boolean;
  onToggleDone?: () => void;
  copied?: boolean;
  onCopy?: () => void;
}) {
  return (
    <>
      <header className="mb-12 flex flex-wrap items-center justify-between gap-3 text-[14px] text-[#968f89]">
        {interactive ? (
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-medium text-[#7b756f] transition-colors hover:text-[#1a1817]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Chapters
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-medium text-[#7b756f]">
            <ArrowLeft className="h-3.5 w-3.5" />
            Chapters
          </span>
        )}

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 opacity-80" />
            {chapter.duration}
          </span>
          <span aria-hidden className="text-[#dedad5]">
            |
          </span>
          {interactive && onCopy ? (
            <button
              type="button"
              onClick={onCopy}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#1a1817] cursor-pointer"
              title="Copy chapter cheat-sheet as Markdown"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </span>
          )}
          <span aria-hidden className="text-[#dedad5]">
            |
          </span>
          {interactive ? (
            <Link
              href="/settings"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#1a1817]"
              title="Reading theme & settings"
              aria-label="Settings"
            >
              <Settings className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <Settings className="h-3.5 w-3.5" />
            </span>
          )}
        </div>
      </header>

      <div className="mb-10 text-center">
        <ChapterHeroArtwork chapter={chapter} interactive={interactive} />
        <h1 className="text-[24px] font-medium tracking-[-0.025em] text-[#1a1817]">
          {chapter.title}
        </h1>
        <p className="editorial-p mx-auto mt-3 max-w-[540px]">
          {chapter.description}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full bg-[#f5f4f3] px-3 py-1 font-mono text-[11.5px] text-[#6d6761]">
            {chapter.sources}
          </span>
          {interactive && onToggleDone ? (
            <button
              type="button"
              onClick={onToggleDone}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-all cursor-pointer ${
                isDayDone
                  ? "bg-[#1a1817] text-white"
                  : "border border-[#e6e3df] bg-white text-[#5c5651] hover:border-[#1a1817] hover:text-[#1a1817]"
              }`}
            >
              <Check className="h-3.5 w-3.5" />
              {isDayDone
                ? `Day ${chapter.dayNumber} completed`
                : `Mark Day ${chapter.dayNumber} done`}
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e6e3df] bg-white px-3 py-1 text-[12px] font-medium text-[#5c5651]">
              <Check className="h-3.5 w-3.5" />
              {isDayDone
                ? `Day ${chapter.dayNumber} completed`
                : `Mark Day ${chapter.dayNumber} done`}
            </span>
          )}
        </div>
      </div>

      <hr className="my-9 border-[#eceae7]" />
    </>
  );
}

function SessionChecklistCard({
  chapter,
  checkedItems,
  onToggle,
  interactive = true,
}: {
  chapter: StudyChapterMeta;
  checkedItems: Record<string, boolean>;
  onToggle?: (id: string) => void;
  interactive?: boolean;
}) {
  const checkedCount = chapter.checklist.filter((item) => checkedItems[item.id]).length;
  return (
    <div className="mb-10 rounded-2xl border border-[#eceae7] bg-[#faf9f8] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wide text-[#7c7670]">
          Today&apos;s session roadmap ({chapter.duration})
        </span>
        <span className="font-mono text-[11.5px] text-[#7c7670]">
          {checkedCount}/{chapter.checklist.length} blocks
        </span>
      </div>
      <div className="space-y-1">
        {chapter.checklist.map((item) => {
          const done = !!checkedItems[item.id];
          return (
            <div
              key={item.id}
              className={`group flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 transition-colors ${
                interactive ? "hover:bg-white" : ""
              }`}
            >
              <button
                type="button"
                disabled={!interactive}
                onClick={() => interactive && onToggle?.(item.id)}
                className={`flex min-w-0 flex-1 items-center gap-2.5 py-0.5 text-left ${
                  interactive ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <span
                  className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md border transition-colors ${
                    done
                      ? "border-[#1a1817] bg-[#1a1817] text-white"
                      : "border-[#d4d0cb] bg-white"
                  }`}
                >
                  {done && <Check className="h-3 w-3" />}
                </span>
                <span
                  className={`text-[14px] transition-colors ${
                    done ? "text-[#9c9690] line-through" : "text-[#3f3b38]"
                  }`}
                >
                  {item.label}
                </span>
              </button>
              <div className="flex shrink-0 items-center gap-2">
                <span className="font-mono text-[11px] text-[#9b9590]">
                  {item.minutes}
                </span>
                {interactive && (
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById(`block-${item.id}`);
                      el?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    title="Jump to this checkpoint"
                    aria-label={`Jump to ${item.label}`}
                    className="rounded-md p-1 text-[#9b9590] opacity-60 transition-all hover:bg-[#f2f0ed] hover:text-[#1a1817] hover:opacity-100 cursor-pointer"
                  >
                    <ArrowDown className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-2.5 px-2.5 font-mono text-[10.5px] text-[#9b9590]">
        You can also tick each block off inline as you scroll down.
      </p>
    </div>
  );
}

/** Incoming viewport preview — includes the incoming chapter's left TOC so it arrives instantly with 0ms delay! */
function ChapterViewportPreview({
  target,
  completedDays,
  checkedItems,
  loaded,
}: {
  target: StudyChapterMeta;
  completedDays: number[];
  checkedItems: Record<string, boolean>;
  loaded: boolean;
}) {
  return (
    <div className="relative h-full w-full">
      <ChapterTocSidebar items={target.toc} interactive={false} />
      <div className="pointer-events-none mx-auto max-w-[623px] px-6 pt-14 sm:pt-20">
        <ChapterHeaderBlock
          chapter={target}
          interactive={false}
          isDayDone={completedDays.includes(target.dayNumber)}
        />
        {loaded && (
          <>
            <SessionChecklistCard
              chapter={target}
              checkedItems={checkedItems}
              interactive={false}
            />
            <LazyChapterBody dayNumber={target.dayNumber} />
          </>
        )}
      </div>
    </div>
  );
}

export function ChapterShell({ chapter, children }: ChapterShellProps) {
  const router = useRouter();
  const nextChapter = getNextChapter(chapter.slug);
  const prevChapter = getPrevChapter(chapter.slug);
  const {
    completedDays,
    checkedItems,
    toggleDayComplete,
    toggleChecklistItem,
  } = useStudyProgress();

  const [copied, setCopied] = useState(false);
  const [bottomPillVisible, setBottomPillVisible] = useState(false);
  const [preloadNext, setPreloadNext] = useState(false);
  const [preloadPrev, setPreloadPrev] = useState(false);
  const [tocHidden, setTocHidden] = useState(false);

  const seamRef = useRef<HTMLDivElement | null>(null);
  const articleRef = useRef<HTMLElement | null>(null);
  const currentSheetRef = useRef<HTMLDivElement | null>(null);
  const currentVeilRef = useRef<HTMLDivElement | null>(null);

  const nextStageRef = useRef<HTMLDivElement | null>(null);
  const nextCardRef = useRef<HTMLDivElement | null>(null);
  const nextVeilRef = useRef<HTMLDivElement | null>(null);
  const bottomPillRef = useRef<HTMLButtonElement | null>(null);
  const bottomRingRef = useRef<SVGCircleElement | null>(null);

  const prevStageRef = useRef<HTMLDivElement | null>(null);
  const prevCardRef = useRef<HTMLDivElement | null>(null);
  const prevPillRef = useRef<HTMLButtonElement | null>(null);
  const topRingRef = useRef<SVGCircleElement | null>(null);

  const springRef = useRef({
    mode: "idle" as "idle" | "down" | "up",
    phase: "pull" as "pull" | "commit",
    pos: 0,
    vel: 0,
    target: 0,
    fullDist: 900,
    lastTs: 0,
    navigated: false,
  });

  const rafRef = useRef<number | null>(null);
  const idleReleaseTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const isDayDone = completedDays.includes(chapter.dayNumber);

  useLayoutEffect(() => {
    try {
      const flag = window.sessionStorage.getItem(SKIP_RISE_KEY);
      if (flag === chapter.slug) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
        document.documentElement.scrollTop = 0;
        articleRef.current?.classList.remove("rise-in");
        window.sessionStorage.removeItem(SKIP_RISE_KEY);
      }
    } catch {
      // ignore
    }
  }, [chapter.slug]);

  useEffect(() => {
    if (nextChapter) router.prefetch(`/day/${nextChapter.slug}`);
    if (prevChapter) {
      router.prefetch(`/day/${prevChapter.slug}`);
      const id = window.setTimeout(() => setPreloadPrev(true), 300);
      return () => window.clearTimeout(id);
    }
  }, [nextChapter, prevChapter, router]);

  useEffect(() => {
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const el = seamRef.current;
    if (!el || !nextChapter) return;
    const preloadObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPreloadNext(true);
          preloadObs.disconnect();
        }
      },
      { rootMargin: "560px 0px" }
    );
    preloadObs.observe(el);

    const pillObs = new IntersectionObserver(
      ([entry]) => setBottomPillVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    pillObs.observe(el);

    return () => {
      preloadObs.disconnect();
      pillObs.disconnect();
    };
  }, [nextChapter]);

  const renderSpringFrame = useCallback(() => {
    const s = springRef.current;
    const vh = window.innerHeight || 800;

    if (s.mode === "idle" || (s.phase === "pull" && s.pos < 0.25)) {
      if (currentSheetRef.current) {
        currentSheetRef.current.style.transform = "";
        currentSheetRef.current.style.borderTopLeftRadius = "";
        currentSheetRef.current.style.borderTopRightRadius = "";
      }
      if (currentVeilRef.current) currentVeilRef.current.style.opacity = "0";
      if (nextStageRef.current) {
        nextStageRef.current.style.visibility = "hidden";
        nextStageRef.current.style.opacity = "0";
      }
      if (bottomRingRef.current) {
        bottomRingRef.current.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
      }
      if (bottomPillRef.current) {
        bottomPillRef.current.style.transform = "";
        bottomPillRef.current.style.opacity = "";
      }
      if (prevStageRef.current) {
        prevStageRef.current.style.visibility = "hidden";
        prevStageRef.current.style.opacity = "0";
      }
      if (topRingRef.current) {
        topRingRef.current.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
      }
      return;
    }

    const pullRatio = Math.min(1, s.pos / PULL_COMMIT_PX);
    const totalRatio = Math.min(1, s.pos / s.fullDist);

    if (s.mode === "down") {
      if (currentSheetRef.current) {
        const curScale = 1 - Math.min(1, pullRatio * 0.8 + totalRatio * 0.2) * 0.048;
        const curShift = -s.pos * 0.65;
        currentSheetRef.current.style.transformOrigin = "50% 100%";
        currentSheetRef.current.style.transform = `translate3d(0, ${curShift.toFixed(1)}px, 0) scale(${curScale.toFixed(4)})`;
      }
      if (currentVeilRef.current) {
        currentVeilRef.current.style.opacity = String(
          Math.min(0.62, pullRatio * 0.35 + totalRatio * 0.45)
        );
      }
      if (bottomRingRef.current) {
        bottomRingRef.current.style.strokeDashoffset = String(
          RING_CIRCUMFERENCE * (1 - pullRatio)
        );
      }
      if (bottomPillRef.current) {
        const pillLift = -s.pos * 0.85;
        const pillFade = s.phase === "commit" ? Math.max(0, 1 - totalRatio * 2.4) : 1;
        bottomPillRef.current.style.transform = `translate3d(0, ${pillLift.toFixed(1)}px, 0)`;
        bottomPillRef.current.style.opacity = String(pillFade);
      }
      if (nextStageRef.current && nextCardRef.current) {
        nextStageRef.current.style.visibility = "visible";
        nextStageRef.current.style.opacity = "1";

        const startTop = vh - PEEK_SHOW;
        const cardTop = Math.max(0, startTop - s.pos);
        const cardScale = 0.955 + totalRatio * 0.045;
        const radius = Math.max(0, 24 * (1 - Math.pow(totalRatio, 1.4)));

        nextCardRef.current.style.transform = `translate3d(0, ${cardTop.toFixed(1)}px, 0) scale(${cardScale.toFixed(4)})`;
        nextCardRef.current.style.borderTopLeftRadius = `${radius.toFixed(1)}px`;
        nextCardRef.current.style.borderTopRightRadius = `${radius.toFixed(1)}px`;

        if (nextVeilRef.current) {
          nextVeilRef.current.style.opacity = String(Math.max(0, 0.35 * (1 - totalRatio * 1.4)));
        }
      }
    } else if (s.mode === "up") {
      const currentSheetTop = s.pos;

      if (currentSheetRef.current) {
        const curScale = 1 - Math.min(1, pullRatio * 0.85 + totalRatio * 0.15) * 0.048;
        const rad = Math.min(24, pullRatio * 28);
        currentSheetRef.current.style.transformOrigin = "50% 0%";
        currentSheetRef.current.style.transform = `translate3d(0, ${currentSheetTop.toFixed(1)}px, 0) scale(${curScale.toFixed(4)})`;
        currentSheetRef.current.style.borderTopLeftRadius = `${rad.toFixed(1)}px`;
        currentSheetRef.current.style.borderTopRightRadius = `${rad.toFixed(1)}px`;
      }
      if (currentVeilRef.current) {
        currentVeilRef.current.style.opacity = String(
          Math.min(0.65, pullRatio * 0.45 + totalRatio * 0.3)
        );
      }
      if (prevStageRef.current && prevCardRef.current && prevPillRef.current) {
        prevStageRef.current.style.visibility = "visible";
        prevStageRef.current.style.opacity = "1";

        const prevCardBottom = currentSheetTop - SEAM_GAP;
        const prevCardTop = Math.min(0, prevCardBottom - vh);
        const prevScale = 0.955 + totalRatio * 0.045;
        const prevRad = Math.max(0, 24 * (1 - Math.pow(totalRatio, 1.4)));

        prevCardRef.current.style.transform = `translate3d(0, ${prevCardTop.toFixed(1)}px, 0) scale(${prevScale.toFixed(4)})`;
        prevCardRef.current.style.borderBottomLeftRadius = `${prevRad.toFixed(1)}px`;
        prevCardRef.current.style.borderBottomRightRadius = `${prevRad.toFixed(1)}px`;

        const pillCenterY = currentSheetTop - SEAM_GAP / 2;
        const pillScale = 0.82 + Math.min(1, pullRatio * 2.2) * 0.18;
        const pillAlpha =
          s.phase === "commit"
            ? Math.max(0, 1 - totalRatio * 2.5)
            : Math.min(1, pullRatio * 2.8);

        prevPillRef.current.style.transform = `translate3d(-50%, ${pillCenterY.toFixed(1)}px, 0) translateY(-50%) scale(${pillScale.toFixed(3)})`;
        prevPillRef.current.style.opacity = String(pillAlpha);

        if (topRingRef.current) {
          topRingRef.current.style.strokeDashoffset = String(
            RING_CIRCUMFERENCE * (1 - pullRatio)
          );
        }
      }
    }
  }, []);

  const wakeSpring = useCallback(() => {
    if (rafRef.current !== null) return;
    springRef.current.lastTs = performance.now();

    const step = (now: number) => {
      const s = springRef.current;
      const dt = Math.min(0.032, Math.max(0.004, (now - s.lastTs) / 1000));
      s.lastTs = now;

      const stiffness = s.phase === "commit" ? 210 : 225;
      const damping = s.phase === "commit" ? 28 : 25;

      const force = stiffness * (s.target - s.pos);
      const damp = -damping * s.vel;
      s.vel += (force + damp) * dt;
      s.pos += s.vel * dt;

      if (s.pos < 0) {
        s.pos = 0;
        s.vel = 0;
      }
      if (s.phase === "commit" && s.pos > s.target) {
        s.pos = s.target;
        s.vel = 0;
      }

      renderSpringFrame();

      if (
        s.phase === "commit" &&
        !s.navigated &&
        Math.abs(s.target - s.pos) < 3 &&
        Math.abs(s.vel) < 80
      ) {
        s.pos = s.target;
        s.vel = 0;
        s.navigated = true;
        renderSpringFrame();
        rafRef.current = null;

        const dest = s.mode === "down" ? nextChapter : prevChapter;
        if (dest) {
          try {
            window.sessionStorage.setItem(SKIP_RISE_KEY, dest.slug);
          } catch {
            // ignore
          }
          document.documentElement.style.overflow = "";
          window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
          document.documentElement.scrollTop = 0;
          router.push(`/day/${dest.slug}`, { scroll: false });
        }
        return;
      }

      if (
        s.phase === "pull" &&
        s.target === 0 &&
        s.pos < 0.35 &&
        Math.abs(s.vel) < 6
      ) {
        s.pos = 0;
        s.vel = 0;
        s.mode = "idle";
        setTocHidden(false);
        renderSpringFrame();
        rafRef.current = null;
        return;
      }

      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);
  }, [nextChapter, prevChapter, renderSpringFrame, router]);

  const commitSpring = useCallback(
    (direction: "down" | "up") => {
      const targetChapter = direction === "down" ? nextChapter : prevChapter;
      if (!targetChapter) return;
      const s = springRef.current;
      if (s.phase === "commit") return;

      if (idleReleaseTimerRef.current) {
        window.clearTimeout(idleReleaseTimerRef.current);
        idleReleaseTimerRef.current = null;
      }

      if (direction === "down") setPreloadNext(true);
      else setPreloadPrev(true);
      setTocHidden(true);

      const vh = window.innerHeight || 800;
      const fullDist = direction === "down" ? vh - PEEK_SHOW : vh + SEAM_GAP;

      s.mode = direction;
      s.phase = "commit";
      s.fullDist = fullDist;
      s.target = fullDist;
      if (s.vel < 180) s.vel = 220;

      document.documentElement.style.overflow = "hidden";
      wakeSpring();
    },
    [nextChapter, prevChapter, wakeSpring]
  );

  useEffect(() => {
    if (!nextChapter && !prevChapter) return;

    const scheduleSpringReturn = () => {
      if (idleReleaseTimerRef.current) window.clearTimeout(idleReleaseTimerRef.current);
      idleReleaseTimerRef.current = window.setTimeout(() => {
        const s = springRef.current;
        if (s.phase === "pull") {
          s.target = 0;
          wakeSpring();
        }
      }, 420);
    };

    const isNearBottom = () => {
      const rem = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      return rem <= 36;
    };

    const isAtTop = () => window.scrollY <= 4;

    const feedDelta = (deltaY: number) => {
      const s = springRef.current;
      if (s.phase === "commit") return;

      const vh = window.innerHeight || 800;

      if (deltaY > 0 && nextChapter && (s.mode === "down" || (s.mode === "idle" && isNearBottom()))) {
        if (s.mode === "idle") {
          s.mode = "down";
          s.fullDist = vh - PEEK_SHOW;
          setPreloadNext(true);
          setTocHidden(true);
        }
        const step = Math.min(deltaY, 95) * 0.72;
        s.target = Math.min(PULL_COMMIT_PX * 1.15, s.target + step);
        wakeSpring();

        if (s.target >= PULL_COMMIT_PX) {
          commitSpring("down");
        } else {
          scheduleSpringReturn();
        }
        return;
      }

      if (deltaY < 0 && prevChapter && (s.mode === "up" || (s.mode === "idle" && isAtTop()))) {
        if (s.mode === "idle") {
          s.mode = "up";
          s.fullDist = vh + SEAM_GAP;
          setPreloadPrev(true);
          setTocHidden(true);
        }
        const step = Math.min(-deltaY, 95) * 0.72;
        s.target = Math.min(PULL_COMMIT_PX * 1.15, s.target + step);
        wakeSpring();

        if (s.target >= PULL_COMMIT_PX) {
          commitSpring("up");
        } else {
          scheduleSpringReturn();
        }
        return;
      }

      if (s.mode === "down" && deltaY < 0) {
        s.target = Math.max(0, s.target + deltaY * 0.75);
        wakeSpring();
        scheduleSpringReturn();
      } else if (s.mode === "up" && deltaY > 0) {
        s.target = Math.max(0, s.target - deltaY * 0.75);
        wakeSpring();
        scheduleSpringReturn();
      }
    };

    const onWheel = (e: WheelEvent) => feedDelta(e.deltaY);
    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null) return;
      const y = e.touches[0]?.clientY ?? touchStartYRef.current;
      const dy = touchStartYRef.current - y;
      touchStartYRef.current = y;
      if (Math.abs(dy) > 0.5) feedDelta(dy * 1.4);
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      if (idleReleaseTimerRef.current) window.clearTimeout(idleReleaseTimerRef.current);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [nextChapter, prevChapter, commitSpring, wakeSpring]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(chapter.copySummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#efeff0]">
      {/* Sticky Left Table of Contents — instant frame 0 */}
      <ChapterTocSidebar items={chapter.toc} hidden={tocHidden} />

      {/* Current Chapter Sheet + Soft White Veil */}
      <div
        ref={currentSheetRef}
        className="relative z-10 min-h-screen rounded-b-[24px] bg-white pb-24 shadow-[0_1px_0_rgba(26,24,23,0.04)] will-change-transform"
      >
        <div
          ref={currentVeilRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] bg-white"
        />

        <article
          ref={articleRef}
          className="rise-in mx-auto max-w-[623px] px-6 pt-14 sm:pt-20"
        >
          <ChapterHeaderBlock
            chapter={chapter}
            interactive
            isDayDone={isDayDone}
            onToggleDone={() => toggleDayComplete(chapter.dayNumber)}
            copied={copied}
            onCopy={handleCopy}
          />

          <SessionChecklistCard
            chapter={chapter}
            checkedItems={checkedItems}
            onToggle={toggleChecklistItem}
            interactive
          />

          <div className="pb-6">{children}</div>

          {/* End-of-chapter completion nudge */}
          <div className="mt-16 flex flex-col items-center rounded-2xl border border-[#eceae7] bg-[#faf9f8] px-6 py-7 text-center">
            <span className="hand-note text-[22px]">
              {isDayDone
                ? "Session complete! Keep going or take a break until your next study day."
                : "Finished today's study block?"}
            </span>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => toggleDayComplete(chapter.dayNumber)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium transition-all cursor-pointer ${
                  isDayDone
                    ? "bg-emerald-600 text-white"
                    : "bg-[#1a1817] text-white hover:scale-[1.02] active:scale-[0.98]"
                }`}
              >
                <Sparkles className="h-4 w-4" />
                {isDayDone
                  ? `Day ${chapter.dayNumber} completed ✓`
                  : `Complete Day ${chapter.dayNumber}`}
              </button>
              <Link
                href="/plan"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e3e0dc] bg-white px-4 py-2 text-[14px] font-medium text-[#544f4b] transition-colors hover:border-[#1a1817] hover:text-[#1a1817]"
              >
                View 6-day plan
              </Link>
            </div>
          </div>
        </article>
      </div>

      {/* BOTTOM RESTING SEAM (.peek) */}
      <div ref={seamRef} className="peek-seam relative z-0 overflow-hidden">
        {nextChapter ? (
          <>
            <div className="relative flex h-[96px] items-center justify-center">
              <button
                ref={bottomPillRef}
                type="button"
                onClick={() => commitSpring("down")}
                className={`peek-pill-enter group inline-flex h-[40px] items-center gap-2.5 rounded-full bg-[#1a1817] pl-[6px] pr-[16px] text-[16px] font-medium tracking-[-0.01em] text-white shadow-[0_8px_24px_rgba(26,24,23,0.16)] cursor-pointer ${
                  bottomPillVisible ? "peek-pill-shown" : "peek-pill-hidden"
                }`}
                aria-label={`Next chapter: ${nextChapter.shortTitle}`}
              >
                <span className="relative flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full">
                  <span
                    className="flex h-[24px] w-[24px] items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: nextChapter.badgeIconBg }}
                  >
                    <ChapterGlyph dayNumber={nextChapter.dayNumber} className="h-3.5 w-3.5" />
                  </span>
                  <svg
                    viewBox="0 0 28 28"
                    className="pointer-events-none absolute -inset-[3px] h-[34px] w-[34px] -rotate-90 overflow-visible"
                    aria-hidden
                  >
                    <circle cx="14" cy="14" r="11" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
                    <circle
                      ref={bottomRingRef}
                      cx="14"
                      cy="14"
                      r="11"
                      fill="none"
                      stroke={nextChapter.ringColor}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      strokeDashoffset={RING_CIRCUMFERENCE}
                    />
                  </svg>
                </span>

                <span className="whitespace-nowrap">
                  Day {nextChapter.dayNumber}: {nextChapter.shortTitle}
                </span>

                <ArrowDown className="h-[16px] w-[16px] shrink-0 text-[#c3bdbb] transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>
            </div>

            <div className="relative h-[96px] w-full overflow-hidden">
              <div
                onClick={() => commitSpring("down")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") commitSpring("down");
                }}
                style={{ transform: "scale(0.955)", transformOrigin: "50% 0%" }}
                className="h-[220px] w-full cursor-pointer rounded-t-[24px] bg-white shadow-[0_-1px_0_rgba(26,24,23,0.05)]"
              >
                <div className="pointer-events-none mx-auto max-w-[623px] px-6 pt-14 sm:pt-20 opacity-65">
                  <div className="flex items-center justify-between text-[14px] text-[#968f89]">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Chapters
                    </span>
                    <span className="inline-flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {nextChapter.duration}
                      </span>
                      <span>|</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </span>
                      <span>|</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Settings className="h-3.5 w-3.5" />
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex h-[136px] flex-col items-center justify-center gap-2">
            <Link
              href="/"
              className={`peek-pill-enter inline-flex h-[40px] items-center gap-2.5 rounded-full bg-[#1a1817] px-5 text-[15px] font-medium text-white shadow-[0_8px_24px_rgba(26,24,23,0.16)] ${
                bottomPillVisible ? "peek-pill-shown" : "peek-pill-hidden"
              }`}
            >
              <ArrowLeft className="h-4 w-4 text-[#c3bdbb]" />
              Back to all chapters
            </Link>
          </div>
        )}
      </div>

      {/* CONTINUOUS SPRING STAGE — NEXT CHAPTER */}
      {nextChapter && (
        <div
          ref={nextStageRef}
          style={{ visibility: "hidden", opacity: 0 }}
          className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
        >
          <div
            ref={nextCardRef}
            style={{ transformOrigin: "50% 0%" }}
            className="relative h-dvh w-full overflow-hidden bg-white shadow-[0_-10px_36px_rgba(26,24,23,0.08)] will-change-transform"
          >
            <div
              ref={nextVeilRef}
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 z-20 bg-white"
            />
            <ChapterViewportPreview
              target={nextChapter}
              completedDays={completedDays}
              checkedItems={checkedItems}
              loaded={preloadNext}
            />
          </div>
        </div>
      )}

      {/* CONTINUOUS SPRING STAGE — PREVIOUS CHAPTER (.peek-top) */}
      {prevChapter && (
        <div
          ref={prevStageRef}
          style={{ visibility: "hidden", opacity: 0 }}
          className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
        >
          <button
            ref={prevPillRef}
            type="button"
            onClick={() => commitSpring("up")}
            style={{ opacity: 0 }}
            className="pointer-events-auto absolute left-1/2 top-0 z-50 inline-flex h-[40px] items-center gap-2.5 rounded-full bg-[#1a1817] pl-[6px] pr-[16px] text-[16px] font-medium tracking-[-0.01em] text-white shadow-[0_8px_24px_rgba(26,24,23,0.18)] cursor-pointer"
            aria-label={`Previous chapter: ${prevChapter.shortTitle}`}
          >
            <span className="relative flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full">
              <span
                className="flex h-[24px] w-[24px] items-center justify-center rounded-full text-white"
                style={{ backgroundColor: prevChapter.badgeIconBg }}
              >
                <ChapterGlyph dayNumber={prevChapter.dayNumber} className="h-3.5 w-3.5" />
              </span>
              <svg
                viewBox="0 0 28 28"
                className="pointer-events-none absolute -inset-[3px] h-[34px] w-[34px] -rotate-90 overflow-visible"
                aria-hidden
              >
                <circle cx="14" cy="14" r="11" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
                <circle
                  ref={topRingRef}
                  cx="14"
                  cy="14"
                  r="11"
                  fill="none"
                  stroke={prevChapter.ringColor}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE}
                />
              </svg>
            </span>

            <span className="whitespace-nowrap">
              Day {prevChapter.dayNumber}: {prevChapter.shortTitle}
            </span>

            <ArrowUp className="h-[16px] w-[16px] shrink-0 text-[#c3bdbb]" />
          </button>

          <div
            ref={prevCardRef}
            style={{ transformOrigin: "50% 100%" }}
            className="relative h-dvh w-full overflow-hidden bg-white shadow-[0_10px_36px_rgba(26,24,23,0.08)] will-change-transform"
          >
            <ChapterViewportPreview
              target={prevChapter}
              completedDays={completedDays}
              checkedItems={checkedItems}
              loaded={preloadPrev}
            />
          </div>
        </div>
      )}
    </div>
  );
}
