"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

/**
 * "Mentored by MAANG Leaders" (right after the faculty wall): the people behind the
 * school, as a deck of tall portrait
 * cards. Five show at once, flat and overlapping: the front card in the
 * middle, the ones either side smaller, dimmer and turned slightly inward.
 * The two round arrows under the deck, a swipe, a click on a side card or
 * the arrow keys bring another to the front, and the deck moves on by itself
 * every few seconds until you touch it (never under reduced motion).
 *
 * Each card, like the faculty wall: the companies the person has worked at
 * across the top centre, big and wrapping onto a second line when there
 * are more (logos drawn white, the current one first), their
 * cut-out photo on a warm red ground, and at the foot the name in bold
 * capitals, the designation, and a LinkedIn button.
 *
 * Photos: the cut-outs from the SOT Website Figma file (nodes 620:89-102),
 * in public/images/team. Roles and companies: each person's LinkedIn
 * experience (Dec 2026). Logos in public/images/team/logos: the site's own
 * wordmarks, Simple Icons (CC0), and the companies' LinkedIn logos turned
 * white; a name without a logo file would be set in small capitals.
 */
const LOGOS = {
  nutanix: [171, 120],
  swiggy: [412, 120],
  ailinc: [195, 120],
  careertrek: [242, 120],
  changeengine: [172, 120],
  coindcx: [533, 120],
  foundit: [519, 120],
  makemytrip: [366, 120],
  maybank: [120, 120],
  mercer: [117, 120],
  mobileiron: [86, 120],
  musigma: [100, 120],
  s4g: [338, 120],
  spglobal: [206, 120],
  spinny: [120, 120],
  tigeranalytics: [287, 120],
  ubs: [109, 120],
  accenture: [456, 120],
  amazon: [396, 120],
  apple: [362, 120],
  atlassian: [120, 120],
  bt: [120, 120],
  digitalocean: [120, 120],
  ebay: [300, 120],
  flipkart: [448, 120],
  google: [365, 120],
  hcl: [533, 77],
  hotstar: [299, 100],
  hp: [120, 120],
  ibm: [299, 120],
  infosys: [306, 120],
  linkedin: [487, 120],
  meta: [596, 120],
  microsoft: [554, 120],
  netflix: [446, 120],
  netskope: [779, 120],
  nokia: [508, 120],
  oracle: [267, 36],
  salesforce: [171, 120],
  schneiderelectric: [123, 120],
  target: [120, 120],
  walmart: [492, 120],
  youtube: [170, 120],
} as const;
type LogoKey = keyof typeof LOGOS;

const NAMES: Record<LogoKey, string> = {
  nutanix: "Nutanix",
  swiggy: "Swiggy",
  ailinc: "AI Linc",
  careertrek: "The CareerTrek Company",
  changeengine: "Change Engine",
  coindcx: "CoinDCX",
  foundit: "foundit",
  makemytrip: "MakeMyTrip",
  maybank: "Maybank",
  mercer: "Mercer",
  mobileiron: "MobileIron",
  musigma: "Mu Sigma",
  s4g: "Strategy4GMAT",
  spglobal: "S&P Global",
  spinny: "Spinny",
  tigeranalytics: "Tiger Analytics",
  ubs: "UBS",
  accenture: "Accenture",
  amazon: "Amazon",
  apple: "Apple",
  atlassian: "Atlassian",
  bt: "BT",
  digitalocean: "DigitalOcean",
  ebay: "eBay",
  flipkart: "Flipkart",
  google: "Google",
  hcl: "HCL",
  hotstar: "Hotstar",
  hp: "HP",
  ibm: "IBM",
  infosys: "Infosys",
  linkedin: "LinkedIn",
  meta: "Meta",
  microsoft: "Microsoft",
  netflix: "Netflix",
  netskope: "Netskope",
  nokia: "Nokia",
  oracle: "Oracle",
  salesforce: "Salesforce",
  schneiderelectric: "Schneider Electric",
  target: "Target",
  walmart: "Walmart",
  youtube: "YouTube",
};

type Member = {
  name: string;
  role: string;
  /** file name in public/images/team (a cut-out .webp) */
  img: string;
  /** current company first: a LOGOS key, or any other name as plain text */
  companies: (LogoKey | (string & {}))[];
  linkedin?: string;
};

const li = (id: string) => `https://www.linkedin.com/in/${id}/`;

