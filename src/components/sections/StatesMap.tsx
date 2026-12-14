"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MaskWord } from "@/components/motion/MaskWord";
import { CountUp } from "@/components/motion/CountUp";
import {
  MAP_DOTS,
  MAP_H,
  MAP_W,
  STATE_NAMES,
  STATE_SHAPES,
} from "./india-states";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * "Where our students come from": state-wise admissions.
 *
 Short and wide, in three bands:
 *
 *   header   eyebrow, heading and three stats, centred
 *   stage    the selected state read out large (left), a dot-matrix India
 *            (centre) and the top six states (right). Every state sends a
 *            fine arc to its nearer campus; the selected one turns red, the
 *            dots round it light up and a spark runs down it to the campus.
 *   chips    every state with its mark, thirteen to a row (two rows); the selected chip
 *            is underlined by the autoplay timer in the state's colours
 *
 * It steps through the states on its own until the visitor picks one.
 *
 * State marks: each state's real outline (from ./india-states, generated
 * from udit-001/india-maps-data) filled with its own colours. The selected
 * state's dots on the map light up in those colours with its border on top.
 * Drop an image at public/images/states/<code>.png and set `logo` to use it
 * in place of the shape.
 *
 * Figures: first-year admissions by home state at each campus, SSAHE
 * (Tumkuru) and ADYPU (Pune). Every stat, rank and share is worked out
 * from them. Students whose home state isn't recorded (UNRECORDED) count
 * in the total but have no place on the map.
 */
type State = {
  code: string;
  /** as in ./india-states: the outline and the map's dots are found by it */
  name: string;
  region: string;
  /** a point inside the state, [longitude, latitude] */
  at: [number, number];
  /** first-years at each campus */
  tumkuru: number;
  pune: number;
  /** the state's own colours, light to deep: its mark, chip and map glow */
  color: [string, string];
  /** optional mark image, e.g. "/images/states/ka.png" */
  logo?: string;
};

