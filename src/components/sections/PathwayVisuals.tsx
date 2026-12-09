"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The small pictures inside the pathways' figure cards: each plays once as
 * its card comes on screen (the globe keeps turning, the typing dots and the
 * peak's pulse stop under reduced motion).
 */

export type StatArt = "chat" | "spark" | "globe" | "bars";

/** true once `ref` has come on screen */
function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

export function StatArtwork({ art }: { art: StatArt }) {
  switch (art) {
    case "chat":
      return <Chat />;
    case "spark":
      return <Spark />;
    case "globe":
      return <GlobeArt />;
    case "bars":
      return <Bars />;
  }
}

/** Mentorship: a question, then a mentor typing back */
function Chat() {
  const [ref, seen] = useSeen<HTMLSpanElement>();
  const show = seen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0";
  return (
    <span
      ref={ref}
      aria-hidden
      className="mt-1.5 flex items-center gap-1"
    >
      <span
        className={`w-fit rounded-[8px] rounded-bl-[2px] bg-white/10 whitespace-nowrap px-1.5 py-1 text-[10px] leading-none text-white/75 transition-all duration-500 lg:px-2 lg:text-[10.5px] ${show}`}
      >
        How do I start?
      </span>
      <span
        className={`flex h-[18px] w-fit shrink-0 items-center gap-[3px] rounded-[8px] rounded-br-[2px] bg-[#e7000b] px-1.5 transition-all delay-500 duration-500 ${show}`}
      >
        {[0, 150, 300].map((d) => (
          <span
            key={d}
            className="size-1 rounded-full bg-white motion-safe:animate-bounce"
            style={{ animationDelay: `${d}ms` }}
          />
        ))}
      </span>
    </span>
  );
}

/** Seed funding: a growth line drawing up to a pulsing point */
function Spark() {
  const [ref, seen] = useSeen<SVGSVGElement>();
  const D = "M2 32 C 18 30, 26 22, 40 24 S 64 14, 78 15 S 104 6, 118 4";
  return (
    <svg
      ref={ref}
      viewBox="0 0 120 36"
      aria-hidden
      className="mt-1.5 h-5 w-full max-w-[110px] overflow-visible lg:h-6 lg:max-w-[130px]"
    >
      <defs>
        <linearGradient id="pw-spark-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7000b" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#e7000b" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`${D} L118 36 L2 36 Z`}
        fill="url(#pw-spark-area)"
        className={`transition-opacity delay-700 duration-700 ${seen ? "opacity-100" : "opacity-0"}`}
      />
      <path
        d={D}
        fill="none"
        stroke="#e7000b"
        strokeWidth="2.2"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        style={{
          strokeDashoffset: seen ? 0 : 1,
          transition: "stroke-dashoffset 1.4s cubic-bezier(0.22,1,0.36,1)",
        }}
      />
      <g
        className={`transition-opacity delay-[1200ms] duration-300 ${seen ? "opacity-100" : "opacity-0"}`}
      >
        <circle
          cx="118"
          cy="4"
          r="6"
          fill="#e7000b"
          opacity="0.25"
          className="origin-[118px_4px] motion-safe:animate-ping"
        />
        <circle cx="118" cy="4" r="3" fill="#e7000b" />
      </g>
    </svg>
  );
}

/** Global universities: a turning globe with pins pulsing on it */
function GlobeArt() {
  const [ref, seen] = useSeen<HTMLSpanElement>();
  return (
    <span
      ref={ref}
      aria-hidden
      className={`mt-1.5 block transition-all duration-700 ${seen ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
    >
      <svg viewBox="0 0 40 40" className="size-6 overflow-visible lg:size-7">
        <circle cx="20" cy="20" r="16" fill="rgba(231,0,11,0.14)" stroke="#fff" strokeWidth="1.4" />
        <ellipse cx="20" cy="20" rx="16" ry="6" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="4" y1="20" x2="36" y2="20" stroke="#fff" strokeOpacity="0.35" strokeWidth="1" />
        {/* meridians narrowing and widening a third of a turn apart */}
        {["0s", "1.4s", "2.8s"].map((begin) => (
          <ellipse key={begin} cx="20" cy="20" rx="16" ry="16" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1">
            <animate attributeName="rx" values="16;0.5;16" dur="4.2s" begin={begin} repeatCount="indefinite" />
          </ellipse>
        ))}
        {(
          [
            [14, 14, "0s"],
            [27, 23, "0.6s"],
            [17, 28, "1.2s"],
          ] as const
        ).map(([x, y, begin]) => (
          <g key={begin}>
            <circle cx={x} cy={y} r="2.2" fill="#e7000b" />
            <circle cx={x} cy={y} r="2.2" fill="none" stroke="#e7000b" strokeWidth="1">
              <animate attributeName="r" values="2.2;6;2.2" dur="1.8s" begin={begin} repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.8;0;0.8" dur="1.8s" begin={begin} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
      </svg>
    </span>
  );
}

/** Test prep: three score bars filling */
function Bars() {
  const [ref, seen] = useSeen<HTMLSpanElement>();
  return (
    <span
      ref={ref}
      aria-hidden
      className="mt-2 flex w-full max-w-[110px] flex-col gap-[5px] lg:max-w-[130px]"
    >
      {[
        [92, 0.55, 0.2],
        [76, 0.75, 0.45],
        [84, 0.95, 0.7],
      ].map(([w, o, d]) => (
        <span key={d} className="block h-1 w-full overflow-hidden rounded-full bg-white/10">
          <span
            className="block h-full rounded-full bg-[#e7000b]"
            style={{
              width: seen ? `${w}%` : "0%",
              opacity: o,
              transition: `width 1.1s cubic-bezier(0.22,1,0.36,1) ${d}s`,
            }}
          />
        </span>
      ))}
    </span>
  );
}
