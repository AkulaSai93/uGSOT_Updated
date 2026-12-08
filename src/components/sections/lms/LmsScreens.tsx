"use client";

import type { ReactNode } from "react";
import {
  BarChart3,
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Code2,
  Flame,
  Hand,
  Home,
  MessageSquare,
  Mic,
  Play,
  Radio,
  Search,
  Sparkles,
  Trophy,
  Users,
  Video,
  XCircle,
} from "lucide-react";

/**
 * Coded stand-ins for the uGSOT LMS, drawn on a fixed 1280 x 800 canvas and
 * scaled to the laptop's screen by the showcase.
 *
 * TODO(content): these are illustrations, not the real product. Swap each
 * for a real screenshot (an <Image> filling the 1280 x 800 canvas) once LMS
 * access is available; the showcase only needs the four keys below.
 * The names, courses and figures in them are made up.
 */
export const LMS_NAME = "uGSOT LMS";

export type ScreenKey = "home" | "live" | "code" | "progress";

const NAV: { key: ScreenKey | "calendar" | "courses"; icon: typeof Home }[] = [
  { key: "home", icon: Home },
  { key: "courses", icon: BookOpen },
  { key: "live", icon: Video },
  { key: "code", icon: Code2 },
  { key: "progress", icon: BarChart3 },
  { key: "calendar", icon: CalendarDays },
];

const TITLES: Record<ScreenKey, string> = {
  home: "Good evening, Aarav",
  live: "Live class",
  code: "Code lab",
  progress: "Your progress",
};