// prettier-ignore
const STATE_DATA: State[] = [
  { code: "MH", name: "Maharashtra", region: "West India", at: [76.0, 19.6], tumkuru: 19, pune: 61, color: ["#FFA62B", "#FF4D00"] },
  { code: "BR", name: "Bihar", region: "East India", at: [85.6, 25.8], tumkuru: 59, pune: 9, color: ["#FFC94D", "#F07C00"] },
  { code: "UP", name: "Uttar Pradesh", region: "North India", at: [80.9, 26.8], tumkuru: 42, pune: 15, color: ["#5FD4FF", "#3A56F0"] },
  { code: "KA", name: "Karnataka", region: "South India", at: [75.9, 14.9], tumkuru: 26, pune: 2, color: ["#FFD60A", "#E7000B"] },
  { code: "RJ", name: "Rajasthan", region: "North-West India", at: [73.8, 26.6], tumkuru: 17, pune: 11, color: ["#FFB37A", "#E2552F"] },
  { code: "WB", name: "West Bengal", region: "East India", at: [87.7, 23.2], tumkuru: 20, pune: 7, color: ["#38D1F5", "#0069B4"] },
  { code: "MP", name: "Madhya Pradesh", region: "Central India", at: [78.4, 23.4], tumkuru: 11, pune: 15, color: ["#B5E550", "#3A9D23"] },
  { code: "GJ", name: "Gujarat", region: "West India", at: [71.6, 22.8], tumkuru: 11, pune: 6, color: ["#FFE08A", "#F08A4B"] },
  { code: "HR", name: "Haryana", region: "North India", at: [76.1, 29.2], tumkuru: 9, pune: 4, color: ["#FF8FB8", "#F0325F"] },
  { code: "TG", name: "Telangana", region: "South India", at: [79.0, 17.9], tumkuru: 10, pune: 0, color: ["#FF6AD5", "#A21CFF"] },
  { code: "JH", name: "Jharkhand", region: "East India", at: [85.4, 23.6], tumkuru: 9, pune: 1, color: ["#2FF0C2", "#0E8AB0"] },
  { code: "CT", name: "Chhattisgarh", region: "Central India", at: [81.9, 21.3], tumkuru: 7, pune: 3, color: ["#7CF29A", "#1E9E4A"] },
  { code: "DL", name: "Delhi", region: "North India", at: [77.1, 28.6], tumkuru: 5, pune: 2, color: ["#FF5FA2", "#B5179E"] },
  { code: "OD", name: "Odisha", region: "East India", at: [84.4, 20.4], tumkuru: 4, pune: 2, color: ["#D49BFF", "#7B2CBF"] },
  { code: "AP", name: "Andhra Pradesh", region: "South India", at: [79.8, 15.4], tumkuru: 5, pune: 0, color: ["#5EF2B0", "#00A86B"] },
  { code: "PB", name: "Punjab", region: "North India", at: [75.4, 30.9], tumkuru: 3, pune: 2, color: ["#FFEB70", "#E8A100"] },
  { code: "JK", name: "Jammu and Kashmir", region: "North India", at: [75.0, 33.5], tumkuru: 2, pune: 1, color: ["#FFD1A1", "#E8590C"] },
  { code: "AS", name: "Assam", region: "North-East India", at: [92.8, 26.2], tumkuru: 3, pune: 0, color: ["#A6F0FF", "#00A6D6"] },
  { code: "TR", name: "Tripura", region: "North-East India", at: [91.7, 23.8], tumkuru: 3, pune: 0, color: ["#FFA3D1", "#D6336C"] },
  { code: "HP", name: "Himachal Pradesh", region: "North India", at: [77.2, 31.9], tumkuru: 3, pune: 0, color: ["#C4F27A", "#4D9E1A"] },
  { code: "UK", name: "Uttarakhand", region: "North India", at: [79.0, 30.1], tumkuru: 0, pune: 2, color: ["#9FD8FF", "#2563EB"] },
  { code: "KL", name: "Kerala", region: "South India", at: [76.4, 10.1], tumkuru: 1, pune: 0, color: ["#4BE38F", "#0B8457"] },
  { code: "AN", name: "Andaman and Nicobar Islands", region: "Islands", at: [92.8, 12.3], tumkuru: 1, pune: 0, color: ["#99E9F2", "#1098AD"] },
  { code: "SK", name: "Sikkim", region: "North-East India", at: [88.5, 27.5], tumkuru: 1, pune: 0, color: ["#9AF0E0", "#0CA678"] },
  { code: "CH", name: "Chandigarh", region: "North India", at: [76.78, 30.73], tumkuru: 1, pune: 0, color: ["#FFE3E3", "#FA5252"] },
  { code: "NL", name: "Nagaland", region: "North-East India", at: [94.4, 26.1], tumkuru: 1, pune: 0, color: ["#B9A6FF", "#5F3DC4"] },
];

/** home state not recorded: SSAHE 118, ADYPU 82 */
const UNRECORDED = 118 + 82;

/** biggest first: the order of the chips, the autoplay and the ranking */
const STATES = STATE_DATA.map((st) => ({
  ...st,
  students: st.tumkuru + st.pune,
})).sort((a, b) => b.students - a.students);

const CAMPUSES = [
  {
    key: "tumkuru",
    name: "Tumkuru",
    uni: "SSAHE",
    at: [77.1, 13.34] as [number, number],
  },
  {
    key: "pune",
    name: "Pune",
    uni: "ADYPU",
    at: [73.86, 18.52] as [number, number],
  },
] as const;

/* ---------- the map: real state outlines, as a grid of dots ---------- */

const LON0 = 67.5;
const LAT0 = 37.5;
const SCALE = 20; // px per degree of longitude
const LAT_STRETCH = 1.06; // a degree of latitude reads a touch taller here
/** shorter names for the map's tag, where the full one is too long */
const TAG_NAME: Record<string, string> = {
  AN: "Andaman & Nicobar",
  JK: "Jammu & Kashmir",
};

const W = MAP_W;
const H = MAP_H;

/** the same projection the generated shapes and dots use */
const project = ([lon, lat]: readonly [number, number]) => ({
  x: (lon - LON0) * SCALE,
  y: (LAT0 - lat) * SCALE * LAT_STRETCH,
});

const DOTS = Array.from({ length: MAP_DOTS.length / 3 }, (_, i) => ({
  x: MAP_DOTS[i * 3],
  y: MAP_DOTS[i * 3 + 1],
  state: STATE_NAMES[MAP_DOTS[i * 3 + 2]] as string,
}));

