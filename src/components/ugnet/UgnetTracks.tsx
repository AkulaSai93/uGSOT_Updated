"use client";

import { ArrowRight, BrainCircuit, Check, CodeXml } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

/**
 * "Two tests. One B.Tech.": uGNET and Coding uGNET, the two entrance
 * tests, on a band of brand red. The heading and a line on the left (with
 * the call); on the right the two tests as cards, uGNET white, Coding uGNET
 * near-black. Each card: a tag (Test 01 · Aptitude) and its icon in a
 * tinted tile, the name and one line, then a picture of the test (uGNET:
 * its 90 questions as a bar split by section, with each section's
 * questions and minutes; Coding uGNET: a small editor with a solution and
 * its passing tests), and a foot with who it suits and the call.
 *
 * uGNET's figures are the exam pattern's (Maths 30 q / 40 min, Reasoning
 * 45 / 60, Verbal 15 / 20). The code sample is ours, not a real question.
 *
 * TODO(content): the copy is ours, from the client's brief (two tests, Nov
 * 2026). Coding uGNET's pattern isn't published yet; add its counts once
 * known, and confirm whether a student may take both.
 */

const SECTIONS = [
  { name: "Mathematical Ability", q: 30, min: 40, tone: "bg-accent" },
  { name: "Logical Reasoning", q: 45, min: 60, tone: "bg-[#ff6b71]" },
  { name: "Verbal Aptitude", q: 15, min: 20, tone: "bg-[#ffc2c4]" },
];

/** uGNET's 90 questions, split by section */
function PatternBar() {
  return (
    <div className="rounded-[6px] border border-black/[0.07] bg-[#f6f6f7] p-4 sm:p-5">
      <div className="flex items-baseline justify-between">
        <p className="font-display text-[28px] font-semibold leading-none tracking-[-0.03em] text-[#0b0d12]">
          90{" "}
          <span className="text-[14px] font-medium tracking-normal text-[#4b5160]">
            questions
          </span>
        </p>
        <p className="text-[13px] text-[#4b5160]">120 min · online</p>
      </div>
      <div className="mt-4 flex h-2.5 gap-1 overflow-hidden rounded-full">
        {SECTIONS.map((s) => (
          <span
            key={s.name}
            className={`${s.tone} h-full rounded-full`}
            style={{ flexGrow: s.q }}
          />
        ))}
      </div>
      <ul className="mt-4 grid gap-2 text-[13.5px]">
        {SECTIONS.map((s) => (
          <li key={s.name} className="flex items-center gap-2.5 text-[#2b303b]">
            <span className={`size-2.5 shrink-0 rounded-full ${s.tone}`} />
            <span className="flex-1">{s.name}</span>
            <span className="tabular-nums text-[#6b7280]">
              {s.q} q · {s.min} min
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** a taste of Coding uGNET: a short solution and its tests passing */
function MiniEditor() {
  const kw = "text-[#f472b6]";
  const fn = "text-[#7dd3fc]";
  return (
    <div className="overflow-hidden rounded-[6px] border border-white/10 bg-black/50 font-mono text-[12.5px] leading-[1.7]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="ml-2 font-sans text-[11.5px] text-white/50">
          reverse.py
        </span>
      </div>
      <pre className="overflow-x-auto px-4 py-3 text-white/85">
        <code>
          <span className={kw}>def</span> <span className={fn}>reverse</span>
          (s):{"\n"}
          {"    "}
          <span className={kw}>return</span> s[::-
          <span className="text-[#fbbf24]">1</span>]{"\n\n"}
          <span className={fn}>reverse</span>(
          <span className="text-[#86efac]">&quot;uGNET&quot;</span>)
          <span className="text-white/35">{"  # 'TENGu'"}</span>
        </code>
      </pre>
      <div className="flex items-center gap-2 border-t border-white/10 px-4 py-2.5 font-sans text-[12.5px] text-[#86efac]">
        <Check size={14} strokeWidth={3} aria-hidden />3 / 3 test cases passed
      </div>
    </div>
  );
}

type Card = {
  name: string;
  tag: string;
  Icon: LucideIcon;
  line: string;
  picture: ReactNode;
  best: string;
  cta: string;
  dark?: boolean;
};

const CARDS: Card[] = [
  {
    name: "uGNET",
    tag: "Test 01 · Aptitude",
    Icon: BrainCircuit,
    line: "Maths, logical reasoning and verbal aptitude, in one online test.",
    picture: <PatternBar />,
    best: "Best if you love maths and logic",
    cta: "Apply for uGNET",
  },
  {
    name: "Coding uGNET",
    tag: "Test 02 · Coding",
    Icon: CodeXml,
    line: "Solve problems in code, read pseudocode and build algorithms.",
    picture: <MiniEditor />,
    best: "Best if you already write code",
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
        className={`mt-2 text-[15.5px] leading-[1.55] ${d ? "text-white/70" : "text-[#4b5160]"}`}
      >
        {c.line}
      </p>

      <div className="mb-6 mt-6">{c.picture}</div>

      <div
        className={`mt-auto grid gap-4 border-t pt-5 ${
          d ? "border-white/10" : "border-black/[0.08]"
        }`}
      >
        <span
          className={`text-[14px] ${d ? "text-white/70" : "text-[#4b5160]"}`}
        >
          {c.best}
        </span>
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
