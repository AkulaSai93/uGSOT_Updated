"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Mentors: the moving wall from the 3D prologue (components/mentors), under
 * the faculty section's own heading ("Taught by experienced practitioners") instead of the prologue's big one. Two rows of tall portrait cards drift in opposite
 * directions (pausing on hover), with the person's company logos at the top
 * and their name and designation at the foot. Names, roles and portraits are
 * the faculty from sot.upgrad.com.
 *
 * Each card is black like the section, with a 1px #2c2c2c frame and the
 * campus hero's fluted-glass lines (in black and grey, no colour) across it.
 * Behind the cut-out portrait, a grey dome of light built of vertical columns
 * rises from the foot and fades into the black.
 *
 * The section is black throughout (no light-to-dark change), running on
 * into the black Scholarships band below it.
 */
/** `img` names the cut-out portrait in /images/faculty; `photo: false` marks
 *  someone whose portrait isn't in yet (their card shows their initials):
 *  drop in /images/faculty/<img>.webp and delete the flag */
type Person = { name: string; role: string; img: string; photo?: false };

const FACULTY: Person[] = [
  { name: "Vishwa Mohan", role: "CEO of upGrad SOT", img: "vishwa-mohan" },
  {
    name: "Anukul Narkhede",
    role: "Campus Director & Startup Track Lead",
    img: "anukul-narkhede",
  },
  {
    name: "Rishi Saraf",
    role: "Cofounder & CEO DevDynamics",
    img: "rishi-saraf",
  },
  {
    name: "Gaurav Kaushik",
    role: "Senior Staff Software Engineer",
    img: "gaurav-kaushik",
  },
  {
    name: "Gladden Rumao",
    role: "Staff Software AI Engineer",
    img: "gladden-rumao",
  },
  {
    name: "Jyoti Nigam",
    role: "Data Scientist at upGrad SOT",
    img: "jyoti-nigam",
  },
  {
    name: "Rishabh Bafna",
    role: "Senior AI Engineer & Lead Instructor",
    img: "rishabh-bafna",
  },
  {
    name: "Mithun S",
    role: "SDE II at Cisco & Lead Instructor",
    img: "mithun-s",
  },
  {
    name: "Piyush Jain",
    role: "Senior Mathematician & Lead Instructor",
    img: "piyush-jain",
  },
  {
    name: "Bhavishya Rao",
    role: "Mathematics Instructor",
    img: "bhavishya-rao",
  },
  {
    name: "Gaurangi Jaiswal",
    role: "Placement Readiness Lead",
    img: "gaurangi-jaiswal",
  },
  { name: "Akash Tiwari", role: "SDE + Instructor", img: "akash-tiwari" },
  {
    name: "Shreyas Agarwal",
    role: "Startup Track Lead",
    img: "shreyas-agarwal",
  },
  { name: "Rahul Yadav", role: "SDE 2 + Lead Instructor", img: "rahul-yadav" },
  { name: "Deepak Mishra", role: "SDE + Instructor", img: "deepak-mishra" },
  {
    name: "Aditya Raj",
    role: "SDE + Instructor",
    img: "aditya-raj",
  },
  {
    name: "Drishti Aggarwal",
    role: "SDE + SMA",
    img: "drishti-aggarwal",
  },
  {
    name: "Dhanshree Soni",
    role: "Mathematics Instructor",
    img: "dhanshree",
  },
  {
    name: "Amit Patel",
    role: "Mathematics Instructor",
    img: "amit-patel",
  },
  { name: "Simran Pathania", role: "SDE + Instructor", img: "simran-pathania" },
  { name: "Jayaprasad B", role: "SDE + Instructor", img: "jai-prasad-b" },
  { name: "Avinash Agrawal", role: "SDE + Instructor", img: "avinash-agrawal" },
  {
    name: "Shivam Srivastava",
    role: "SDE + Instructor",
    img: "shivam-shrivastava",
  },
  {
    name: "SP Acharya",
    role: "SDE + Instructor",
    img: "sp-acharya",
  },
  {
    name: "Ananya Saini",
    role: "Mathematics Instructor",
    img: "ananya-saini",
  },
  {
    name: "Shivam Pandey",
    role: "Mathematics Instructor",
    img: "shivam-pandey",
  },
  {
    name: "Aakriti Pandey",
    role: "Mathematics Instructor",
    img: "aakriti-pandey",
  },
  { name: "Yash Gautam", role: "SDE + Instructor", img: "yash-gautam" },
  { name: "Arpit Jain", role: "SDE + Instructor", img: "arpit-jain" },
  {
    name: "Aditya Pal",
    role: "SDE + Instructor",
    img: "aditya-pal",
  },
  { name: "Karishma Mandal", role: "SDE + Instructor", img: "karishma-mandal" },
  { name: "Souvik Roy", role: "SDE + Instructor", img: "souvik-roy" },
  {
    name: "Gautam Munot",
    role: "Mathematics Instructor",
    img: "gautam-munot",
  },
  { name: "Shaikh Md Zaid", role: "SDE + Instructor", img: "mohd-shaikh" },
];

