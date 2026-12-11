"use client";

import {
  ArrowRight,
  BrainCircuit,
  Calculator,
  CodeXml,
  Lightbulb,
  Terminal,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

/**
 * "Two tests. One B.Tech.": uGNET and Coding uGNET, the two entrance
 * tests, on a band of brand red. The heading and a line above; under it the
 * two tests as cards, uGNET white, Coding uGNET near-black. Each card: a tag
 * (Test 01 · Aptitude) and its icon in a tinted tile, the name, "You should
 * take … if" with two reasons (each with its own icon tile), what the test
 * assesses, and the call.
 *
 * TODO(content): the copy is ours, from the client's brief (two tests, Nov
 * 2026). Confirm whether a student may take both.
 */

type Card = {
  name: string;
  tag: string;
  Icon: LucideIcon;
  reasons: { Icon: LucideIcon; text: string }[];
  focus: string;
  cta: string;
  dark?: boolean;
};

const CARDS: Card[] = [
  {
    name: "uGNET",
    tag: "Test 01 · Aptitude",
    Icon: BrainCircuit,
    reasons: [
      {
        Icon: Calculator,
        text: "You're strong in maths, aptitude and logical reasoning",
      },
      {
        Icon: Lightbulb,
        text: "You want a solid base in logic before you start coding",
      },
    ],
    focus: "Analytical thinking and problem-solving ability",
    cta: "Apply for uGNET",
  },
  {
    name: "Coding uGNET",
    tag: "Test 02 · Coding",
    Icon: CodeXml,
    reasons: [
      { Icon: Zap, text: "You enjoy logic puzzles and building algorithms" },
      { Icon: Terminal, text: "You've already written code before" },
    ],
    focus: "Coding skill and how well you read pseudocode",
    cta: "Apply for Coding uGNET",
    dark: true,
  },
];

function TestCard({ c }: { c: Card }) {
  const d = c.dark;
  return (
    <article
      className={`relative flex h-full flex-col overflow-hidden rounded-[8px] p-6 sm:p-8 ${
        d
          ? "border border-white/10 bg-[#0b0607] bg-[radial-gradient(120%_60%_at_50%_0%,rgba(231,0,11,0.16)_0%,rgba(231,0,11,0)_70%)] text-white"
          : "bg-white text-[#0b0d12]"
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.1em] ${
            d ? "bg-white/[0.08] text-white/70" : "bg-[#f3f3f5] text-[#4b5160]"
          }`}
        >
          {c.tag}
        </span>
        <span
          className={`grid size-11 place-items-center rounded-[8px] ${
            d ? "bg-accent/15 text-[#ff6b71]" : "bg-[#fdecec] text-accent"
          }`}
        >
          <c.Icon size={22} strokeWidth={1.6} aria-hidden />
        </span>
      </div>

      <h3 className="mt-8 font-display text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-tight tracking-[-0.025em]">
        {c.name}
      </h3>

      <p
        className={`mt-5 text-[17px] font-semibold ${d ? "text-[#ff6b71]" : "text-accent"}`}
      >
        You should take {c.name} if…
      </p>
      <ul className="mt-4 grid gap-3.5">
        {c.reasons.map((r) => (
          <li key={r.text} className="flex items-start gap-3.5">
            <span
              className={`grid size-9 shrink-0 place-items-center rounded-[6px] ${
                d ? "bg-white/[0.08] text-white" : "bg-[#fdecec] text-accent"
              }`}
            >
              <r.Icon size={17} strokeWidth={1.9} aria-hidden />
            </span>
            <span
              className={`pt-1.5 text-[15px] leading-[1.5] ${d ? "text-white/80" : "text-[#2b303b]"}`}
            >
              {r.text}
            </span>
          </li>
        ))}
      </ul>

      <p
        className={`mt-7 text-[14px] font-semibold uppercase tracking-[0.08em] ${d ? "text-[#ff6b71]" : "text-accent"}`}
      >
        Assessment focus
      </p>
      <p
        className={`mb-7 mt-1.5 text-[15px] leading-[1.5] ${d ? "text-white/70" : "text-[#4b5160]"}`}
      >
        {c.focus}
      </p>

      <div
        className={`mt-auto grid border-t pt-6 ${
          d ? "border-white/10" : "border-black/[0.08]"
        }`}
      >
        <a
          href="#apply"
          className={`group/cta inline-flex w-full items-center justify-center gap-2 rounded-[6px] px-5 py-3.5 text-[15.5px] font-semibold transition-colors ${
            d
              ? "bg-white text-[#0b0d12] hover:bg-white/85"
              : "bg-accent text-white hover:bg-accent-hover"
          }`}
        >
          {c.cta}
          <ArrowRight
            size={17}
            strokeWidth={2.4}
            className="transition-transform group-hover/cta:translate-x-0.5"
            aria-hidden
          />
        </a>
      </div>
    </article>
  );
}

export function UgnetTracks() {
  return (
    <section
      id="tests"
      className="relative isolate overflow-hidden bg-[linear-gradient(115deg,#7a0007_0%,#c4000a_38%,#e7000b_60%,#8a0008_85%,#2a0003_100%)] py-16 lg:py-14"
    >
      {/* light falling into the band from above, and its darker foot */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-1/3 left-[55%] h-[80%] w-[55%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,200,200,0.45),rgba(255,120,120,0)_100%)] blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,0.35))]" />
      </div>

      <div className="container-page grid gap-10 lg:gap-12">
        <Reveal stagger={0.08} className="text-center">
          <h2
            data-reveal-item
            className="font-display text-[clamp(2.5rem,4.4vw,4rem)] font-medium leading-[1.02] tracking-[-0.04em] text-white"
          >
            Two tests. <span className="font-accent">One B.Tech.</span>
          </h2>
          <p
            data-reveal-item
            className="mx-auto mt-5 max-w-[520px] text-[17px] leading-[1.6] text-white/85"
          >
            uGNET and Coding uGNET lead to the same AI-First B.Tech. Take the
            one that matches how you think.
          </p>
        </Reveal>

        <Reveal
          stagger={0.12}
          className="mx-auto grid w-full max-w-[1000px] gap-5 sm:grid-cols-2 lg:gap-7"
        >
          {CARDS.map((c) => (
            <div key={c.name} data-reveal-item>
              <TestCard c={c} />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