/** each state's pin */
const PINS = STATES.map((st) => project(st.at));

/** a gentle arc from a state to each campus that has students from it */
const ARCS = STATES.flatMap((st, i) =>
  CAMPUSES.filter((c) => st[c.key] > 0).map((c) => {
    const p = PINS[i];
    const q = project(c.at);
    const dx = q.x - p.x;
    const dy = q.y - p.y;
    const len = Math.hypot(dx, dy) || 1;
    const bow = Math.min(90, len * 0.3);
    const cx = (p.x + q.x) / 2 + (dy / len) * bow;
    const cy = (p.y + q.y) / 2 - (dx / len) * bow;
    return {
      state: i,
      key: `${st.code}-${c.key}`,
      d: `M${p.x},${p.y} Q${cx.toFixed(1)},${cy.toFixed(1)} ${q.x},${q.y}`,
    };
  }),
);

/** a state's mark: its own image if it has one, else its real shape,
 *  filled with its colours and lit from the top left */
function StateMark({
  state,
  className = "",
}: {
  state: State;
  className?: string;
}) {
  // an id per mark: the same state's mark shows in several places, and a
  // gradient shared by id fails where its first copy is hidden (display:none)
  const id = `mark-${useId().replace(/:/g, "")}`;
  if (state.logo)
    return (
      <Image
        src={state.logo}
        alt=""
        width={48}
        height={48}
        className={`object-contain ${className}`}
      />
    );
  const shape = STATE_SHAPES[state.name];
  const [x, y, w, h] = shape.box;
  const pad = Math.max(w, h) * 0.06;
  return (
    <svg
      viewBox={`${x - pad} ${y - pad} ${w + pad * 2} ${h + pad * 2}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
      className={`overflow-visible ${className}`}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={state.color[0]} />
          <stop offset="100%" stopColor={state.color[1]} />
        </linearGradient>
      </defs>
      <path
        d={shape.d}
        fill={`url(#${id})`}
        stroke="rgb(255 255 255 / 0.55)"
        strokeWidth={Math.max(w, h) * 0.025}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const AUTOPLAY_MS = 3600;
const RANKED = [...STATES].sort((a, b) => b.students - a.students);

export function StatesMap() {
  const glowId = `dot-glow-${useId().replace(/:/g, "")}`;
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  // phones: the map shrinks to ~0.55x, so its labels and pins are drawn
  // larger (k) and the state codes beside the pins are left out
  const [phone, setPhone] = useState(false);
  const chips = useRef<HTMLDivElement>(null);
  const k = phone ? 1.75 : 1;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const on = () => setPhone(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // keep the selected chip in view where the chips scroll sideways, without
  // moving the page
  useEffect(() => {
    const row = chips.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const chip = row.children[active] as HTMLElement | undefined;
    if (!chip) return;
    row.scrollTo({
      left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  const mapped = STATES.reduce((n, s) => n + s.students, 0);
  const total = mapped + UNRECORDED;
  const top = RANKED[0];
  const s = STATES[active];
  const pin = PINS[active];
  // the tag over the pin: a short name for the long ones, and held inside
  // the map's edges, so it never pushes past them
  const tag = (() => {
    const name = TAG_NAME[s.code] ?? s.name;
    const w = (name.length * 7.6 + 20) * k;
    const x = Math.min(Math.max(pin.x - w / 2, 4), W - w - 4);
    return { name, w, x };
  })();
  const share = Math.round((s.students / total) * 100);
  const rank = RANKED.indexOf(s) + 1;

  // step through the states until the visitor picks one
  useEffect(() => {
    if (!auto || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(
      () => setActive((i) => (i + 1) % STATES.length),
      AUTOPLAY_MS,
    );
    return () => window.clearTimeout(t);
  }, [active, auto, paused]);

  const pick = (i: number) => {
    setAuto(false);
    setActive((i + STATES.length) % STATES.length);
  };

  // dots fade in from the south up, then the arcs draw in and the pins pop
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        gsap
          .timeline({
            defaults: { ease: "expo.out" },
            scrollTrigger: {
              trigger: root.current,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          })
          .fromTo(
            q("[data-word]"),
            { yPercent: 110, rotate: 3 },
            { yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.05 },
          )
          .fromTo(
            q("[data-fade]"),
            { y: 20, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 1, stagger: 0.07 },
            0.15,
          )
          .fromTo(
            q("[data-dot]"),
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 0.5,
              ease: "power1.out",
              stagger: { amount: 0.8, from: "end" },
            },
            0.2,
          )
          .fromTo(
            q("[data-arc]"),
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 1.4, stagger: 0.035 },
            0.7,
          )
          .fromTo(
            q("[data-pin]"),
            { scale: 0, transformOrigin: "center", transformBox: "fill-box" },
            { scale: 1, duration: 0.5, ease: "back.out(2.4)", stagger: 0.03 },
            0.9,
          );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const stats = [
    { value: `${STATES.length}`, label: "states & UTs" },
    { value: `${total}`, label: "students admitted" },
    { value: `${CAMPUSES.length}`, label: "campuses" },
  ];

  const heading = (text: string, accent = false) =>
    text.split(" ").flatMap((w, i) => [
      i ? " " : null,
      <MaskWord
        key={`${w}-${i}`}
        className={accent ? "font-accent text-accent" : ""}
      >
        <span data-word className="inline-block">
          {w}
        </span>
      </MaskWord>,
    ]);

  return (
    <section
      ref={root}
      id="states"
      aria-labelledby="states-title"
      className="relative overflow-hidden bg-canvas py-8 lg:py-20"
    >
      <div className="container-page relative">
        {/* header: eyebrow, heading and stats, centred */}
        <div className="mx-auto flex max-w-[980px] flex-col items-center text-center">
          <p
            data-fade
            className="text-[10px] font-medium uppercase tracking-[0.16em] sm:text-[12px] sm:tracking-[0.18em] text-accent"
          >
            Admissions across India
          </p>
          <h2
            id="states-title"
            className="mt-2 font-display text-[clamp(1.375rem,6.2vw,1.75rem)] font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:text-[clamp(1.75rem,3vw,2.5rem)] sm:mt-4 sm:leading-[1.12]"
          >
            {/* two lines at every size: each line kept whole */}
            <span className="whitespace-nowrap">
              {heading("Our students come from")}
            </span>{" "}
            <br />
            <span className="whitespace-nowrap">
              {heading("across India", true)}
            </span>
          </h2>

          {/* one row of three split by rules, smaller on phones */}
          <dl className="mt-8 grid w-full max-w-[640px] grid-cols-3 lg:mt-10">
            {stats.map((st, i) => (
              <div
                key={st.label}
                data-fade
                className={`px-2 sm:px-4 ${i ? "border-l border-line" : ""}`}
              >
                <dt className="sr-only">{st.label}</dt>
                <dd>
                  <CountUp
                    value={st.value}
                    className="block font-display text-[clamp(1.5rem,2.6vw,2.375rem)] font-medium leading-none tracking-[-0.03em] text-ink"
                  />
                  <span className="mt-1.5 block text-[11px] leading-snug text-body sm:mt-2 sm:whitespace-nowrap sm:text-[12px]">
                    {st.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* stage */}
        <div
          ref={stage}
          className="relative mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-5 lg:mt-12 lg:grid-cols-[340px_1fr_260px] lg:gap-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* the selected state, read out large */}
          <div
            data-fade
            aria-live="polite"
            className="hidden border-l-2 border-accent pl-6 lg:order-1 lg:block"
          >
            <div className="flex items-center gap-3.5">
              <span className="grid size-14 shrink-0 place-items-center rounded-[3px] border border-line bg-surface">
                <StateMark
                  key={s.code}
                  state={s}
                  className="states-in h-10 w-10"
                />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                  {s.region}
                </p>
                <p className="mt-1 text-[12px] tabular-nums text-muted">
                  No. {rank} of {STATES.length} states
                </p>
              </div>
            </div>

            <h3
              key={`name-${s.code}`}
              className="states-in mt-6 font-display text-[clamp(1.75rem,2.4vw,2.25rem)] font-medium leading-[1.05] tracking-[-0.03em] text-ink"
            >
              {s.name}
            </h3>

            <p className="mt-5 flex items-end gap-3">
              <span
                key={`n-${s.code}`}
                className="states-in font-display text-[clamp(4rem,6.5vw,5.75rem)] font-medium leading-[0.8] tracking-[-0.05em] text-ink tabular-nums"
              >
                {s.students}
              </span>
              <span className="pb-1 text-[13px] leading-snug text-body">
                first-years
                <br />
                admitted
              </span>
            </p>

            <dl className="mt-7 grid grid-cols-3 border-t border-line pt-4 text-[13px]">
              {[
                ["Share", `${share}%`],
                ...CAMPUSES.map((c) => [c.name, `${s[c.key]}`]),
              ].map(([t, v], i) => (
                <div key={t} className={i ? "border-l border-line pl-4" : ""}>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">
                    {t}
                  </dt>
                  <dd className="mt-1 font-semibold tabular-nums text-ink">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => pick(active - 1)}
                aria-label="Previous state"
                className="grid size-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-white/40"
              >
                <ChevronLeft size={17} aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => pick(active + 1)}
                aria-label="Next state"
                className="grid size-10 place-items-center rounded-full bg-accent text-white transition-colors hover:bg-accent-hover"
              >
                <ChevronRight size={17} aria-hidden />
              </button>
              {/* time left before it moves on by itself */}
              <span className="relative ml-2 h-px flex-1 overflow-hidden bg-line">
                {auto && !paused && (
                  <span
                    key={`p-${active}`}
                    aria-hidden
                    className="states-progress absolute inset-y-0 left-0 bg-accent"
                    style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                  />
                )}
              </span>
            </div>
          </div>
          {/* phones: the selected state in a compact card under the map */}
          <div
            aria-live="polite"
            className="order-2 rounded-[3px] border border-line bg-surface p-4 lg:hidden"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-[3px] border border-line bg-canvas">
                <StateMark
                  key={s.code}
                  state={s}
                  className="states-in h-9 w-9"
                />
              </span>
              <div className="min-w-0 flex-1">
                <p
                  key={`m-name-${s.code}`}
                  className="states-in line-clamp-2 font-display text-[20px] font-medium leading-tight tracking-[-0.02em] text-ink"
                >
                  {tag.name}
                </p>
                <p className="mt-0.5 truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                  {s.region}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p
                  key={`m-n-${s.code}`}
                  className="states-in font-display text-[34px] font-medium leading-none tracking-[-0.04em] text-ink tabular-nums"
                >
                  {s.students}
                </p>
                <p className="mt-1 text-[11px] text-muted">first-years</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-4 border-t border-line pt-3 text-[12px]">
              {[
                ["Rank", `#${rank}`],
                ["Share", `${share}%`],
                ...CAMPUSES.map((c) => [c.name, `${s[c.key]}`]),
              ].map(([t, v], i) => (
                <div key={t} className={i ? "border-l border-line pl-3" : ""}>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-muted">
                    {t}
                  </p>
                  <p className="mt-0.5 font-semibold tabular-nums text-ink">
                    {v}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => pick(active - 1)}
                aria-label="Previous state"
                className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-ink"
              >
                <ChevronLeft size={16} aria-hidden />
              </button>
              <span className="relative h-px flex-1 overflow-hidden bg-line">
                {auto && !paused && (
                  <span
                    key={`mp-${active}`}
                    aria-hidden
                    className="states-progress absolute inset-y-0 left-0 bg-accent"
                    style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                  />
                )}
              </span>
              <span className="text-[12px] tabular-nums text-muted">
                {active + 1} / {STATES.length}
              </span>
              <button
                type="button"
                onClick={() => pick(active + 1)}
                aria-label="Next state"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-white"
              >
                <ChevronRight size={16} aria-hidden />
              </button>
            </div>
          </div>

          {/* the map */}
          <div className="order-1 lg:order-2">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="mx-auto block h-auto w-full max-w-[460px] overflow-visible lg:h-[500px] lg:w-auto lg:max-w-none"
              role="img"
              aria-label={`Map of India: students admitted from ${STATES.length} states`}
            >
              {/* a soft glow round the dots: one blur of the whole group,
                  laid under the sharp dots */}
              <defs>
                <filter id={glowId} x="-5%" y="-5%" width="110%" height="110%">
                  <feGaussianBlur stdDeviation="1.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* dots: the selected state's own dots in its colour */}
              <g filter={`url(#${glowId})`}>
                {DOTS.map((d, i) => {
                  const own = d.state === s.name;
                  return (
                    <circle
                      key={i}
                      data-dot
                      cx={d.x}
                      cy={d.y}
                      r={own ? 2.8 : 2.1}
                      fill={own ? s.color[0] : "rgb(255 255 255 / 0.24)"}
                      className="transition-[fill,r] duration-500"
                    />
                  );
                })}
              </g>

              {/* and its real border, drawn over them */}
              <path
                key={`outline-${s.code}`}
                d={STATE_SHAPES[s.name].d}
                fill={s.color[1]}
                fillOpacity={0.12}
                stroke={s.color[0]}
                strokeWidth={1.4}
                strokeLinejoin="round"
                className="states-in pointer-events-none"
              />

              {/* every state's arc in red; the selected one brighter and bolder */}
              {ARCS.map((arc) => (
                <path
                  key={arc.key}
                  data-arc
                  d={arc.d}
                  pathLength={1}
                  strokeDasharray="1"
                  fill="none"
                  stroke={
                    arc.state === active ? "#ff2a33" : "rgb(255 59 67 / 0.55)"
                  }
                  strokeWidth={arc.state === active ? 2.2 : 1.1}
                  strokeLinecap="round"
                  className="transition-[stroke,stroke-width] duration-500"
                />
              ))}

              {/* a spark running down each of the selected state's arcs */}
              {ARCS.filter((arc) => arc.state === active).map((arc) => (
                <circle key={`spark-${arc.key}`} r={3.5 * k} fill="#fff">
                  <animateMotion
                    dur="1.6s"
                    repeatCount="indefinite"
                    path={arc.d}
                  />
                </circle>
              ))}

              {/* state pins with their codes */}
              {PINS.map((p, i) => {
                const on = i === active;
                return (
                  <g
                    key={STATES[i].code}
                    role="button"
                    tabIndex={0}
                    aria-label={`${STATES[i].name}: ${STATES[i].students} students`}
                    onClick={() => pick(i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        pick(i);
                      }
                    }}
                    className="group cursor-pointer outline-none"
                  >
                    <circle cx={p.x} cy={p.y} r={16 * k} fill="transparent" />
                    {on && (
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={6}
                        fill="none"
                        stroke="#ff2a33"
                        strokeWidth={1.5}
                        className="states-ping"
                      />
                    )}
                    <circle
                      data-pin
                      cx={p.x}
                      cy={p.y}
                      r={(on ? 6 : 4.2) * (phone ? 1.4 : 1)}
                      fill={on ? "#fff" : "#ff3b43"}
                      stroke={on ? "#e7000b" : "#000000"}
                      strokeWidth={(on ? 3 : 1.5) * (phone ? 1.3 : 1)}
                      className="transition-all duration-300 group-hover:fill-white"
                    />
                    {!on && !phone && (
                      <text
                        x={p.x + 8}
                        y={p.y + 3.5}
                        className="pointer-events-none fill-white/45 text-[10px] font-semibold tracking-[0.1em]"
                      >
                        {STATES[i].code}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* campuses: a white diamond in a red ring, labelled */}
              {CAMPUSES.map((c) => {
                const p = project(c.at);
                const left = c.key === "pune";
                return (
                  <g key={c.key}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={13 * (phone ? 1.3 : 1)}
                      fill="#000000"
                      stroke="#e7000b"
                      strokeWidth={1.5 * k}
                    />
                    <rect
                      x={p.x - 4.5 * (phone ? 1.3 : 1)}
                      y={p.y - 4.5 * (phone ? 1.3 : 1)}
                      width={9 * (phone ? 1.3 : 1)}
                      height={9 * (phone ? 1.3 : 1)}
                      fill="#fff"
                      transform={`rotate(45 ${p.x} ${p.y})`}
                    />
                    <text
                      x={left ? p.x - 20 * k : p.x + 20 * k}
                      y={phone ? p.y + 7 : p.y - 2}
                      textAnchor={left ? "end" : "start"}
                      fontSize={12 * k}
                      className="fill-white font-bold tracking-[0.04em]"
                      style={{
                        paintOrder: "stroke",
                        stroke: "#000000",
                        strokeWidth: 4 * k,
                      }}
                    >
                      {c.name}
                    </text>
                    {!phone && (
                      <text
                        x={left ? p.x - 20 : p.x + 20}
                        y={p.y + 11}
                        textAnchor={left ? "end" : "start"}
                        className="fill-white/55 text-[9.5px] font-semibold uppercase tracking-[0.16em]"
                        style={{
                          paintOrder: "stroke",
                          stroke: "#000000",
                          strokeWidth: 4,
                        }}
                      >
                        {c.uni} Campus
                      </text>
                    )}
                  </g>
                );
              })}

              {/* the selected state's name tag, kept inside the map */}
              <g className="pointer-events-none">
                <rect
                  x={tag.x}
                  y={pin.y - 34 * k}
                  width={tag.w}
                  height={22 * k}
                  rx={11 * k}
                  fill="#e7000b"
                />
                <text
                  x={tag.x + tag.w / 2}
                  y={pin.y - 19 * k}
                  textAnchor="middle"
                  fontSize={11.5 * k}
                  className="fill-white font-bold uppercase tracking-[0.08em]"
                >
                  {tag.name}
                </text>
              </g>
            </svg>
          </div>

          {/* ranking */}
          <div data-fade className="order-3 hidden lg:block">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              Top states
            </p>
            <ol className="mt-4 space-y-1">
              {RANKED.slice(0, 6).map((st, i) => {
                const idx = STATES.indexOf(st);
                const on = idx === active;
                return (
                  <li key={st.code}>
                    <button
                      type="button"
                      onClick={() => pick(idx)}
                      className={`group w-full rounded-[3px] px-3 py-2.5 text-left transition-colors ${on ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"}`}
                    >
                      <span className="flex items-center gap-3 text-[13px]">
                        <span className="w-4 tabular-nums text-muted">
                          {i + 1}
                        </span>
                        <StateMark state={st} className="h-5 w-5 shrink-0" />
                        <span
                          className={`flex-1 truncate ${on ? "text-white" : "text-body group-hover:text-white"}`}
                        >
                          {st.name}
                        </span>
                        <span className="tabular-nums text-white">
                          {st.students}
                        </span>
                      </span>
                      <span className="mt-2 block h-[2px] overflow-hidden rounded-full bg-white/[0.08]">
                        <span
                          className={`block h-full rounded-full transition-colors ${on ? "bg-accent" : "bg-white/30"}`}
                          style={{
                            width: `${(st.students / top.students) * 100}%`,
                          }}
                        />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* every state, with its mark: a chip each, the selected one
            underlined by the autoplay timer */}
        <div
          ref={chips}
          role="tablist"
          aria-label="States"
          className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:mt-10 lg:grid lg:grid-cols-[repeat(13,minmax(0,1fr))] lg:gap-2 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {STATES.map((st, i) => {
            const on = i === active;
            return (
              <button
                key={st.code}
                type="button"
                role="tab"
                aria-selected={on}
                aria-label={`${st.name}, ${st.students} students`}
                title={st.name}
                onClick={() => pick(i)}
                style={on ? { borderColor: st.color[0] } : undefined}
                className={`group relative flex h-9 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-[3px] border px-3 text-[12px] font-bold uppercase tracking-[0.1em] transition-[border-color,background-color,color] duration-300 lg:h-10 lg:gap-1.5 lg:px-1 xl:gap-2 xl:px-2 xl:text-[12.5px] ${
                  on
                    ? "bg-white/[0.07] text-white"
                    : "border-white/[0.06] bg-surface text-white/70 hover:border-white/20 hover:text-white"
                }`}
              >
                <StateMark
                  state={st}
                  className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110 xl:h-6 xl:w-6"
                />
                {st.code}
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.04]"
                />
                {on && (
                  <span
                    key={`bar-${active}-${auto && !paused}`}
                    aria-hidden
                    className={`absolute bottom-0 left-0 h-[2px] ${auto && !paused ? "states-progress" : "w-full"}`}
                    style={{
                      background: `linear-gradient(90deg, ${st.color[0]}, ${st.color[1]})`,
                      animationDuration: `${AUTOPLAY_MS}ms`,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-center text-[12.5px] text-muted">
          <span className="sm:hidden">Tap a pin or a state to explore.</span>
          <span className="max-sm:hidden">
            Tap a pin, a state or the arrows to see where our first-years come
            from.
          </span>
        </p>
      </div>
    </section>
  );
}