const HALF = Math.ceil(FACULTY.length / 2);
const ROWS = [FACULTY.slice(0, HALF), FACULTY.slice(HALF)];

/** company logos per mentor (as on the previous site); everyone else carries upGrad SOT */
const LOGOS = {
  upgradsot: {
    src: "/images/logo-sot-white.png",
    alt: "upGrad School of Technology",
    w: 467,
    h: 144,
  },
  linkedin: {
    src: "/images/mentors/logos/linkedin.webp",
    alt: "LinkedIn",
    w: 614,
    h: 177,
  },
  walmart: {
    src: "/images/mentors/logos/walmart.webp",
    alt: "Walmart",
    w: 681,
    h: 177,
  },
  paypal: {
    src: "/images/mentors/logos/paypal.webp",
    alt: "PayPal",
    w: 638,
    h: 177,
  },
  oracle: {
    src: "/images/mentors/logos/oracle.webp",
    alt: "Oracle",
    w: 1033,
    h: 177,
  },
  hotstar: {
    src: "/images/mentors/logos/hotstar.webp",
    alt: "Hotstar",
    w: 300,
    h: 100,
  },
  vmware: {
    src: "/images/mentors/logos/vmware.webp",
    alt: "VMware",
    w: 511,
    h: 100,
  },
  salesforce: {
    src: "/images/mentors/logos/salesforce.webp",
    alt: "Salesforce",
    w: 259,
    h: 177,
  },
  microsoft: {
    src: "/images/mentors/logos/microsoft.webp",
    alt: "Microsoft",
    w: 734,
    h: 177,
  },
  barclays: {
    src: "/images/mentors/logos/barclays.webp",
    alt: "Barclays",
    w: 513,
    h: 100,
  },
  cisco: {
    src: "/images/mentors/logos/cisco_dark.webp",
    alt: "Cisco",
    w: 176,
    h: 100,
  },
  ineuron: {
    src: "/images/mentors/logos/ineuron.webp",
    alt: "iNeuron",
    w: 367,
    h: 100,
  },
  krmangalam: {
    src: "/images/mentors/logos/kr-mangalam.png",
    alt: "K.R. Mangalam University",
    w: 128,
    h: 128,
  },
  tcs: {
    src: "/images/mentors/logos/tcs.webp",
    alt: "Tata Consultancy Services",
    w: 743,
    h: 177,
  },
} as const;
type LogoKey = keyof typeof LOGOS;
const COMPANIES: Record<string, LogoKey[]> = {
  "vishwa-mohan": ["upgradsot", "linkedin", "walmart", "paypal", "oracle"],
  "rishi-saraf": ["upgradsot", "hotstar", "vmware", "walmart"],
  "gaurav-kaushik": ["salesforce", "microsoft", "paypal"],
  "gladden-rumao": ["upgradsot", "barclays"],
  "mithun-s": ["upgradsot", "cisco", "ineuron"],
  "akash-tiwari": ["upgradsot", "krmangalam"],
  "arpit-jain": ["upgradsot", "tcs"],
};

