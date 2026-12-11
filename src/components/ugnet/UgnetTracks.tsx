"use client";

import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { PAPERS, paperFigures, type Paper } from "@/components/ugnet/papers";

/**
 * "Two tests. One B.Tech.": uGNET (the aptitude paper) and Coding uGNET,
 * side by side on a band of brand red, so a student can see which suits
 * them. Content is the exam pattern sheet's (papers.ts).
 *
 * Each card, alike so they compare at a glance (the first white, the second
 * near-black): the paper's number, its name, who it suits, its questions,
 * marks and minutes, then what is in it: each section with a few of its topics, its questions and
 * marks, and a bar for its share of the marks. The call sits at the foot.
 *
 * TODO(content): confirm whether a student may take both.
 */

/** the card's colours: white, or near-black for the second paper */
const LIGHT = {
  card: "bg-white text-[#0b0d12]",
  tag: "text-accent",
  body: "text-[#4b5160]",
  muted: "text-[#6b7180]",
  rule: "divide-black/[0.08] border-black/[0.08]",
  tile: "bg-[#fdecec] text-accent",
  track: "bg-[#f1f1f3]",
  cta: "bg-accent text-white hover:bg-accent-hover",
};
const DARK = {
  card: "border border-white/10 bg-[#0b0607] bg-[radial-gradient(120%_50%_at_50%_0%,rgba(231,0,11,0.16)_0%,rgba(231,0,11,0)_70%)] text-white",
  tag: "text-[#ff6b71]",
  body: "text-white/70",
  muted: "text-white/50",
  rule: "divide-white/10 border-white/10",
  tile: "bg-accent/15 text-[#ff6b71]",
  track: "bg-white/10",
  cta: "bg-white text-[#0b0d12] hover:bg-white/85",
};

function TestCard({ p, n, dark }: { p: Paper; n: number; dark?: boolean }) {
  const { sections, total } = paperFigures(p);
  const c = dark ? DARK : LIGHT;
  return (
    <article
      className={`flex h-full flex-col rounded-[8px] p-5 shadow-[0_30px_60px_-30px_rgba(40,0,0,0.6)] sm:p-7 ${c.card}`}
    >
      {/* the paper */}
      <div className="flex items-center justify-between gap-3">
        <span
          className={`text-[12px] font-bold uppercase tracking-[0.16em] ${c.tag}`}
        >
          Paper {String(n).padStart(2, "0")} · {p.label.split(" ")[0]}
        </span>
      </div>

      <h3 className="mt-5 font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
        {p.name}
      </h3>
      <p className={`mt-2 text-[15px] leading-[1.55] ${c.body}`}>{p.forWhom}</p>

      {/* the paper at a glance */}
      <dl
        className={`mt-5 grid grid-cols-3 divide-x border-y py-3.5 text-center ${c.rule}`}
      >
        {[
          { k: "Questions", v: total.questions },
          { k: "Marks", v: total.marks },
          { k: "Minutes", v: p.minutes },
        ].map((f) => (
          <div key={f.k} className="flex flex-col-reverse">
            <dt className={`text-[12px] ${c.muted}`}>{f.k}</dt>
            <dd className="font-display text-[24px] font-semibold leading-tight tracking-[-0.02em]">
              {f.v}
            </dd>
          </div>
        ))}
      </dl>

      {/* what is in it */}
      <p
        className={`mt-6 text-[12px] font-bold uppercase tracking-[0.14em] ${c.muted}`}
      >
        What&apos;s in it
      </p>
      <ul className="mb-7 mt-3 grid gap-4">
        {sections.map((s) => (
          <li key={s.name} className="flex gap-3">
            <span
              className={`grid size-9 shrink-0 place-items-center rounded-[6px] ${c.tile}`}
            >
              <s.Icon size={17} strokeWidth={1.9} aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[15px] font-semibold leading-tight">
                  {s.name}
                </p>
                <p className={`shrink-0 text-[12.5px] tabular-nums ${c.body}`}>
                  {s.questions} Q · {s.marks} marks
                </p>
              </div>
              <p className={`mt-1 text-[13px] leading-[1.45] ${c.muted}`}>
                {s.topics}
              </p>
              {/* its share of the paper's marks */}
              <span
                aria-hidden
                className={`mt-2 block h-1 overflow-hidden rounded-full ${c.track}`}
              >
                <span
                  className="block h-full rounded-full bg-accent"
                  style={{ width: `${(s.marks / total.marks) * 100}%` }}
                />
              </span>
            </div>
          </li>
        ))}
      </ul>

      <a
        href="#apply"
        className={`group/cta mt-auto inline-flex w-full items-center justify-center gap-2 rounded-[6px] px-5 py-3 text-[15px] font-semibold transition-colors ${c.cta}`}
      >
        Apply for {p.name}
        <ArrowRight
          size={17}
          strokeWidth={2.4}
          className="transition-transform group-hover/cta:translate-x-0.5"
          aria-hidden
        />
      </a>
    </article>
  );
}

export function UgnetTracks() {
  return (
    <section
      id="tests"
      className="relative isolate overflow-hidden bg-[linear-gradient(115deg,#7a0007_0%,#c4000a_38%,#e7000b_60%,#8a0008_85%,#2a0003_100%)] py-14 lg:py-16"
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
            className="mx-auto mt-5 max-w-[560px] text-[17px] leading-[1.6] text-white/85"
          >
            Both lead to the same AI-First B.Tech. Pick the paper that suits how
            you think: aptitude, or coding.
          </p>
        </Reveal>

        <Reveal
          stagger={0.12}
          className="mx-auto grid w-full max-w-[1040px] gap-5 md:grid-cols-2 lg:gap-6"
        >
          {PAPERS.map((p, i) => (
            <div key={p.id} data-reveal-item>
              <TestCard p={p} n={i + 1} dark={i === 1} />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
