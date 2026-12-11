"use client";

import { useState } from "react";
import { Clock, FileQuestion, ListChecks, Trophy } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PAPERS, paperFigures } from "@/components/ugnet/papers";

/**
 * "uGNET Exam Pattern": the two papers, switched with chips, set out as the
 * exam pattern sheet does (papers.ts): for each section, each level (easy,
 * medium, difficult) with its topics, its marks per question, its questions
 * and its marks. Every question is an MCQ.
 *
 * Layout: the heading centred, the chips, the paper's totals as red stat
 * cards, then a block per section: its name, questions and marks, and under
 * it a row per level (desktop: level | topics | marking | questions | marks;
 * phones: the level and its figures on one line, the topics under it).
 */
const LEVELS = [
  { key: "easy", label: "Easy", dot: "bg-[#22c55e]" },
  { key: "medium", label: "Medium", dot: "bg-[#f59e0b]" },
  { key: "hard", label: "Difficult", dot: "bg-accent" },
] as const;

const marksEach = (n: number) => `${n} mark${n > 1 ? "s" : ""} each`;

export function UgnetPattern() {
  const [id, setId] = useState(PAPERS[0].id);
  const paper = PAPERS.find((p) => p.id === id)!;
  const { sections, total } = paperFigures(paper);

  return (
    <section id="pattern" className="bg-canvas py-10 lg:py-14">
      <div className="container-page">
        <SectionHeading title="uGNET" accent="Exam Pattern" />

        {/* the papers */}
        <div
          role="tablist"
          aria-label="uGNET papers"
          className="mx-auto mt-8 flex w-fit gap-2 lg:mt-10"
        >
          {PAPERS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              id={`pattern-tab-${p.id}`}
              aria-selected={p.id === id}
              aria-controls="pattern-panel"
              onClick={() => setId(p.id)}
              className={`whitespace-nowrap rounded-[6px] border px-4 py-2 text-[14px] font-medium transition-colors sm:px-5 sm:text-[15px] ${
                p.id === id
                  ? "border-accent bg-accent text-white"
                  : "border-white/15 text-white/70 hover:border-white/30 hover:text-white"
              }`}
            >
              {p.label}
              <span className="ml-1.5 hidden text-[13px] opacity-75 sm:inline">
                · {p.minutes} min
              </span>
            </button>
          ))}
        </div>

        <div
          id="pattern-panel"
          role="tabpanel"
          aria-labelledby={`pattern-tab-${paper.id}`}
          className="mx-auto max-w-[1040px]"
        >
          {/* the totals */}
          <ul className="mt-5 grid grid-cols-2 gap-3 lg:mt-6 lg:grid-cols-4 lg:gap-4">
            {[
              { k: "Questions", v: total.questions, Icon: FileQuestion },
              { k: "Duration", v: `${paper.minutes} min`, Icon: Clock },
              { k: "Total marks", v: total.marks, Icon: Trophy },
              { k: "Question type", v: "MCQs", Icon: ListChecks },
            ].map(({ k, v, Icon }) => (
              <li
                key={k}
                className="flex items-center gap-3 rounded-[4px] bg-accent p-3 text-white sm:p-4"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-[3px] bg-white/15 ring-1 ring-white/25">
                  <Icon size={19} aria-hidden />
                </span>
                <span>
                  <span className="block text-[12px] text-white/85 sm:text-[13px]">
                    {k}
                  </span>
                  <span className="block font-display text-[20px] font-medium leading-tight sm:text-[24px]">
                    {v}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          {/* the sections, each level a row */}
          <div className="mt-4 grid gap-4">
            {sections.map((s) => (
              <article
                key={s.name}
                className="overflow-hidden rounded-[4px] border border-white/[0.1] bg-surface"
              >
                <header className="flex items-center gap-3 border-b border-white/[0.1] bg-sunken px-4 py-3.5 sm:px-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-[3px] bg-accent-soft text-accent">
                    <s.Icon size={17} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between sm:gap-3">
                    <h3 className="font-display text-[17px] font-medium leading-tight text-ink sm:text-[18px]">
                      {s.name}
                    </h3>
                    <p className="mt-0.5 text-[13px] tabular-nums text-body sm:mt-0 sm:shrink-0 sm:text-[14px]">
                      <b className="font-semibold text-ink">{s.questions}</b>{" "}
                      questions ·{" "}
                      <b className="font-semibold text-ink">{s.marks}</b> marks
                    </p>
                  </div>
                </header>

                {/* desktop column heads */}
                <div className="hidden grid-cols-[130px_1fr_130px_90px_80px] gap-4 px-5 pt-3 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted md:grid">
                  <span>Level</span>
                  <span>Topics</span>
                  <span>Marking</span>
                  <span className="text-right">Questions</span>
                  <span className="text-right">Marks</span>
                </div>

                <ul>
                  {LEVELS.map((l) => {
                    const q = s[l.key];
                    const m = paper.marking[l.key];
                    return (
                      <li
                        key={l.key}
                        className="border-t border-white/[0.06] px-4 py-3.5 first:border-t-0 sm:px-5 md:grid md:grid-cols-[130px_1fr_130px_90px_80px] md:items-start md:gap-4"
                      >
                        <div className="flex items-center justify-between md:contents">
                          <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink">
                            <span
                              aria-hidden
                              className={`size-2 rounded-full ${l.dot}`}
                            />
                            {l.label}
                          </span>
                          {/* phones: the figures beside the level */}
                          <span className="text-[13px] tabular-nums text-body md:hidden">
                            {q} Q · {marksEach(m)} ·{" "}
                            <b className="font-semibold text-ink">
                              {q * m} marks
                            </b>
                          </span>
                        </div>
                        <p className="mt-1.5 text-[13.5px] leading-[1.55] text-body md:col-start-2 md:row-start-1 md:mt-0">
                          {s.levels[l.key].join(" · ")}
                        </p>
                        <span className="hidden text-[13.5px] text-body md:block">
                          {marksEach(m)}
                        </span>
                        <span className="hidden text-right text-[14px] tabular-nums text-ink md:block">
                          {q}
                        </span>
                        <span className="hidden text-right text-[14px] font-semibold tabular-nums text-ink md:block">
                          {q * m}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
