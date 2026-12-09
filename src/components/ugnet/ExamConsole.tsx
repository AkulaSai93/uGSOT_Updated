"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Clock, Flag } from "lucide-react";

/**
 * The uGNET hero's exam console: a computer-based test screen as a
 * candidate sees it on the day. A countdown, the three section tabs, the
 * question on screen with its options, the question palette (answered,
 * not answered, marked for review, not visited) and the test's buttons.
 *
 * It plays itself while on screen: an option is picked, saved, and the next
 * section's question comes up (one sample question per section; they are
 * illustrations, written for this page, not real uGNET questions). Picking
 * an option yourself works too; hovering pauses the play. Section names and
 * question counts are uGNET's own (the pattern section below).
 *
 * Reduced motion: the first question as it is, the clock still.
 */

type Q = {
  section: string;
  /** the tab's name on phones */
  short: string;
  count: number;
  number: number;
  marks: number;
  text: string;
  code?: string;
  options: string[];
  answer: number;
};

const QUESTIONS: Q[] = [
  {
    section: "Mathematical Ability",
    short: "Maths",
    count: 30,
    number: 12,
    marks: 2,
    text: "If 3x − 7 = 2x + 5, what is the value of x?",
    options: ["2", "12", "−2", "5/12"],
    answer: 1,
  },
  {
    section: "Logical Reasoning",
    short: "Reasoning",
    count: 45,
    number: 27,
    marks: 2,
    text: "What does this pseudocode print?",
    code: "s = 0\nfor i = 1 to 4\n    s = s + i × i\nprint s",
    options: ["10", "16", "30", "36"],
    answer: 2,
  },
  {
    section: "Verbal Aptitude",
    short: "Verbal",
    count: 15,
    number: 8,
    marks: 1,
    text: "Choose the word closest in meaning to CANDID.",
    options: ["Frank", "Hidden", "Careful", "Bitter"],
    answer: 0,
  },
];

/** the palette's states: answered, not answered, marked, not visited */
type S = "a" | "n" | "m" | "v";
const STATE: Record<S, string> = {
  a: "bg-[#16a34a] text-white",
  n: "bg-accent text-white",
  m: "bg-[#7c3aed] text-white",
  v: "bg-white/[0.07] text-white/55",
};

/** a steady, made-up attempt pattern for the palette, up to the question on screen */
function paletteFor(q: Q, picked: boolean): S[] {
  return Array.from({ length: q.count }, (_, i) => {
    const n = i + 1;
    if (n === q.number) return picked ? "a" : "n";
    if (n > q.number) return "v";
    return n % 7 === 3 ? "m" : n % 5 === 4 ? "n" : "a";
  });
}

const LETTERS = ["A", "B", "C", "D"];
const START = 2 * 60 * 60 - 1; // 1:59:59

function clock(s: number) {
  const h = Math.floor(s / 3600);
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `0${h}:${m}:${ss}`;
}