/* card size, gap and speed measured from the sheryians.com "Placements" wall
   at 1440px: 208 × 294 cards, ~9px radius, 31px apart, rows 30px apart,
   both rows drifting at 100px per second (top row right, bottom row left) */
const CARD_W = 208;
const CARD_GAP = 31;
const SPEED_PX_S = 100;

/** name sized so it always fits the card on one line */
const nameSize = (name: string) => Math.min(22, 186 / (name.length * 0.66));

/* ------------------------------------------------ the light behind the person
   After sheryians.com's placement cards, in grey and black: a dome of light
   rising from the card's foot, built of side-by-side vertical columns of
   slightly different heights and shades (a softly jagged, curtain-like top
   edge), dim grey brightening toward the centre; each column fades out at its
   top and foot, and a soft vignette fades the whole dome at its sides, so the
   light merges into the black card and section. */
const COLS = 17;
/** deterministic jitter, so every card (and the server render) matches */
const jitter = (i: number, k: number) => {
  const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const COLUMNS = Array.from({ length: COLS }, (_, i) => {
  const x = (i / (COLS - 1)) * 2 - 1; // -1 … 1 across the card
  const centre = Math.sqrt(Math.max(0, 1 - x * x)); // 0 at the edges, 1 in the middle
  const h = 38 + 40 * centre + (jitter(i, 1) - 0.5) * 10; // % of the card's height
  const l = Math.round(26 + 34 * centre + (jitter(i, 2) - 0.5) * 12); // grey level, 0–255 scale
  // rounded, so the server render and the browser's parse match exactly
  return { h: Math.round(h * 100) / 100, color: `rgb(${l}, ${l}, ${l + 3})` };
});

function CardGlow() {
  return (
    <span
      aria-hidden
      className="absolute inset-0 [mask-image:radial-gradient(ellipse_65%_85%_at_50%_70%,#000_45%,transparent_100%)]"
    >
      <span className="absolute inset-0 flex items-end">
        {COLUMNS.map((c, i) => (
          <span
            key={i}
            className="h-full flex-1"
            style={{
              height: `${c.h}%`,
              backgroundImage: `linear-gradient(transparent 0%, ${c.color} 22%, ${c.color} 62%, transparent 100%)`,
            }}
          />
        ))}
      </span>
    </span>
  );
}

/* ------------------------------------------------ fluted glass, in black
   The campus hero's reeded-glass look without its colour: slim vertical ribs
   (10px) across the card, each with a shadow at its left edge, a faint sheen
   and a thin bright line near its right edge. Over the grey light the ribs
   break it into bands; on the black they read as fine lines. */
function GlassRibs() {
  return (
    <span
      aria-hidden
      className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(0,0,0,0.55)_0px,rgba(0,0,0,0)_3px,rgba(255,255,255,0.025)_6px,rgba(255,255,255,0.09)_8.5px,rgba(255,255,255,0)_9.5px,rgba(0,0,0,0.35)_10px)]"
    />
  );
}