const MEMBERS: Member[] = [
  {
    name: "Harsh Agarwal",
    role: "Director of Product Management",
    img: "harsh-agarwal",
    companies: ["salesforce", "walmart", "microsoft", "oracle"],
    linkedin: li("harsh-ag"),
  },
  {
    name: "Himanshu Singh",
    role: "Engineering Leader",
    img: "himanshu-singh",
    companies: ["netflix", "ebay", "microsoft", "google"],
    linkedin: li("himanshu92"),
  },
  {
    name: "Sunil T",
    role: "Staff Engineer, Applied AI",
    img: "sunil-t",
    companies: ["meta", "linkedin", "mobileiron"],
    linkedin: li("sunilatnyu"),
  },
  {
    name: "Puneet Kala",
    role: "Chief Technology Officer",
    img: "puneet-kala",
    companies: ["atlassian", "nutanix", "swiggy", "walmart"],
    linkedin: li("puneet-kala-bba8607"),
  },
  {
    name: "Vivek Sridhar",
    role: "CTO, Microsoft for Startups",
    img: "vivek-sridhar",
    companies: ["microsoft", "digitalocean", "hcl", "ibm"],
    linkedin: li("vivsridh"),
  },
  {
    name: "Suresh Kumar Khemka",
    role: "Head of Engineering",
    img: "suresh-kumar-khemka",
    companies: ["atlassian", "target", "walmart", "oracle", "infosys"],
    linkedin: li("sureshkhemka"),
  },
  {
    name: "Rishi Saraf",
    role: "VP of Engineering",
    img: "rishi-saraf",
    companies: ["coindcx", "hotstar", "walmart", "bt"],
    linkedin: li("rishi-saraf-97b4688"),
  },
  {
    name: "Shubham Lal",
    role: "Co-Founder, ex-Microsoft",
    img: "shubham-lal",
    companies: ["ailinc", "microsoft"],
    linkedin: li("shubhamlal"),
  },
  {
    name: "Divyansh Dubey",
    role: "Senior Strategist, Gen AI",
    img: "divyansh-dubey",
    companies: ["google", "tigeranalytics", "maybank"],
    linkedin: li("divyansh-dubey"),
  },
  {
    name: "Shailendra Nath Jha",
    role: "Co-Founder, Product & Strategy",
    img: "shailendra-nath-jha",
    companies: ["changeengine", "makemytrip", "spinny"],
    linkedin: li("shailendra-nath-jha"),
  },
  {
    name: "Maaheen Jaiswal",
    role: "Data Scientist, Applied AI",
    img: "maaheen-jaiswal",
    companies: ["google", "youtube", "musigma", "nokia"],
    linkedin: li("maaheen-jaiswal"),
  },
  {
    name: "Ashank Bhandari",
    role: "Product Leader & Professor of Practice",
    img: "ashank-bhandari",
    companies: ["amazon", "flipkart", "foundit", "hp"],
    linkedin: li("ashankbhandari"),
  },
  {
    name: "Abhishek Srivastava",
    role: "CEO & Co-Founder, CareerTrek",
    img: "abhishek-srivastava",
    companies: ["apple", "accenture", "schneiderelectric", "careertrek"],
    linkedin: li("abhishek-careertrek"),
  },
  {
    name: "Manan Puri",
    role: "Co-Founder, Strategy4GMAT",
    img: "manan-puri",
    companies: ["s4g", "ubs", "mercer", "spglobal"],
    linkedin: li("mananpuri"),
  },
  {
    name: "Max Li",
    role: "Software Engineer II at Amazon",
    // the portrait from the SOT Website Figma file (node 668:2)
    img: "max-li",
    companies: ["amazon", "netskope"],
    // TODO: the link given was linkedin.com's home page; swap in his profile
    linkedin: "https://www.linkedin.com/",
  },
];

/** the carousel's order, as given: the MAANG mentors first (Meta, Amazon,
 *  Apple, Netflix, Google), then everyone else */
const ORDER = [
  "Sunil T",
  "Ashank Bhandari",
  "Max Li",
  "Abhishek Srivastava",
  "Himanshu Singh",
  "Maaheen Jaiswal",
  "Divyansh Dubey",
  "Harsh Agarwal",
  "Puneet Kala",
  "Vivek Sridhar",
  "Suresh Kumar Khemka",
  "Rishi Saraf",
  "Shubham Lal",
  "Shailendra Nath Jha",
  "Manan Puri",
];