export function ExamConsole({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const [left, setLeft] = useState(START);
  const [live, setLive] = useState(false);
  const [paused, setPaused] = useState(false);
  const q = QUESTIONS[qi];

  // run only while on screen, and not under reduced motion
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  // the clock
  useEffect(() => {
    if (!live) return;
    const t = window.setInterval(
      () => setLeft((s) => (s > 0 ? s - 1 : START)),
      1000,
    );
    return () => window.clearInterval(t);
  }, [live]);

  // the play: think, pick the answer, save, next section
  useEffect(() => {
    if (!live || paused) return;
    const step =
      picked === null
        ? () => setPicked(q.answer)
        : !saved
          ? () => setSaved(true)
          : () => {
              setQi((i) => (i + 1) % QUESTIONS.length);
              setPicked(null);
              setSaved(false);
            };
    const t = window.setTimeout(
      step,
      picked === null ? 2200 : saved ? 1300 : 1100,
    );
    return () => window.clearTimeout(t);
  }, [live, paused, picked, saved, q.answer]);

  const palette = paletteFor(q, picked !== null);
  const counts = palette.reduce<Record<S, number>>(
    (c, s) => ({ ...c, [s]: c[s] + 1 }),
    { a: 0, n: 0, m: 0, v: 0 },
  );

  return (
    <div
      ref={root}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`overflow-hidden rounded-[10px] border border-white/[0.1] bg-[#0d0e12]/90 text-left shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-md ${className}`}
      role="img"
      aria-label="A sample uGNET computer-based test screen: a timer, the three sections, a question with four options and the question palette"
    >
      {/* the test's title bar */}
      <div className="flex items-center gap-3 border-b border-white/[0.08] bg-white/[0.03] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </span>
        <p className="min-w-0 flex-1 truncate text-[12px] text-white/60">
          <span className="font-semibold text-white">uGNET 2026</span> ·
          Computer-based test
        </p>
        <p className="flex items-center gap-1.5 rounded-[5px] bg-accent/15 px-2 py-1 font-mono text-[12.5px] font-semibold tabular-nums text-[#ff5a61]">
          <Clock className="size-3.5" aria-hidden />
          {clock(left)}
        </p>
      </div>

      {/* the sections */}
      <div className="flex border-b border-white/[0.08] text-[11.5px] @xl:text-[12px]">
        {QUESTIONS.map((s, i) => (
          <span
            key={s.section}
            className={`relative flex-1 truncate px-2 py-2.5 text-center transition-colors duration-500 @xl:px-3 ${
              i === qi ? "text-white" : "text-white/40"
            }`}
          >
            <span className="@max-xl:hidden">{s.section}</span>
            <span className="@xl:hidden">{s.short}</span>
            <span className="ml-1 text-white/35">({s.count})</span>
            <span
              className={`absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-accent transition-opacity duration-500 ${
                i === qi ? "opacity-100" : "opacity-0"
              }`}
            />
          </span>
        ))}
      </div>

      <div className="grid @xl:grid-cols-[1fr_220px] @4xl:grid-cols-[1fr_280px]">
        {/* the question */}
        <div key={qi} className="animate-rise p-4 @xl:p-5 @4xl:px-8 @4xl:py-7">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-semibold text-white">
              Question {q.number}
            </span>
            <span className="rounded-[4px] bg-white/[0.06] px-2 py-0.5 text-white/55">
              +{q.marks} {q.marks === 1 ? "mark" : "marks"}
            </span>
          </div>
          <p className="mt-3 text-[14.5px] leading-[1.5] text-white/90 @xl:text-[15px] @4xl:text-[17px]">
            {q.text}
          </p>
          {q.code ? (
            <pre className="mt-3 rounded-[6px] border border-white/[0.06] bg-black/40 px-3.5 py-2.5 font-mono text-[12.5px] leading-[1.6] text-white/80">
              {q.code}
            </pre>
          ) : null}
          <ul className="mt-4 grid gap-2">
            {q.options.map((o, i) => {
              const on = picked === i;
              return (
                <li key={o}>
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => {
                      setPicked(i);
                      setSaved(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-[6px] border px-3 py-2 text-left text-[14px] @4xl:py-2.5 @4xl:text-[15px] transition-colors duration-300 ${
                      on
                        ? "border-accent/70 bg-accent/[0.12] text-white"
                        : "border-white/[0.08] bg-white/[0.02] text-white/75 hover:border-white/20"
                    }`}
                  >
                    {/* the OMR bubble */}
                    <span
                      className={`grid size-6 shrink-0 place-items-center rounded-full border text-[11px] font-semibold transition-colors duration-300 ${
                        on
                          ? "border-accent bg-accent text-white"
                          : "border-white/25 text-white/60"
                      }`}
                    >
                      {LETTERS[i]}
                    </span>
                    {o}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex items-center gap-2 text-[12px]">
            <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-white/10 px-2.5 py-1.5 text-white/60">
              <Flag className="size-3.5" aria-hidden />
              <span className="@max-xl:hidden">Mark for review</span>
              <span className="@xl:hidden">Review</span>
            </span>
            <span className="rounded-[5px] border border-white/10 px-2.5 py-1.5 text-white/60">
              Clear
            </span>
            <span className="flex-1" />
            <span
              className={`inline-flex items-center gap-1.5 rounded-[5px] px-3 py-1.5 font-semibold text-white transition-colors duration-300 ${
                saved ? "bg-[#16a34a]" : "bg-accent"
              }`}
            >
              {saved ? (
                <>
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />{" "}
                  Saved
                </>
              ) : (
                "Save & Next"
              )}
            </span>
          </div>
        </div>

        {/* the palette */}
        <div className="hidden border-l border-white/[0.08] bg-white/[0.015] p-4 @xl:block @4xl:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45">
            Question palette
          </p>
          <div className="mt-3 grid grid-cols-6 gap-1.5">
            {palette.slice(0, 30).map((s, i) => (
              <span
                key={i}
                className={`grid aspect-square place-items-center rounded-[4px] font-mono text-[10px] transition-colors duration-300 ${STATE[s]} ${
                  i + 1 === q.number
                    ? "ring-2 ring-white/80 ring-offset-1 ring-offset-[#0d0e12]"
                    : ""
                }`}
              >
                {i + 1}
              </span>
            ))}
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-x-2 gap-y-1.5 text-[10.5px] text-white/55">
            {(
              [
                ["a", "Answered"],
                ["n", "Not answered"],
                ["m", "For review"],
                ["v", "Not visited"],
              ] as [S, string][]
            ).map(([s, label]) => (
              <li key={s} className="flex items-center gap-1.5">
                <span
                  className={`grid size-4 place-items-center rounded-[3px] text-[9px] ${STATE[s]}`}
                >
                  {counts[s]}
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