function Shell({ screen, children }: { screen: ScreenKey; children: ReactNode }) {
  return (
    <div className="flex h-[800px] w-[1280px] bg-[#0d0e11] font-sans text-white antialiased">
      {/* sidebar */}
      <aside className="flex w-[84px] shrink-0 flex-col items-center gap-3 border-r border-white/[0.07] bg-[#101114] py-6">
        <div className="mb-5 grid size-11 place-items-center rounded-[10px] bg-[#e7000b] text-[15px] font-bold">
          uG
        </div>
        {NAV.map(({ key, icon: Icon }) => (
          <span
            key={key}
            className={`grid size-12 place-items-center rounded-[10px] ${
              key === screen ? "bg-white/[0.09] text-white" : "text-white/40"
            }`}
          >
            <Icon size={22} strokeWidth={1.8} />
          </span>
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* top bar */}
        <header className="flex h-[76px] shrink-0 items-center gap-5 border-b border-white/[0.07] px-8">
          <div className="min-w-0 flex-1">
            <p className="text-[12px] uppercase tracking-[0.16em] text-white/40">
              {LMS_NAME} · Semester 3
            </p>
            <p className="mt-0.5 text-[21px] font-semibold tracking-[-0.01em]">
              {TITLES[screen]}
            </p>
          </div>
          <div className="flex h-11 w-[300px] items-center gap-3 rounded-[10px] bg-white/[0.05] px-4 text-[14px] text-white/35">
            <Search size={17} /> Search lessons, problems…
          </div>
          <span className="flex h-11 items-center gap-2 rounded-[10px] bg-[#e7000b]/15 px-4 text-[14px] font-semibold text-[#ff5a60]">
            <Flame size={17} /> 12-day streak
          </span>
          <span className="relative grid size-11 place-items-center rounded-[10px] bg-white/[0.05] text-white/60">
            <Bell size={19} />
            <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-[#e7000b]" />
          </span>
          <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-[#ffb36b] to-[#e7000b] text-[15px] font-bold">
            AK
          </span>
        </header>

        <main className="min-h-0 flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}

const Panel = ({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) => (
  <section
    className={`rounded-[14px] border border-white/[0.07] bg-[#15161a] p-6 ${className}`}
  >
    {children}
  </section>
);

const Label = ({ children }: { children: ReactNode }) => (
  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/40">
    {children}
  </p>
);

/* ---------------- 1. dashboard ---------------- */

function HomeScreen() {
  const week = [42, 65, 38, 80, 72, 95, 58];
  return (
    <Shell screen="home">
      <div className="grid h-full grid-cols-[1.55fr_1fr] gap-6">
        <div className="flex min-h-0 flex-col gap-6">
          <Panel className="relative overflow-hidden">
            <div className="absolute -right-16 -top-16 size-64 rounded-full bg-[#e7000b]/20 blur-3xl" />
            <Label>Continue learning</Label>
            <p className="mt-3 text-[28px] font-semibold tracking-[-0.02em]">
              Graphs: shortest paths
            </p>
            <p className="mt-1 text-[15px] text-white/55">
              Data Structures &amp; Algorithms · Module 4 · Lesson 6 of 9
            </p>
            <div className="mt-6 flex items-center gap-5">
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[68%] rounded-full bg-[#e7000b]" />
              </div>
              <span className="text-[15px] font-semibold">68%</span>
              <span className="flex h-11 items-center gap-2 rounded-[10px] bg-white px-5 text-[15px] font-semibold text-black">
                <Play size={16} fill="currentColor" /> Resume
              </span>
            </div>
          </Panel>

          <Panel className="min-h-0 flex-1">
            <div className="flex items-center justify-between">
              <Label>Due this week</Label>
              <span className="text-[13px] text-white/40">4 open</span>
            </div>
            <ul className="mt-4 divide-y divide-white/[0.06]">
              {[
                ["Dijkstra's on a city map", "DSA · Lab", "Tomorrow", true],
                ["REST API for a library", "Web Dev · Project", "Thu", false],
                ["Probability problem set 3", "Maths · Assignment", "Fri", false],
                ["Prompting an LLM agent", "AI · Quiz", "Sun", false],
              ].map(([t, c, d, hot]) => (
                <li key={String(t)} className="flex items-center gap-4 py-3.5">
                  <span
                    className={`size-2.5 rounded-full ${hot ? "bg-[#e7000b]" : "bg-white/25"}`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[16px] font-medium">{t}</p>
                    <p className="text-[13px] text-white/45">{c}</p>
                  </div>
                  <span
                    className={`rounded-[8px] px-3 py-1.5 text-[13px] font-semibold ${
                      hot ? "bg-[#e7000b]/15 text-[#ff5a60]" : "bg-white/[0.06] text-white/60"
                    }`}
                  >
                    {d}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="flex min-h-0 flex-col gap-6">
          <Panel>
            <Label>Today</Label>
            <ul className="mt-4 space-y-3">
              {[
                ["10:00", "Operating Systems", "Live · Prof. Rao", true],
                ["14:00", "System Design studio", "Room 204", false],
                ["18:30", "Mentor 1:1", "Google Meet", false],
              ].map(([time, t, w, live]) => (
                <li
                  key={String(t)}
                  className="flex items-center gap-4 rounded-[10px] bg-white/[0.04] px-4 py-3"
                >
                  <span className="w-12 text-[14px] font-semibold tabular-nums text-white/60">
                    {time}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-medium">{t}</p>
                    <p className="text-[13px] text-white/45">{w}</p>
                  </div>
                  {live && (
                    <span className="flex items-center gap-1.5 rounded-full bg-[#e7000b] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em]">
                      <Radio size={12} /> Live
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Panel>

          <Panel className="flex min-h-0 flex-1 flex-col">
            <div className="flex items-baseline justify-between">
              <Label>Hours this week</Label>
              <span className="text-[26px] font-semibold tabular-nums">
                24.5<span className="text-[15px] text-white/40"> h</span>
              </span>
            </div>
            <div className="mt-5 flex min-h-0 flex-1 items-end gap-3">
              {week.map((v, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className={`w-full rounded-[6px] ${i === 5 ? "bg-[#e7000b]" : "bg-white/15"}`}
                    style={{ height: `${v * 1.3}px` }}
                  />
                  <span className="text-[12px] text-white/40">
                    {"MTWTFSS"[i]}
                  </span>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </Shell>
  );
}

/* ---------------- 2. live class ---------------- */

function LiveScreen() {
  return (
    <Shell screen="live">
      <div className="grid h-full grid-cols-[1fr_330px] gap-6">
        <div className="flex min-h-0 flex-col gap-5">
          {/* the stream */}
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-[14px] border border-white/[0.07] bg-[radial-gradient(120%_90%_at_30%_20%,#2a1214,#0f1013_60%)]">
            <div className="absolute left-5 top-5 flex items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-full bg-[#e7000b] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.08em]">
                <span className="size-2 animate-pulse rounded-full bg-white" /> Live
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-[12px] text-white/80">
                <Users size={13} /> 128 watching
              </span>
            </div>

            {/* the slide being taught */}
            <div className="absolute inset-x-12 bottom-24 top-20 rounded-[10px] bg-[#f4f1ea] p-8 text-[#141414]">
              <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#e7000b]">
                Lecture 14
              </p>
              <p className="mt-2 text-[34px] font-bold tracking-[-0.02em]">
                Dynamic programming: memoise, then tabulate
              </p>
              <div className="mt-6 grid grid-cols-8 gap-1.5">
                {[0, 1, 1, 2, 3, 5, 8, 13].map((n, i) => (
                  <div
                    key={i}
                    className={`grid h-14 place-items-center rounded-[6px] font-mono text-[20px] font-semibold ${
                      i === 6 ? "bg-[#e7000b] text-white" : "bg-black/[0.06]"
                    }`}
                  >
                    {n}
                  </div>
                ))}
              </div>
              <p className="mt-4 font-mono text-[16px] text-black/60">
                fib[i] = fib[i-1] + fib[i-2]
              </p>
            </div>

            {/* the instructor, picture in picture */}
            <div className="absolute bottom-5 right-5 h-[120px] w-[170px] overflow-hidden rounded-[10px] border border-white/15 bg-gradient-to-b from-[#3a3d46] to-[#1b1c21]">
              <div className="absolute bottom-0 left-1/2 h-[70px] w-[90px] -translate-x-1/2 rounded-t-full bg-[#55596a]" />
              <div className="absolute left-1/2 top-[22px] size-[44px] -translate-x-1/2 rounded-full bg-[#6c7184]" />
              <span className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-0.5 text-[11px]">
                Prof. Rao
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {[Mic, Video, Hand].map((Icon, i) => (
              <span
                key={i}
                className="grid size-12 place-items-center rounded-full bg-white/[0.07] text-white/80"
              >
                <Icon size={20} />
              </span>
            ))}
            <span className="ml-auto text-[14px] text-white/45">
              Recording · replay available after class
            </span>
          </div>
        </div>

        {/* chat */}
        <Panel className="flex min-h-0 flex-col p-0">
          <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-4 text-[15px] font-semibold">
            <MessageSquare size={17} /> Class chat
          </div>
          <ul className="min-h-0 flex-1 space-y-4 overflow-hidden px-5 py-4 text-[14px]">
            {[
              ["Riya", "#7cc4ff", "Why tabulate if memo already works?"],
              ["Prof. Rao", "#ff5a60", "Great question: no recursion depth limit, and it's easier to cut memory."],
              ["Kabir", "#9be38a", "So space can drop to O(1) for fib?"],
              ["Prof. Rao", "#ff5a60", "Exactly. Keep just the last two values."],
              ["Ananya", "#ffcf6b", "Will this be in Friday's lab?"],
            ].map(([n, c, m], i) => (
              <li key={i}>
                <p className="text-[13px] font-semibold" style={{ color: c }}>
                  {n}
                </p>
                <p className="mt-0.5 leading-snug text-white/80">{m}</p>
              </li>
            ))}
          </ul>
          <div className="m-4 flex h-11 items-center rounded-[10px] bg-white/[0.05] px-4 text-[14px] text-white/35">
            Ask a question…
          </div>
        </Panel>
      </div>
    </Shell>
  );
}

/* ---------------- 3. code lab ---------------- */

const CODE: [string, string][][] = [
  [["#ff7b72", "def "], ["#d2a8ff", "shortest_path"], ["#e6edf3", "(graph, src):"]],
  [["#e6edf3", "    dist = {n: "], ["#79c0ff", "float"], ["#e6edf3", "("], ["#a5d6ff", "'inf'"], ["#e6edf3", ") "], ["#ff7b72", "for "], ["#e6edf3", "n "], ["#ff7b72", "in "], ["#e6edf3", "graph}"]],
  [["#e6edf3", "    dist[src] = "], ["#79c0ff", "0"]],
  [["#e6edf3", "    heap = [("], ["#79c0ff", "0"], ["#e6edf3", ", src)]"]],
  [["#ff7b72", "    while "], ["#e6edf3", "heap:"]],
  [["#e6edf3", "        d, node = heapq."], ["#d2a8ff", "heappop"], ["#e6edf3", "(heap)"]],
  [["#ff7b72", "        if "], ["#e6edf3", "d > dist[node]: "], ["#ff7b72", "continue"]],
  [["#ff7b72", "        for "], ["#e6edf3", "nxt, w "], ["#ff7b72", "in "], ["#e6edf3", "graph[node]:"]],
  [["#e6edf3", "            nd = d + w"]],
  [["#ff7b72", "            if "], ["#e6edf3", "nd < dist[nxt]:"]],
  [["#e6edf3", "                dist[nxt] = nd"]],
  [["#e6edf3", "                heapq."], ["#d2a8ff", "heappush"], ["#e6edf3", "(heap, (nd, nxt))"]],
  [["#ff7b72", "    return "], ["#e6edf3", "dist"]],
];

function CodeScreen() {
  return (
    <Shell screen="code">
      <div className="grid h-full grid-cols-[1fr_360px] gap-6">
        <div className="flex min-h-0 flex-col overflow-hidden rounded-[14px] border border-white/[0.07] bg-[#0b0c0f]">
          <div className="flex items-center gap-1 border-b border-white/[0.07] bg-[#121317] px-3">
            {["solution.py", "tests.py"].map((f, i) => (
              <span
                key={f}
                className={`px-4 py-3 font-mono text-[14px] ${
                  i === 0 ? "border-b-2 border-[#e7000b] text-white" : "text-white/40"
                }`}
              >
                {f}
              </span>
            ))}
            <span className="ml-auto flex items-center gap-2 rounded-[8px] bg-[#e7000b] px-4 py-2 text-[14px] font-semibold">
              <Play size={14} fill="currentColor" /> Run tests
            </span>
          </div>
          <pre className="min-h-0 flex-1 overflow-hidden px-2 py-5 font-mono text-[17px] leading-[1.75]">
            {CODE.map((line, i) => (
              <div key={i} className={`flex ${i === 6 ? "bg-white/[0.04]" : ""}`}>
                <span className="w-12 select-none pr-4 text-right text-white/25">
                  {i + 1}
                </span>
                <span>
                  {line.map(([c, t], j) => (
                    <span key={j} style={{ color: c }}>
                      {t}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </pre>
        </div>

        <div className="flex min-h-0 flex-col gap-5">
          <Panel>
            <div className="flex items-center justify-between">
              <Label>Tests</Label>
              <span className="text-[15px] font-semibold text-[#5ee08a]">4 / 5 passed</span>
            </div>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {[
                ["Single node", true],
                ["Line graph", true],
                ["Disconnected node", true],
                ["Zero-weight edges", true],
                ["10⁵ nodes under 1 s", false],
              ].map(([t, ok]) => (
                <li key={String(t)} className="flex items-center gap-3">
                  {ok ? (
                    <CheckCircle2 size={18} className="text-[#5ee08a]" />
                  ) : (
                    <XCircle size={18} className="text-[#ff5a60]" />
                  )}
                  <span className={ok ? "text-white/80" : "text-white"}>{t}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel className="relative flex-1 overflow-hidden border-[#e7000b]/30">
            <div className="absolute -right-10 -top-10 size-40 rounded-full bg-[#e7000b]/20 blur-2xl" />
            <p className="flex items-center gap-2 text-[14px] font-semibold text-[#ff5a60]">
              <Sparkles size={17} /> AI tutor
            </p>
            <p className="mt-3 text-[16px] leading-relaxed text-white/85">
              Your logic is right. The slow test pushes the same node many
              times; the <span className="font-mono text-white">continue</span>{" "}
              on line 7 already skips stale entries, so check how{" "}
              <span className="font-mono text-white">graph</span> is built:
              is it a list of lists?
            </p>
            <p className="mt-4 text-[13px] text-white/40">
              A hint, not the answer. Ask for another anytime.
            </p>
          </Panel>
        </div>
      </div>
    </Shell>
  );
}

/* ---------------- 4. progress ---------------- */

function ProgressScreen() {
  const subjects = [
    ["Data Structures", 92],
    ["Operating Systems", 84],
    ["Web Development", 88],
    ["Discrete Maths", 76],
    ["AI Foundations", 90],
  ] as const;
  const r = 70;
  const c = 2 * Math.PI * r;
  return (
    <Shell screen="progress">
      <div className="grid h-full grid-cols-[300px_1fr_330px] gap-6">
        <Panel className="flex flex-col items-center justify-center text-center">
          <Label>Semester GPA</Label>
          <div className="relative mt-6 size-[180px]">
            <svg viewBox="0 0 180 180" className="size-full -rotate-90">
              <circle cx="90" cy="90" r={r} fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="14" />
              <circle
                cx="90"
                cy="90"
                r={r}
                fill="none"
                stroke="#e7000b"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={c * (1 - 0.87)}
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <p className="text-[44px] font-semibold tracking-[-0.03em]">
                8.7<span className="text-[18px] text-white/40">/10</span>
              </p>
            </div>
          </div>
          <p className="mt-5 text-[14px] text-white/55">Up 0.4 from last semester</p>
        </Panel>

        <Panel>
          <Label>By subject</Label>
          <ul className="mt-6 space-y-6">
            {subjects.map(([n, v], i) => (
              <li key={n}>
                <div className="flex justify-between text-[15px]">
                  <span>{n}</span>
                  <span className="font-semibold tabular-nums">{v}</span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className={`h-full rounded-full ${i === 0 ? "bg-[#e7000b]" : "bg-white/40"}`}
                    style={{ width: `${v}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid grid-cols-3 gap-3 text-center">
            {[
              ["312", "problems solved"],
              ["14", "projects shipped"],
              ["96%", "attendance"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-[10px] bg-white/[0.04] py-4">
                <p className="text-[24px] font-semibold">{v}</p>
                <p className="mt-1 text-[12px] text-white/45">{l}</p>
              </div>
            ))}
          </div>
        </Panel>

        <Panel>
          <div className="flex items-center justify-between">
            <Label>Cohort leaderboard</Label>
            <Trophy size={18} className="text-[#ffcf6b]" />
          </div>
          <ol className="mt-5 space-y-2">
            {[
              ["Meera S.", 2840],
              ["Rohan P.", 2795],
              ["Aarav K.", 2710],
              ["Isha T.", 2655],
              ["Dev M.", 2590],
              ["Sana R.", 2540],
            ].map(([n, p], i) => (
              <li
                key={String(n)}
                className={`flex items-center gap-3 rounded-[10px] px-3 py-3 text-[15px] ${
                  n === "Aarav K." ? "bg-[#e7000b]/15 ring-1 ring-[#e7000b]/40" : ""
                }`}
              >
                <span className="w-5 text-white/40 tabular-nums">{i + 1}</span>
                <span className="grid size-8 place-items-center rounded-full bg-white/10 text-[12px] font-semibold">
                  {String(n).slice(0, 1)}
                </span>
                <span className="flex-1">{n}</span>
                <span className="font-semibold tabular-nums">{p}</span>
              </li>
            ))}
          </ol>
        </Panel>
      </div>
    </Shell>
  );
}

export const LMS_SCREENS: Record<ScreenKey, () => React.JSX.Element> = {
  home: HomeScreen,
  live: LiveScreen,
  code: CodeScreen,
  progress: ProgressScreen,
};