/** the mentors in that order (anyone not listed goes last) */
const rank = (m: Member) => {
  const i = ORDER.indexOf(m.name);
  return i < 0 ? ORDER.length : i;
};
const TEAM = [...MEMBERS].sort((a, b) => rank(a) - rank(b));

const AUTO_MS = 2000;

/** where a card sits for its offset from the front one (-2 … 2): sideways
 *  as a share of its own width, turned inward, its size and its dimming */
function place(d: number) {
  const a = Math.abs(d);
  if (a > 2)
    return {
      transform: `translateX(${Math.sign(d) * 190}%) scale(0.6)`,
      opacity: 0,
      dim: 0.3,
      z: 0,
    };
  return {
    transform: `perspective(1400px) translateX(${[0, 78, 140][a] * Math.sign(d)}%) rotateY(${-Math.sign(d) * [0, 8, 12][a]}deg) scale(${[1, 0.84, 0.72][a]})`,
    opacity: 1,
    dim: [1, 0.72, 0.55][a],
    z: 10 - a,
  };
}

/** LinkedIn's "in" mark, in the current text colour (also the Founder popup's) */
export function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-[12px] fill-current">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4v15h-4V8zm7.5 0h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-7.1c0-1.7-.03-3.88-2.36-3.88-2.36 0-2.72 1.84-2.72 3.75V23h-4V8z" />
    </svg>
  );
}

const isLogo = (c: string): c is LogoKey => c in LOGOS;

/** a Bigwig's companies that have a logo, current first, with each one's
 *  file, size and name (the Founder popup's mentor cards use these too) */
export function companyLogos(name: string) {
  const m = TEAM.find((t) => t.name === name);
  return (m?.companies ?? []).filter(isLogo).map((c) => ({
    src: `/images/team/logos/${c}.webp`,
    w: LOGOS[c][0],
    h: LOGOS[c][1],
    alt: NAMES[c],
  }));
}

/** one company in the top row: its white logo, square marks a touch taller
 *  so they weigh the same as wordmarks; or its name in small capitals */
function Company({ c, many }: { c: string; many: boolean }) {
  if (!isLogo(c))
    return (
      <span className="whitespace-nowrap text-[12px] font-bold uppercase leading-none tracking-[0.06em] text-white">
        {c}
      </span>
    );
  const [w, h] = LOGOS[c];
  const square = w / h < 1.6;
  const size = square
    ? many
      ? "h-[9.5cqw]"
      : "h-[10.5cqw]"
    : many
      ? "h-[7.5cqw]"
      : "h-[8.5cqw]";
  return (
    <Image
      src={`/images/team/logos/${c}.webp`}
      alt={NAMES[c]}
      width={w}
      height={h}
      className={`${size} w-auto max-w-[36cqw] object-contain opacity-95 brightness-0 invert`}
    />
  );
}

function Card({ m, front }: { m: Member; front: boolean }) {
  return (
    <article className="@container relative h-full w-full overflow-hidden rounded-[10px] bg-[#c4000a] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
      {/* the warm ground: brighter behind the head, deeper at the edges,
          with faint rings radiating from behind the person */}
      <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_42%,#ff4a3d_0%,#e7000b_45%,#8f0007_100%)]" />
      <span className="pointer-events-none absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_44%,rgba(255,255,255,0.07)_0_1px,transparent_1px_18px)] [mask-image:radial-gradient(60%_50%_at_50%_44%,#000,transparent)]" />

      {/* top centre: where they have worked */}
      {m.companies.length > 0 && (
        <div className="absolute inset-x-0 top-0 flex min-h-[30%] items-center justify-center bg-gradient-to-b from-black/30 to-transparent px-[6%] pb-2 pt-[6%]">
          <div className="flex max-w-full flex-wrap items-center justify-center gap-x-[6cqw] gap-y-[3.5cqw]">
            {m.companies.map((c) => (
              <Company key={c} c={c} many={m.companies.length > 3} />
            ))}
          </div>
        </div>
      )}

      {/* the cut-out, filling the card down to its foot; the name sits over
          the lower part of it */}
      <div className="absolute inset-x-[4%] top-[27%] bottom-0 [mask-image:linear-gradient(to_top,transparent_2%,#000_16%)]">
        <Image
          src={`/images/team/${m.img}.webp`}
          alt={m.name}
          fill
          sizes="(min-width: 1024px) 440px, 70vw"
          className="object-contain object-bottom"
        />
      </div>

      {/* the foot sinks into black under the name */}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%] bg-[linear-gradient(to_top,rgba(0,0,0,0.85)_8%,rgba(0,0,0,0))]" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-3 pb-[6%] text-center">
        <h3 className="text-[max(17px,7.2cqw)] font-bold uppercase leading-none tracking-[0.01em] text-white">
          {m.name}
        </h3>
        {m.role && (
          <p className="mt-[2.5cqw] text-[max(9px,3.1cqw)] font-medium uppercase tracking-[0.2em] text-white/75">
            {m.role}
          </p>
        )}
        {m.linkedin && (
          <a
            href={m.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={front ? 0 : -1}
            aria-label={`${m.name} on LinkedIn`}
            className="mt-[4cqw] grid size-[max(28px,9cqw)] place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/30 transition-colors hover:bg-[#0a66c2] hover:ring-[#0a66c2]"
          >
            <LinkedInIcon />
          </a>
        )}
      </div>
    </article>
  );
}

