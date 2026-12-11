"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * The uGNET hero's product showcase: the real assessment portal in a
 * browser window. The screens are screenshots of the live portal (public/
 * images/ugnet-portal, captured at 1440×900 @2x from its sample data, with a
 * generic student name), one after another: the dashboard, the main tests,
 * a test's instructions, a result, the analysis, practice and the
 * leaderboard.
 *
 * The window's bar names each screen as a tab; the screen changes on its own
 * every few seconds while on screen, a tab click jumps to that screen, and
 * hovering holds the current one. Reduced motion: no auto-advance.
 */
const SCREENS = [
  {
    key: "dashboard",
    label: "Dashboard",
    alt: "uGNET portal dashboard: progress, today's goal, accuracy, study plan, schedule and the next open test",
  },
  {
    key: "tests",
    label: "Main tests",
    alt: "uGNET portal main tests: open, upcoming and completed tests",
  },
  {
    key: "instructions",
    label: "Instructions",
    alt: "A test's instructions screen with a camera check before starting",
  },
  {
    key: "result",
    label: "Result",
    alt: "A test result: score, rank, percentile, strengths and areas to improve",
  },
  {
    key: "analysis",
    label: "Analysis",
    alt: "Test analysis: answer distribution, difficulty and skills charts",
  },
  {
    key: "practice",
    label: "Practice",
    alt: "Practice: topic-wise, difficulty-wise and quick practice sets",
  },
  {
    key: "leaderboard",
    label: "Leaderboard",
    alt: "Leaderboard: rank, streak, points and top performers",
  },
] as const;

const STEP_MS = 3500;

export function PortalShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [live, setLive] = useState(false);
  const [paused, setPaused] = useState(false);

  // only plays while on screen, and never for reduced motion
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!live || paused) return;
    const t = window.setTimeout(
      () => setActive((i) => (i + 1) % SCREENS.length),
      STEP_MS,
    );
    return () => window.clearTimeout(t);
  }, [live, paused, active]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="overflow-hidden rounded-[10px] border border-white/[0.12] bg-[#111113] shadow-[0_40px_120px_-40px_rgba(231,0,11,0.45)]"
    >
      {/* the window's bar: lights and the screens as tabs */}
      <div className="flex items-center gap-4 border-b border-white/[0.08] px-4 py-2.5">
        <div aria-hidden className="flex shrink-0 gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div
          role="tablist"
          aria-label="uGNET portal screens"
          className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none]"
        >
          {SCREENS.map((s, i) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`relative shrink-0 overflow-hidden rounded-[4px] px-3 py-1.5 text-[12px] font-medium transition-colors ${
                i === active
                  ? "bg-white/[0.1] text-white"
                  : "text-white/50 hover:text-white/80"
              }`}
            >
              {s.label}
              {/* time left on this screen */}
              {i === active && live && !paused && (
                <span
                  key={active}
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent motion-safe:animate-[portal-tab_linear_forwards]"
                  style={{ animationDuration: `${STEP_MS}ms` }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* the screen */}
      <div className="relative aspect-[16/10] bg-white">
        {SCREENS.map((s, i) => (
          <Image
            key={s.key}
            src={`/images/ugnet-portal/${s.key}.webp`}
            alt={s.alt}
            fill
            sizes="(min-width: 1080px) 1080px, 100vw"
            priority={i === 0}
            aria-hidden={i !== active}
            className={`object-cover object-top transition-opacity duration-700 ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