function MentorCard({
  p,
  hidden,
  near,
}: {
  p: Person;
  hidden: boolean;
  near: boolean;
}) {
  const logos = COMPANIES[p.img] ?? ["upgradsot"];
  return (
    <li
      aria-hidden={hidden || undefined}
      // black, as the section, with fluted-glass lines over the light
      className="relative h-[294px] w-[208px] shrink-0 overflow-hidden rounded-[4px] bg-[var(--mt-bg)]"
    >
      <CardGlow />
      <GlassRibs />

      {/* the cut-out portrait, or their initials until it's in */}
      {p.photo === false ? (
        <span
          role={hidden ? undefined : "img"}
          aria-label={hidden ? undefined : `${p.name}, ${p.role}`}
          className="absolute inset-x-0 top-[22%] mx-auto grid size-[112px] place-items-center rounded-full border border-white/15 bg-white/[0.06] text-[38px] font-semibold tracking-[-0.02em] text-white/75"
        >
          {p.name
            .split(/\s+/)
            .map((w) => w[0])
            .slice(0, 2)
            .join("")
            .toUpperCase()}
        </span>
      ) : (
        <Image
          src={`/images/faculty/${p.img}.webp`}
          alt={hidden ? "" : `${p.name}, ${p.role}`}
          width={500}
          height={500}
          sizes="230px"
          // nothing loads until the wall is a screen or so away (so the
          // portraits never compete with the top of the page); then all at
          // once, as the wall drifts sideways, where lazy loading card by card
          // would pop them in late
          loading={near ? "eager" : "lazy"}
          fetchPriority="low"
          className="absolute bottom-0 left-1/2 h-auto w-[110%] max-w-none -translate-x-1/2"
        />
      )}

      {/* top: company logos, on the glass */}
      <span className="absolute inset-x-0 top-0 flex justify-center px-3 pb-8 pt-4">
        <span className="flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5">
          {logos.map((k) => {
            const l = LOGOS[k];
            return (
              <Image
                key={k}
                src={l.src}
                alt={hidden ? "" : l.alt}
                width={l.w}
                height={l.h}
                className={`w-auto opacity-90 brightness-0 invert ${logos.length > 3 ? "h-4" : "h-5"}`}
              />
            );
          })}
        </span>
      </span>

      {/* foot: name on one line + designation */}
      <span className="absolute inset-x-0 bottom-0 flex flex-col items-center bg-gradient-to-t from-black/75 via-black/35 to-transparent px-2.5 pb-3.5 pt-14">
        <span
          className="block whitespace-nowrap text-center font-extrabold uppercase leading-none tracking-[-0.02em] text-white [text-shadow:0_4px_14px_rgba(0,0,0,0.45)]"
          style={{ fontSize: nameSize(p.name) }}
        >
          {p.name}
        </span>
        <span className="mt-1.5 line-clamp-2 text-center text-[12px] font-medium leading-snug text-white/70">
          {p.role}
        </span>
      </span>

      {/* the 1px frame (Polaris: inset #2c2c2c), above everything */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[4px] shadow-[inset_0_0_0_1px_#2c2c2c]"
      />
    </li>
  );
}

/* the section's colours: black throughout, no light state */
const DARK = {
  "--mt-bg": "#000000", // the story's near-black, the cards' own ground, so they disappear into it
  "--mt-fg": "#ffffff",
  "--mt-soft": "#e5e5e5",
  "--mt-muted": "rgba(229,229,229,0.8)",
};

export function Mentors() {
  const root = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={root}
      id="mentors"
      aria-label="Our mentors"
      className="relative overflow-hidden bg-[var(--mt-bg)] py-8 lg:py-16"
      style={DARK as React.CSSProperties}
    >
      {/* the faculty section's heading: light, the key phrases heavier */}
      <div className="container-page relative">
        <Reveal className="flex flex-col items-center text-center">
          <div className="max-w-[820px]">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.25] tracking-[-0.02em] text-[color:var(--mt-soft)]">
              Taught by{" "}
              <span className="font-accent text-accent">
                experienced practitioners
              </span>
            </h2>
            <p
              data-intro
              className="mt-3 text-[15px] leading-[1.6] text-[color:var(--mt-muted)] sm:text-[16px]"
            >
              Industry experts and innovators who turn real-world experience
              into transformative learning.
            </p>
          </div>
        </Reveal>
      </div>

      {/* two rows drifting in opposite directions; the edges fade out */}
      <div className="relative mt-12 space-y-[30px] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] lg:mt-14">
        {ROWS.map((row, r) => (
          <div key={r} className="mentor-marquee overflow-hidden">
            <ul
              className={`mentor-track flex w-max ${r === 0 ? "mentor-track-reverse" : ""}`}
              style={{
                gap: CARD_GAP,
                paddingRight: CARD_GAP,
                animationDuration: `${(row.length * (CARD_W + CARD_GAP)) / SPEED_PX_S}s`,
              }}
            >
              {[...row, ...row].map((p, i) => (
                <MentorCard
                  key={`${p.img}-${i}`}
                  p={p}
                  hidden={i >= row.length}
                  near={near}
                />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