export function Team() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // the carousel waits on its first card (MAANG order) until it is on screen
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLElement>(null);
  const drag = useRef<number | null>(null);
  const n = TEAM.length;

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);
  const step = (by: number) => {
    setPaused(true);
    go(active + by);
  };

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // moves on by itself, only while on screen, until the visitor takes over;
  // never under reduced motion
  useEffect(() => {
    if (paused || !inView || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(active + 1), AUTO_MS);
    return () => clearTimeout(t);
  }, [active, paused, inView, go, n]);

  return (
    <section
      ref={root}
      id="team"
      className="relative overflow-clip bg-canvas pb-8 pt-8 lg:pb-8 lg:pt-24"
    >
      <div className="container-page">
        <Reveal>
          {/* same voice as the faculty heading above it */}
          <div className="mx-auto max-w-[820px] text-center">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.25] tracking-[-0.02em] text-white">
              Mentored by{" "}
              <span className="font-accent text-accent">MAANG Leaders</span>
            </h2>
            <p
              data-intro
              className="mt-3 text-[15px] leading-[1.6] text-white/60 sm:text-[16px]"
            >
              Founders, product leaders and data scientists who have built at
              Google, Amazon, Apple and Flipkart join live to share how they
              think, build and grow, and what it takes to get there.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div
            className="relative mx-auto mt-10 aspect-[307/424] w-[min(320px,70vw)] lg:mt-14 lg:w-[min(28vw,calc(72svh*307/424),460px)]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onPointerDown={(e) => {
              drag.current = e.clientX;
              setPaused(true);
            }}
            onPointerUp={(e) => {
              if (drag.current === null) return;
              const dx = e.clientX - drag.current;
              drag.current = null;
              if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
            }}
            onPointerCancel={() => (drag.current = null)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") step(-1);
              if (e.key === "ArrowRight") step(1);
            }}
            role="region"
            aria-roledescription="carousel"
            aria-label="Mentored by MAANG Leaders"
          >
            {TEAM.map((m, i) => {
              // the shortest way round to the front card
              let d = i - active;
              if (d > n / 2) d -= n;
              if (d < -n / 2) d += n;
              const p = place(d);
              const front = d === 0;
              return (
                <div
                  key={m.img}
                  aria-hidden={!front}
                  onClick={() => {
                    if (front) return;
                    setPaused(true);
                    go(i);
                  }}
                  className={`absolute inset-0 transition-[transform,opacity,filter] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${front ? "" : "cursor-pointer"}`}
                  style={{
                    transform: p.transform,
                    opacity: p.opacity,
                    filter: `brightness(${p.dim})`,
                    zIndex: p.z,
                    pointerEvents: p.opacity ? "auto" : "none",
                  }}
                >
                  <Card m={m} front={front} />
                </div>
              );
            })}
          </div>

          <div className="mt-7 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous person"
              className="grid size-9 place-items-center rounded-[4px] border border-white/35 text-white/80 transition-colors hover:border-white hover:text-white"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next person"
              className="grid size-9 place-items-center rounded-[4px] border border-white/35 text-white/80 transition-colors hover:border-white hover:text-white"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
